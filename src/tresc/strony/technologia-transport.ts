import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'technologia/transport',
  tytul: 'Transport - AUREMA',
  opis: 'Materiał sam dojeżdża między strefami.',
  okruszki: [{ tekst: 'Technologia', href: '/technologia/' }],
  sekcje: [
    {
      typ: 'wstep',
      tytul: 'Materiał sam dojeżdża tam, gdzie jest potrzebny',
      lead: 'Mniej ręcznego przewożenia i mniej czekania na dostawę materiału.',
      obraz: 'amr-odbior',
    },
    {
      typ: 'karty',
      tytul: 'Najpierw projektujemy przepływ, potem dobieramy transport',
      lead: 'Automatyzacja jednej strefy potrafi przenieść wąskie gardło do następnej. Dlatego patrzymy na całą drogę materiału, od magazynu do stanowiska.',
      obraz: 'effimat-przenosnik',
      elementy: [
        { tytul: 'Gdzie przechowujesz części', tekst: 'I jak daleko są od miejsca, w którym są potrzebne.' },
        { tytul: 'Jak są pobierane i kompletowane', tekst: 'Bo od tego zależy, co i jak często trzeba przewieźć.' },
        { tytul: 'Czym i w jakim rytmie jadą dalej', tekst: 'Efekt: uzgodniony układ pracy i połączone wyposażenie stref.' },
      ],
    },
    {
      typ: 'karty',
      tytul: 'Elementy, które dobieramy do Twojego przepływu',
      elementy: [
        {
          tytul: 'Automatyczne podawanie i odbiór pojemników EFFIMAT 4',
          tekst: 'Dodatkowe wyposażenie EFFIMAT 4, które przekazuje pojemniki do urządzenia i z niego bez ręcznego przenoszenia. Łączy magazyn z przenośnikiem albo robotem.',
          obraz: 'przenosnik-brama',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Ręczne przekazywanie pojemników ogranicza pracę instalacji.' },
            { etykieta: 'O czym pamiętać', tekst: 'To element większego projektu: potrzebny jest transport i połączenie sterowania.' },
          ],
          link: { tekst: 'Zobacz składowanie', href: '/technologia/skladowanie/' },
        },
        {
          tytul: 'Przenośniki rolkowe',
          tekst: 'Tor z obracających się rolek, po którym przesuwają się pojemniki lub kartony. Napęd przesuwa ładunek, a sterowanie decyduje, kiedy rusza i kiedy staje.',
          obraz: 'przenosnik-rolki',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Dużo regularnych przewozów po stałej trasie.' },
            { etykieta: 'O czym pamiętać', tekst: 'Zajmują stałe miejsce i utrudniają późniejszą zmianę układu.' },
          ],
        },
        {
          tytul: 'Roboty mobilne AMR',
          tekst: 'Samojezdny robot, który przewozi materiał po hali bez kierowcy. Korzysta z mapy i czujników, sam omija przeszkody.',
          obraz: 'amr-odbior',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Ludzie regularnie przewożą materiał między strefami, a trasy się zmieniają.' },
            { etykieta: 'O czym pamiętać', tekst: 'Przy małej liczbie przewozów ręczny wózek bywa tańszy.' },
          ],
        },
        {
          tytul: 'Pojazdy AGV',
          tekst: 'Pojazd bez kierowcy, który kursuje po wyznaczonych trasach między stałymi punktami.',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Stały układ produkcji i przewidywalne punkty odbioru i dostawy.' },
            { etykieta: 'O czym pamiętać', tekst: 'Zmiana układu hali może wymagać przebudowy tras.' },
          ],
        },
      ],
    },
    {
      typ: 'cta',
      tytul: 'Widzisz już, jak to działa. Sprawdźmy, czy pasuje do Ciebie',
      przycisk: { tekst: 'Porozmawiajmy o Twoim procesie', href: '/kontakt/' },
    },
  ],
};

export default strona;
