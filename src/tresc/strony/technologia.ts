import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'technologia',
  tytul: 'Technologie - AUREMA',
  opis: '',
  sekcje: [
    {
      typ: 'wstep',
      tytul: 'Technologia dobrana do Twojego procesu',
      lead: 'Wybierz obszar, w którym dziś tracisz najwięcej czasu.',
      kotwice: [
        { tekst: 'Składowanie', href: '/technologia/skladowanie/' },
        { tekst: 'Transport', href: '/technologia/transport/' },
        { tekst: 'Kompletacja', href: '/technologia/kompletacja/' },
        { tekst: 'Oprogramowanie', href: '/technologia/oprogramowanie/' },
      ],
    },
    {
      typ: 'karty',
      elementy: [
        {
          tytul: 'Składowanie',
          tekst: 'Więcej miejsca i szybszy dostęp do części.',
          tekst2: 'Co jest większym problemem: brak miejsca czy czas pobierania?',
          punkty: ['EFFIMAT 4', 'E/Classic', 'układ hybrydowy'],
          obraz: 'classic-okno',
          link: { tekst: 'Zobacz składowanie', href: '/technologia/skladowanie/' },
        },
        {
          tytul: 'Transport',
          tekst: 'Materiał sam dojeżdża między strefami.',
          tekst2: 'Ile czasu Twoi ludzie spędzają na przewożeniu materiału?',
          punkty: ['Projekt przepływu', 'przenośniki', 'roboty mobilne AMR i AGV'],
          obraz: 'amr-odbior',
          link: { tekst: 'Zobacz transport', href: '/technologia/transport/' },
        },
        {
          tytul: 'Kompletacja',
          tekst: 'Jasne wskazanie, co pobrać i gdzie odłożyć.',
          tekst2: 'Gdzie tracisz czas albo popełniasz pomyłki: przy pobieraniu czy przy rozdzielaniu?',
          punkty: ['Projekt strefy kompletacji', 'Pick-to-Light', 'Put-to-Light'],
          obraz: 'kompletacja-okno',
          link: { tekst: 'Zobacz kompletację', href: '/technologia/kompletacja/' },
        },
        {
          tytul: 'Oprogramowanie',
          tekst: 'Urządzenia, zlecenia i dane w jednym przepływie.',
          tekst2: 'Jak zlecenie trafia dziś do magazynu i skąd wiesz, że zostało wykonane?',
          punkty: ['Integracja z WMS, ERP, MES', 'dane pracy instalacji'],
          obraz: 'classic-ekran',
          link: { tekst: 'Zobacz oprogramowanie', href: '/technologia/oprogramowanie/' },
        },
      ],
    },
    {
      typ: 'karty',
      tytul: 'Często to połączenie kilku obszarów',
      lead: 'Automatyzacja jednej strefy potrafi przenieść wąskie gardło do następnej. Dlatego patrzymy na cały przepływ, od regału do stanowiska.',
      lancuch: ['Składowanie', 'Transport', 'Kompletacja', 'Oprogramowanie'],
      elementy: [],
      link: { tekst: 'Zobacz, jak dobieramy rozwiązania', href: '/w-czym-mozemy-pomoc/' },
    },
    {
      typ: 'realizacje',
      tryb: 'skrot',
      elementy: [
        { id: 'besko', meta: 'Dania · Dystrybucja części zamiennych' },
        { id: 'sinful', meta: 'Skandynawia · E-commerce' },
        { id: 'skatepro', meta: 'E-commerce · Sporty akcji' },
        { id: 'kvik', meta: 'Dania · Produkcja i dystrybucja' },
        { id: 'cykelpartner', meta: 'Dania · E-commerce rowerowy' },
        { id: 'szpital-godstrup', meta: 'Szpitalnictwo · Dania' },
        { id: 'ofite', meta: 'USA · Produkcja aparatury testowej' },
      ],
    },
    {
      typ: 'karty',
      tytul: 'Po uruchomieniu nie zostajesz sam',
      lead: 'Serwisujemy urządzenia na terenie całej Polski. Masz jeden punkt kontaktu, a zgłoszenie prowadzimy do końca.',
      obraz: 'serwis-effimat',
      elementy: [
        {
          tytul: 'Telefon i zdalny podgląd',
          tekst: 'Większość sytuacji rozpoznajemy bez przyjazdu, na podstawie danych z urządzenia.',
        },
        {
          tytul: 'Przyjazd',
          tekst: 'Kiedy trzeba być na miejscu, jedziemy. Czas reakcji ustalamy w umowie.',
        },
        {
          tytul: 'Części na miejscu',
          tekst: 'Części zamienne mamy w Polsce, więc nie czekasz na wysyłkę z zagranicy.',
        },
      ],
    },
    {
      typ: 'tekst',
      tytul: 'Wdrożenie nie kończy się na montażu',
      punkty: [
        'Wracamy w pierwszych tygodniach, żeby sprawdzić, czy proces działa tak, jak zaplanowaliśmy.',
        'Szkolimy Twój zespół, żeby ludzie czuli się pewnie z nowym systemem.',
        'Jeśli miało być szybciej, a nie jest, wystarczy telefon. Przestawiamy proces razem z Tobą.',
      ],
    },
    {
      typ: 'tabela',
      tytul: 'Części zamienne',
      wiersze: [
        ['Części mechaniczne i elektronika', 'Trzymamy je na stanie w Polsce, więc naprawa nie czeka na import.'],
        ['Pojemniki', 'Standardowe, dostępne na rynku. Nie musisz kupować ich wyłącznie u nas.'],
        ['Czas dostawy części', '[DO POTWIERDZENIA]'],
      ],
    },
    {
      typ: 'cta',
      tytul: 'Nie wiesz, od którego obszaru zacząć?',
      tekst: 'To normalne. Opisz, co Cię spowalnia, resztę ustalimy razem.',
      przycisk: { tekst: 'Porozmawiajmy o Twoim procesie', href: '/kontakt/' },
    },
  ],
};

export default strona;
