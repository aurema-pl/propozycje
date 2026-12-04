import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'o-nas',
  tytul: 'O nas - AUREMA',
  opis: 'Od kilkunastu lat wdrażamy automatykę magazynową. Partner technologiczny: Effimat.',
  sekcje: [
    {
      typ: 'wstep',
      tytul: 'Ludzie, którzy to już robili',
      lead: 'Projektujemy i wdrażamy automatykę magazynową od kilkunastu lat. Technologia, którą przynosimy, pracuje w europejskich magazynach w ponad 370 urządzeniach.',
    },
    {
      typ: 'tekst',
      tytul: 'Nasz partner technologiczny',
      akapity: [
        'Pracujemy z Effimat Storage Technology A/S z Odense w Danii. Nie jesteśmy producentem i nie udajemy, że nim jesteśmy. Projektujemy proces i wdrażamy ich urządzenia w Polsce.',
      ],
      obrazy: ['siedziba-slonce', 'hybryda'],
      film: 'petla-montaz',
    },
    {
      typ: 'liczby',
      elementy: [
        { wartosc: '120+', opis: 'automatycznych magazynów buforowych Effimat 4 w pracy na świecie' },
        { wartosc: '250+', opis: 'klasycznych wind magazynowych E/Classic' },
        { wartosc: '7', opis: 'wdrożeń opisanych z liczbami, do sprawdzenia', link: { tekst: 'Realizacje', href: '/realizacje/' } },
        { wartosc: 'ISO 9001', opis: 'w systemie zarządzania producenta' },
      ],
    },
    {
      typ: 'karty',
      tytul: 'Kto za co odpowiada',
      elementy: [
        { tytul: 'Producent', tekst: 'Producent odpowiada za konstrukcję, części i rozwój oprogramowania.' },
        {
          tytul: 'Aurema',
          tekst: 'My odpowiadamy za to, czy w Twoim magazynie ma to sens, jak zaprojektować wokół tego proces i co się dzieje po montażu.',
        },
      ],
      stopka: 'Dlatego nie jesteśmy jedynym punktem podparcia. Za konstrukcją stoi producent z własnym zapleczem serwisowym.',
      link: { tekst: 'Zobacz wdrożenia', href: '/realizacje/' },
    },
    {
      typ: 'realizacje',
      tryb: 'skrot',
      tytul: 'Magazyny, w których to działa',
      lead: 'Wdrożenia Effimat w Europie, opisane liczbami ich klientów. Każdą z nich możesz sprawdzić u źródła.',
      elementy: [
        { id: 'besko', wartosc: '79% ↓', opis: 'obniżenie kosztu kompletacji jednej linii zamówienia' },
        { id: 'sinful', wartosc: '2500 m² → 100 m²', opis: 'zmniejszenie strefy pickingu' },
        { id: 'skatepro', wartosc: '3×', opis: 'szybszy picking' },
        { id: 'kvik', wartosc: '3×', opis: 'szybszy picking' },
        { id: 'cykelpartner', wartosc: '3 lata', opis: 'zakładany zwrot, nie potwierdzony po wdrożeniu' },
        { id: 'szpital-godstrup', wartosc: '4', opis: 'wieże E/Porter przy oddziałach' },
        { id: 'ofite', wartosc: '3 000+', opis: 'numerów części w systemie' },
      ],
      link: { tekst: 'Wszystkie realizacje', href: '/realizacje/' },
    },
    {
      typ: 'zespol',
      tytul: 'Trzy różne kompetencje. Jedna odpowiedzialność za projekt.',
      osoby: [
        {
          rola: 'Projektowanie i technika',
          imie: 'Marcin Maj',
          tekst: 'Odpowiada za to, czy proponowany układ w ogóle zadziała w Twojej hali. Projektował automatyczne regały wysokiego składowania i układnicę magazynową, prowadził zespół inżynierów od koncepcji do wdrożenia produkcyjnego.',
        },
        {
          rola: 'Klienci i wdrożenia',
          imie: 'Ewa Kowalska',
          tekst: 'Odpowiada za to, co dzieje się między podpisaniem umowy a dniem, w którym proces działa. Dwanaście lat w tej samej branży, po stronie realizacji kontraktów i obsługi klienta. Jej teza: decyzja o zakupie automatyki rzadko zależy od parametrów, decyduje to, ile ryzyka bierzesz na siebie.',
        },
        {
          rola: 'Integracje i warstwa techniczna',
          imie: 'Paweł Traczyński',
          tekst: 'Odpowiada za rozmowę z Twoim działem IT i za to, żeby maszyna dogadała się z Twoim WMS. Recenzuje każdą liczbę, która pojawia się na tej stronie.',
        },
      ],
      filmy: ['petla-hybryda', 'petla-przenosnik'],
    },
    {
      typ: 'karty',
      tytul: 'Trzy rzeczy, których się trzymamy',
      elementy: [
        { tytul: 'Najpierw Twój proces, potem propozycja', tekst: 'Dlatego nie ma u nas szybkiej wyceny online. To decyzja, nie zaniedbanie.' },
        { tytul: 'Uczymy Cię obsługi', tekst: 'Celem jest Twoja samodzielność, nie abonament na naszą wiedzę.' },
        { tytul: 'Mówimy „nie”, kiedy trzeba', tekst: 'Także wtedy, gdy oznacza to brak sprzedaży.' },
      ],
    },
    {
      typ: 'tekst',
      nadtytul: 'Po co jesteśmy',
      tytul: 'Odzyskujemy czas, porządkujemy proces, stabilizujemy biznes.',
      akapity: ['Można inaczej. Magazyn, który przez dziesięć lat działał tak samo, da się poukładać od nowa.'],
      punkty: ['Krótsza droga do towaru', 'Powtarzalna praca na zmianie', 'Mniejsza zależność od rotacji'],
    },
    {
      typ: 'cta',
      tytul: 'Sprawdźmy, czy to dobry ruch',
      przycisk: { tekst: 'Umów rozmowę', href: '/kontakt/' },
    },
  ],
};

export default strona;
