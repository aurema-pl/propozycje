import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'technologia/skladowanie',
  tytul: 'Składowanie - AUREMA',
  opis: 'Więcej miejsca i szybszy dostęp do części.',
  okruszki: [{ tekst: 'Technologia', href: '/technologia/' }],
  sekcje: [
    {
      typ: 'wstep',
      tytul: 'Więcej miejsca i szybszy dostęp do części',
      lead: 'Towar przyjeżdża do pracownika, a nie pracownik do towaru.',
      obraz: 'classic-okno',
    },
    {
      typ: 'tekst',
      tytul: 'Towar do człowieka, nie człowiek do towaru',
      akapity: ['Automat sam podaje właściwy pojemnik albo tacę na stanowisko, na wysokości ręki.'],
    },
    {
      typ: 'przedpo',
      etykiety: ['Przed', 'Po'],
      opisPrzed: 'Magazyn przed automatyzacją: ręczne składowanie na regałach',
      opisPo: 'Magazyn po automatyzacji: uporządkowany, zautomatyzowany przepływ towaru',
    },
    {
      typ: 'karty',
      elementy: [
        { tytul: 'Szybki dostęp do wybranego towaru', tekst: 'System podaje właściwy pojemnik prosto na stanowisko, bez zbędnego czekania.' },
        { tytul: 'Wykorzystanie przestrzeni w pionie', tekst: 'Więcej miejsca do składowania bez rozbudowy hali i zmian w infrastrukturze.' },
        { tytul: 'Dokładna identyfikacja położenia', tekst: 'Każdy produkt ma przypisaną lokalizację, co ułatwia jego odnalezienie.' },
      ],
    },
    {
      typ: 'karty',
      tytul: 'Dobieramy sposób składowania do Twojego asortymentu',
      elementy: [
        {
          tytul: 'EFFIMAT 4',
          tekst: 'Automatyczny magazyn na pojemniki z drobnymi i średnimi częściami. Po wybraniu części urządzenie samo podaje właściwy pojemnik do stanowiska, przy którym pracuje człowiek.',
          obraz: 'effimat4-okno',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Dużo pobrań części, chodzenie i szukanie ograniczają wydajność, brakuje miejsca.' },
            { etykieta: 'O czym pamiętać', tekst: 'Towar musi mieścić się w pojemnikach.' },
          ],
          link: { tekst: 'Zobacz pełne dane', href: '#porownanie' },
        },
        {
          tytul: 'E/Classic',
          tekst: 'Automatyczny regał z tacami ułożonymi jedna nad drugą. Wewnętrzna winda pobiera wybraną tacę i podaje ją do okna obsługowego, na wygodnej wysokości.',
          film: 'petla-eclassic',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Regały zajmują za dużo podłogi, a przechowujesz większe lub cięższe elementy, narzędzia, oprzyrządowanie.' },
            { etykieta: 'O czym pamiętać', tekst: 'Trzeba sprawdzić wysokość hali i nośność posadzki. Przy bardzo wielu pobraniach drobnicy lepszy jest EFFIMAT 4.' },
          ],
          link: { tekst: 'Zobacz pełne dane', href: '#porownanie' },
        },
        {
          tytul: 'Układ hybrydowy EFFIMAT 4 + E/Classic',
          tekst: 'Dwa rodzaje automatycznych magazynów w jednym procesie. Drobnica i szybko rotujące części trafiają do EFFIMAT 4, większe i cięższe elementy do E/Classic.',
          film: 'petla-hybryda',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Jeden magazyn obsługuje bardzo różne części, od drobnicy po duże elementy.' },
            { etykieta: 'O czym pamiętać', tekst: 'To większy projekt. Wymaga wcześniejszej analizy asortymentu, rotacji i gabarytów.' },
          ],
          link: { tekst: 'Zobacz pełne dane', href: '#porownanie' },
        },
      ],
    },
    {
      typ: 'tabela',
      tytul: 'Co zmieści się w jednym pojemniku',
      lead: 'Porównaj wymiary i ładowność z Twoim towarem. Jeśli się mieści, może trafić do systemu.',
      wiersze: [
        ['Wymiar podstawy', '600 × 400 mm'],
        ['Wysokość pojemnika', 'do 320 mm'],
        ['Ładowność', 'maks. 25 kg na szufladę [DO WERYFIKACJI]'],
        ['Podział wnętrza', '[DO POTWIERDZENIA]'],
        ['Dostępność osobno', 'Pojemniki są dostępne na rynku niezależnie od urządzenia'],
      ],
      dopisek: 'Linie przerywane: wariant z przegrodami',
      rysunek: 'pojemnik',
    },
    {
      typ: 'tabela',
      id: 'porownanie',
      tytul: 'Ile miejsca zajmują i co potrafią',
      naglowki: [
        { tytul: 'Rzut z góry w tej samej skali. Kółko oznacza miejsce pobrania.' },
        { tytul: 'EFFIMAT 4', opis: 'Automatyczny magazyn na pojemniki', rzut: [2874, 2363] },
        { tytul: 'E/Classic', opis: 'Winda magazynowa z tacami', rzut: [4357, 2902] },
      ],
      wiersze: [
        ['Do czego', 'Dużo linii zamówień i drobne części', 'Duże, ciężkie i nietypowe elementy'],
        ['Na czym składuje', 'Pojemniki, do 5 naraz w oknie pobrania', 'Tace do 500 kg, towar do 4 m'],
        ['Powierzchnia zabudowy', '2874 × 2363 mm, czyli 6,79 m²', '4357 × 2902 mm, czyli 12,6 m²'],
        ['Wysokość urządzenia', '[DO POTWIERDZENIA]', '[DO POTWIERDZENIA]'],
        ['Wysokość pobrania', 'Na wysokości ręki', 'Na wysokości ręki'],
        ['Wydajność', 'do 320 pojemników na godzinę', 'do 80 tac na godzinę'],
        ['Oszczędność powierzchni', 'do 75% względem regałów', '[DO POTWIERDZENIA]'],
      ],
    },
    {
      typ: 'listy',
      tytul: 'Reguła 90%',
      lead: 'Rozwiązanie ma sens, jeśli około 90% Twojego asortymentu wchodzi do pojemnika. Resztę obsługujesz tak jak dziś.',
      pasek: [
        { tekst: 'ok. 90% asortymentu: do pojemnika', udzial: 90 },
        { tekst: 'reszta: jak dziś', udzial: 10 },
      ],
      kolumny: [
        {
          tytul: 'Wchodzi bez problemu',
          znak: 'tak',
          punkty: [
            'Drobne części i komponenty.',
            'Elektronika, akcesoria, drobne AGD.',
            'Kosmetyki, farmacja, drobna chemia.',
            'Odzież i tekstylia w opakowaniach.',
            'Książki i wydawnictwa.',
            'Części zamienne do serwisu maszyn.',
          ],
        },
        {
          tytul: 'Nie wchodzi',
          znak: 'nie',
          punkty: [
            'Ładunki paletowe.',
            'Elementy dłuższe niż podstawa pojemnika.',
            'Towar wymagający warunków, których pojemnik nie zapewnia.',
          ],
        },
      ],
      kafle: [
        { obraz: 'czesci-pojemniki', podpis: 'Części' },
        { podpis: 'Elektronika' },
        { podpis: 'Kosmetyki' },
        { podpis: 'Odzież' },
        { podpis: 'Książki' },
        { podpis: 'Części serwisowe' },
      ],
      link: { tekst: 'Nie wiesz, czy Twój asortyment wchodzi? Wyślij zdjęcie', href: '/kontakt/' },
    },
    {
      typ: 'tabela',
      tytul: 'Co musisz mieć u siebie',
      lead: 'Tę tabelę przechodzimy z Tobą na wizycie, zanim powstanie wycena. Nie chcemy, żeby przyłącza okazały się problemem po dostawie.',
      wiersze: [
        ['Minimalna wysokość hali', '[DO POTWIERDZENIA]'],
        ['Nośność i równość posadzki', '[DO POTWIERDZENIA]'],
        ['Zasilanie', '[DO POTWIERDZENIA]'],
        ['Sieć i dostęp zdalny do serwisu', '[DO POTWIERDZENIA]'],
        ['Strefa serwisowa wokół maszyny', '[DO POTWIERDZENIA]'],
        ['Warunki otoczenia, temperatura i wilgotność', '[DO POTWIERDZENIA]'],
      ],
    },
    {
      typ: 'karty',
      ton: 'ciemny',
      tytul: 'Co jest po uruchomieniu',
      elementy: [
        { tytul: 'Jeden punkt kontaktu', tekst: 'Zgłoszenie prowadzimy do końca, producenta włączamy w tle.' },
        { tytul: 'Zdalny podgląd pracy', tekst: 'Sygnały o zbliżającej się obsłudze, zanim urządzenie stanie.' },
        { tytul: 'Szkolenie zespołu', tekst: 'Żeby Twoi ludzie czuli się pewnie z nowym systemem od pierwszej zmiany.' },
      ],
    },
    {
      typ: 'pliki',
      tytul: 'Dodatkowe materiały',
      pliki: [
        {
          nazwa: 'Broszura Effimat 4',
          format: 'PDF',
          opis: 'Kompletacja goods-to-person: do 320 pojemników na godzinę, do 5 pojemników w jednym cyklu i do 75% mniej zajętej powierzchni. PDF, 2 strony.',
          href: '/media/2026/12/aurema-broszura-effimat-4.pdf',
          akcja: 'Pobierz',
        },
        {
          nazwa: 'Broszura E/Classic',
          format: 'PDF',
          opis: 'Regał windowy na 12,6 m² podstawy: towary do 400 cm długości, do 500 kg na półkę i do 80 półek na godzinę. PDF, 2 strony.',
          href: '/media/2026/12/aurema-broszura-e-classic.pdf',
          akcja: 'Pobierz',
        },
        {
          nazwa: 'Katalog produktu',
          format: 'Na prośbę',
          opis: '[DO POTWIERDZENIA: czy mamy prawo publikować katalog producenta i czy istnieje wersja polska]',
          href: '/kontakt/',
          akcja: 'Poproś',
        },
        {
          nazwa: 'Przykładowe układy hali',
          format: 'Na prośbę',
          opis: '[DO POTWIERDZENIA: prawo do publikacji layoutów]',
          href: '/kontakt/',
          akcja: 'Poproś',
        },
        {
          nazwa: 'Karta danych technicznych',
          format: 'Na prośbę',
          opis: '[DO PRZYGOTOWANIA, po uzupełnieniu tabel na /produkt]',
          href: '/kontakt/',
          akcja: 'Poproś',
        },
        {
          nazwa: 'Lista pytań do audytu',
          format: 'Na prośbę',
          opis: 'Pytania i liczby, które warto zebrać przed rozmową o automatyzacji magazynu.',
          href: '/kontakt/',
          akcja: 'Poproś',
        },
      ],
    },
    {
      typ: 'tekst',
      tytul: 'Pojemnik może jechać dalej sam',
      akapity: [
        'EFFIMAT 4 można połączyć z przenośnikiem albo robotem mobilnym, żeby pojemnik trafiał do kolejnej strefy bez ręcznego przenoszenia.',
      ],
      obraz: 'amr-odbior',
      przyciski: [{ tekst: 'Zobacz transport wewnętrzny', href: '/technologia/transport/' }],
    },
    {
      typ: 'cta',
      tytul: 'Sprawdźmy, które rozwiązanie pasuje do Twoich części',
      przycisk: { tekst: 'Porozmawiajmy o Twoim procesie', href: '/kontakt/' },
    },
  ],
};

export default strona;
