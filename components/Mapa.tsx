'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AULAS, NIVEIS, aulaPorId, aulasDe, missaoDe, trilhaPorId, type TrilhaId } from '@/lib/curriculo';
import { useProgresso, type Progresso } from '@/lib/progresso';
import { Check, IconeMissao, IconeTrilha, Rodape, Seta, Sinal, Topo } from './ui';

export function ListaAulas({ trilha, nivel, p }: { trilha: TrilhaId; nivel: number; p: Progresso }) {
  const aulas = aulasDe(trilha, nivel);
  const missao = missaoDe(trilha, nivel);
  return (
    <ul className="lista">
      {aulas.map((a) => (
        <li key={a.id}>
          <Link className="item" href={`/lab/aula/${a.id}/`}>
            <Check feito={p.aulas.includes(a.id)} />
            <span className="t">{a.titulo}</span>
            {a.temVideo && <span className="meta">vídeo</span>}
          </Link>
        </li>
      ))}
      {missao && (
        <li>
          <Link className="item item-missao" href={`/lab/missao/${missao.id}/`} style={{ borderBottom: 'none' }}>
            {p.aprovadas.includes(missao.id) ? <Check feito /> : <IconeMissao />}
            <span className="t">Missão: {missao.titulo}</span>
          </Link>
        </li>
      )}
    </ul>
  );
}

function SalvarProgresso() {
  return (
    <section className="cartao">
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E89A2C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }}>
          <rect x="7" y="3" width="10" height="18" rx="2" />
          <path d="M11 17h2" />
        </svg>
        <span className="pequeno muted">Seu progresso fica salvo neste aparelho. Para continuar em outro, salve seu link.</span>
      </div>
      <Link className="botao botao-sec" href="/lab/progresso/" style={{ minHeight: 44, fontSize: 14 }}>
        Salvar ou abrir meu progresso
      </Link>
    </section>
  );
}

function TelaBase({ p, concluir }: { p: Progresso; concluir: () => void }) {
  const aulas = aulasDe('base');
  const feitas = aulas.filter((a) => p.aulas.includes(a.id)).length;
  return (
    <main className="pagina">
      <Topo />
      <section className="bloco" style={{ gap: 10 }}>
        <span className="rec">primeiro passo</span>
        <h1 className="titulo">Base Comum</h1>
        <p className="sub">Linha política, segurança, como o Instagram funciona e de onde vem a pauta. Ela é obrigatória para enviar missões e libera o mapa inteiro do Lab.</p>
        <div className="progresso-barra" aria-label={`${feitas} de ${aulas.length} aulas`}>
          <div style={{ width: `${(feitas / aulas.length) * 100}%` }} />
        </div>
        <span className="mono pequeno muted">{feitas}/{aulas.length} aulas</span>
      </section>
      <section className="cartao">
        <ListaAulas trilha="base" nivel={0} p={p} />
        <button className="botao" onClick={concluir}>
          Concluí a Base, abrir o mapa
        </button>
        <button className="link-botao" onClick={concluir}>
          Já fiz a Base Comum em outro aparelho
        </button>
      </section>
      <Link href="/lab/progresso/" className="pequeno">Tenho um link de progresso</Link>
      <Rodape />
    </main>
  );
}

function BlocoTrilha({ id, p, aberto, alternar }: { id: TrilhaId; p: Progresso; aberto: string | null; alternar: (k: string) => void }) {
  const t = trilhaPorId(id);
  const todas = AULAS.filter((a) => a.trilha === id);
  const feitas = todas.filter((a) => p.aulas.includes(a.id)).length;
  const niveis = id === 'alcance' ? [0] : [1, 2, 3];
  return (
    <article className="trilha">
      <div className="trilha-topo">
        <IconeTrilha id={id} />
        <div style={{ flex: 1 }}>
          <h3>{t.nome}</h3>
          <p className="pequeno muted" style={{ margin: '2px 0 0' }}>{t.descricao}</p>
        </div>
        <span className="mono" style={{ fontSize: 11, color: 'var(--ambar)', whiteSpace: 'nowrap' }}>{feitas}/{todas.length}</span>
      </div>
      {niveis.map((n) => {
        const chave = `${id}-${n}`;
        const isAberto = aberto === chave;
        const qtd = aulasDe(id, n).length;
        const missao = missaoDe(id, n);
        const aprovada = missao ? p.aprovadas.includes(missao.id) : false;
        return (
          <div key={chave}>
            <button className="nivel-botao" aria-expanded={isAberto} onClick={() => alternar(chave)}>
              {n > 0 ? <Sinal nivel={n} /> : <IconeTrilha id="alcance" size={16} />}
              <span style={{ flex: 1, fontSize: 14 }}>
                {n > 0 ? (
                  <>
                    <strong style={{ fontWeight: 500 }}>Nível {n}</strong> <span className="muted">· {NIVEIS[n as 1 | 2 | 3]}</span>
                  </>
                ) : (
                  <strong style={{ fontWeight: 500 }}>Aulas e missão</strong>
                )}
              </span>
              <span className="pequeno muted">{aprovada ? 'missão ✓' : `${qtd} aulas`}</span>
              <Seta aberta={isAberto} />
            </button>
            {isAberto && (
              <div className="nivel-corpo">
                <ListaAulas trilha={id} nivel={n} p={p} />
              </div>
            )}
          </div>
        );
      })}
    </article>
  );
}

