// Fonts are self-hosted from this folder instead of loaded with next/font/google.
// Vercel's build machines get font URLs from Google Fonts that next/font/google
// cannot parse, which fails the build; local files avoid the network entirely.
// Each file is the Latin subset from Google Fonts (variable where available).
import localFont from 'next/font/local';

export const inter = localFont({
  src: './Inter-latin.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-inter',
});

export const jetbrainsMono = localFont({
  src: './JetBrainsMono-latin.woff2',
  weight: '100 800',
  display: 'swap',
  variable: '--font-mono',
});

export const caveat = localFont({
  src: './Caveat-latin.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-hand',
});

export const pressStart2P = localFont({
  src: './PressStart2P-latin.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-pixel',
});

export const vt323 = localFont({
  src: './VT323-latin.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-terminal',
});
