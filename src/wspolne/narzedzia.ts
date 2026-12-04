// Wspólne funkcje dla wszystkich propozycji.
import { FILMY, OBRAZY, wymiaryObrazu } from '../tresc/media.ts';

/** '/propozycje' (bez ukośnika na końcu). */
export const BAZA = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Adres pliku z public/, np. plik('media/x.webp') -> '/propozycje/media/x.webp'. */
export const plik = (sciezka: string) => `${BAZA}/${sciezka.replace(/^\//, '')}`;

/**
 * Odnośnik z treści -> adres w danej propozycji.
 * '/kontakt/' -> '/propozycje/2/kontakt/', '/#kalkulator' -> '/propozycje/2/#kalkulator',
 * '/media/2026/12/x.pdf' -> '/propozycje/media/x.pdf', '#kotwica' i adresy zewnętrzne bez zmian.
 */
export function adres(wariant: number | string, href: string): string {
  if (!href.startsWith('/')) return href;
  if (href.startsWith('/media/')) return plik(`media/${href.split('/').pop()}`);
  return `${BAZA}/${wariant}${href}`;
}

/** Czy odnośnik prowadzi do bieżącej strony albo jej podstron (do zaznaczenia w menu). */
export function aktywny(slug: string, href: string): boolean {
  const cel = href.replace(/^\/|\/$/g, '');
  return cel !== '' && (slug === cel || slug.startsWith(cel + '/'));
}

/** Twarda spacja po jednoliterowych spójnikach i przyimkach oraz przed „→”, żeby nie zostawały na końcu linii. */
export function sierotki(tekst: string): string {
  return tekst.replace(/(^|[\s(„])([aiouwzAIOUWZ])\s+/g, '$1$2 ').replace(/\s+(→|↓|↑|×)/g, ' $1');
}

export function obraz(klucz: string) {
  const wpis = OBRAZY[klucz];
  if (!wpis) throw new Error(`Nie ma obrazu „${klucz}” w src/tresc/media.ts`);
  const { w, h } = wymiaryObrazu(klucz);
  const duzy = plik(`media/${wpis.plik}.webp`);
  const maly = wpis.male ? plik(`media/${wpis.plik}-900.webp`) : undefined;
  return { ...wpis, w, h, src: duzy, srcset: maly ? `${maly} 900w, ${duzy} ${w}w` : undefined };
}

export function film(klucz: string) {
  const wpis = FILMY[klucz];
  if (!wpis) throw new Error(`Nie ma filmu „${klucz}” w src/tresc/media.ts`);
  return { ...wpis, src: plik(`media/${wpis.plik}`), plakat: wpis.plakat ? plik(`media/${wpis.plakat}`) : undefined };
}

/** Prosty identyfikator z tekstu (do id i aria). */
export const slugify = (t: string) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ł/g, 'l')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
