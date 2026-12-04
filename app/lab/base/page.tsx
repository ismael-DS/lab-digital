import { BaseLista } from '@/components/Mapa';
import { Rodape, Topo } from '@/components/ui';

export const metadata = { title: 'Base Comum · Lab Digital' };

export default function PaginaBase() {
  return (
    <main className="pagina">
      <Topo voltar={{ href: '/lab/', texto: 'Mapa' }} />
      <section className="bloco" style={{ gap: 8 }}>
        <h1 className="titulo">Base Comum</h1>
        <p className="sub pequeno">Linha política, segurança, como o Instagram funciona e de onde vem a pauta.</p>
      </section>
      <section className="cartao">
        <BaseLista />
      </section>
      <Rodape />
    </main>
  );
}
