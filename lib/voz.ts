// Leitura em voz alta com a voz do próprio aparelho (Web Speech API).
// Grátis, sem conta e sem servidor. A qualidade depende do celular,
// então escolhemos a voz mais natural disponível em português.
import type { Tela } from './curriculo';

const CHAVE = 'lab-digital-voz';

export function temVoz() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

export function vozLigada() {
  try {
    return localStorage.getItem(CHAVE) === '1';
  } catch {
    return false;
  }
}

export function definirVoz(ligada: boolean) {
  try {
    localStorage.setItem(CHAVE, ligada ? '1' : '0');
  } catch {
    // sem armazenamento
  }
  if (!ligada) parar();
}

// Quanto maior a nota, mais natural costuma ser a voz.
function nota(v: SpeechSynthesisVoice) {
  const nome = v.name.toLowerCase();
  const lang = v.lang.toLowerCase().replace('_', '-');
  let n = 0;
  if (lang === 'pt-br') n += 10;
  else if (lang.startsWith('pt')) n += 4;
  else return -1;
  if (/natural|neural|online/.test(nome)) n += 8; // vozes neurais (Edge, Windows)
  if (/premium|enhanced|aprimorad|melhorad/.test(nome)) n += 6; // vozes melhoradas (iPhone, Mac)
  if (/google/.test(nome)) n += 5; // voz do Google (Android, Chrome)
  if (/francisca|thalita|antonio|luciana|felipe/.test(nome)) n += 2;
  if (/compact|espeak/.test(nome)) n -= 6;
  return n;
}

let escolhida: SpeechSynthesisVoice | null = null;

function melhorVoz() {
  if (escolhida) return escolhida;
  const vozes = window.speechSynthesis.getVoices();
  let melhor: SpeechSynthesisVoice | null = null;
  let max = -1;
  for (const v of vozes) {
    const n = nota(v);
    if (n > max) {
      max = n;
      melhor = v;
    }
  }
  if (vozes.length) escolhida = melhor;
  return melhor;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    escolhida = null;
  };
}

// Ajusta o texto escrito para soar natural falado.
export function paraFala(t: string) {
  return t
    .replace(/\*/g, '')
    .replace(/R\$\s?([\d.,]+)\s?(tri|trilhão|trilhões|bi|bilhão|bilhões|mi|milhão|milhões)\b/gi, (_, n, u) => {
      const un = u.toLowerCase();
      const mapa: Record<string, string> = { tri: 'trilhões', bi: 'bilhões', mi: 'milhões' };
      return `${n} ${mapa[un] ?? un} de reais`;
    })
    .replace(/R\$\s?([\d.,]+)/g, '$1 reais')
    .replace(/(\d)\s?%/g, '$1 por cento')
    .replace(/\b6x1\b/gi, 'seis por um')
    .replace(/(\d{4})\s?[–-]\s?(\d{4})/g, '$1 a $2')
    .replace(/\bUP\b/g, 'U P')
    .replace(/\bBC\b/g, 'Banco Central')
    .replace(/\bLGBT\b/g, 'L G B T')
    .replace(/\bPLP\b/g, 'P L P')
    .replace(/\bvs\.?\b/gi, 'contra')
    .replace(/["“”]/g, '')
    .replace(/[●→←·]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function falar(texto: string) {
  if (!temVoz() || !texto) return;
  const s = window.speechSynthesis;
  s.cancel();
  const u = new SpeechSynthesisUtterance(paraFala(texto));
  const v = melhorVoz();
  if (v) {
    u.voice = v;
    u.lang = v.lang;
  } else {
    u.lang = 'pt-BR';
  }
  u.rate = 1.05;
  u.pitch = 1;
  s.speak(u);
}

export function parar() {
  if (temVoz()) window.speechSynthesis.cancel();
}

const ponto = (t: string) => (/[.!?:]["”]?$/.test(t.trim()) ? t : `${t}.`);

// O que se fala quando a tela abre.
export function falaDaTela(tela: Tela, rotuloParte = '') {
  switch (tela.tipo) {
    case 'capitulo':
      return [rotuloParte && ponto(rotuloParte), ponto(tela.titulo), tela.texto].filter(Boolean).join(' ');
    case 'abertura':
      return [ponto(tela.titulo), tela.texto].filter(Boolean).join(' ');
    case 'frase':
      return [ponto(tela.texto), tela.apoio].filter(Boolean).join(' ');
    case 'lista':
      return `${ponto(tela.titulo)} ${ponto(tela.itens[0])}`;
    case 'escolha':
      return `${tela.pergunta} ${tela.opcoes.map((o, k) => `Opção ${k + 1}: ${ponto(o.texto)}`).join(' ')}`;
    case 'certoerrado':
      return `Certo ou errado? ${ponto(tela.afirmacao)}`;
    case 'teste':
      return `${ponto(tela.titulo)} ${tela.perguntas.map(ponto).join(' ')}`;
    case 'treino':
      return `Treino. ${tela.texto}`;
    default:
      return '';
  }
}
