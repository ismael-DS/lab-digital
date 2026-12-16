'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { aulasDe, codigoAula, missaoDe, type Aula, type Tela } from '@/lib/curriculo';
import { comItem, registrarVisita, useProgresso } from '@/lib/progresso';
import { definirSom, som, somLigado } from '@/lib/som';
import { definirVoz, falar, falaDaTela, parar, temVoz, vozLigada } from '@/lib/voz';

// *palavra* vira destaque aceso
function Destaque({ texto }: { texto: string }) {
  const partes = texto.split(/(\*[^*]+\*)/g);
  return (
    <>
      {partes.map((p, i) =>
        p.startsWith('*') && p.endsWith('*') ? (
          <span key={i} className="aceso" style={{ animationDelay: `${0.25 + i * 0.12}s` }}>{p.slice(1, -1)}</span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

type Estado = { resposta?: number | boolean; revelados?: number; marcados?: number[] };

function precisaResponder(t: Tela, e: Estado) {
  if (t.tipo === 'escolha' || t.tipo === 'certoerrado') return e.resposta === undefined;
  if (t.tipo === 'lista') return (e.revelados ?? 1) < t.itens.length;
  return false;
}

function TelaView({ tela, e, set, estatico, rotuloParte = '' }: { tela: Tela; e: Estado; set: (e: Estado) => void; estatico?: boolean; rotuloParte?: string }) {
  switch (tela.tipo) {
    case 'capitulo':
      return (
        <div className="tela-centro">
          <span className="rec">{rotuloParte}</span>
          <h1 className="tela-titulo"><Destaque texto={tela.titulo} /></h1>
          {tela.texto && <p className="tela-apoio">{tela.texto}</p>}
        </div>
      );
    case 'abertura':
      return (
        <div className="tela-centro">
          <span className="rec">nova transmissão</span>
          <h1 className="tela-titulo"><Destaque texto={tela.titulo} /></h1>
          {tela.texto && <p className="tela-apoio">{tela.texto}</p>}
        </div>
      );
    case 'frase':
      return (
        <div className="tela-centro">
          <p className="tela-frase"><Destaque texto={tela.texto} /></p>
          {tela.apoio && <p className="tela-apoio">{tela.apoio}</p>}
        </div>
      );
    case 'lista': {
      const n = estatico ? tela.itens.length : e.revelados ?? 1;
      return (
        <div className="tela-centro" style={{ alignItems: 'stretch' }}>
          <h2 className={`tela-rotulo${tela.alerta ? ' alerta' : ''}`}>{tela.titulo}</h2>
          <ol className={`tela-lista${tela.alerta ? ' alerta' : ''}`}>
            {tela.itens.slice(0, n).map((it, i) => (
              <li key={i} className="entra">
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <span><Destaque texto={it} /></span>
              </li>
            ))}
          </ol>
          {!estatico && n < tela.itens.length && <p className="tela-dica">Toca em continuar para revelar</p>}
        </div>
      );
    }
    case 'escolha': {
      const r = estatico ? tela.opcoes.findIndex((o) => o.certa) : (e.resposta as number | undefined);
      return (
        <div className="tela-centro" style={{ alignItems: 'stretch' }}>
          <h2 className="tela-pergunta">{tela.pergunta}</h2>
          <div className="opcoes-tela">
            {tela.opcoes.map((o, i) => {
              const escolhida = r === i;
              const estado = r === undefined ? '' : o.certa ? ' certa' : escolhida ? ' errada' : ' apagada';
              return (
                <button
                  key={i}
                  className={`opcao-tela${estado}`}
                  disabled={r !== undefined}
                  onClick={() => {
                    if (o.certa) som.acerto();
                    else som.erro();
                    set({ ...e, resposta: i });
                  }}
                >
                  {o.texto}
                </button>
              );
            })}
          </div>
          {r !== undefined && r >= 0 && (
            <div className={`retorno entra ${tela.opcoes[r].certa ? 'ok' : 'nao'}`}>
              <strong>{tela.opcoes[r].certa ? 'Isso, compa.' : 'Não é por aí.'}</strong> {tela.opcoes[r].explicacao}
              {!tela.opcoes[r].certa && (
                <span className="retorno-certa"> A nossa: {tela.opcoes.find((o) => o.certa)?.texto}</span>
              )}
            </div>
          )}
        </div>
      );
    }
    case 'certoerrado': {
      const r = estatico ? tela.verdadeiro : (e.resposta as boolean | undefined);
      const acertou = r === tela.verdadeiro;
      return (
        <div className="tela-centro">
          <span className="mono tela-mini">certo ou errado?</span>
          <p className="tela-afirmacao">&ldquo;{tela.afirmacao}&rdquo;</p>
          <div className="duas">
            {[false, true].map((v) => (
              <button
                key={String(v)}
                className={`opcao-tela${r === undefined ? '' : v === tela.verdadeiro ? ' certa' : r === v ? ' errada' : ' apagada'}`}
                disabled={r !== undefined}
                onClick={() => {
                  if (v === tela.verdadeiro) som.acerto();
                  else som.erro();
                  set({ ...e, resposta: v });
                }}
              >
                {v ? 'Certo' : 'Errado'}
              </button>
            ))}
          </div>
          {r !== undefined && (
            <div className={`retorno entra ${estatico || acertou ? 'ok' : 'nao'}`}>
              <strong>{estatico ? (tela.verdadeiro ? 'Certo.' : 'Errado.') : acertou ? 'Acertou.' : 'Errou, mas bora entender.'}</strong> {tela.explicacao}
            </div>
          )}
        </div>
      );
    }
    case 'teste': {
      const m = e.marcados ?? [];
      return (
        <div className="tela-centro" style={{ alignItems: 'stretch' }}>
          <h2 className="tela-rotulo">{tela.titulo}</h2>
          <ul className="lista">
            {tela.perguntas.map((q, i) => {
              const on = m.includes(i);
              return (
                <li key={i}>
                  <label className="item" style={{ cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => {
                        if (!on) som.revelar();
                        const novo = on ? m.filter((x) => x !== i) : [...m, i];
                        if (novo.length === tela.perguntas.length) som.acerto();
                        set({ ...e, marcados: novo });
                      }}
                      style={{ width: 24, height: 24, accentColor: '#E89A2C', flexShrink: 0 }}
                    />
                    <span className="t">{q}</span>
                  </label>
                </li>
              );
            })}
          </ul>
          {m.length === tela.perguntas.length && <p className="retorno ok entra"><strong>Tudo sim?</strong> Pode mandar pra checagem.</p>}
          {tela.copiar && <Copiar texto={tela.copiar} />}
        </div>
      );
    }
    case 'treino':
      return (
        <div className="tela-centro">
          <span className="mono tela-mini" style={{ color: 'var(--ambar)' }}>treino</span>
          <p className="tela-frase" style={{ fontSize: 26 }}>{tela.texto}</p>
        </div>
      );
    case 'video':
      return (
        <div className="tela-centro">
          <div className="video-9-16" style={{ maxWidth: 300 }}>
            <iframe src={`https://www.youtube-nocookie.com/embed/${tela.youtubeId}?rel=0&playsinline=1`} title="Vídeo da aula" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        </div>
      );
  }
}

function Copiar({ texto }: { texto: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      className="botao botao-sec"
      style={{ minHeight: 44, fontSize: 14, marginTop: 8 }}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texto);
          setOk(true);
          setTimeout(() => setOk(false), 2000);
        } catch {
          setOk(false);
        }
      }}
    >
      {ok ? 'Copiado' : 'Copiar o teste'}
    </button>
  );
}

function IconeSom({ ligado }: { ligado: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9z" />
      {ligado ? <path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11" /> : <path d="M17 9l5 6M22 9l-5 6" />}
    </svg>
  );
}

function IconeVoz({ ligada }: { ligada: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5h16v11H9l-5 4z" />
      {ligada ? <path d="M8 9h8M8 12h5" /> : <path d="M3 3l18 18" />}
    </svg>
  );
}

function falaDoRetorno(tela: Tela, resposta: number | boolean) {
  if (tela.tipo === 'escolha' && typeof resposta === 'number') {
    const o = tela.opcoes[resposta];
    if (o.certa) return `Isso, compa. ${o.explicacao}`;
    return `Não é por aí. ${o.explicacao} A nossa: ${tela.opcoes.find((x) => x.certa)?.texto ?? ''}`;
  }
  if (tela.tipo === 'certoerrado') {
    return `${resposta === tela.verdadeiro ? 'Acertou.' : 'Errou, mas bora entender.'} ${tela.explicacao}`;
  }
  return '';
}

export default function AulaTelas({ aula }: { aula: Aula }) {
  const telas = aula.conteudo!.telas!;
  const [i, setI] = useState(0);
  const [estados, setEstados] = useState<Estado[]>(() => telas.map(() => ({})));
  const [lista, setLista] = useState(false);
  const [comSom, setComSom] = useState(true);
  const [comVoz, setComVoz] = useState(false);
  const [vozOk, setVozOk] = useState(false);
  const [, set] = useProgresso();
  const toque = useRef<number | null>(null);
  const comecou = useRef(false);

  useEffect(() => {
    registrarVisita(aula.id);
    setComSom(somLigado());
    setVozOk(temVoz());
    setComVoz(temVoz() && vozLigada());
    return () => parar();
  }, [aula.id]);

  const inicios = telas.map((t, k) => (t.tipo === 'capitulo' ? k : -1)).filter((k) => k >= 0);
  const totalPartes = inicios.length;
  const parteDe = (k: number) => inicios.filter((x) => x <= k).length;
  const chavePos = `lab-digital-pos-${aula.id}`;
  const [retomou, setRetomou] = useState<number | null>(null);
  useEffect(() => {
    try {
      const salvo = Number(localStorage.getItem(chavePos));
      if (salvo > 0 && salvo < telas.length) {
        setI(salvo);
        setRetomou(salvo);
      }
    } catch {
      // sem armazenamento
    }
  }, [chavePos, telas.length]);
  useEffect(() => {
    try {
      localStorage.setItem(chavePos, String(i >= telas.length ? 0 : i));
    } catch {
      // sem armazenamento
    }
  }, [i, chavePos, telas.length]);

  const fim = i >= telas.length;
  useEffect(() => {
    if (fim) {
      som.final();
      set((x) => ({ ...x, aulas: comItem(x.aulas, aula.id) }));
    }
  }, [fim, aula.id, set]);

  const irmas = aulasDe(aula.trilha, aula.nivel);
  const proxima = irmas[irmas.findIndex((x) => x.id === aula.id) + 1];
  const missao = missaoDe(aula.trilha, aula.nivel);
  const tela = telas[i];
  const e = estados[i] ?? {};
  const travada = !fim && precisaResponder(tela, e);
  const setE = (novo: Estado) => setEstados((arr) => arr.map((x, k) => (k === i ? novo : x)));

  const rotulo = totalPartes > 1 ? `Parte ${parteDe(i)} de ${totalPartes}` : '';
  const falaAtual = () => {
    if (fim) return `Transmissão concluída. ${aula.titulo}. Aula marcada como concluída no teu mapa.`;
    if (tela.tipo === 'lista') {
      const n = e.revelados ?? 1;
      return `${tela.titulo}. ${tela.itens.slice(0, n).join('. ')}`;
    }
    return falaDaTela(tela, tela.tipo === 'capitulo' ? rotulo : '');
  };
  // Lê a tela quando ela abre, cada item revelado e o retorno das respostas.
  const ant = useRef<{ i: number; rev?: number; resp?: number | boolean; voz: boolean } | null>(null);
  useEffect(() => {
    const a = ant.current;
    ant.current = { i, rev: e.revelados, resp: e.resposta, voz: comVoz };
    if (!comVoz) return;
    if (!a || a.i !== i || !a.voz) {
      falar(falaAtual());
      return;
    }
    if (fim) return;
    if (tela.tipo === 'lista' && a.rev !== e.revelados) falar(tela.itens[(e.revelados ?? 1) - 1]);
    else if (a.resp !== e.resposta && e.resposta !== undefined) falar(falaDoRetorno(tela, e.resposta));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, fim, comVoz, e.revelados, e.resposta]);

  function alternarVoz() {
    const nova = !comVoz;
    definirVoz(nova);
    if (nova) {
      // fala já no toque (o iPhone só libera a voz a partir de um toque)
      ant.current = { i, rev: e.revelados, resp: e.resposta, voz: true };
      falar(falaAtual());
    }
    setComVoz(nova);
  }

  function avancar() {
    if (!comecou.current) {
      comecou.current = true;
      som.rec();
    }
    if (fim) return;
    if (tela.tipo === 'lista' && (e.revelados ?? 1) < tela.itens.length) {
      som.revelar();
      setE({ ...e, revelados: (e.revelados ?? 1) + 1 });
      return;
    }
    if (travada) return;
    som.passar();
    setI((x) => x + 1);
  }
  function voltar() {
    if (i === 0) return;
    som.passar();
    setI((x) => x - 1);
  }

  if (lista) {
    return (
      <main className="pagina">
        <header className="topo">
          <button className="link-botao" onClick={() => setLista(false)}>← Voltar às telas</button>
          <Link href="/lab/" className="pequeno">Mapa</Link>
        </header>
        <h1 className="titulo" style={{ fontSize: 26 }}>{aula.titulo}</h1>
        {telas.map((t, k) => (
          <section key={k} className="cartao" style={{ padding: 18 }}>
            <TelaView tela={t} e={{}} set={() => undefined} estatico rotuloParte={`parte ${parteDe(k)} de ${totalPartes}`} />
          </section>
        ))}
      </main>
    );
  }

  return (
    <main
      className="player"
      onTouchStart={(ev) => (toque.current = ev.touches[0].clientX)}
      onTouchEnd={(ev) => {
        if (toque.current === null) return;
        const dx = ev.changedTouches[0].clientX - toque.current;
        toque.current = null;
        if (dx < -60) avancar();
        else if (dx > 60) voltar();
      }}
    >
      {totalPartes > 1 ? (
        <div className="segmentos" aria-hidden="true">
          {inicios.map((ini, p) => {
            const fimP = inicios[p + 1] ?? telas.length;
            const frac = Math.max(0, Math.min(1, (i - ini + (i >= ini ? 1 : 0)) / (fimP - ini)));
            return (
              <i key={p} className={i >= fimP ? 'cheio' : ''}>
                {i >= ini && i < fimP && <b style={{ position: 'absolute', inset: 0, background: 'var(--ambar)', transform: `scaleX(${frac})`, transformOrigin: 'left', transition: 'transform .3s' }} />}
              </i>
            );
          })}
        </div>
      ) : (
        <div className="segmentos" aria-hidden="true">
          {telas.map((_, k) => (
            <i key={k} className={k < i ? 'cheio' : k === i ? 'atual' : ''} />
          ))}
        </div>
      )}
      <header className="player-topo">
        <Link href="/lab/" aria-label="Fechar aula e voltar ao mapa" className="player-icone">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </Link>
        <span className="mono pequeno muted">{codigoAula(aula)}{totalPartes > 1 && !fim ? ` · parte ${parteDe(i)} de ${totalPartes}` : ` · ${aula.titulo}`}</span>
        {vozOk && (
          <button className="player-icone" aria-label={comVoz ? 'Parar leitura em voz alta' : 'Ler a tela em voz alta'} aria-pressed={comVoz} onClick={alternarVoz}>
            <IconeVoz ligada={comVoz} />
          </button>
        )}
        <button
          className="player-icone"
          aria-label={comSom ? 'Desligar sons' : 'Ligar sons'}
          aria-pressed={comSom}
          onClick={() => {
            definirSom(!comSom);
            setComSom(!comSom);
          }}
        >
          <IconeSom ligado={comSom} />
        </button>
      </header>

      <section className="player-palco" key={i}>
        {fim ? (
          <div className="tela-centro">
            <div className="sinal-final" aria-hidden="true"><i /><i /><i /></div>
            <span className="rec">transmissão concluída</span>
            <h1 className="tela-titulo">{aula.titulo}</h1>
            <p className="tela-apoio">Aula marcada como concluída no teu mapa.</p>
            <div className="bloco" style={{ width: '100%', marginTop: 12 }}>
              {proxima ? (
                <Link className="botao" href={`/lab/aula/${proxima.id}/`}>Próxima aula: {proxima.titulo}</Link>
              ) : missao ? (
                <Link className="botao" href={`/lab/missao/${missao.id}/`}>● Ir para a missão</Link>
              ) : null}
              <button className="botao botao-sec" onClick={() => { parar(); setLista(true); }}>Ver a aula inteira em lista</button>
              <Link className="link-botao" href="/lab/" style={{ textAlign: 'center' }}>Voltar ao mapa</Link>
            </div>
          </div>
        ) : (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
            {retomou !== null && i === retomou && (
              <p className="tela-dica" style={{ marginTop: 8 }}>
                Retomando de onde tu parou.{' '}
                <button className="link-botao" style={{ padding: 0, minHeight: 0, fontSize: 13 }} onClick={() => { setRetomou(null); setI(0); }}>
                  Começar do início
                </button>
              </p>
            )}
            <TelaView tela={tela} e={e} set={setE} rotuloParte={`parte ${parteDe(i)} de ${totalPartes}`} />
          </div>
        )}
      </section>

      {!fim && (
        <footer className="player-rodape">
          <button className="player-voltar" onClick={voltar} disabled={i === 0} aria-label="Tela anterior">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button className="botao" onClick={avancar} disabled={travada && tela.tipo !== 'lista'}>
            {travada && tela.tipo !== 'lista' ? 'Responde pra continuar' : tela.tipo === 'lista' && (e.revelados ?? 1) < tela.itens.length ? 'Revelar' : 'Continuar'}
          </button>
        </footer>
      )}
      {!fim && (
        <button className="link-botao player-lista" onClick={() => { parar(); setLista(true); }}>Ver em lista</button>
      )}
    </main>
  );
}
