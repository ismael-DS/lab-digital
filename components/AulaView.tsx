'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { NIVEIS, aulasDe, codigoAula, missaoDe, trilhaPorId, type Aula } from '@/lib/curriculo';
import { comItem, registrarVisita, semItem, useProgresso } from '@/lib/progresso';
import { Topo, Visor } from './ui';

function CopiarPrompt({ texto }: { texto: string }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="bloco" style={{ gap: 8 }}>
      <div className="prompt">{texto}</div>
      <button
        className="botao botao-sec"
        style={{ minHeight: 44, fontSize: 14 }}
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
        {ok ? 'Copiado' : 'Copiar prompt'}
      </button>
    </div>
  );
}

export default function AulaView({ aula }: { aula: Aula }) {
  const [p, set] = useProgresso();
  useEffect(() => {
    registrarVisita(aula.id);
  }, [aula.id]);

  const t = trilhaPorId(aula.trilha);
  const irmas = aulasDe(aula.trilha, aula.nivel);
  const pos = irmas.findIndex((x) => x.id === aula.id);
  const proxima = irmas[pos + 1];
  const missao = missaoDe(aula.trilha, aula.nivel);
  const feita = p?.aulas.includes(aula.id) ?? false;
  const c = aula.conteudo;
  const contexto = `${t.nome}${aula.nivel > 0 ? ` · nível ${aula.nivel} · ${NIVEIS[aula.nivel as 1 | 2 | 3]}` : ''}`;

  return (
    <main className="pagina">
      <Topo voltar={{ href: aula.trilha === 'base' && !p?.baseFeita ? '/lab/' : '/lab/', texto: 'Mapa' }} />

      <section className="bloco" style={{ gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }} className="mono pequeno">
          <span style={{ color: 'var(--ambar)' }}>{contexto}</span>
          <span className="muted">
            {codigoAula(aula)} · {pos + 1}/{irmas.length}
          </span>
        </div>
        <div className="progresso-barra">
          <div style={{ width: `${((pos + 1) / irmas.length) * 100}%` }} />
        </div>
        <h1 className="titulo" style={{ fontSize: 26 }}>{aula.titulo}</h1>
      </section>

      {c?.videoYoutubeId && (
        <div className="video-9-16 visor">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${c.videoYoutubeId}?rel=0&playsinline=1`}
            title={`Vídeo da aula ${aula.titulo}`}
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      {c?.apenasVideo ? null : c ? (
        <>
          <section className="aula-bloco" style={{ borderLeft: '2px solid var(--ferrugem)', paddingLeft: 12 }}>
            <span className="num" style={{ color: 'var(--ferrugem-texto)' }}>01 · gancho</span>
            <p style={{ margin: 0 }}>{c.gancho}</p>
          </section>
          <section className="aula-bloco">
            <span className="num">02 · passo a passo</span>
            <ol className="passos">
              {c.passos.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ol>
          </section>
          <section className="aula-bloco">
            <span className="num">03 · certo × errado</span>
            <div className="lado-a-lado">
              <div className="lado lado-nao">
                <span className="mono">não</span>
                {c.errado}
              </div>
              <div className="lado lado-sim">
                <span className="mono">sim</span>
                {c.certo}
              </div>
            </div>
          </section>
          <section className="aula-bloco">
            <span className="num">04 · ferramenta</span>
            {c.ferramenta.url?.startsWith('/') ? (
              <Link href={c.ferramenta.url} className="cartao" style={{ textDecoration: 'none', color: 'var(--terra)' }}>
                {c.ferramenta.nome} →
              </Link>
            ) : c.ferramenta.url ? (
              <a href={c.ferramenta.url} target="_blank" rel="noopener noreferrer" className="cartao" style={{ textDecoration: 'none', color: 'var(--terra)' }}>
                {c.ferramenta.nome} ↗
              </a>
            ) : (
              <p style={{ margin: 0 }}>{c.ferramenta.nome}</p>
            )}
            {c.ferramenta.prompt && <CopiarPrompt texto={c.ferramenta.prompt} />}
          </section>
          {c.treino && (
            <section className="aula-bloco" style={{ border: '1px dashed rgba(232,154,44,.5)', borderRadius: 10, padding: 12 }}>
              <span className="num">05 · treino</span>
              <p style={{ margin: 0 }}>{c.treino}</p>
            </section>
          )}
        </>
      ) : (
        <section className="em-producao">
          <p style={{ margin: '0 0 8px', color: 'var(--terra)' }}>{aula.resumo}</p>
          O conteúdo completo desta aula está em produção. Enquanto isso, puxe o assunto no grupo ou na Roda de Produção.
        </section>
      )}

      <section className="bloco" style={{ gap: 10 }}>
        <button
          className={feita ? 'botao botao-sec' : 'botao'}
          onClick={() => set((x) => ({ ...x, aulas: feita ? semItem(x.aulas, aula.id) : comItem(x.aulas, aula.id) }))}
          aria-pressed={feita}
        >
          {feita ? '✓ Aula concluída (desmarcar)' : 'Marcar como concluída'}
        </button>
        {proxima ? (
          <Link className="botao botao-sec" href={`/lab/aula/${proxima.id}/`}>
            Próxima: {proxima.titulo}
          </Link>
        ) : missao ? (
          <Link className="botao botao-sec visor" href={`/lab/missao/${missao.id}/`} style={{ color: 'var(--ferrugem-texto)' }}>
            <Visor size={8} />● Ir para a missão
          </Link>
        ) : null}
      </section>
    </main>
  );
}
