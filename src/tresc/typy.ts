// Kształt treści serwisu. Treść jest wspólna dla wszystkich pięciu propozycji:
// teksty pochodzą 1:1 z obecnej strony aurema.pl i żadna propozycja ich nie zmienia,
// zmienia tylko sposób pokazania. Każda propozycja ma własne komponenty, które rysują te typy.
//
// Zasady zapisu treści:
// - teksty to zwykłe napisy, bez HTML i bez encji (&nbsp; dopisuje się samo przy wyświetlaniu),
// - polskie cudzysłowy „…” zostają w tekście,
// - znaczniki robocze [DO POTWIERDZENIA…], [DO UZUPEŁNIENIA…] zostają dosłownie,
// - odnośniki wewnętrzne zapisujemy jak na stronie: '/kontakt/', '/#kalkulator', '#porownanie',
// - obrazy i filmy wskazujemy kluczem z media.ts (nigdy ścieżką).

export type Link = { tekst: string; href: string };

/** Klucz obrazu z media.ts, np. 'effimat-linia'. */
export type Obraz = string;
/** Klucz filmu z media.ts (pętla bez dźwięku albo film z realizacji), np. 'petla-okno'. */
export type Film = string;

/** Podpowiedź z oryginału, jakie tło miała sekcja. Propozycja może ją pominąć. */
export type Ton = 'jasny' | 'ciemny' | 'akcent' | 'zielony';

type Baza = {
  /** Kotwica sekcji (id w HTML), jeśli prowadzą do niej odnośniki, np. 'porownanie'. */
  id?: string;
  ton?: Ton;
};

/** Góra podstrony: tytuł H1, wstęp, przyciski. */
export type Wstep = Baza & {
  typ: 'wstep';
  nadtytul?: string;
  tytul: string;
  lead?: string;
  lead2?: string;
  przyciski?: Link[];
  obraz?: Obraz;
  /** Krótkie odnośniki pod tytułem (np. lista obszarów albo realizacji). */
  kotwice?: Link[];
};

export type Karta = {
  nadtytul?: string;
  /** Duża liczba albo numer, np. '15 +' lub '01'. */
  liczba?: string;
  tytul: string;
  tekst?: string;
  tekst2?: string;
  obraz?: Obraz;
  film?: Film;
  punkty?: string[];
  /** Pary etykieta + tekst, np. „Kiedy ma sens” / „O czym pamiętać” albo „Co boli” / „Co się zmienia”. */
  pary?: { etykieta: string; tekst: string }[];
  link?: Link;
};

/** Zestaw kart albo punktów z tytułami (od 2 do 6 elementów). */
export type Karty = Baza & {
  typ: 'karty';
  nadtytul?: string;
  tytul?: string;
  lead?: string;
  /** Łańcuch pojęć pokazywany jako przepływ, np. ['Twój system', 'Zlecenie', 'Urządzenie']. */
  lancuch?: string[];
  elementy: Karta[];
  /** Zdjęcie albo film obok kart (jedno na sekcję). */
  obraz?: Obraz;
  film?: Film;
  podpisMedia?: string;
  stopka?: string;
  link?: Link;
  linki?: Link[];
};

/** Ponumerowane kroki. */
export type Kroki = Baza & {
  typ: 'kroki';
  nadtytul?: string;
  tytul: string;
  lead?: string;
  kroki: { nr?: string; tytul?: string; tekst: string; dopisek?: string }[];
  obraz?: Obraz;
  film?: Film;
  podpisMedia?: string;
  galeria?: Obraz[];
  stopka?: string;
  link?: Link;
};

/** Wyróżnione liczby z opisem. */
export type Liczby = Baza & {
  typ: 'liczby';
  nadtytul?: string;
  tytul?: string;
  lead?: string;
  elementy: { wartosc: string; opis: string; link?: Link }[];
};

/** Realizacje. Pełne dane są w realizacje.ts, tu wskazujemy je po id. */
export type Realizacje = Baza & {
  typ: 'realizacje';
  nadtytul?: string;
  tytul?: string;
  lead?: string;
  /** 'pelne': cała realizacja z opisem i trzema liczbami; 'skrot': zdjęcie, nazwa i jedna liczba. */
  tryb: 'pelne' | 'skrot';
  elementy: {
    id: string;
    /** Jeśli na tej stronie wiersz nad nazwą brzmi inaczej niż w realizacje.ts. */
    meta?: string;
    /** Jedna liczba pokazana w trybie 'skrot' (tak jak na tej stronie). */
    wartosc?: string;
    opis?: string;
  }[];
  dopisek?: string;
  link?: Link;
};

/** Jedna albo dwie listy punktów, np. „Ma sens, jeśli” / „Raczej nie, jeśli”. */
export type Listy = Baza & {
  typ: 'listy';
  nadtytul?: string;
  tytul?: string;
  lead?: string;
  kolumny: {
    nadtytul?: string;
    tytul?: string;
    /** 'tak': lista pozytywna, 'nie': lista negatywna. */
    znak?: 'tak' | 'nie';
    punkty: string[];
    stopka?: string;
  }[];
  /** Małe kafle ze zdjęciem i podpisem (np. co mieści się w pojemniku). */
  kafle?: { obraz?: Obraz; podpis: string }[];
  /** Pasek proporcji, np. „ok. 90% asortymentu: do pojemnika” i „reszta: jak dziś”. */
  pasek?: { tekst: string; udzial: number }[];
  stopka?: string;
  link?: Link;
};

