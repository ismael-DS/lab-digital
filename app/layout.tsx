import type { Metadata, Viewport } from 'next';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-700.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lab Digital · Web RevoLuta',
  description: 'Aprenda a produzir conteúdo de esquerda só com o celular. Vídeo curto e carrossel, sem gastar nada.',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#0E0A08',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
