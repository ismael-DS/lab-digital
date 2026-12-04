import { notFound } from 'next/navigation';
import MissaoView from '@/components/MissaoView';
import { MISSOES, missaoPorId } from '@/lib/curriculo';

export function generateStaticParams() {
  return MISSOES.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = missaoPorId(id);
  return { title: m ? `Missão: ${m.titulo} · Lab Digital` : 'Lab Digital' };
}

export default async function PaginaMissao({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = missaoPorId(id);
  if (!m) notFound();
  return <MissaoView m={m} />;
}
