'use client';

import { useCallback, useEffect, useState } from 'react';

// O progresso fica salvo só neste aparelho (localStorage). Nada é enviado para servidor.
export type Progresso = {
  v: 1;
  entrou: boolean;
  baseFeita: boolean;
  aulas: string[]; // aulas marcadas como concluídas
  recentes: string[]; // últimas aulas abertas, mais recente primeiro
  aprovadas: string[]; // missões que a pessoa marcou como aprovadas no grupo
  inicio?: string; // data ISO da entrada
};

const CHAVE = 'lab-digital-progresso';
const EVENTO = 'lab-progresso';

const vazio = (): Progresso => ({ v: 1, entrou: false, baseFeita: false, aulas: [], recentes: [], aprovadas: [] });

export function ler(): Progresso {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) return vazio();
    return { ...vazio(), ...JSON.parse(bruto) };
  } catch {
    return vazio();
  }
}

export function gravar(p: Progresso) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(p));
  } catch {
    // navegador sem armazenamento: o progresso vale só nesta visita
  }
  window.dispatchEvent(new Event(EVENTO));
}

export function atualizar(fn: (p: Progresso) => Progresso) {
  gravar(fn(ler()));
}

export function useProgresso() {
  const [p, setP] = useState<Progresso | null>(null);
  useEffect(() => {
    const sync = () => setP(ler());
    sync();
    window.addEventListener(EVENTO, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENTO, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  const set = useCallback((fn: (p: Progresso) => Progresso) => atualizar(fn), []);
  return [p, set] as const;
}

export const comItem = (lista: string[], id: string) => (lista.includes(id) ? lista : [...lista, id]);
export const semItem = (lista: string[], id: string) => lista.filter((x) => x !== id);

export function marcarEntrada() {
  atualizar((p) => ({ ...p, entrou: true, inicio: p.inicio ?? new Date().toISOString() }));
}

export function registrarVisita(aulaId: string) {
  atualizar((p) => ({ ...p, entrou: true, recentes: [aulaId, ...p.recentes.filter((x) => x !== aulaId)].slice(0, 3) }));
}

// Link de progresso: o progresso vai codificado no próprio link, depois do #.
export function gerarLink(p: Progresso): string {
  const dados = { b: p.baseFeita ? 1 : 0, a: p.aulas, m: p.aprovadas, i: p.inicio };
  const json = JSON.stringify(dados);
  const b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${window.location.origin}/lab/progresso/#p=${b64}`;
}

export function lerLink(hash: string): Partial<Progresso> | null {
  const m = hash.match(/p=([A-Za-z0-9_-]+)/);
  if (!m) return null;
  try {
    let b64 = m[1].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const json = decodeURIComponent(escape(atob(b64)));
    const d = JSON.parse(json);
    const lista = (x: unknown) => (Array.isArray(x) ? x.filter((y) => typeof y === 'string').slice(0, 200) : []);
    return { baseFeita: d.b === 1, aulas: lista(d.a), aprovadas: lista(d.m), inicio: typeof d.i === 'string' ? d.i : undefined };
  } catch {
    return null;
  }
}

export function importar(parcial: Partial<Progresso>) {
  atualizar((p) => ({
    ...p,
    entrou: true,
    baseFeita: p.baseFeita || !!parcial.baseFeita,
    aulas: Array.from(new Set([...p.aulas, ...(parcial.aulas ?? [])])),
    aprovadas: Array.from(new Set([...p.aprovadas, ...(parcial.aprovadas ?? [])])),
    inicio: p.inicio && parcial.inicio ? (p.inicio < parcial.inicio ? p.inicio : parcial.inicio) : p.inicio ?? parcial.inicio,
  }));
}
