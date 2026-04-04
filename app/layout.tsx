import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Nutrident-Health — Yapay Zeka Destekli Periodontoloji Rehberi',
  description:
    'Diş eti sağlığı, diş eti hastalıkları ve tedavi yöntemleri hakkında profesyonel yapay zeka destekli bilgi platformu.',
  manifest: '/manifest.json',
  icons: {
    icon: '/icon2.png?v=1',
    apple: '/icon2.png?v=1',
  },
  appleWebApp: {
    title: 'Nutrident-Health',
    statusBarStyle: 'black-translucent',
    capable: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#060d1a',
  colorScheme: 'dark',

};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
