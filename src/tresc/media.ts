// Katalog zdjęć i filmów. Wszystko tu jest prawdziwe: zdjęcia i kadry z filmów producenta (folder od Marcina)
// oraz kadry z filmów klientów producenta. Obrazów wygenerowanych przez AI nie używamy.
// Pliki powstają skryptem scripts/media.mjs i leżą w public/media/.
import wymiary from './media-wymiary.json' with { type: 'json' };

export type WpisObrazu = {
  /** Nazwa pliku w public/media bez rozszerzenia (.webp). */
  plik: string;
  alt: string;
  /** Czy istnieje mniejsza wersja `-900.webp`. */
  male: boolean;
  /** Kadr z filmu z wypalonymi napisami u dołu: pokazywać przycięty od góry. */
  napisy?: boolean;
};

const z = (plik: string, alt: string, extra: Partial<WpisObrazu> = {}): WpisObrazu => ({ plik, alt, male: !plik.startsWith('aurema-'), ...extra });

export const OBRAZY: Record<string, WpisObrazu> = {
  // --- Effimat 4 (automatyczny magazyn na pojemniki) ---
  'effimat-linia': z('effimat-linia', 'Trzy urządzenia Effimat w hali, obok wózek z kartonami'),
  'effimat4-okno': z('effimat4-okno', 'Okno pobrania Effimat 4 z pojemnikami i ekranem'),
  'effimat4-okno-bok': z('effimat4-okno-bok', 'Okno pobrania Effimat 4 z pojemnikami, widok z boku'),
  'effimat4-z-gory': z('effimat4-z-gory', 'Stanowisko Effimat 4: pojemnik w oknie pobrania i ekrany'),
  'effimat-wieza': z('effimat-wieza', 'Wieża z pojemnikami nad oknem pobrania urządzenia Effimat'),
  'effimat-wnetrze': z('effimat-wnetrze', 'Wnętrze urządzenia Effimat: pojemniki ułożone piętrowo'),
  'wieza-od-srodka': z('wieza-od-srodka', 'Widok w górę wewnątrz urządzenia Effimat: rzędy pojemników'),
  'wieza-effimat4': z('wieza-effimat4', 'Wieża pojemników Effimat 4 widziana od dołu'),
  'pojemnik-przegrody': z('pojemnik-przegrody', 'Pojemnik z przegrodami w oknie podawczym urządzenia'),
  'pojemnik-okno': z('pojemnik-okno', 'Pojemnik wyjeżdża do okna pobrania urządzenia Effimat'),
  'operator-effimat4': z('operator-effimat4', 'Operatorka przy oknie pobrania Effimat 4, na ekranie instrukcja pobrania'),
  'operator-wozek': z('operator-wozek', 'Operatorka odchodzi z wózkiem od stanowiska Effimat 4'),
  'skladowanie-effimat4': z('aurema-skladowanie-effimat4-v3', 'Effimat 4: okno pobrania z pojemnikami i ekranem'),
  'kompletacja-okno': z('aurema-kompletacja-okno-v2', 'Pojemnik z przegródkami w oknie podawczym urządzenia Effimat'),
  'oprogramowanie-pojemnik': z('aurema-oprogramowanie-pojemnik-v2', 'Pojemniki podane do okna pobrania'),
  'oprogramowanie-okno': z('aurema-oprogramowanie-okno-v3', 'Okno pobrania E/Classic z ekranem dla operatora'),
  'oprogramowanie-hala': z('aurema-oprogramowanie-hala-v2', 'Wnętrze urządzenia: regały z pojemnikami'),
  // --- E/Classic (winda magazynowa z tacami) ---
  'classic-hala': z('classic-hala', 'Urządzenia E/Classic w hali magazynowej'),
  'classic-okno': z('classic-okno', 'Okno obsługowe E/Classic z tacą pełną części'),
  'classic-ekran': z('classic-ekran', 'Ekran nad tacą z częściami w oknie E/Classic'),
  'classic-polki': z('classic-polki', 'Tace z częściami wewnątrz urządzenia E/Classic'),
  'classic-wnetrze': z('classic-wnetrze', 'Wnętrze windy magazynowej E/Classic'),
  'classic-bryla': z('classic-bryla', 'Urządzenie E/Classic w hali, widok całej bryły'),
  'classic-operator': z('classic-operator', 'Operator przy ekranie urządzenia E/Classic'),
  'classic-taca': z('classic-taca', 'Taca z częściami w oknie obsługowym E/Classic'),
  'hybryda': z('hybryda', 'Effimat 4 i E/Classic obok siebie w jednej hali'),
  'dwie-osoby-classic': z('dwie-osoby-classic', 'Effimat 4 i E/Classic, obok dwie osoby dla skali'),
  // --- Części, pojemniki, sterowanie ---
  'czesci-pojemniki': z('czesci-pojemniki', 'Pojemniki z drobnymi częściami'),
  'szafa-sterownicza': z('szafa-sterownicza', 'Szafa sterownicza urządzenia z okablowaniem'),
  // --- Transport ---
  'amr-odbior': z('amr-odbior', 'Robot mobilny odbiera pojemniki z urządzenia Effimat'),
  'przenosnik-luk': z('przenosnik-luk', 'Pojemnik na łuku przenośnika rolkowego'),
  'przenosnik-brama': z('przenosnik-brama', 'Pojemnik wjeżdża przenośnikiem do urządzenia'),
  'przenosnik-rolki': z('przenosnik-rolki', 'Pojemnik na przenośniku rolkowym przy urządzeniu Effimat'),
  'pojemniki-rzad': z('pojemniki-rzad', 'Rząd pojemników podanych do pobrania'),
  'effimat-przenosnik': z('effimat-przenosnik', 'Urządzenia Effimat połączone przenośnikiem rolkowym'),
  'transport-podawanie': z('aurema-transport-podawanie-v2', 'Pojemnik na przenośniku rolkowym przy urządzeniu Effimat'),
  'roboty-kompletacja': z('roboty-kompletacja', 'Dwa ramiona robotów pobierają towar z pojemników przy urządzeniu Effimat'),
  // --- Producent, montaż, serwis ---
  'siedziba-effimat': z('siedziba-effimat', 'Siedziba EFFIMAT w Odense, Dania'),
  'siedziba-slonce': z('siedziba-slonce', 'Siedziba EFFIMAT w Odense o wschodzie słońca'),
  'onas-odense': z('aurema-onas-odense-v2', 'Siedziba EFFIMAT w Odense, Dania'),
  'montaz-effimat': z('montaz-effimat', 'Pracownik producenta przy montażu urządzenia Effimat'),
  'montaz-okablowanie': z('montaz-okablowanie', 'Montaż okablowania urządzenia w zakładzie producenta'),
  'montaz-serwis': z('montaz-serwis', 'Technik producenta przy szafie sterowniczej urządzenia'),
  'serwis-effimat': z('aurema-serwis-effimat', 'Serwisant Effimat przy automatycznym magazynie Effimat 4'),
  'porter-lozko': z('porter-lozko', 'Urządzenie E/Porter z łóżkiem szpitalnym w oknie'),
  // --- Kadry z filmów klientów producenta ---
  'klatka-sinful': z('aurema-klatka-sinful', 'Ibrahim Kara, dyrektor logistyki Sinful, przy magazynie Effimat', { napisy: true }),
  'klatka-skatepro': z('aurema-klatka-skatepro', 'Carsten, CEO SkatePro, przy magazynach Effimat', { napisy: true }),
  'klatka-kvik': z('aurema-klatka-kvik', 'Mathias z Kvik przy magazynie Effimat', { napisy: true }),
  'klatka-godstrup': z('aurema-klatka-godstrup', 'Claus Dam, technik szpitala w Gødstrup, przy urządzeniu Effimat', { napisy: true }),
};

