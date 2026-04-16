import type { Metadata } from 'next';
import { Noto_Serif, Manrope } from 'next/font/google';
import './globals.css';

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-noto-serif',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: 'KIN | Authentic Flavors in Rourkela',
  description: 'Experience the Art of Fine Dining at KIN in Rourkela.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${notoSerif.variable} ${manrope.variable} bg-surface text-on-surface antialiased`}>
        {children}
      </body>
    </html>
  );
}
