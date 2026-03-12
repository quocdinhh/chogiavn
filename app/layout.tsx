import type { Metadata } from 'next';
import { Lexend, Roboto } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const lexend = Lexend({
  variable: '--font-lexend',
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
});

const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Chợ Giá VN — Giá nhiên liệu, tỷ giá, nông sản',
  description:
    'Theo dõi giá xăng dầu, tỷ giá ngoại tệ và giá nông sản Việt Nam cập nhật hằng ngày.',
  keywords: ['giá xăng', 'tỷ giá', 'nông sản', 'giá nhiên liệu', 'VND', 'USD'],
  openGraph: {
    title: 'Chợ Giá VN',
    description: 'Theo dõi giá nhiên liệu, tỷ giá và nông sản Việt Nam',
    locale: 'vi_VN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head />
      <body
        className={`${lexend.variable} ${roboto.variable} antialiased`}
        style={{ fontFamily: 'var(--font-lexend), Lexend, sans-serif' }}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
