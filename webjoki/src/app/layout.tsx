import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#060810',
};

export const metadata: Metadata = {
  title: 'DiamondML — Top Up Diamond Mobile Legends Instan & Terpercaya',
  description:
    'Top up diamond Mobile Legends Bang Bang (MLBB) instan, murah, dan legal. Diamond masuk 1–5 menit. Tersedia Weekly Diamond Pass, Twilight Pass, bonus First Top Up. Bayar via QRIS, e-wallet, dan transfer bank.',
  keywords: [
    'top up diamond mlbb',
    'top up mobile legends',
    'beli diamond mlbb',
    'diamond mobile legends murah',
    'top up ml instan',
    'weekly diamond pass',
    'twilight pass mlbb',
    'top up ml legal',
  ],
  openGraph: {
    title: 'DiamondML — Top Up Diamond MLBB Instan & Murah',
    description:
      'Diamond masuk 1–5 menit. 100% legal & aman. QRIS, e-wallet, dan transfer bank.',
    type: 'website',
    locale: 'id_ID',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
