import Link from 'next/link';
import { MarcaVisor, IconeZap } from '@/components/ui';
import { GRUPO_URL } from '@/lib/config';

export default function BemVindo() {
  return (
    <main className="pagina">
      <header className="topo">
        <MarcaVisor />
        <span className="pequeno muted">um produto Web RevoLuta</span>
      </header>

      <section className="bloco" style={{ gap: 14 }}>
        <span className="rec">sinal recebido</span>
        <h1 className="titulo">Você está no Lab.</h1>
        <p className="sub">Agora são dois passos: entrar no grupo, onde a produção acontece, e começar pela Base Comum.</p>
      </section>

      <section className="bloco">
        <div className="cartao">
          <span className="mono pequeno" style={{ color: 'var(--ambar)' }}>01 · entre no grupo</span>
          <p style={{ margin: 0 }}>Quando entrar, coloque 📡 na sua etiqueta do grupo. É assim que a gente sabe que você acabou de chegar.</p>
          <a className="botao" href={GRUPO_URL} target="_blank" rel="noopener noreferrer">
            <IconeZap /> Entrar no grupo
          </a>
        </div>
        <div className="cartao">
          <span className="mono pequeno" style={{ color: 'var(--ambar)' }}>02 · comece a Base Comum</span>
          <p style={{ margin: 0 }}>São 5 aulas curtas e uma missão: propor uma pauta. Depois dela, todas as trilhas ficam abertas para você.</p>
          <Link className="botao botao-sec" href="/lab/">
            Começar o Lab
          </Link>
        </div>
      </section>

      <p className="pequeno muted" style={{ marginTop: 'auto' }}>
        Dica: salve este site na tela inicial do celular para voltar sempre. No navegador, toque em compartilhar ou no menu e escolha
        &quot;Adicionar à tela inicial&quot;.
      </p>
    </main>
  );
}
