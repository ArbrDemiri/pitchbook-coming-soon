import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PitchBook — Lansimi më 12 Dhjetor 2026',
  description:
    'PitchBook po sjell mënyrën më të shpejtë për të zbuluar dhe rezervuar fushat e futbollit dhe sallat sportive në Maqedoninë e Veriut.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sq" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-primary font-sans text-slate-100 overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  );
} 
     
