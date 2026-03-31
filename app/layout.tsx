import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Diş Eti Asistanı — Yapay Zeka Destekli Periodontoloji Rehberi',
  description:
    'Diş eti sağlığı, diş eti hastalıkları ve tedavi yöntemleri hakkında profesyonel yapay zeka destekli bilgi platformu.',
  manifest: '/manifest.json',
  themeColor: '#060d1a',
  appleWebApp: {
    title: 'Diş Asistanı',
    statusBarStyle: 'black-translucent',
    capable: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
