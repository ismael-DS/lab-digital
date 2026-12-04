import { notFound } from 'next/navigation';
import AulaView from '@/components/AulaView';
import { AULAS, aulaPorId } from '@/lib/curriculo';

export function generateStaticParams() {
  return AULAS.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const aula = aulaPorId(id);
  return { title: aula ? `${aula.titulo} · Lab Digital` : 'Lab Digital' };
}

export default async function PaginaAula({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const aula = aulaPorId(id);
  if (!aula) notFound();
  return <AulaView aula={aula} />;
}
