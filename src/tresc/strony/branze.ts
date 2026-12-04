import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'branze',
  tytul: 'Branże - AUREMA',
  opis: 'Automatyzacja magazynu dla produkcji, e-commerce i fulfilmentu.',
  sekcje: [
    {
      typ: 'wstep',
      tytul: 'Różne branże\nten sam powód zakupu',
    },
    {
      typ: 'karty',
      tytul: 'Wybierz swoją',
      elementy: [
        {
          tytul: 'Produkcja',
          obraz: 'czesci-pojemniki',
          pary: [
            { etykieta: 'Co boli', tekst: 'Linia czeka na komponent, a magazynier szuka go na regale.' },
            { etykieta: 'Co się zmienia', tekst: 'Komponent przyjeżdża na stanowisko, a system wie, ile zostało, bez inwentaryzacji na kartce.' },
            { etykieta: 'Pytanie do sprawdzenia', tekst: 'Ile razy na zmianę produkcja stoi z powodu braku komponentów?' },
          ],
          link: { tekst: 'Umów rozmowę', href: '/kontakt/' },
        },
        {
          tytul: 'E-commerce',
          obraz: 'effimat-linia',
          pary: [
            { etykieta: 'Co boli', tekst: 'Szczyt sezonu, którego nie da się obstawić ludźmi, i zwroty po pomyłkach.' },
            { etykieta: 'Co się zmienia', tekst: 'Ten sam zespół obsługuje wyższy wolumen, technologia zmniejsza ilość pomyłek.' },
            { etykieta: 'Pytanie do sprawdzenia', tekst: 'Ile osób kompletuje u Ciebie w listopadzie, a ile w lutym?' },
          ],
          link: { tekst: 'Umów rozmowę', href: '/kontakt/' },
        },
        {
          tytul: 'Fulfilment i 3PL',
          obraz: 'classic-hala',
          pary: [
            { etykieta: 'Co boli', tekst: 'Musisz mieć stabilny proces przy niestabilnych klientach, wolumenach i długości kontraktów.' },
            { etykieta: 'Co się zmienia', tekst: 'Wydajność magazynu nie spada, gdy rośnie wolumen albo rotuje zespół. Kompletacja jest powtarzalna niezależnie od tego, kto stoi przy stanowisku, a nowego klienta wdrażasz w kilka dni, nie tygodni.' },
            { etykieta: 'Pytanie do sprawdzenia', tekst: 'Czy kontrakt z klientem jest dłuższy niż okres zwrotu z inwestycji?' },
          ],
          link: { tekst: 'Umów rozmowę', href: '/kontakt/' },
        },
      ],
    },
    {
      typ: 'listy',
      tytul: 'Kiedy automatyzacja nie jest dobrym ruchem',
      kolumny: [
        {
          znak: 'nie',
          punkty: [
            'Kompletację robi jedna osoba i nie jest wąskim gardłem.',
            'Wydajesz głównie całe palety, nie drobne pozycje.',
            'Twój problem rozwiąże zmiana organizacji pracy, bez inwestycji w technologię.',
          ],
        },
      ],
    },
    {
      typ: 'cta',
      tytul: 'Nie widzisz swojej branży?',
      tekst: 'Kryterium nie jest branża, tylko to, gdzie Twój proces traci czas. Napisz, sprawdzimy razem.',
      przycisk: { tekst: 'Umów rozmowę', href: '/kontakt/' },
    },
  ],
};

export default strona;
