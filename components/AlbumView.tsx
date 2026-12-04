'use client';

import { useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { trilhaPorId } from '@/lib/curriculo';
import { useProgresso } from '@/lib/progresso';
import CardInterativo, { Frente, type Tier } from './Card';
import { IconeTrilha, Rodape, Topo } from './ui';

type Slot = { chave: string; trilha: 'roteiro' | 'video' | 'design' | 'fullstack'; tier: Tier; missao?: string; titulo: string };

const SLOTS: Slot[] = (['roteiro', 'video', 'design'] as const).flatMap((t) =>
  ([['fosco', 1], ['metal', 2], ['holo', 3]] as const).map(([tier, n]) => ({
    chave: `${t}-${tier}`,
    trilha: t,
    tier,
    missao: `m-${t[0]}${n}`,
    titulo: `${trilhaPorId(t).nome} · nível ${n}`,
  })),
);
const LENDARIO: Slot = { chave: 'fullstack', trilha: 'fullstack', tier: 'lenda', titulo: 'FullStack · lendário' };

const hoje = () => {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
};

function ArteStory({ slot, nome, refArte }: { slot: Slot; nome: string; refArte: React.RefObject<HTMLDivElement | null> }) {
  const slogan = slot.tier === 'lenda' ? 'Ousar lutar, ousar vencer' : trilhaPorId(slot.trilha as 'roteiro').palavraDeOrdem;
  return (
    <div style={{ position: 'fixed', left: -10000, top: 0 }} aria-hidden="true">
      <div ref={refArte} style={{ width: 540, height: 960, background: '#0E0A08', color: '#F3E7D8', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '56px 40px', boxSizing: 'border-box', fontFamily: 'var(--font-texto)' }}>
        <div style={{ position: 'absolute', width: 700, height: 160, top: -60, right: -330, transform: 'rotate(38deg)', background: '#B83A1B' }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: '#EE7A57', letterSpacing: 2, alignSelf: 'flex-start' }}>● CONCLUÍDO</span>
        <div style={{ marginTop: 40, width: 250 * 1.4, height: 360 * 1.4, position: 'relative' }}>
          <div style={{ width: 250, height: 360, position: 'absolute', left: 0, top: 0, transform: 'scale(1.4)', transformOrigin: 'top left' }}>
            <Frente trilha={slot.trilha} tier={slot.tier} rx={-6} ry={8} />
          </div>
        </div>
        <span style={{ marginTop: 40, fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: 2, opacity: 0.6 }}>TRANSMITIDO POR</span>
        <span style={{ fontFamily: 'var(--font-titulo)', fontSize: 30, fontWeight: 700, marginTop: 4 }}>{nome || 'Formiga do Lab'}</span>
        <span style={{ marginTop: 12, fontFamily: 'var(--font-titulo)', fontSize: 18, fontWeight: 700, color: slot.tier === 'lenda' ? '#FFD35C' : '#E89A2C', textTransform: 'uppercase', letterSpacing: 1 }}>{slogan}</span>
        <span style={{ marginTop: 'auto', fontSize: 13, color: '#BFB2A3' }}>Lab Digital · um produto Web RevoLuta</span>
      </div>
    </div>
  );
}

