// Sprawdza, czy treść w src/tresc/ zawiera każdy tekst z obecnej strony aurema.pl (z jej katalogu dist/).
// Użycie: node scripts/sprawdz-tresc.mjs [slug ...]     np. node scripts/sprawdz-tresc.mjs kontakt technologia/skladowanie
// Bez argumentów sprawdza stronę główną i wszystkie pliki z src/tresc/strony/.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ORYGINAL = process.env.ORYGINAL || join(process.cwd(), '../aurema-www/dist');
const TRESC = join(process.cwd(), 'src/tresc');

// Teksty, których celowo nie przenosimy (pochodzą z mechaniki strony, nie z treści).
const POMIN = new Set(['main menu', 'menu', 'zamknij', 'przesuwane też palcem']);

const norm = (s) =>
  s
    .replace(/&nbsp;| /g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

function fragmenty(html) {
  let m = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? html;
  m = m.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, '<x>');
  return [...new Set(m.split(/<[^>]+>/).map(norm))].filter((t) => /[a-ząćęłńóśźż0-9]/.test(t) && !POMIN.has(t));
}

function napisy(wartosc, zbior = []) {
  if (typeof wartosc === 'string') zbior.push(wartosc);
  else if (Array.isArray(wartosc)) for (const w of wartosc) napisy(w, zbior);
  else if (wartosc && typeof wartosc === 'object') for (const w of Object.values(wartosc)) napisy(w, zbior);
  return zbior;
}

const laduj = async (plik) => import(pathToFileURL(join(TRESC, plik)).href);

async function sprawdz(slug) {
  const html = join(ORYGINAL, slug, 'index.html');
  if (!existsSync(html)) return console.log(`?? ${slug || '/'}: nie ma ${html}`), 1;
  const plik = slug ? `strony/${slug.replace(/\//g, '-')}.ts` : 'glowna.ts';
  if (!existsSync(join(TRESC, plik))) return console.log(`?? ${slug || '/'}: nie ma jeszcze pliku src/tresc/${plik}`), 1;
  const zrodla = [await laduj(plik)];
  for (const dodatkowy of ['realizacje.ts', 'glowna.ts']) if (existsSync(join(TRESC, dodatkowy)) && dodatkowy !== plik) zrodla.push(await laduj(dodatkowy));
  const stog = norm(napisy(zrodla).join(' | '));
  const braki = fragmenty(readFileSync(html, 'utf8')).filter((f) => !stog.includes(f));
  console.log(`${braki.length ? 'BRAKI' : 'OK   '} /${slug}${slug ? '/' : ''}  ${braki.length ? `(${braki.length})` : ''}`);
  for (const b of braki) console.log(`      brak: ${b}`);
  return braki.length;
}

let slugi = process.argv.slice(2).map((s) => s.replace(/^\/|\/$/g, ''));
if (!slugi.length) {
  const pliki = existsSync(join(TRESC, 'strony')) ? readdirSync(join(TRESC, 'strony')).filter((p) => p.endsWith('.ts')) : [];
  const znane = ['technologia/skladowanie', 'technologia/transport', 'technologia/kompletacja', 'technologia/oprogramowanie'];
  slugi = ['', ...pliki.map((p) => p.replace(/\.ts$/, '')).map((p) => znane.find((z) => z.replace('/', '-') === p) ?? p)];
}
let suma = 0;
for (const s of slugi) suma += await sprawdz(s);
console.log(suma ? `\nBrakujących fragmentów: ${suma}` : '\nCała treść jest na miejscu.');
process.exit(suma ? 1 : 0);
