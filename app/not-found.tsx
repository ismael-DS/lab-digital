import Link from 'next/link';

export default function NaoEncontrado() {
  return (
    <main className="pagina">
      <span className="rec">sem sinal</span>
      <h1 className="titulo">Essa página não existe.</h1>
      <Link className="botao" href="/lab/">Voltar ao mapa</Link>
    </main>
  );
}