function TelaMapa({ p }: { p: Progresso }) {
  const [filtro, setFiltro] = useState<'todas' | TrilhaId>('todas');
  const [aberto, setAberto] = useState<string | null>(null);
  const alternar = (k: string) => setAberto((x) => (x === k ? null : k));
  const recentes = p.recentes.map(aulaPorId).filter(Boolean);
  const trilhas: TrilhaId[] = ['roteiro', 'video', 'design'];
  return (
    <main className="pagina">
      <Topo />
      <section className="bloco" style={{ gap: 8 }}>
        <h1 className="titulo">Mapa do Lab</h1>
        <p className="sub pequeno">Faça as aulas na ordem que quiser. Você sobe de nível quando sua missão é aprovada no grupo.</p>
      </section>

      {recentes.length > 0 && (
        <section className="bloco" style={{ gap: 10 }}>
          <h2 className="rotulo">Suas aulas recentes</h2>
          {recentes.slice(0, 2).map((a) => {
            const t = trilhaPorId(a!.trilha);
            return (
              <Link key={a!.id} href={`/lab/aula/${a!.id}/`} className="cartao cartao-destaque" style={{ textDecoration: 'none', color: 'var(--terra)', flexDirection: 'row', alignItems: 'center' }}>
                <span style={{ flex: 1 }}>
                  <span className="rec" style={{ fontSize: 11 }}>{p.aulas.includes(a!.id) ? 'concluída' : 'em andamento'}</span>
                  <br />
                  <strong style={{ fontWeight: 500 }}>{a!.titulo}</strong>
                  <br />
                  <span className="pequeno muted">
                    {t.nome}
                    {a!.nivel > 0 ? ` · nível ${a!.nivel}` : ''}
                  </span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E89A2C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            );
          })}
        </section>
      )}

      <SalvarProgresso />

      <section className="bloco">
        <h2 className="rotulo">Alcance</h2>
        <BlocoTrilha id="alcance" p={p} aberto={aberto} alternar={alternar} />
      </section>

      <section className="bloco" style={{ gap: 14 }}>
        <h2 className="rotulo">Trilhas</h2>
        <div className="pilulas" role="group" aria-label="Filtrar por trilha">
          {(['todas', ...trilhas] as const).map((f) => (
            <button key={f} className="pilula" aria-pressed={filtro === f} onClick={() => setFiltro(f)}>
              {f === 'todas' ? 'Todas' : trilhaPorId(f).nome}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 12 }} className="muted">
          {[1, 2, 3].map((n) => (
            <span key={n} style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 6 }}>
              <Sinal nivel={n} /> nível {n}
            </span>
          ))}
        </div>
        {trilhas
          .filter((t) => filtro === 'todas' || filtro === t)
          .map((t) => (
            <BlocoTrilha key={t} id={t} p={p} aberto={aberto} alternar={alternar} />
          ))}
      </section>

      <section className="bloco">
        <Link href="/lab/album/" className="cartao" style={{ textDecoration: 'none', color: 'var(--terra)', flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E89A2C" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2.5l2.8 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.2l-6.1 3.6 1.6-6.8-5.2-4.6 6.9-.6z" />
          </svg>
          <span style={{ flex: 1 }}>
            <strong style={{ fontWeight: 500 }}>Seu álbum</strong>
            <br />
            <span className="pequeno muted">Os cards que você conquistou nas missões.</span>
          </span>
        </Link>
        <Link href="/lab/base/" className="pequeno">Rever a Base Comum</Link>
      </section>

      <Rodape />
    </main>
  );
}

export default function Mapa() {
  const [p, set] = useProgresso();
  if (!p) return <main className="pagina" aria-busy="true" />;
  if (!p.baseFeita) return <TelaBase p={p} concluir={() => set((x) => ({ ...x, entrou: true, baseFeita: true }))} />;
  return <TelaMapa p={p} />;
}

export function BaseLista() {
  const [p] = useProgresso();
  if (!p) return null;
  return <ListaAulas trilha="base" nivel={0} p={p} />;
}

