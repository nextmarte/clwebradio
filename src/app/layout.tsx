import type { Metadata } from 'next';
import { RadioProvider } from '@/components/RadioProvider';
import { SiteFooter, SiteHeader } from '@/components/SiteShell';
import './globals.css';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata: Metadata = {
  title: 'Web Rádio Censura Livre — Voz Livre da Classe Trabalhadora',
  description:
    'Jornalismo popular independente e web rádio 24h direto de São Gonçalo/RJ. Notícias, análises e música livre.',
  icons: {
    icon: `${basePath}/assets/brand/v5-mark.svg`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,700;0,6..72,800;1,6..72,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <RadioProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </RadioProvider>
      </body>
    </html>
  );
}
