
import { Playfair_Display } from 'next/font/google'
import { Roboto_Slab } from 'next/font/google';
import { Kelly_Slab } from 'next/font/google';
import { Podkova } from 'next/font/google';


export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"], 
  variable: "--font-playfair",
});

export const roboto = Roboto_Slab({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '700'],
  variable: '--font-roboto',
});

export const kelly = Kelly_Slab({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-kelly',
  weight: '400'
});


export const podkova = Podkova({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-podkova',
  weight: ['400', '700'],
});
