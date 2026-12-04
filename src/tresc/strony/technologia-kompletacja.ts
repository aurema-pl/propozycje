import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'technologia/kompletacja',
  tytul: 'Kompletacja - AUREMA',
  opis: 'Jasne wskazanie, co pobrać i gdzie odłożyć.',
  okruszki: [{ tekst: 'Technologia', href: '/technologia/' }],
  sekcje: [
    {
      typ: 'wstep',
      tytul: 'Jasne wskazanie, co pobrać i gdzie odłożyć',
      lead: 'Sprawniejsze przygotowanie zleceń, zestawów i dostaw na produkcję. Bez polegania na pamięci operatora.',
      obraz: 'kompletacja-okno',
    },
    {
      typ: 'kroki',
      tytul: 'Projektujemy całą strefę kompletacji, nie tylko wyposażenie',
      lead: 'Najpierw układ regałów i stanowisk oraz kolejność czynności. Dopiero do tego dobieramy wyposażenie, np. światła pick-to-light i wózki.',
      kroki: [
        { tytul: 'Sprawdzamy, gdzie powstają pomyłki', tekst: 'Jak dziś przebiega kompletacja i co ją spowalnia.' },
        { tytul: 'Projektujemy układ i sposób pracy', tekst: 'Stanowiska, kolejność czynności, potem wózki, światła i regały.' },
        { tytul: 'Testujemy i szkolimy zespół', tekst: 'Na Twoich prawdziwych zleceniach, aż nowy sposób pracy zostanie na co dzień.' },
      ],
      obraz: 'operator-effimat4',
      podpisMedia: 'Pick-to-light w pracy: ręka operatora, zapalające się światło, potwierdzenie przyciskiem.',
    },
    {
      typ: 'karty',
      tytul: 'Wyposażenie, które dobieramy do strefy',
      elementy: [
        {
          tytul: 'Pick-to-Light na regałach',
          tekst: 'Lampki i wyświetlacze przy miejscach składowania na zwykłych regałach. Lampka pokazuje, skąd pobrać część, wyświetlacz ile sztuk. Pracownik potwierdza pobranie przyciskiem.',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Operatorzy szukają lokalizacji, mylą podobne części albo ilości.' },
            { etykieta: 'O czym pamiętać', tekst: 'Pracownik nadal chodzi między regałami. Koszt rośnie z liczbą lokalizacji.' },
          ],
        },
        {
          tytul: 'Put-to-Light na wózku kompletacyjnym',
          tekst: 'Wózek z kilkoma pojemnikami na różne zamówienia i lampkami przy każdym z nich. Po pobraniu części system pokazuje, do którego pojemnika ją odłożyć.',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Kilka zleceń da się zebrać w jednym przejściu, a błędy pojawiają się przy rozdzielaniu.' },
            { etykieta: 'O czym pamiętać', tekst: 'Wózek nie jeździ sam. Korzyść zależy od grupowania zleceń i trasy.' },
          ],
        },
        {
          tytul: 'Put-to-Light na regałach',
          tekst: 'Stanowisko z pojemnikami przypisanymi do zamówień albo zestawów i lampkami przy każdym miejscu. Światło pokazuje, gdzie odłożyć część i ile sztuk.',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Wspólnie pobrane części trzeba rozdzielić na wiele zleceń.' },
            { etykieta: 'O czym pamiętać', tekst: 'To wsparcie odkładania, nie wskazanie miejsca pobrania.' },
          ],
        },
        {
          tytul: 'Bufor kompletacyjny',
          tekst: 'Wydzielone miejsce, w którym gotowe zestawy czekają na montaż albo wysyłkę, z opisanymi miejscami i informacją, czy zestaw jest kompletny.',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Gotowe zestawy stoją w przypadkowych miejscach, a odbiorcy nie wiedzą, czy zlecenie jest gotowe.' },
            { etykieta: 'O czym pamiętać', tekst: 'Bufor porządkuje oczekiwanie, ale nie usuwa przyczyny opóźnień.' },
          ],
        },
      ],
    },
    {
      typ: 'cta',
      tytul: 'Zobaczmy, gdzie w Twojej kompletacji uciekają minuty',
      przycisk: { tekst: 'Porozmawiajmy o Twoim procesie', href: '/kontakt/' },
    },
  ],
};

export default strona;
