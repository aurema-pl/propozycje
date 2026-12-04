import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'materialy-do-pobrania',
  tytul: 'Materiały do pobrania - AUREMA',
  opis: '',
  sekcje: [
    {
      typ: 'wstep',
      tytul: 'Materiały do pobrania',
      lead: 'Katalog, przykładowe układy hali, karta danych i lista pytań do audytu. W jednym miejscu.',
    },
    {
      typ: 'pliki',
      nadtytul: 'Pliki PDF',
      tytul: 'Do pobrania',
      pliki: [
        {
          nazwa: 'Broszura Effimat 4',
          opis: 'Kompletacja goods-to-person: do 320 pojemników na godzinę, do 5 pojemników w jednym cyklu i do 75% mniej zajętej powierzchni. PDF, 2 strony.',
          format: 'PDF',
          href: '/media/2026/12/aurema-broszura-effimat-4.pdf',
          akcja: 'Pobierz',
        },
        {
          nazwa: 'Broszura E/Classic',
          opis: 'Regał windowy na 12,6 m² podstawy: towary do 400 cm długości, do 500 kg na półkę i do 80 półek na godzinę. PDF, 2 strony.',
          format: 'PDF',
          href: '/media/2026/12/aurema-broszura-e-classic.pdf',
          akcja: 'Pobierz',
        },
        {
          nazwa: 'Katalog produktu',
          opis: '[DO POTWIERDZENIA: czy mamy prawo publikować katalog producenta i czy istnieje wersja polska]',
          format: 'PDF',
          href: '/kontakt/',
          akcja: 'Poproś o plik',
        },
        {
          nazwa: 'Przykładowe układy hali',
          opis: '[DO POTWIERDZENIA: prawo do publikacji layoutów]',
          format: 'PDF',
          href: '/kontakt/',
          akcja: 'Poproś o plik',
        },
        {
          nazwa: 'Karta danych technicznych',
          opis: '[DO PRZYGOTOWANIA, po uzupełnieniu tabel na /produkt]',
          format: 'PDF',
          href: '/kontakt/',
          akcja: 'Poproś o plik',
        },
        {
          nazwa: 'Lista pytań do audytu',
          opis: 'Pytania i liczby, które warto zebrać przed rozmową o automatyzacji magazynu.',
          format: 'PDF',
          href: '/kontakt/',
          akcja: 'Poproś o plik',
        },
      ],
      stopka: 'Jeśli czegoś tu brakuje, napisz i wyślemy. Także wtedy, gdy tego jeszcze nie opublikowaliśmy.',
    },
    {
      typ: 'karty',
      tytul: 'Czego tu nie znajdziesz',
      elementy: [
        { tytul: 'Cennika', tekst: 'Nie kotwiczymy ceny bez znajomości Twojego procesu.' },
        { tytul: '[DO UZUPEŁNIENIA]', tekst: '[DO UZUPEŁNIENIA: drugi brak i jedno zdanie, dlaczego go tu nie ma]' },
      ],
    },
    {
      typ: 'cta',
      tytul: 'Przeczytałeś i chcesz porozmawiać?',
      przycisk: { tekst: 'Umów rozmowę', href: '/kontakt/' },
    },
  ],
};

export default strona;
