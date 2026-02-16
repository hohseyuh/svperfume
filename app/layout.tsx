import type { Metadata } from 'next';
import { Montserrat, Playfair_Display } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({
  weight: ['300', '400', '600'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const playfair = Playfair_Display({
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SV PERFUME | Səbuhi Vəliyev',
  description: 'SEÇİLƏNLƏR ÜÇÜN — by Sabuhi Valiev',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az" className={`${montserrat.variable} ${playfair.variable}`}>
      <body className={`${montserrat.variable} ${playfair.variable} ${montserrat.className}`}>
        {children}
      </body>
    </html>
  );
}
