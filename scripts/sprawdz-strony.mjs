// Sprawdza zbudowane propozycje (dist/): czy każda strona każdej propozycji zawiera całą treść obecnej strony aurema.pl,
// ma jeden nagłówek H1, opisy zdjęć i działające odnośniki wewnętrzne.
// Użycie: node scripts/sprawdz-strony.mjs [numer propozycji ...]     (najpierw: npx astro build)
// Bez budowania, z działającego serwera podglądu:  ADRES=http://localhost:4331/propozycje node scripts/sprawdz-strony.mjs 2
// (w tym trybie nie sprawdza, czy odnośniki i pliki istnieją).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ORYGINAL = process.env.ORYGINAL || join(process.cwd(), '../aurema-www/dist');
const DIST = join(process.cwd(), 'dist');
const ADRES = process.env.ADRES;
const BAZA = '/propozycje';
const SLUGI = ['', 'w-czym-mozemy-pomoc', 'technologia', 'technologia/skladowanie', 'technologia/transport', 'technologia/kompletacja', 'technologia/oprogramowanie', 'branze', 'realizacje', 'o-nas', 'kontakt', 'spolecznosc', 'materialy-do-pobrania', 'polityka-prywatnosci'];
// Teksty z mechaniki starej strony, których celowo nie przenosimy.
const POMIN = new Set(['main menu', 'menu', 'zamknij', 'przesuwane też palcem']);

const norm = (s) =>
  s
    .replace(/&nbsp;| /g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
const bezSkryptow = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ');
const fragmenty = (html) => {
  let m = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? html;
  m = bezSkryptow(m).replace(/<svg[\s\S]*?<\/svg>/g, '<x>');
  return [...new Set(m.split(/<[^>]+>/).map(norm))].filter((t) => /[a-ząćęłńóśźż0-9]/.test(t) && !POMIN.has(t));
};
// Tekst strony razem z atrybutami, które niosą treść (alt, aria-label, placeholder, title).
const stog = (html) => {
  const h = bezSkryptow(html);
  const atrybuty = [...h.matchAll(/\s(?:alt|aria-label|placeholder|title)="([^"]*)"/g)].map((m) => m[1]).join(' | ');
  const dwa = norm(h.replace(/<[^>]+>/g, ' ') + ' | ' + atrybuty);
  const jeden = norm(h.replace(/<\/?(?:span|strong|em|b|i|a|br|wbr|mark|small|sup|sub)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' '));
  return dwa + ' | ' + jeden;
};

const warianty = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(DIST).filter((d) => /^\d+$/.test(d)).sort();
const jest = (sciezka) => ADRES || existsSync(sciezka);
let suma = 0;
for (const w of warianty) {
  let uwagi = 0;
  for (const slug of SLUGI) {
    const plik = join(DIST, w, slug, 'index.html');
    const adres = `/${w}/${slug ? slug + '/' : ''}`;
    const zgloszenia = [];
    let html;
    if (ADRES) {
      const odp = await fetch(ADRES + adres);
      html = await odp.text();
      if (!odp.ok) {
        console.log(`BŁĄD ${odp.status} ${adres}: ${norm(html.replace(/<[^>]+>/g, ' ')).slice(0, 300)}`);
        uwagi++;
        continue;
      }
    } else if (!existsSync(plik)) {
      console.log(`BRAK STRONY ${adres}`);
      uwagi++;
      continue;
    } else html = readFileSync(plik, 'utf8');
    const s = stog(html);
    for (const f of fragmenty(readFileSync(join(ORYGINAL, slug, 'index.html'), 'utf8'))) if (!s.includes(f)) zgloszenia.push(`brak tekstu: ${f}`);
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) zgloszenia.push(`nagłówków H1: ${h1} (ma być 1)`);
    if (!/<meta name="description" content="[^"]{20,}"/.test(html)) zgloszenia.push('brak opisu strony (meta description)');
    for (const img of html.match(/<img\b[^>]*>/g) || []) if (!/\salt[=\s>]/.test(img)) zgloszenia.push(`zdjęcie bez alt: ${img.slice(0, 90)}`);
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)) {
      if (href.startsWith('#')) {
        if (href.length > 1 && !ids.has(href.slice(1))) zgloszenia.push(`kotwica bez celu: ${href}`);
        continue;
      }
      if (!href.startsWith('/')) continue;
      if (!href.startsWith(BAZA + '/')) {
        zgloszenia.push(`odnośnik poza /propozycje: ${href}`);
        continue;
      }
      const [sciezka, kotwica] = href.slice(BAZA.length).split('#');
      if (ADRES) continue;
      // Odnośniki do propozycji, których jeszcze nie zbudowano, pomijamy (pastylka podglądu).
      const inna = sciezka.match(/^\/(\d+)\//);
      if (inna && !existsSync(join(DIST, inna[1]))) continue;
      const cel = join(DIST, sciezka, sciezka.endsWith('/') ? 'index.html' : '');
      if (!existsSync(cel)) zgloszenia.push(`odnośnik donikąd: ${href}`);
      else if (kotwica && sciezka.endsWith('/') && !new RegExp(`\\sid="${kotwica}"`).test(readFileSync(cel, 'utf8'))) zgloszenia.push(`kotwica bez celu: ${href}`);
    }
    for (const [, src] of html.matchAll(/\s(?:src|poster|data-film)="(\/[^"]*)"/g)) if (!jest(join(DIST, src.slice(BAZA.length)))) zgloszenia.push(`brak pliku: ${src}`);
    const unikalne = [...new Set(zgloszenia)];
    console.log(`${unikalne.length ? 'UWAGI' : 'OK   '} ${adres}${unikalne.length ? `  (${unikalne.length})` : ''}`);
    for (const z of unikalne) console.log(`        ${z}`);
    uwagi += unikalne.length;
  }
  console.log(`Propozycja ${w}: ${uwagi ? uwagi + ' uwag' : 'wszystko w porządku'}\n`);
  suma += uwagi;
}
process.exit(suma ? 1 : 0);
