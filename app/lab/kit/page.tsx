import { Rodape, Topo } from '@/components/ui';
import { PERFIL_ARROBA, PERFIL_NOME } from '@/lib/config';

export const metadata = { title: 'Kit de bolso · Lab Digital' };

const MARCADORES = [
  ['💡 PAUTA', 'Proposta de pauta e formato (vídeo ou carrossel)'],
  ['📝 ROTEIRO', 'Roteiro do vídeo ou texto do carrossel'],
  ['🔍 CHECAGEM', 'A checagem aprova ou pede ajuste'],
  ['📦 PRONTO', 'Peça finalizada'],
  ['📲 NO AR', 'Link do post publicado em collab'],
];

const ETIQUETAS = [
  ['📡', 'Acabou de chegar no grupo'],
  ['✍️🌱', 'Base aprovada, na trilha (o emoji muda conforme a trilha)'],
  ['✍️🔥', 'Missão do nível 1 aprovada'],
  ['✍️⭐', 'Missão do nível 2 aprovada'],
  ['✍️✅', 'Trilha concluída'],
  ['🐜', 'FullStack: as três trilhas concluídas'],
];

export default function Kit() {
  return (
    <main className="pagina">
      <Topo voltar={{ href: '/lab/', texto: 'Mapa' }} />
      <section className="bloco" style={{ gap: 8 }}>
        <h1 className="titulo">Kit de bolso</h1>
        <p className="sub pequeno">Para consultar na hora de produzir.</p>
      </section>

      <section className="bloco">
        <h2 className="rotulo">Marcadores do fluxo</h2>
        <p className="pequeno muted" style={{ margin: 0 }}>Toda mensagem de produção no grupo começa com o marcador da etapa.</p>
        <table className="tabela-kit">
          <tbody>
            {MARCADORES.map(([k, v]) => (
              <tr key={k}>
                <td>{k}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="bloco">
        <h2 className="rotulo">Etiquetas do grupo</h2>
        <p className="pequeno muted" style={{ margin: 0 }}>
          Trilhas: ✍️ Roteiro · 🎬 Vídeo · 🎨 Design. Quem faz mais de uma soma os emojis (ex.: ✍️⭐🎬🔥).
        </p>
        <table className="tabela-kit">
          <tbody>
            {ETIQUETAS.map(([k, v]) => (
              <tr key={k}>
                <td>{k}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="bloco">
        <h2 className="rotulo">Collab</h2>
        <ul className="lista pequeno">
          <li className="item">Publique no seu perfil, que precisa estar público.</li>
          <li className="item">Convide {PERFIL_NOME} ({PERFIL_ARROBA}) como colaborador.</li>
          <li className="item">A checagem responde em até 24h.</li>
        </ul>
      </section>

      <Rodape />
    </main>
  );
}