/** Tabela porównawcza albo lista parametrów (wtedy dwie kolumny: nazwa i wartość). */
export type Tabela = Baza & {
  typ: 'tabela';
  tytul: string;
  lead?: string;
  /** Nagłówki kolumn. Pierwsza kolumna to nazwa wiersza. `rzut`: wymiary zabudowy w mm [szerokość, głębokość], rysowane w skali. */
  naglowki?: { tytul: string; opis?: string; rzut?: [number, number] }[];
  /** Schemat obok tabeli. 'pojemnik': pojemnik z przegrodami zaznaczonymi linią przerywaną. */
  rysunek?: 'pojemnik';
  wiersze: string[][];
  dopisek?: string;
};

export type Pliki = Baza & {
  typ: 'pliki';
  nadtytul?: string;
  tytul: string;
  lead?: string;
  pliki: { nazwa: string; opis: string; format?: string; href: string; akcja: string }[];
  stopka?: string;
};

export type Faq = Baza & {
  typ: 'faq';
  tytul: string;
  pytania: { pytanie: string; odpowiedz: string }[];
  link?: Link;
  /** Ramka obok pytań. */
  bok?: { tytul: string; tekst: string; przyciski: Link[] };
};

/** Wezwanie do rozmowy (zwykle na końcu strony). */
export type Cta = Baza & {
  typ: 'cta';
  tytul: string;
  tekst?: string;
  przycisk: Link;
};

export type Zespol = Baza & {
  typ: 'zespol';
  tytul: string;
  osoby: { rola: string; imie: string; tekst: string }[];
  filmy?: Film[];
};

/** Blok tekstu z opcjonalnym zdjęciem, filmem, punktami i ramkami. */
export type Tekst = Baza & {
  typ: 'tekst';
  nadtytul?: string;
  tytul?: string;
  akapity?: string[];
  punkty?: string[];
  /** Małe ramki z tytułem i tekstem pod akapitami. */
  ramki?: { tytul: string; tekst: string; link?: Link }[];
  obraz?: Obraz;
  obrazy?: Obraz[];
  film?: Film;
  przyciski?: Link[];
};

export type Formularz = Baza & {
  typ: 'formularz';
  rodzaj: 'kontakt' | 'pytanie';
  nadtytul?: string;
  tytul?: string;
  lead?: string;
  pola: { etykieta: string; podpowiedz?: string; rodzaj: 'tekst' | 'dlugi'; wymagane?: boolean; blad?: string }[];
  przycisk: string;
  dopisek?: string;
  link?: Link;
};

/** Dane kontaktowe i dane spółki. */
export type Kanaly = Baza & {
  typ: 'kanaly';
  tytul: string;
  kanaly: { etykieta: string; teksty?: string[]; linki?: Link[] }[];
};

/** Porównanie „Przed” i „Po”. Propozycja rysuje je po swojemu. */
export type PrzedPo = Baza & {
  typ: 'przedpo';
  etykiety: [string, string];
  opisPrzed: string;
  opisPo: string;
};

/** Kalkulator potencjału automatyzacji. Treść w glowna.ts (kalkulator). */
export type Kalkulator = Baza & { typ: 'kalkulator' };

export type Prawne = Baza & {
  typ: 'prawne';
  tytul: string;
  akapity: string[];
};

export type Sekcja =
  | Wstep
  | Karty
  | Kroki
  | Liczby
  | Realizacje
  | Listy
  | Tabela
  | Pliki
  | Faq
  | Cta
  | Zespol
  | Tekst
  | Formularz
  | Kanaly
  | PrzedPo
  | Kalkulator
  | Prawne;

export type Strona = {
  /** Ścieżka bez ukośników na końcach: 'kontakt', 'technologia/skladowanie'. */
  slug: string;
  /** Tytuł w karcie przeglądarki i w Google. */
  tytul: string;
  /** Opis dla Google. */
  opis: string;
  /** Okruszki nad tytułem, bez bieżącej strony, np. [{ tekst: 'Technologia', href: '/technologia/' }]. */
  okruszki?: Link[];
  sekcje: Sekcja[];
};

/** Realizacja (wdrożenie technologii Effimat u klienta producenta). */
export type Realizacja = {
  id: string;
  nazwa: string;
  /** Wiersz nad nazwą, np. 'Dania · Dystrybucja części zamiennych'. */
  meta: string;
  /** Skład instalacji. */
  konfiguracja: string;
  opis: string;
  liczby: { wartosc: string; opis: string }[];
  obraz?: Obraz;
  /** Opis osoby i miejsca z kadru filmu (tekst alternatywny zdjęcia). */
  film?: Film;
  ton?: Ton;
};