export type WpisFilmu = { plik: string; plakat?: string; opis: string; petla: boolean };

export const FILMY: Record<string, WpisFilmu> = {
  // Pętle bez dźwięku (odtwarzają się same, w tle)
  'petla-okno': { plik: 'aurema-petla-okno.mp4', plakat: 'aurema-poster-petla-okno.webp', opis: 'Pojemnik podjeżdża do okna pobrania', petla: true },
  'petla-pojemniki': { plik: 'aurema-petla-pojemniki.mp4', plakat: 'aurema-poster-petla-pojemniki.webp', opis: 'Pojemniki podawane do okna pobrania', petla: true },
  'petla-przenosnik': { plik: 'aurema-petla-przenosnik-v2.mp4', plakat: 'aurema-poster-petla-przenosnik.webp', opis: 'Pojemniki jadą przenośnikiem', petla: true },
  'petla-eclassic': { plik: 'aurema-petla-eclassic.mp4', plakat: 'aurema-poster-petla-eclassic.webp', opis: 'E/Classic podaje tacę do okna obsługowego', petla: true },
  'petla-hybryda': { plik: 'aurema-petla-hybryda.mp4', plakat: 'aurema-poster-petla-hybryda.webp', opis: 'Effimat 4 i E/Classic pracują obok siebie', petla: true },
  'petla-montaz': { plik: 'aurema-petla-montaz.mp4', plakat: 'aurema-poster-petla-montaz.webp', opis: 'Montaż urządzenia u producenta', petla: true },
  // Filmy z realizacji (otwierają się w oknie, z dźwiękiem)
  'film-sinful': { plik: 'aurema-film-sinful.mp4', plakat: 'aurema-klatka-sinful.webp', opis: 'Sinful: film z wdrożenia', petla: false },
  'film-skatepro': { plik: 'aurema-film-skatepro.mp4', plakat: 'aurema-klatka-skatepro.webp', opis: 'SkatePro: film z wdrożenia', petla: false },
  'film-kvik': { plik: 'aurema-film-kvik.mp4', plakat: 'aurema-klatka-kvik.webp', opis: 'Kvik: film z wdrożenia', petla: false },
  'film-godstrup': { plik: 'aurema-film-godstrup.mp4', plakat: 'aurema-klatka-godstrup.webp', opis: 'Szpital Gødstrup: film z wdrożenia', petla: false },
};

