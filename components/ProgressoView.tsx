'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { gerarLink, importar, lerLink, useProgresso, type Progresso } from '@/lib/progresso';
import { Topo } from './ui';

export default function ProgressoView() {
  const [p] = useProgresso();
  const [recebido, setRecebido] = useState<Partial<Progresso> | null>(null);
  const [importado, setImportado] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [colado, setColado] = useState('');
  const [erroColado, setErroColado] = useState('');

  useEffect(() => {
    setRecebido(lerLink(window.location.hash));
  }, []);

  if (!p) return <main className="pagina" aria-busy="true" />;

  if (recebido) {
    return (
      <main className="pagina">
        <Topo voltar={{ href: '/lab/', texto: 'Mapa' }} />
        <section className="bloco" style={{ gap: 10 }}>
          <span className="rec">sinal recebido</span>
          <h1 className="titulo">Progresso encontrado</h1>
          <p className="sub">
            {recebido.aulas?.length ?? 0} aulas concluídas e {recebido.aprovadas?.length ?? 0} missões aprovadas
            {recebido.baseFeita ? ', com a Base Comum feita' : ''}.
          </p>
        </section>
        {importado ? (
          <section className="cartao">
            <p style={{ margin: 0 }}>Pronto. Seu progresso está neste aparelho.</p>
            <Link className="botao" href="/lab/">Ir para o mapa</Link>
          </section>
        ) : (
          <button
            className="botao"
            onClick={() => {
              importar(recebido);
              setImportado(true);
              history.replaceState(null, '', window.location.pathname);
            }}
          >
            Trazer para este aparelho
          </button>
        )}
        <p className="pequeno muted">Se este aparelho já tinha progresso, nada se perde: os dois são somados.</p>
      </main>
    );
  }

  const link = gerarLink(p);
  const textoZap = `Meu progresso no Lab Digital (abra este link para continuar de onde parei): ${link}`;

  function abrirColado() {
    const dados = lerLink(colado);
    if (!dados) {
      setErroColado('Esse link não parece um link de progresso do Lab. Confira se copiou ele inteiro.');
      return;
    }
    setErroColado('');
    setRecebido(dados);
  }

  return (
    <main className="pagina">
      <Topo voltar={{ href: '/lab/', texto: 'Mapa' }} />
      <section className="bloco" style={{ gap: 8 }}>
        <h1 className="titulo">Meu progresso</h1>
        <p className="sub pequeno">
          {p.aulas.length} aulas concluídas · {p.aprovadas.length} missões aprovadas. O progresso fica salvo neste aparelho. Para
          continuar em outro, guarde o seu link.
        </p>
      </section>

      <section className="cartao">
        <span className="mono pequeno" style={{ color: 'var(--ambar)' }}>salvar</span>
        <a className="botao" href={`https://wa.me/?text=${encodeURIComponent(textoZap)}`} target="_blank" rel="noopener noreferrer">
          Mandar o link para mim no WhatsApp
        </a>
        <button
          className="botao botao-sec"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(link);
              setCopiado(true);
              setTimeout(() => setCopiado(false), 2000);
            } catch {
              setCopiado(false);
            }
          }}
        >
          {copiado ? 'Link copiado' : 'Copiar o link'}
        </button>
        <p className="pequeno muted" style={{ margin: 0 }}>
          No WhatsApp, mande para você mesmo. O link guarda só quais aulas e missões você fez, nenhum dado pessoal. Salve de novo
          sempre que avançar.
        </p>
      </section>

      <section className="cartao">
        <span className="mono pequeno" style={{ color: 'var(--ambar)' }}>abrir</span>
        <p className="pequeno" style={{ margin: 0 }}>Tem um link de outro aparelho? Abra o link direto, ou cole aqui:</p>
        <div className="campo">
          <label htmlFor="colar" className="escondido">Link de progresso</label>
          <input id="colar" type="text" value={colado} onChange={(e) => setColado(e.target.value)} placeholder="Cole o link de progresso" />
        </div>
        {erroColado && <p className="erro">{erroColado}</p>}
        <button className="botao botao-sec" onClick={abrirColado}>Abrir progresso</button>
      </section>
    </main>
  );
}
