'use client';

import Link from 'next/link';
import { useState } from 'react';
import { NIVEIS, trilhaPorId, type Missao } from '@/lib/curriculo';
import { GRUPO_URL, PERFIL_ARROBA, PERFIL_NOME } from '@/lib/config';
import { comItem, semItem, useProgresso } from '@/lib/progresso';
import { IconeZap, Topo } from './ui';

const NOME_CARD = { fosco: 'fosco', metal: 'metálico', holo: 'holográfico' } as const;

export default function MissaoView({ m }: { m: Missao }) {
  const [p, set] = useProgresso();
  const [marcados, setMarcados] = useState<number[]>([]);
  const t = trilhaPorId(m.trilha);
  const aprovada = p?.aprovadas.includes(m.id) ?? false;
  const tudo = marcados.length === m.checklist.length;
  const contexto = `${t.nome}${m.nivel > 0 ? ` · nível ${m.nivel} · ${NIVEIS[m.nivel as 1 | 2 | 3]}` : ''}`;

  return (
    <main className="pagina">
      <Topo voltar={{ href: '/lab/', texto: 'Mapa' }} />

      <section className="bloco" style={{ gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
          <span className="rec">missão</span>
          <span className="mono pequeno muted">{contexto}</span>
        </div>
        <h1 className="titulo" style={{ fontSize: 26 }}>{m.titulo}</h1>
      </section>

      <section className="aula-bloco">
        <span className="num">o que entregar</span>
        <p style={{ margin: 0 }}>{m.entrega}</p>
      </section>

      <section className="aula-bloco">
        <span className="num">critérios · confira antes de enviar</span>
        <ul className="lista">
          {m.checklist.map((c, i) => {
            const on = marcados.includes(i);
            return (
              <li key={i}>
                <label className="item" style={{ cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => setMarcados((x) => (on ? x.filter((y) => y !== i) : [...x, i]))}
                    style={{ width: 22, height: 22, accentColor: '#E89A2C', flexShrink: 0 }}
                  />
                  <span className="t">{c}</span>
                </label>
              </li>
            );
          })}
        </ul>
        {tudo && <p className="pequeno" style={{ margin: 0, color: 'var(--ambar)' }}>Tudo certo. Pode enviar.</p>}
      </section>

      <section className="aula-bloco">
        <span className="num">como enviar</span>
        {m.trilha === 'base' || m.trilha === 'alcance' ? (
          <p style={{ margin: 0 }}>
            Poste no grupo do Lab{m.trilha === 'base' ? ' começando a mensagem com 💡 PAUTA' : ''}. A checagem responde em até 24h.
          </p>
        ) : (
          <ol className="passos">
            <li>Siga o fluxo no grupo: 💡 PAUTA → 📝 ROTEIRO → 🔍 CHECAGEM → 📦 PRONTO.</li>
            <li>Com a peça aprovada na checagem, publique no seu perfil e convide {PERFIL_NOME} ({PERFIL_ARROBA}) para collab. Seu perfil precisa estar público.</li>
            <li>Mande o link no grupo com 📲 NO AR. A resposta chega em até 24h.</li>
          </ol>
        )}
        <a className="botao botao-sec" href={GRUPO_URL} target="_blank" rel="noopener noreferrer">
          <IconeZap /> Abrir o grupo
        </a>
      </section>

      <section className="cartao">
        <span className="num mono pequeno" style={{ color: 'var(--ambar)' }}>quando for aprovada</span>
        <p style={{ margin: 0 }}>
          {m.etiqueta ? <>Troque sua etiqueta no grupo para <strong>{m.etiqueta}</strong>. </> : 'Ela entra no seu histórico do Lab. '}
          {m.card ? <>E libere aqui o seu card {NOME_CARD[m.card]}.</> : null}
        </p>
        <button
          className={aprovada ? 'botao botao-sec' : 'botao'}
          onClick={() =>
            set((x) => ({
              ...x,
              aprovadas: aprovada ? semItem(x.aprovadas, m.id) : comItem(x.aprovadas, m.id),
              baseFeita: m.trilha === 'base' && !aprovada ? true : x.baseFeita,
            }))
          }
          aria-pressed={aprovada}
        >
          {aprovada ? '✓ Missão aprovada (desmarcar)' : 'Minha missão foi aprovada'}
        </button>
        {aprovada && m.card && (
          <Link className="botao botao-sec" href="/lab/album/">
            Ver meu card no álbum
          </Link>
        )}
      </section>
    </main>
  );
}