/** Logotypy firm z paska na stronie głównej (pliki w public/media). */
export const LOGOTYPY = [
  { nazwa: 'SkatePro', plik: 'logo-skatepro.svg', szer: 147, wys: 64 },
  { nazwa: 'Sativa', plik: 'logo-sativa.png', szer: 629, wys: 240 },
  { nazwa: 'Sinful', plik: 'logo-sinful.svg', szer: 158, wys: 40 },
  { nazwa: 'Kamstrup', plik: 'logo-kamstrup.svg', szer: 544, wys: 123 },
  { nazwa: 'Bosch', plik: 'logo-bosch.svg', szer: 433, wys: 97 },
  { nazwa: 'Besko', plik: 'logo-besko.png', szer: 786, wys: 200 },
];

export function wymiaryObrazu(klucz: string): { w: number; h: number } {
  const wpis = OBRAZY[klucz];
  if (!wpis) throw new Error(`media.ts: nie ma obrazu o kluczu „${klucz}”`);
  const w = (wymiary as Record<string, { w: number; h: number }>)[wpis.plik];
  if (!w) throw new Error(`media-wymiary.json: brak wymiarów pliku ${wpis.plik}`);
  return w;
}

// Czym zastąpić obrazy z obecnej strony (stare pliki z /media/2026/11 były wygenerowane przez AI):
// stara nazwa pliku -> klucz z OBRAZY albo null, gdy nie ma prawdziwego zdjęcia (wtedy pole obraz pomijamy).
export const ZAMIAST: Record<string, string | null> = {
  'aurema-tech-skladowanie.webp': 'classic-okno',
  'aurema-tech-transport.webp': 'amr-odbior',
  'aurema-tech-kompletacja.webp': 'pojemnik-przegrody',
  'aurema-tech-oprogramowanie.webp': 'classic-ekran',
  'aurema-kompletacja-okno-v2.webp': 'kompletacja-okno',
  'aurema-przed-po-kolor.webp': null,
  'aurema-przed-po-przed.webp': null,
  'aurema-stanowisko-rece-ekran.webp': 'operator-effimat4',
  'aurema-pomoc-hero.webp': 'dwie-osoby-classic',
  'aurema-onas-zespol.webp': null,
  'aurema-onas-odense-v2.webp': 'siedziba-slonce',
  'aurema-onas-effimat-ludzie.webp': 'hybryda',
  'aurema-branze-produkcja.webp': 'czesci-pojemniki',
  'aurema-branze-ecommerce.webp': 'effimat-linia',
  'aurema-branze-fulfilment.webp': 'classic-hala',
  'aurema-kompletacja-strefa.webp': 'operator-effimat4',
  'aurema-kompletacja-ptl-regaly.webp': null,
  'aurema-kompletacja-ptl-wozek.webp': null,
  'aurema-kompletacja-put-regaly.webp': null,
  'aurema-kompletacja-bufor.webp': null,
  'aurema-transport-hala.webp': 'effimat-przenosnik',
  'aurema-transport-podawanie-v2.webp': 'przenosnik-brama',
  'aurema-transport-przenosniki.webp': 'przenosnik-rolki',
  'aurema-transport-amr.webp': 'amr-odbior',
  'aurema-transport-agv.webp': null,
  'aurema-skladowanie-effimat4-v3.webp': 'effimat4-okno',
  'aurema-pojemnik-czesci-v2.webp': 'czesci-pojemniki',
  'aurema-pojemnik-elektronika.webp': null,
  'aurema-pojemnik-kosmetyki.webp': null,
  'aurema-pojemnik-odziez.webp': null,
  'aurema-pojemnik-ksiazki.webp': null,
  'aurema-pojemnik-serwis.webp': null,
  'aurema-oprogramowanie-pojemnik-v2.webp': 'oprogramowanie-pojemnik',
  'aurema-oprogramowanie-okno-v3.webp': 'oprogramowanie-okno',
  'aurema-oprogramowanie-hala-v2.webp': 'oprogramowanie-hala',
  'aurema-serwis-effimat.webp': 'serwis-effimat',
  'aurema-realizacja-besko.webp': null,
  'aurema-realizacja-cykelpartner.webp': null,
  'aurema-realizacja-ofite.webp': null,
  'aurema-klatka-sinful.webp': 'klatka-sinful',
  'aurema-klatka-skatepro.webp': 'klatka-skatepro',
  'aurema-klatka-kvik.webp': 'klatka-kvik',
  'aurema-klatka-godstrup.webp': 'klatka-godstrup',
};