export default function AlbumView() {
  const [p] = useProgresso();
  const [aberto, setAberto] = useState<Slot | null>(null);
  const [nome, setNome] = useState('');
  const [gerando, setGerando] = useState(false);
  const [aviso, setAviso] = useState('');
  const refArte = useRef<HTMLDivElement>(null);
  const refCard = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (aberto) refCard.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [aberto]);

  if (!p) return <main className="pagina" aria-busy="true" />;

  const ganhou = (s: Slot) => (s.missao ? p.aprovadas.includes(s.missao) : ['m-r3', 'm-v3', 'm-d3'].every((m) => p.aprovadas.includes(m)));
  const total = [...SLOTS, LENDARIO].filter(ganhou).length;
  const dias = p.inicio ? Math.max(1, Math.round((Date.now() - new Date(p.inicio).getTime()) / 86400000)) : undefined;

  async function salvarImagem() {
    if (!refArte.current || !aberto) return;
    setGerando(true);
    setAviso('');
    try {
      const url = await toPng(refArte.current, { pixelRatio: 2, cacheBust: true });
      const nomeArquivo = `lab-digital-${aberto.chave}.png`;
      const blob = await (await fetch(url)).blob();
      const arquivo = new File([blob], nomeArquivo, { type: 'image/png' });
      const nav = navigator as Navigator & { canShare?: (d: { files: File[] }) => boolean };
      if (nav.canShare && nav.canShare({ files: [arquivo] })) {
        await navigator.share({ files: [arquivo], title: 'Lab Digital' });
      } else {
        const a = document.createElement('a');
        a.href = url;
        a.download = nomeArquivo;
        a.click();
      }
      setAviso(`Imagem pronta. No story, marque o perfil do Afropin.`);
    } catch {
      setAviso('Não deu para gerar a imagem neste navegador. Tente tirar um print do card.');
    }
    setGerando(false);
  }

  const SlotBotao = ({ s, lendario }: { s: Slot; lendario?: boolean }) => {
    const ok = ganhou(s);
    return (
      <button
        className={`slot${ok ? ' ganho' : ''}${lendario ? ' lendario' : ''}`}
        onClick={() => ok && setAberto(s)}
        aria-label={ok ? `Ver card ${s.titulo}` : `${s.titulo}, ainda não conquistado`}
        aria-disabled={!ok}
      >
        {s.trilha === 'fullstack' ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={ok ? '#FFD35C' : '#5A4A3D'} strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2.5l2.8 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.2l-6.1 3.6 1.6-6.8-5.2-4.6 6.9-.6z" />
          </svg>
        ) : (
          <IconeTrilha id={s.trilha} size={20} cor={ok ? '#E89A2C' : '#5A4A3D'} />
        )}
        <span>{s.titulo}</span>
        <span className="mono" style={{ fontSize: 10 }}>{ok ? 'ver card' : 'bloqueado'}</span>
      </button>
    );
  };

  return (
    <main className="pagina">
      <Topo voltar={{ href: '/lab/', texto: 'Mapa' }} />
      <section className="bloco" style={{ gap: 8 }}>
        <h1 className="titulo">Seu álbum</h1>
        <p className="sub pequeno">
          {total}/10 cards. Cada missão de trilha aprovada libera um card. Quem completa as três trilhas ganha o lendário.
        </p>
      </section>

      <section className="album">
        {SLOTS.map((s) => (
          <SlotBotao key={s.chave} s={s} />
        ))}
        <SlotBotao s={LENDARIO} lendario />
      </section>

      {aberto && (
        <section className="bloco" ref={refCard} style={{ scrollMarginTop: 16 }}>
          <h2 className="rotulo">{aberto.titulo}</h2>
          <CardInterativo trilha={aberto.trilha} tier={aberto.tier} nome={nome} data={hoje()} dias={aberto.tier === 'lenda' ? dias : undefined} />
          <div className="campo">
            <label htmlFor="nome-card">Seu nome no card (opcional)</label>
            <input id="nome-card" type="text" maxLength={28} value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Formiga do Lab" />
          </div>
          <p className="pequeno muted" style={{ margin: 0 }}>O nome fica só no seu celular. Nada é enviado.</p>
          <button className="botao" onClick={salvarImagem} disabled={gerando}>
            {gerando ? 'Gerando imagem…' : 'Salvar imagem para o story'}
          </button>
          {aviso && <p className="pequeno" style={{ margin: 0, color: 'var(--ambar)' }} role="status">{aviso}</p>}
          <ArteStory slot={aberto} nome={nome} refArte={refArte} />
        </section>
      )}

      <Rodape />
    </main>
  );
}
