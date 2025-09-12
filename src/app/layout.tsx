import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Inter, Poppins } from 'next/font/google';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Rosarium Portal',
  description: 'Área de Membros do Curso Completo de Terços e Rosários',
};

const fontInter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '700'],
  display: 'swap',
});

const fontPoppins = Poppins({
  subsets: ['latin'],
  variable: '--font-headline',
  weight: '700',
  display: 'swap',
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={cn(fontInter.variable, fontPoppins.variable)}>
      <head>
        
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
