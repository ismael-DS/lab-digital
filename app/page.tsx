import Link from 'next/link';
import FormularioEntrada from '@/components/FormularioEntrada';
import { MarcaVisor } from '@/components/ui';

export default function Entrada() {
  return (
    <main className="pagina">
      <header className="topo">
        <MarcaVisor />
        <span className="pequeno muted">um produto Web RevoLuta</span>
      </header>

      <section className="bloco" style={{ gap: 14 }}>
        <span className="rec">entrada aberta · comece quando quiser</span>
        <h1 className="titulo" style={{ fontSize: 32 }}>Aprenda a produzir conteúdo de esquerda só com o celular.</h1>
        <p className="sub">Vídeo curto e carrossel para o Instagram. Sem gastar nada, no seu ritmo, produzindo de verdade com quem já está na luta.</p>
      </section>

      <section className="bloco">
        <h2 className="rotulo">Para entrar</h2>
        <FormularioEntrada />
        <Link href="/lab/" className="pequeno" style={{ textAlign: 'center', padding: 12 }}>
          Já faço parte · ir para o Lab
        </Link>
      </section>

      <p className="pequeno muted" style={{ textAlign: 'center', marginTop: 'auto' }}>Lab Digital · um produto Web RevoLuta</p>
    </main>
  );
}
