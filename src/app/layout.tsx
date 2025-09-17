import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Inter, Poppins } from 'next/font/google';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Rosarium Portal',
  description: 'Área de Membros do Curso Completo de Terços e Rosários',
};

const fontInter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

const fontPoppins = Poppins({
  subsets: ['latin'],
  variable: '--font-headline',
  weight: '700',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head></head>
      <body
        className={cn(
          'font-body antialiased',
          fontInter.variable,
          fontPoppins.variable
        )}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
