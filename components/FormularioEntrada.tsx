'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FORM_ENDPOINT } from '@/lib/config';
import { marcarEntrada } from '@/lib/progresso';

const FAIXAS = ['Até 17', '18 a 24', '25 a 34', '35 a 44', '45 ou mais'];
const TRILHAS = ['Roteiro', 'Vídeo', 'Design', 'Ainda não sei'];
const PRODUZ = ['Nunca', 'Às vezes', 'Com frequência'];
const HORAS = ['Até 2h', '2 a 5h', 'Mais de 5h'];

function Opcoes({ nome, opcoes, legenda }: { nome: string; opcoes: string[]; legenda: string }) {
  return (
    <fieldset className="campo" style={{ border: 'none', padding: 0, margin: 0 }}>
      <legend style={{ marginBottom: 6 }}>{legenda}</legend>
      <div className="opcoes">
        {opcoes.map((o) => (
          <label className="opcao" key={o}>
            <input type="radio" name={nome} value={o} required />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function FormularioEntrada() {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro('');
    const form = e.currentTarget;
    const dados = new FormData(form);
    if (dados.get('site')) return; // campo invisível: só robô preenche
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setEnviando(true);
    const corpo = new URLSearchParams();
    for (const [k, v] of dados.entries()) if (k !== 'site') corpo.append(k, String(v));
    corpo.append('enviado_em', new Date().toISOString());
    try {
      if (FORM_ENDPOINT) {
        await fetch(FORM_ENDPOINT, { method: 'POST', mode: 'no-cors', body: corpo });
      }
      marcarEntrada();
      router.push('/bem-vindo/');
    } catch {
      setEnviando(false);
      setErro('Não deu para enviar agora. Confira sua internet e tente de novo.');
    }
  }

  return (
    <form onSubmit={enviar} className="bloco" style={{ gap: 20 }} noValidate={false}>
      <div className="campo">
        <label htmlFor="nome">Como quer ser chamada ou chamado</label>
        <input id="nome" name="nome" type="text" autoComplete="nickname" required maxLength={60} placeholder="Nome, apelido ou nome social" />
      </div>
      <div className="campo">
        <label htmlFor="faixa">Faixa de idade</label>
        <select id="faixa" name="faixa_idade" required defaultValue="">
          <option value="" disabled>Escolha</option>
          {FAIXAS.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>
      <div className="campo">
        <label htmlFor="area">Área de atuação</label>
        <input id="area" name="area" type="text" required maxLength={80} placeholder="Estudante, professora, entregador…" />
      </div>
      <Opcoes nome="trilha_interesse" legenda="Qual trilha mais te interessa?" opcoes={TRILHAS} />
      <Opcoes nome="ja_produz" legenda="Você já produz conteúdo?" opcoes={PRODUZ} />
      <Opcoes nome="horas_semana" legenda="Quanto tempo por semana pode dedicar?" opcoes={HORAS} />
      <div className="escondido" aria-hidden="true">
        <label htmlFor="site">Não preencha</label>
        <input id="site" name="site" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent">
        <input type="checkbox" name="consentimento" value="sim" required />
        <span>
          Concordo que o Web RevoLuta guarde essas respostas só para organizar o Lab Digital e acompanhar a turma. Elas não são
          compartilhadas com ninguém fora da organização e podem ser apagadas a qualquer momento, é só pedir no grupo.
        </span>
      </label>
      {erro && <p className="erro" role="alert">{erro}</p>}
      <button className="botao" type="submit" disabled={enviando}>
        {enviando ? 'Enviando…' : 'Quero entrar no Lab'}
      </button>
    </form>
  );
}
