'use client';

import { useEffect, useRef, useState } from 'react';
import { trilhaPorId, type TrilhaId } from '@/lib/curriculo';

export type Tier = 'fosco' | 'metal' | 'holo' | 'lenda';
type CardTrilha = Extract<TrilhaId, 'roteiro' | 'video' | 'design'> | 'fullstack';

const RAINBOW = '#ff5f6d 0%,#ffc371 8%,#7cf2c4 16%,#6aa8ff 24%,#d28bff 32%,#ff5f6d 40%';
const GOLD = '#fff6c8 0%,#ffcf4d 7%,#b8860b 14%,#ffe38a 21%,#fff6c8 28%,#d9a520 35%,#fff6c8 42%';

const T = {
  fosco: { label: 'FOSCO', lvl: 'NÍVEL 1 · INICIANTE', bg: '#1A1410', edge: '#5A4A3D', accent: '#B8A48C', holo: 0, glare: 0.05, rays: 0.25, globe: 0.12, dark: [45, 12, 8], light: [120, 42, 30], rim: '#7A6040', scale: 1 },
  metal: { label: 'METÁLICO', lvl: 'NÍVEL 2 · EM PRODUÇÃO', bg: '#16110D', edge: '#E89A2C', accent: '#E89A2C', holo: 0, glare: 0.35, rays: 0.7, globe: 0.18, dark: [70, 8, 4], light: [232, 78, 52], rim: '#F2C24E', scale: 1 },
  holo: { label: 'HOLOGRÁFICO', lvl: 'NÍVEL 3 · DOMÍNIO', bg: '#0E0A08', edge: '#E89A2C', accent: '#E89A2C', holo: 0.42, glare: 0.3, rays: 1, globe: 0.22, dark: [75, 8, 4], light: [245, 92, 62], rim: '#F7CC5C', scale: 1 },
  lenda: { label: 'LENDÁRIO', lvl: 'TRANSMISSÃO COMPLETA', bg: '#3A0F06', edge: '#FFD35C', accent: '#FFD35C', holo: 0.45, glare: 0.45, rays: 1, globe: 0.55, dark: [85, 10, 4], light: [255, 105, 70], rim: '#FFD978', scale: 1.1 },
} as const;

const NUM: Record<string, string> = {
  'roteiro-fosco': '01', 'roteiro-metal': '02', 'roteiro-holo': '03',
  'video-fosco': '04', 'video-metal': '05', 'video-holo': '06',
  'design-fosco': '07', 'design-metal': '08', 'design-holo': '09',
};

