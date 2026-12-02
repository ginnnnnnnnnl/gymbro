import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Manrope } from 'next/font/google'; //this is fonts imported
import './globals.css';

const display = Bricolage_Grotesque({ variable: '--font-bricolage-grotesque', subsets: ['latin'] }); //feeds --font-display
const body = Manrope({ variable: '--font-manrope', subsets: ['latin'] }); //feeds --font-body

// the browser tab title and search description
export const metadata: Metadata = {
  title: 'Gym Bro',
  description: 'A calm gym guide for u and ur frineds',
};

//colors the phone's top bar indigo
export const viewport: Viewport = {
  themeColor: '#1D1B3A',
};

//LayoutProps built in next.js
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang='en' className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className='min-h-full bg-page font-body text-ink'>{children}</body>
    </html>
  );
}