// Spis podstron. Kolejność nie ma znaczenia; adres wynika z pola slug.
import type { Strona } from './typy.ts';
import branze from './strony/branze.ts';
import kontakt from './strony/kontakt.ts';
import materialy from './strony/materialy-do-pobrania.ts';
import onas from './strony/o-nas.ts';
import polityka from './strony/polityka-prywatnosci.ts';
import realizacje from './strony/realizacje.ts';
import spolecznosc from './strony/spolecznosc.ts';
import technologia from './strony/technologia.ts';
import kompletacja from './strony/technologia-kompletacja.ts';
import oprogramowanie from './strony/technologia-oprogramowanie.ts';
import skladowanie from './strony/technologia-skladowanie.ts';
import transport from './strony/technologia-transport.ts';
import pomoc from './strony/w-czym-mozemy-pomoc.ts';

// Trzy strony nie mają dziś opisu dla Google. To nasza propozycja (do akceptacji przez Aurema), ułożona z ich własnych zdań.
const OPISY_PROPONOWANE: Record<string, string> = {
  realizacje: 'Wdrożenia technologii Effimat w Europie opisane liczbami: mniejsza strefa kompletacji, szybszy picking, zwrot z inwestycji.',
  technologia: 'Składowanie, transport, kompletacja i oprogramowanie. Technologia dobrana do Twojego procesu magazynowego.',
  'materialy-do-pobrania': 'Katalog, przykładowe układy i materiały o automatyzacji magazynu do pobrania.',
};

export const STRONY: Strona[] = [pomoc, technologia, skladowanie, transport, kompletacja, oprogramowanie, branze, realizacje, onas, kontakt, spolecznosc, materialy, polityka].map(
  (s) => ({ ...s, opis: s.opis || OPISY_PROPONOWANE[s.slug] || '' }),
);

export const strona = (slug: string) => STRONY.find((s) => s.slug === slug);