const C = 60, R = 55, r = 22;
const P = Array.from({ length: 10 }, (_, i) => {
  const ang = -Math.PI / 2 + (i * Math.PI) / 5;
  const rad = i % 2 ? r : R;
  return [C + rad * Math.cos(ang), C + rad * Math.sin(ang), ang] as const;
});
const PTS = P.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
const FACETAS = Array.from({ length: 5 }).flatMap((_, i) => {
  const o = P[i * 2], inL = P[(i * 2 + 9) % 10], inR = P[i * 2 + 1];
  const pts = (arr: (readonly [number, number, number] | [number, number])[]) => arr.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
  return [
    { pts: pts([[C, C], inL, o]), a: o[2] - 0.32 },
    { pts: pts([[C, C], o, inR]), a: o[2] + 0.32 },
  ];
});
const mix = (a: readonly number[], b: readonly number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;

function IconeCentro({ trilha }: { trilha: CardTrilha }) {
  const common = { fill: 'none', stroke: '#FFE3A3', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (trilha === 'fullstack')
    return (
      <g {...common} transform="translate(-1.5 -1.5) scale(1.12)">
        <path d="M15 4.5a8 8 0 01-2.3 12.6A8 8 0 014.6 15" />
        <path d="M6.5 16.8L3.5 20" />
        <path d="M8 7l10 10" />
        <path d="M5.5 9.5l4-4 2 2-4 4z" fill="#FFE3A3" />
      </g>
    );
  if (trilha === 'roteiro') return <g {...common}><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></g>;
  if (trilha === 'video') return <g {...common}><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10l5-3v10l-5-3" /></g>;
  return (
    <g {...common}>
      <path d="M12 3a9 9 0 100 18c1.1 0 1.6-.9 1.2-1.8-.5-1 .1-2.2 1.3-2.2H17a4 4 0 004-4c0-5-4-10-9-10z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10" cy="7" r="1" />
      <circle cx="15" cy="7.5" r="1" />
    </g>
  );
}

const mono: React.CSSProperties = { fontFamily: 'var(--font-mono)', letterSpacing: 2 };
const canto = (pos: React.CSSProperties, cor: string): React.CSSProperties => ({ position: 'absolute', width: 20, height: 20, borderColor: cor, borderStyle: 'solid', borderWidth: 0, zIndex: 2, ...pos });

export function Frente({ trilha, tier, rx = 0, ry = 0 }: { trilha: CardTrilha; tier: Tier; rx?: number; ry?: number }) {
  const t = T[tier];
  const L = tier === 'lenda';
  const nome = trilha === 'fullstack' ? 'FullStack' : trilhaPorId(trilha).nome;
  const num = L ? '10' : NUM[`${trilha}-${tier}`] ?? '';
  const la = Math.atan2(-rx - 8, -ry - 6);
  const mx = 50 + ry * 2.2, my = 50 - rx * 2.2;
  const gc = L ? '255,215,110' : '255,240,215';
  return (
    <div style={{ position: 'absolute', inset: 0, borderRadius: 16, overflow: 'hidden', background: t.bg, color: '#F3E7D8', boxShadow: `0 0 0 ${L ? 2 : 1}px ${t.edge}, inset 0 0 0 1px rgba(255,235,200,.14)${L ? ', 0 0 28px rgba(255,200,80,.35)' : ''}` }}>
      <div style={{ position: 'absolute', width: 260, height: 120, top: -46, right: -110, transform: 'rotate(38deg)', background: L ? '#0E0A08' : '#B83A1B' }} />
      <div style={{ position: 'absolute', width: 300, height: 10, bottom: 84, left: -30, transform: 'rotate(-8deg)', background: L ? '#FFD35C' : '#B83A1B' }} />
      <span style={canto({ top: 12, left: 12, borderTopWidth: 2, borderLeftWidth: 2 }, t.accent)} />
      <span style={canto({ top: 12, right: 12, borderTopWidth: 2, borderRightWidth: 2 }, t.accent)} />
      <span style={canto({ bottom: 12, left: 12, borderBottomWidth: 2, borderLeftWidth: 2 }, t.accent)} />
      <span style={canto({ bottom: 12, right: 12, borderBottomWidth: 2, borderRightWidth: 2 }, t.accent)} />
      <div style={{ position: 'absolute', inset: 0, padding: '30px 26px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', zIndex: 1 }}>
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ ...mono, fontSize: 11, color: L ? '#FFD35C' : '#F3E7D8' }}>{t.label}</span>
          <span style={{ display: 'flex', alignItems: 'flex-end', gap: 2 }}>
            <span style={{ width: 4, height: 7, background: '#F3E7D8' }} />
            <span style={{ width: 4, height: 11, background: '#F3E7D8', opacity: tier === 'fosco' ? 0.25 : 1 }} />
            <span style={{ width: 4, height: 15, background: '#F3E7D8', opacity: tier === 'holo' || L ? 1 : 0.25 }} />
          </span>
        </div>
        <div style={{ position: 'relative', marginTop: 10, width: 176, height: 176, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="176" height="176" viewBox="0 0 120 120" style={{ position: 'absolute', inset: 0, opacity: t.globe, transform: `rotate(${ry * 0.6}deg)` }} fill="none" stroke={L ? '#FFD978' : '#E89A2C'} strokeWidth=".7" aria-hidden="true">
            <circle cx="60" cy="60" r="54" />
            <ellipse cx="60" cy="60" rx="20" ry="54" />
            <ellipse cx="60" cy="60" rx="40" ry="54" />
            <path d="M60 6v108M6 60h108M12 33h96M12 87h96" />
          </svg>
          <div style={{ position: 'absolute', inset: 6, borderRadius: '50%', opacity: t.rays, transform: `rotate(${ry * 1.5}deg)`, background: 'repeating-conic-gradient(rgba(242,194,78,.45) 0deg 6deg,transparent 6deg 15deg)', WebkitMaskImage: 'radial-gradient(circle,#000 30%,transparent 70%)', maskImage: 'radial-gradient(circle,#000 30%,transparent 70%)' }} />
          <svg width="150" height="150" viewBox="0 0 120 120" style={{ position: 'relative', transform: `scale(${t.scale})`, filter: `drop-shadow(2px 5px 3px rgba(0,0,0,.7))${L ? ' drop-shadow(0 0 10px rgba(255,210,90,.6))' : ''}` }} role="img" aria-label={`Estrela de ${nome}`}>
            <polygon points={PTS} fill={t.rim} stroke={t.rim} strokeWidth="5" strokeLinejoin="round" />
            {FACETAS.map((f, i) => (
              <polygon key={i} points={f.pts} fill={mix(t.dark, t.light, Math.pow(0.5 + 0.5 * Math.cos(f.a - la), 1.3))} stroke="rgba(30,4,2,.5)" strokeWidth=".5" strokeLinejoin="round" />
            ))}
            <polygon points={PTS} fill="none" stroke="rgba(255,240,190,.55)" strokeWidth="1" strokeLinejoin="round" />
            <g transform="translate(45 47) scale(1.25)" style={{ filter: 'drop-shadow(0 1px 0 rgba(0,0,0,.6))' }}>
              <IconeCentro trilha={trilha} />
            </g>
          </svg>
        </div>
        <div style={{ fontFamily: 'var(--font-titulo)', fontSize: 34, fontWeight: 700, letterSpacing: -1, textTransform: 'uppercase', color: L ? '#FFE3A3' : '#F3E7D8', textShadow: '0 2px 0 rgba(0,0,0,.7),0 -1px 0 rgba(255,235,200,.2)' }}>{nome}</div>
        <div style={{ ...mono, fontSize: 11, marginTop: 2, color: t.accent }}>{t.lvl}</div>
        <div style={{ marginTop: 'auto', width: '100%', paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontWeight: 500, fontSize: 13, fontFamily: 'var(--font-titulo)' }}>
            LAB <span style={{ ...mono, fontSize: 9, color: '#E89A2C' }}>DIGITAL</span>
          </span>
          <span style={{ ...mono, fontSize: 10, opacity: 0.75 }}>Nº {num} / 10</span>
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none', opacity: t.holo, background: `repeating-linear-gradient(${110 + ry * 3}deg,${L ? GOLD : RAINBOW})`, backgroundSize: '300% 300%', backgroundPosition: `${mx}% ${my}%`, mixBlendMode: L ? 'overlay' : 'color-dodge' }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none', background: `radial-gradient(circle at ${mx}% ${my}%, rgba(${gc},${t.glare}) 0%, rgba(${gc},0) 55%)` }} />
    </div>
  );
}

