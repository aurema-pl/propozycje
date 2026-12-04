import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'kontakt',
  tytul: 'Kontakt - AUREMA',
  opis: 'Porozmawiajmy o Twoim magazynie. Bez wyceny i danych technicznych na start.',
  sekcje: [
    {
      typ: 'wstep',
      tytul: 'Nie musisz być pewny, że to dla Ciebie',
      lead: 'Zostaw kontakt i pogadajmy. Jeśli okaże się, że to jeszcze nie ten moment, powiemy Ci to wprost.',
    },
    {
      typ: 'formularz',
      id: 'formularz',
      rodzaj: 'kontakt',
      tytul: 'Kontakt',
      pola: [
        { etykieta: 'Firma', podpowiedz: 'Nazwa firmy', rodzaj: 'tekst', wymagane: true, blad: 'Uzupełnij to pole' },
        { etykieta: 'Telefon albo e-mail', podpowiedz: 'Jak najłatwiej Cię złapać', rodzaj: 'tekst', wymagane: true, blad: 'Uzupełnij to pole' },
      ],
      przycisk: 'Wyślij i porozmawiajmy',
      dopisek: 'Nie zapisujemy Cię do newslettera i nie przekazujemy Twoich danych dalej.',
      link: { tekst: 'Polityka prywatności', href: '/polityka-prywatnosci/' },
    },
    {
      typ: 'kroki',
      tytul: 'Co się stanie dalej',
      lead: 'Wycena nie powstaje na tym etapie i nie prosimy Cię o żadne dane techniczne przed rozmową.',
      kroki: [
        { tytul: 'Odezwiemy się w jeden dzień roboczy', tekst: '[DO POTWIERDZENIA: czy jeden dzień jest realny przy trzyosobowym zespole]' },
        { tytul: 'Ustalamy 30 minut online', tekst: 'Pytamy o Twój proces, Ty pytasz o nas.' },
        { tytul: 'Dostajesz uczciwą odpowiedź', tekst: 'Albo mówimy, co dalej, albo mówimy, że to jeszcze nie ten moment.' },
      ],
    },
    {
      typ: 'kanaly',
      tytul: 'Wolisz inaczej',
      kanaly: [
        { etykieta: 'Telefon', teksty: ['[DO UZUPEŁNIENIA]'] },
        { etykieta: 'E-mail', teksty: ['[DO UZUPEŁNIENIA]'] },
        {
          etykieta: 'LinkedIn',
          linki: [
            { tekst: 'Ewa Kowalska', href: 'https://www.linkedin.com/in/ewakowalska-fkidea/' },
            { tekst: 'Marcin Maj', href: 'https://www.linkedin.com/in/marcinmaj2016/' },
          ],
        },
        { etykieta: 'Adres', teksty: ['Książenice', 'ul. Dereniowa 25, 05-825'] },
        { etykieta: 'Dane spółki', teksty: ['AUREMA sp. z o.o.', 'KRS 0001256028 · NIP 5291870670 · REGON 545317864'] },
      ],
    },
    {
      typ: 'karty',
      tytul: 'Jeszcze nie teraz? Zacznij od małego kroku',
      elementy: [],
      linki: [
        { tekst: 'Policz koszt swojego procesu', href: '/#kalkulator' },
        { tekst: 'Zobacz nasze technologie', href: '/technologia/' },
        { tekst: 'Pobierz katalog i layouty', href: '/materialy-do-pobrania/' },
        { tekst: 'Zajrzyj do naszej społeczności', href: '/spolecznosc/' },
      ],
    },
    {
      typ: 'tekst',
      nadtytul: 'Nie musisz jeszcze dzwonić',
      tytul: 'Dołącz do naszej społeczności',
      akapity: ['Miejsce dla ludzi, którzy myślą o automatyzacji albo już z nią pracują. Bez handlowca w tle.'],
      punkty: [
        'Filmy szkoleniowe do systemu.',
        'Pytania z hali i odpowiedzi na nie.',
        'Kanał, w którym operatorzy pytają operatorów.',
      ],
      przyciski: [{ tekst: 'Wejdź do społeczności', href: '/spolecznosc/' }],
    },
  ],
};

export default strona;
