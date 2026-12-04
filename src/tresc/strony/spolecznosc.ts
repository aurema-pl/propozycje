import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'spolecznosc',
  tytul: 'Nasza społeczność - AUREMA',
  opis: 'Porównania rozwiązań, pytania z hali i krótkie filmy o intralogistyce.',
  sekcje: [
    {
      typ: 'wstep',
      tytul: 'Intralogistyka bez tajemnic',
      lead: 'Porównania rozwiązań, odpowiedzi na pytania z hali i krótkie filmy.',
      lead2: 'Piszemy o tym, co działa w magazynach, nie tylko o tym, co sprzedajemy.',
    },
    {
      typ: 'karty',
      tytul: 'Wiedza w praktyce',
      lead: 'Wideo albo krótki artykuł. Porównania rozwiązań i konkretne sytuacje z hali.',
      elementy: [
        { nadtytul: 'Wideo szkoleniowe · 4–6 min', tytul: 'Shuttle, miniload czy regał pionowy?', tekst: 'Czym się różnią i kiedy który ma sens.', obraz: 'classic-okno' },
        { nadtytul: 'Wideo szkoleniowe · 4–6 min', tytul: 'Kiedy Pick-to-Light ma sens, a kiedy nie', tekst: 'Trzy pytania, które warto zadać przed zakupem.', obraz: 'pojemnik-przegrody' },
        { nadtytul: 'Wideo szkoleniowe · 4–6 min', tytul: 'Pięć miejsc, w których kompletacja traci czas', tekst: 'I dlaczego nie każde wymaga automatyzacji.', obraz: 'classic-ekran' },
      ],
    },
    {
      id: 'zadaj-pytanie',
      typ: 'formularz',
      rodzaj: 'pytanie',
      nadtytul: 'Pytania z hali',
      tytul: 'Zadaj pytanie',
      lead: 'Zadaj pytanie, odpowiemy publicznie, żeby skorzystał każdy, kto trafi tu po Tobie.',
      pola: [
        { etykieta: 'Twoje pytanie', podpowiedz: 'Na przykład: ile miejsca potrzeba na regał pionowy?', rodzaj: 'dlugi', wymagane: true, blad: 'Uzupełnij to pole' },
        { etykieta: 'Podpis', podpowiedz: 'Imię lub firma', rodzaj: 'tekst' },
      ],
      przycisk: 'Wyślij pytanie',
      dopisek: 'Bez zakładania konta. Podpis nieobowiązkowy.',
      link: { tekst: 'Polityka prywatności', href: '/polityka-prywatnosci/' },
    },
    {
      typ: 'faq',
      tytul: 'Pytania z hali',
      pytania: [
        { pytanie: '[Pytanie 1 — z realnych rozmów wdrożeniowych]', odpowiedz: 'Odpowiedź, dwie linijki maksimum.' },
        { pytanie: '[Pytanie 2]', odpowiedz: 'Odpowiedź, dwie linijki maksimum.' },
        { pytanie: '[Pytanie 3]', odpowiedz: 'Odpowiedź, dwie linijki maksimum.' },
        { pytanie: '[Pytanie 4]', odpowiedz: 'Odpowiedź, dwie linijki maksimum.' },
      ],
    },
    {
      typ: 'tekst',
      tytul: 'Co nowego',
      akapity: ['Zmiany w branży, nowe rozwiązania w naszym portfolio, rzeczy, których nauczyliśmy się u klientów.'],
    },
    {
      typ: 'cta',
      tytul: 'Sprawdźmy, czy to dobry ruch',
      przycisk: { tekst: 'Umów rozmowę', href: '/kontakt/' },
    },
  ],
};

export default strona;