export function Verso({ trilha, tier, nome, data, dias }: { trilha: CardTrilha; tier: Tier; nome: string; data: string; dias?: number }) {
  const L = tier === 'lenda';
  const slogan = L ? 'Ousar lutar, ousar vencer' : trilhaPorId(trilha as TrilhaId).palavraDeOrdem;
  const codigo = trilha === 'fullstack' ? 'FULLSTACK' : `${trilhaPorId(trilha).nome.toUpperCase().replace('Í', 'I')} // N${tier === 'fosco' ? 1 : tier === 'metal' ? 2 : 3}`;
  return (
    <div style={{ position: 'absolute', inset: 0, borderRadius: 16, overflow: 'hidden', background: L ? '#3A0F06' : '#0E0A08', color: '#F3E7D8', transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', boxShadow: `0 0 0 ${L ? 2 : 1}px ${T[tier].edge}` }}>
      <div style={{ position: 'absolute', left: -40, right: -40, top: 140, height: 58, background: L ? '#FFD35C' : '#B83A1B', transform: 'rotate(-9deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--font-titulo)', letterSpacing: 1, textTransform: 'uppercase', color: L ? '#3A0F06' : '#F3E7D8' }}>{slogan}</span>
      </div>
      <div style={{ position: 'absolute', inset: 0, padding: '30px 26px', display: 'flex', flexDirection: 'column' }}>
        <span style={{ ...mono, fontSize: 11, color: '#EE7A57' }}>● CONCLUÍDO</span>
        <span style={{ ...mono, fontSize: 10, opacity: 0.6, marginTop: 22 }}>TRANSMITIDO POR</span>
        <span style={{ fontSize: 24, fontWeight: 500, lineHeight: 1.15, marginTop: 4, fontFamily: 'var(--font-titulo)' }}>{nome || 'Formiga do Lab'}</span>
        <div style={{ marginTop: 'auto' }}>
          <p style={{ margin: '0 0 12px', fontSize: 12, lineHeight: 1.4, fontStyle: 'italic', color: '#F2C24E' }}>Proletários de todos os países, uni-vos!</p>
          <div style={{ ...mono, display: 'inline-block', border: '1.5px solid #E89A2C', color: '#E89A2C', padding: '4px 8px', fontSize: 10, transform: 'rotate(-4deg)', marginBottom: 14 }}>FORMAÇÃO NA LUTA · WRL</div>
          <div style={{ ...mono, fontSize: 10, opacity: 0.6 }}>LAB_DIGITAL // {codigo}</div>
          <div style={{ ...mono, fontSize: 10, opacity: 0.6, marginTop: 4 }}>
            {data}
            {dias !== undefined ? ` · ${dias} DIAS NO AR` : ''}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CardInterativo({ trilha, tier, nome, data, dias }: { trilha: CardTrilha; tier: Tier; nome: string; data: string; dias?: number }) {
  const [rx, setRx] = useState(0);
  const [ry, setRy] = useState(0);
  const [virado, setVirado] = useState(false);
  const [rapido, setRapido] = useState(false);
  const [sensor, setSensor] = useState<'off' | 'on' | 'indisponivel'>('off');
  const ref = useRef<HTMLDivElement>(null);

  const tilt = (x: number, y: number) => {
    setRy(Math.max(-25, Math.min(25, x)));
    setRx(Math.max(-25, Math.min(25, y)));
  };

  useEffect(() => {
    if (sensor !== 'on') return;
    const fn = (ev: DeviceOrientationEvent) => {
      if (ev.gamma == null || ev.beta == null) return;
      setRapido(true);
      tilt(ev.gamma * 0.8, (ev.beta - 45) * -0.6);
    };
    window.addEventListener('deviceorientation', fn);
    return () => window.removeEventListener('deviceorientation', fn);
  }, [sensor]);

  async function ligarSensor() {
    try {
      const D = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
      if (typeof D.requestPermission === 'function') {
        const r = await D.requestPermission();
        if (r !== 'granted') return setSensor('indisponivel');
      }
      setSensor('on');
    } catch {
      setSensor('indisponivel');
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
      <div
        style={{ perspective: 900, padding: '12px 0', touchAction: 'none', userSelect: 'none' }}
        onPointerMove={(e) => {
          const b = ref.current?.getBoundingClientRect();
          if (!b) return;
          setRapido(true);
          tilt(((e.clientX - b.left) / b.width - 0.5) * 40, -((e.clientY - b.top) / b.height - 0.5) * 40);
        }}
        onPointerLeave={() => {
          setRapido(false);
          if (sensor !== 'on') tilt(0, 0);
        }}
      >
        <div
          ref={ref}
          style={{ width: 250, height: 360, position: 'relative', transformStyle: 'preserve-3d', transition: `transform ${rapido ? '.08s linear' : '.6s cubic-bezier(.2,.8,.2,1)'}`, transform: `rotateX(${rx}deg) rotateY(${ry + (virado ? 180 : 0)}deg)` }}
        >
          <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', borderRadius: 16, boxShadow: `0 ${18 + rx / 2}px 40px rgba(0,0,0,.45)` }}>
            <Frente trilha={trilha} tier={tier} rx={rx} ry={ry} />
          </div>
          <Verso trilha={trilha} tier={tier} nome={nome} data={data} dias={dias} />
        </div>
      </div>
      <div className="pilulas" style={{ justifyContent: 'center' }}>
        <button className="pilula" onClick={() => { setRapido(false); setVirado((v) => !v); }}>Virar</button>
        {sensor !== 'on' && (
          <button className="pilula" onClick={ligarSensor}>{sensor === 'indisponivel' ? 'Sensor indisponível' : 'Usar o sensor do celular'}</button>
        )}
      </div>
    </div>
  );
}
