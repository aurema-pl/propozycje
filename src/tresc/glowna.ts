// Treść strony głównej, 1:1 z obecnej strony aurema.pl. Każda propozycja układa te bloki po swojemu.
import type { Link } from './typy.ts';

export const meta = {
  tytul: 'AUREMA – automatyzacja magazynowa',
  opis: 'Automatyzacja magazynu zaczyna się od procesu. Analizujemy, projektujemy i wdrażamy.',
};

export const hero = {
  haslo: 'Najpierw proces. Potem technologia.',
  tytul: 'Automatyzacja magazynowa, która oddaje Ci czas',
  lead: 'Projektujemy, dostarczamy i integrujemy automatykę magazynową. Pomagamy skrócić czas kompletacji i transportu, lepiej wykorzystać przestrzeń oraz obsłużyć większy wolumen.',
  przyciski: [
    { tekst: 'Porozmawiajmy o Twoim procesie', href: '/kontakt/' },
    { tekst: 'Sprawdź, jak zrobili to inni', href: '/realizacje/' },
  ] as Link[],
  /** Podpis paska logotypów (tylko dla czytników ekranu). */
  logotypy: 'Firmy, które korzystają z tych rozwiązań',
};

export const technologie = {
  id: 'technologia',
  tytul: 'Technologia dobrana do Twojego procesu',
  lead: 'Wybierz obszar, w którym dziś tracisz najwięcej czasu.',
  obszary: [
    {
      nazwa: 'Składowanie',
      href: '/technologia/skladowanie/',
      tekst: 'Więcej miejsca i szybszy dostęp do części. Co jest większym problemem: brak miejsca czy czas pobierania?',
      obraz: 'classic-okno',
    },
    {
      nazwa: 'Transport',
      href: '/technologia/transport/',
      tekst: 'Materiał sam dojeżdża między strefami. Ile czasu Twoi ludzie spędzają na jego przewożeniu?',
      obraz: 'amr-odbior',
    },
    {
      nazwa: 'Kompletacja',
      href: '/technologia/kompletacja/',
      tekst: 'Jasne wskazanie, co pobrać i gdzie odłożyć. Gdzie dziś tracisz czas albo popełniasz pomyłki?',
      obraz: 'kompletacja-okno',
    },
    {
      nazwa: 'Oprogramowanie',
      href: '/technologia/oprogramowanie/',
      tekst: 'Urządzenia, zlecenia i dane w jednym przepływie. Skąd dziś wiesz, że zlecenie zostało wykonane?',
      obraz: 'classic-ekran',
    },
  ],
  stopka: 'Sprawdź, jak wykorzystują to inne branże',
  link: { tekst: 'Zobacz swoją', href: '/branze/' } as Link,
};

export const problemy = {
  tytul: 'Czy tak wygląda dziś Twój proces magazynowy?',
  elementy: [
    {
      tytul: 'Brak rąk do pracy.',
      tekst: 'Brakuje rąk do pracy, a nowe osoby z agencji często odchodzą, zanim zdążą dobrze poznać magazyn.',
    },
    {
      tytul: 'Pomyłki.',
      tekst: 'Nowa osoba szuka towaru po etykietach i pamięci. Pomyłka wychodzi dopiero u klienta, razem z reklamacją i kosztem zwrotu.',
    },
    {
      tytul: 'Strata czasu.',
      tekst: 'Ludzie pół zmiany chodzą między regałami. Zamiast kompletować, szukają, przenoszą i wracają po to samo.',
    },
    {
      tytul: 'Brak miejsca.',
      tekst: 'Regały są pełne, a hala ma jeszcze kilka metrów niewykorzystanej wysokości. Kolejny magazyn wydaje się jedynym wyjściem.',
    },
  ],
};

export const przedPo = {
  etykiety: ['Przed', 'Po'] as [string, string],
  opisPrzed: 'Magazyn przed automatyzacją: ręczne składowanie na regałach',
  opisPo: 'Magazyn po automatyzacji: uporządkowany, zautomatyzowany przepływ towaru',
};

export const metoda = {
  id: 'metoda',
  tytul: 'Najpierw proces. Potem technologia.',
  lead: 'Nie zaczynamy od maszyny. Zaczynamy od tego, jak dziś przepływa towar w Twoim magazynie, gdzie tracisz czas i przestrzeń oraz ile Cię to kosztuje.',
  kroki: [
    {
      tytul: 'Rozumiemy Twój proces',
      tekst: 'Rozmawiamy z Tobą i Twoim zespołem, sprawdzamy dane i przebieg pracy. Szukamy przyczyny, nie objawu.',
    },
    {
      tytul: 'Oceniamy, czy automatyzacja ma sens',
      tekst: 'Liczymy koszty, korzyści i ryzyko. Jeśli automatyzacja nie ma sensu, powiemy to wprost.',
    },
    {
      tytul: 'Dobieramy i wdrażamy rozwiązanie',
      tekst: 'Z naszego portfolio, dopasowane do procesu. Dostarczamy, uruchamiamy i wspieramy.',
    },
  ],
};

