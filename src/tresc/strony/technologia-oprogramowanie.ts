import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'technologia/oprogramowanie',
  tytul: 'Oprogramowanie - AUREMA',
  opis: 'Urządzenia, zlecenia i dane w jednym przepływie.',
  okruszki: [{ tekst: 'Technologia', href: '/technologia/' }],
  sekcje: [
    {
      typ: 'wstep',
      tytul: 'Wiesz, gdzie jest każde zlecenie. Bez przepisywania danych.',
      lead: 'Urządzenia, zlecenia i dane działają w jednym przepływie. Twój system zostaje.',
      obraz: 'classic-ekran',
    },
    {
      typ: 'kroki',
      tytul: 'Jak to działa: trzy kroki, które widać na ekranie',
      lead: 'Sedno tego rozwiązania to nie sama maszyna, tylko warstwa cyfrowa, która nią kieruje. Wygląda to tak:',
      kroki: [
        { nr: '01', tekst: 'Zamówienie trafia do systemu magazynowego (WMS), z którym już pracujesz, a poprzez API trafi do maszyny' },
        { nr: '02', tekst: 'Maszyna automatycznie odnajduje właściwy pojemnik i podaje go bezpośrednio na stanowisko operatora na wysokość wygodną do pobrania.' },
        { nr: '03', tekst: 'Operator pobiera towar i potwierdzasz pobranie jednym ruchem, a system od razu wie, co, ile i skąd zniknęło.' },
      ],
      film: 'petla-pojemniki',
      podpisMedia: 'Jak działa oprogramowanie, od wpadnięcia zamówienia do zamkniętej pozycji',
      galeria: ['oprogramowanie-pojemnik', 'oprogramowanie-okno', 'oprogramowanie-hala'],
      link: { tekst: 'Zobacz, jak płynie informacja', href: '#kontrola' },
    },
    {
      typ: 'karty',
      id: 'kontrola',
      tytul: 'Automatyzacja daje Ci kontrolę.',
      lead: 'Dziś proces jest w głowach ludzi. Po wdrożeniu widzisz go na ekranie.',
      lancuch: ['Twój system', 'Zlecenie', 'Urządzenie', 'Potwierdzenie pracownika', 'Twój system'],
      elementy: [
        {
          tytul: 'Instrukcja pobrania na ekranie',
          tekst: 'Ekran pokazuje, z której przegródki pojemnika i ile sztuk pobrać. Pracownik potwierdza pobranie jednym kliknięciem.',
        },
        {
          tytul: 'Podgląd zleceń i pracy urządzeń',
          tekst: 'Na bieżąco widzisz status każdego zlecenia, historię pobrań i wydajność instalacji.',
        },
        {
          tytul: 'Automatyczna wymiana danych z WMS',
          tekst: 'Potwierdzenia pobrań i stany pojemników trafiają do Twojego systemu bez ręcznego przepisywania.',
        },
      ],
    },
    {
      typ: 'karty',
      tytul: 'Jak połączymy Twoje systemy z urządzeniami',
      elementy: [
        {
          tytul: 'Wsparcie integracji z WMS, WCS, ERP i MES',
          tekst: 'Połączenie urządzeń z programami, których używasz do zarządzania magazynem, firmą albo produkcją. Uzgadniamy i uruchamiamy tę wymianę razem z Twoim działem IT i dostawcami.',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Zlecenia i potwierdzenia przepisujecie dziś ręcznie.' },
            { etykieta: 'O czym pamiętać', tekst: 'Zakres zależy od połączeń, które udostępnia Twój system. Sprawdzamy to na początku.' },
          ],
        },
        {
          tytul: 'Dane pracy instalacji',
          tekst: 'Oprogramowanie producenta pokazuje, jak urządzenie jest używane i gdzie warto coś usprawnić.',
          pary: [
            { etykieta: 'Kiedy ma sens', tekst: 'Brakuje Ci informacji o pracy instalacji do planowania obsługi i usprawnień.' },
            { etykieta: 'O czym pamiętać', tekst: 'Zakres raportów potwierdzamy dla konkretnej konfiguracji.' },
          ],
        },
      ],
    },
    {
      typ: 'listy',
      kolumny: [
        {
          nadtytul: 'Co widzi operator',
          tytul: 'Ekran mówi mu wszystko, czego nie musi pamiętać',
          punkty: ['Który pojemnik przyjechał.', 'Ile sztuk pobrać.', 'Jedno potwierdzenie i pozycja jest zamknięta.'],
          stopka: 'Operator nie musi znać układu magazynu ani interpretować zlecenia, więc proces przestaje zależeć od jego pamięci i doświadczenia.',
        },
        {
          nadtytul: 'Co widzisz Ty',
          tytul: 'Proces przestaje być w głowach ludzi',
          punkty: ['Co, ile i kiedy zostało pobrane.', 'Gdzie stoi każde zlecenie w tej chwili.', 'Jak pracowała maszyna i stanowisko, dzień po dniu.'],
          stopka: 'Jeśli obsługujesz cudzy towar, ten sam raport możesz pokazać swojemu klientowi. Niewielu operatorów to dziś robi.',
        },
      ],
    },
    {
      typ: 'karty',
      tytul: 'Bazujmy na Twoim WMS',
      lead: 'Wymieniamy się danymi przez otwarte API. Mamy możliwość wymiany danych, jeśli tylko Twój WMS jest integrowalny.',
      elementy: [
        { tytul: 'Do maszyny', tekst: 'Zlecenie, pozycje, liczba sztuk' },
        { tytul: 'Z maszyny', tekst: 'Potwierdzenie pobrania, stan pojemnika, status urządzenia' },
      ],
    },
    {
      typ: 'karty',
      elementy: [
        {
          tytul: 'A jeśli nie mam WMS?',
          tekst: 'Pracujemy wyłącznie z magazynami, które mają już system WMS, bo to on przekazuje zlecenia do maszyny i spina cały proces.',
        },
        {
          tytul: 'Twój WMS zostaje',
          tekst: 'Nie wymieniasz oprogramowania, żeby zacząć, i nie zostajesz zamknięty w jednym ekosystemie.',
          link: { tekst: 'Zobacz, w czym możemy pomóc', href: '/w-czym-mozemy-pomoc/' },
        },
      ],
    },
    {
      typ: 'cta',
      tytul: 'Pokaż nam, jak dziś płynie zlecenie',
      tekst: 'Napisz, z jakiego systemu korzystasz. Sprawdzimy, jak połączyć go z urządzeniami.',
      przycisk: { tekst: 'Porozmawiajmy o Twoim procesie', href: '/kontakt/' },
    },
  ],
};

export default strona;
