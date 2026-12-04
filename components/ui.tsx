import Link from 'next/link';
import type { TrilhaId } from '@/lib/curriculo';
import { GRUPO_URL, RODA_QUANDO } from '@/lib/config';

export function Visor({ size = 10 }: { size?: number }) {
  return (
    <>
      <i style={{ ['--v' as string]: `${size}px` }} />
      <i style={{ ['--v' as string]: `${size}px` }} />
      <i style={{ ['--v' as string]: `${size}px` }} />
      <i style={{ ['--v' as string]: `${size}px` }} />
    </>
  );
}

export function MarcaVisor() {
  return (
    <span className="marca-visor visor" aria-label="Lab Digital">
      <Visor size={8} />
      <b>LAB</b>
      <span>DIGITAL</span>
    </span>
  );
}

export function Topo({ voltar }: { voltar?: { href: string; texto: string } }) {
  return (
    <header className="topo">
      {voltar ? (
        <Link href={voltar.href} className="pequeno" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none', minHeight: 44 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          {voltar.texto}
        </Link>
      ) : (
        <Link href="/lab/" className="marca">
          <b>LAB</b>
          <span>DIGITAL</span>
        </Link>
      )}
      <a href={GRUPO_URL} className="botao botao-sec" style={{ width: 'auto', minHeight: 40, fontSize: 14 }} target="_blank" rel="noopener noreferrer">
        <IconeZap /> Grupo
      </a>
    </header>
  );
}

export function Rodape() {
  return (
    <footer className="rodape">
      <span>
        <span className="rec">roda de produção</span>
        <br />
        {RODA_QUANDO || 'Dia e horário definidos no grupo'}
      </span>
      <Link href="/lab/kit/" className="pequeno">Kit de bolso</Link>
    </footer>
  );
}

export function Sinal({ nivel, total = 3 }: { nivel: number; total?: number }) {
  return (
    <span className="sinal" role="img" aria-label={`nível ${nivel}`}>
      {Array.from({ length: total }).map((_, i) => (
        <i key={i} className={i < nivel ? 'on' : ''} />
      ))}
    </span>
  );
}

export function Check({ feito }: { feito: boolean }) {
  return feito ? (
    <svg className="check" viewBox="0 0 24 24" fill="none" stroke="#E89A2C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="concluída">
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12l3 3 5-6" />
    </svg>
  ) : (
    <svg className="check" viewBox="0 0 24 24" fill="none" stroke="#5A4A3D" strokeWidth="2" role="img" aria-label="não concluída">
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

export function IconeMissao() {
  return (
    <svg className="check" viewBox="0 0 24 24" fill="none" stroke="#EE7A57" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" fill="#B83A1B" stroke="none" />
    </svg>
  );
}

export function IconeZap() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20l1.3-3.9A8 8 0 1112 20a8 8 0 01-4-1z" />
    </svg>
  );
}

export function IconeTrilha({ id, size = 24, cor = '#E89A2C' }: { id: TrilhaId; size?: number; cor?: string }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: cor, strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  switch (id) {
    case 'roteiro':
      return <svg {...p}><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></svg>;
    case 'video':
      return <svg {...p}><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10l5-3v10l-5-3" /></svg>;
    case 'design':
      return <svg {...p}><path d="M12 3a9 9 0 100 18c1.1 0 1.6-.9 1.2-1.8-.5-1 .1-2.2 1.3-2.2H17a4 4 0 004-4c0-5-4-10-9-10z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="15" cy="7.5" r="1" /></svg>;
    case 'alcance':
      return <svg {...p}><path d="M4 18l5-5 4 3 7-8" /><path d="M15 8h5v5" /></svg>;
    default:
      return <svg {...p}><path d="M12 20v-6" /><path d="M8.5 9.5a5 5 0 017 0M5.5 6.5a9 9 0 0113 0" /><circle cx="12" cy="13" r="1.4" /></svg>;
  }
}

export function Seta({ aberta }: { aberta: boolean }) {
  return (
    <svg className={`seta${aberta ? ' aberta' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#BFB2A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