export const zyski = {
  id: 'co-zyskujesz',
  tytul: 'Co zyskujesz dzięki tej kolejności',
  film: 'petla-okno',
  elementy: [
    {
      nr: '01',
      zakladka: 'Nie automatyzujesz złego procesu',
      tytul: 'Automatyzujesz proces, który już działa.',
      tekst: 'Do automatyzacji trafia proces, który wcześniej przeanalizowaliśmy i uporządkowaliśmy.',
    },
    {
      nr: '02',
      zakladka: 'Dobierasz w punkt',
      tytul: 'Dobierasz w punkt.',
      tekst: 'Skalę rozwiązania dobieramy do Twojego wolumenu, procesu i planów rozwoju, a nie odwrotnie.',
    },
    {
      nr: '03',
      zakladka: 'Znasz liczby przed decyzją',
      tytul: 'Znasz liczby przed decyzją.',
      tekst: 'Znasz koszt procesu, przewidywany zwrot z inwestycji i główne ryzyka, zanim podejmiesz decyzję.',
    },
  ],
};

export const efekt = {
  tytul: 'Twój magazyn może działać przewidywalnie',
  lead: 'Materiał trafia tam, gdzie jest potrzebny. Proces działa powtarzalnie i przewidywalnie. Większy wolumen. Mniej błędów. Mniejsza zależność od tego, kto akurat jest na zmianie.',
  obraz: 'operator-effimat4',
  elementy: [
    {
      tytul: 'Stabilizacja procesu',
      tekst: 'Materiał trafia tam, gdzie jest potrzebny, a operatorzy nie tracą czasu na szukanie, chodzenie i zbędny transport.',
    },
    {
      tytul: 'Większy wolumen bez proporcjonalnego wzrostu zespołu',
      tekst: 'Proces może rosnąć bez dokładania ludzi w tym samym tempie.',
    },
    {
      tytul: 'Pełna kontrola nad przepływem',
      tekst: 'Wiesz, gdzie jest materiał, pojemnik i zlecenie.',
    },
  ],
};

export const kalkulator = {
  id: 'kalkulator',
  tytul: 'Sprawdź potencjał automatyzacji u siebie',
  nadtytul: 'Policz swój potencjał',
  tytulFormularza: 'Parametry Twojego magazynu',
  opisFormularza: 'Kalkulator potencjału automatyzacji',
  pola: [
    { klucz: 'osoby', etykieta: 'Ile osób pracuje przy kompletacji', przyklad: 'np. 6', podpowiedz: 'Nie w całym procesie, tylko przy kompletacji' },
    { klucz: 'sku', etykieta: 'Liczba SKU na magazynie', przyklad: 'np. 4 000', podpowiedz: 'Aktywne indeksy towarowe' },
    { klucz: 'zamowienia', etykieta: 'Liczba zamówień dziennie', przyklad: 'np. 250', podpowiedz: 'Typowy dzień, z grubsza wystarczy' },
    { klucz: 'pozycje', etykieta: 'Średnio pozycji na zamówienie', przyklad: 'np. 3,5', podpowiedz: 'Ile linii ma typowe zamówienie' },
    { klucz: 'wysokosc', etykieta: 'Wysokość magazynu (m)', przyklad: 'np. 8', podpowiedz: 'Wysokość użytkowa w świetle' },
  ],
  antresola: { etykieta: 'Czy korzystasz z antresoli?', opcje: ['Nie', 'Tak'], podpowiedz: 'Dotyczy hal od 6 m wysokości' },
  przycisk: 'Oszacuj potencjał',
  dopisek: 'Bez podawania kontaktu. Wynik zostaje u Ciebie na ekranie.',
  wynik: {
    tytul: 'Sprawdź swój proces',
    tekst: 'Wprowadź parametry i kliknij „Oszacuj potencjał”, aby zobaczyć analizę dla Twojego magazynu.',
    przycisk: { tekst: 'Umów rozmowę', href: '/kontakt/' } as Link,
  },
};

export const realizacje = {
  id: 'realizacje',
  nadtytul: 'Realizacje',
  tytul: 'Technologia sprawdzona w praktyce',
  lead: 'Wdrożenia technologii Effimat w Europie, opisane liczbami producenta i jego klientów. Pokazują, co jest możliwe. Twój wynik liczymy na Twoich danych.',
  przyciskFilmu: 'Obejrzyj film',
  elementy: [
    { id: 'sinful', meta: 'Sinful · E-commerce, Skandynawia', wartosc: '2500 m² → 100 m²', opis: 'zmniejszenie strefy pickingu' },
    { id: 'skatepro', meta: 'SkatePro · E-commerce, sporty akcji', wartosc: '2,5 roku', opis: 'oczekiwany zwrot z inwestycji, picking 3× szybszy' },
    { id: 'kvik', meta: 'Kvik · Produkcja i dystrybucja, Dania', wartosc: '3×', opis: 'szybszy picking' },
  ],
  link: { tekst: 'Zobacz wszystkie wdrożenia', href: '/realizacje/' } as Link,
};

export const pasuje = {
  tak: {
    tytul: 'Ma sens, jeśli',
    punkty: [
      'Przy samym zbieraniu towaru pracuje dużo osób i dużo Cię to kosztuje.',
      'Masz dużo indeksów lub komponentów, które regularnie trafiają do konkretnych stanowisk montażowych.',
      'Ludzie się zmieniają, część nie mówi po polsku, a wdrażanie kosztuje.',
      'Dużo drobnych zamówień, a ludzie pół dnia chodzą między regałami.',
      'Brakuje Ci miejsca, a hala ma niewykorzystaną wysokość.',
    ],
  },
  nie: {
    tytul: 'Raczej nie, jeśli',
    punkty: [
      'Zbieranie towaru robią dwie osoby, a reszta zespołu pakuje i kontroluje.',
      'Masz krótkie kontrakty i klient może odejść, zanim maszyna się spłaci.',
      'Wydajesz głównie gabaryty i palety, które nie wejdą do pojemnika.',
      'Twój magazyn świetnie funkcjonuje, procesy są poukładane, a wydawanie towarów odbywa się płynnie, bezbłędnie i bez opóźnień.',
    ],
  },
};

export const trzyLiczby = {
  wstep: 'Przed rozmową warto znać trzy liczby:',
  punkty: ['ilu ludzi pracuje przy kompletacji,', 'ile naprawdę kosztuje godzina ich pracy,', 'ile linii zamówień obsługujesz.'],
  stopka: 'Jeśli nie znasz wszystkich odpowiedzi, w porządku. Od tego zaczynamy.',
  przycisk: { tekst: 'Umów rozmowę i sprawdźmy to razem', href: '/kontakt/' } as Link,
};

export const kroki = {
  id: 'jak-pracujemy',
  tytul: 'Pięć kroków, bez niespodzianek',
  kroki: [
    { tytul: 'Pierwsza rozmowa', tekst: 'Lepiej rozumiesz problem i wiesz, co dalej.' },
    { tytul: 'Analiza procesu', tekst: 'Wiesz, co naprawdę ogranicza proces.' },
    { tytul: 'Koncepcja rozwiązania', tekst: 'Rekomendowany kierunek, warianty i, jeśli dane pozwalają, szacunek kosztów i korzyści.' },
    { tytul: 'Wdrożenie', tekst: 'Dostawa, montaż, integracja i uruchomienie.' },
    { tytul: 'Dalsze wsparcie', tekst: 'Jeden punkt kontaktu po uruchomieniu. Producenta włączamy w tle.' },
  ],
  stopka: 'Nie każdy projekt przechodzi przez wszystkie kroki. Zakres dopasowujemy do tego, czego potrzebujesz.',
};

export const faq = {
  id: 'pytania',
  tytul: 'Pytania, które słyszymy najczęściej',
  pytania: [
    { pytanie: 'Kiedy to się zwraca?', odpowiedz: 'To zależy od Twojego procesu. Liczymy to na Twoich danych, zanim cokolwiek zaproponujemy.' },
    { pytanie: 'Czy stracę kontrolę nad procesem?', odpowiedz: '[Odpowiedź do uzupełnienia]' },
    { pytanie: 'Czy uzależnię się od jednego dostawcy?', odpowiedz: '[Odpowiedź do uzupełnienia]' },
    { pytanie: 'Kto to będzie serwisował?', odpowiedz: '[Odpowiedź do uzupełnienia]' },
    { pytanie: 'Czy rozwiązanie poradzi sobie z kilkoma klientami i różnym asortymentem?', odpowiedz: '[Odpowiedź do uzupełnienia]' },
    { pytanie: 'Jestem operatorem 3PL. Co, jeśli klient zerwie kontrakt, zanim inwestycja się zwróci?', odpowiedz: '[Odpowiedź do uzupełnienia]' },
  ],
  link: { tekst: 'Masz inne pytanie? Zapytaj wprost', href: '/kontakt/' } as Link,
  bok: {
    tytul: 'Wielką zmianę zacznij od małego kroku',
    tekst: 'Rozumiemy, że decyzja o inwestycji tej skali wymaga czasu. Poniższe ścieżki nie wymagają rozmowy telefonicznej: zostawiasz kontakt, a resztę robimy my.',
    przyciski: [
      { tekst: 'Opisz nam swój problem', href: '/kontakt/' },
      { tekst: 'Pobierz katalog', href: '/materialy-do-pobrania/' },
    ] as Link[],
  },
};

export const finalCta = {
  id: 'kontakt',
  tytul: 'Sprawdźmy, czy to dobry ruch',
  tekst: 'Odpowiemy uczciwie, także wtedy, gdy odpowiedź brzmi „to jeszcze nie ten moment”.',
  przycisk: { tekst: 'Umów rozmowę', href: '/kontakt/' } as Link,
};
