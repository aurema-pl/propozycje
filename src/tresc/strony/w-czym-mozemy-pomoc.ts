import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'w-czym-mozemy-pomoc',
  tytul: 'W czym możemy pomóc - AUREMA',
  opis: 'Ocenimy, czy automatyzacja ma sens, dobierzemy rozwiązanie i je wdrożymy.',
  sekcje: [
    {
      typ: 'wstep',
      nadtytul: 'W czym możemy pomóc?',
      tytul: 'Najpierw Twój proces. Potem technologia.',
      lead: 'Pomożemy ocenić, czy automatyzacja w Twoim przypadku ma sens. Dobierzemy rozwiązanie odpowiednie dla Twojego biznesu, a następnie je wdrożymy.',
      przyciski: [
        { tekst: 'Porozmawiajmy o Twoim procesie', href: '/kontakt/' },
        { tekst: 'Zobacz przykład, jak działamy', href: '#przyklad' },
      ],
      obraz: 'dwie-osoby-classic',
    },
    {
      typ: 'karty',
      tytul: '„Potrzebujemy automatyzacji” to dla nas hipoteza, nie diagnoza',
      lead: 'Wolna kompletacja nie zawsze oznacza, że potrzebujesz automatycznego magazynu. Najpierw szukamy przyczyny, potem rozwiązania.',
      elementy: [
        { tytul: 'Odróżniamy objaw od przyczyny', tekst: 'Wąskie gardło często leży gdzie indziej, niż je widać.' },
        { tytul: 'Nie zakładamy, że automatyzacja jest odpowiedzią', tekst: 'Czasem wystarczy zmiana układu albo prostsze wyposażenie.' },
        { tytul: 'Dobieramy rozwiązanie do problemu', tekst: 'A nie problem do maszyny.' },
        { tytul: 'Jesteśmy uczciwi', tekst: 'Jeżeli automatyzacja nie jest odpowiedzią na Twój problem, podpowiadamy, co możesz zrobić zamiast tego.' },
      ],
    },
    {
      typ: 'karty',
      tytul: 'Z czym możesz się do nas zgłosić?',
      elementy: [
        {
          tytul: 'Masz problem, ale nie znasz rozwiązania',
          tekst: 'Kompletacja trwa za długo, brakuje miejsca, rosną koszty albo wracają pomyłki.',
          tekst2: 'Przyjdź z samym problemem. Technologię dobierzemy razem.',
        },
        {
          tytul: 'Rozważasz automatyzację',
          tekst: 'Nie wiesz, czy się opłaci, co automatyzować i jak porównać możliwości.',
          tekst2: 'Uporządkujemy warianty i ocenimy, czy to ma sens.',
        },
        {
          tytul: 'Masz już pomysł albo projekt',
          tekst: 'Potrzebujesz sprawdzenia założeń, dopracowania rozwiązania albo partnera do wdrożenia.',
          tekst2: 'Nie zaczynasz od zera. Wchodzimy tam, gdzie jesteśmy potrzebni.',
        },
      ],
      stopka: 'Nie musisz mieć gotowej odpowiedzi, żeby zacząć rozmowę.',
      link: { tekst: 'Porozmawiajmy', href: '/kontakt/' },
    },
    {
      typ: 'kroki',
      tytul: 'Od rozmowy do wdrożenia, w takim zakresie, jakiego potrzebujesz',
      lead: 'To ogólna ścieżka, nie sztywna procedura. Nie każdy projekt przechodzi przez wszystkie etapy.',
      kroki: [
        {
          nr: '01',
          tytul: 'Pierwsza rozmowa',
          tekst: 'Lepiej rozumiesz problem. Dostajesz wstępną wskazówkę albo wiesz, jakich informacji potrzeba dalej.',
          dopisek: 'Pierwsza rozmowa może skończyć się konkretną wskazówką.',
        },
        {
          nr: '02',
          tytul: 'Analiza procesu',
          tekst: 'Wiesz, co naprawdę ogranicza proces i czy automatyzacja może być uzasadniona. Zaczynamy od danych, które masz. Jeśli ich brakuje, oglądamy proces na miejscu.',
          dopisek: 'Analiza może dotyczyć jednej operacji albo całego procesu.',
        },
        {
          nr: '03',
          tytul: 'Koncepcja rozwiązania',
          tekst: 'Rekomendowany kierunek i możliwe warianty. Jeśli dane na to pozwalają: szacunek kosztów, korzyści i opłacalności.',
          dopisek: 'Koncepcja nie zawsze musi być grubym dokumentem.',
        },
        {
          nr: '04',
          tytul: 'Wdrożenie',
          tekst: 'Dostawa, montaż, integracja z Twoimi systemami i uruchomienie, jeśli rozwiązanie mieści się w naszym zakresie.',
          dopisek: 'Wdrożenie może dotyczyć jednego urządzenia albo całego systemu.',
        },
        {
          nr: '05',
          tytul: 'Dalsze wsparcie',
          tekst: 'Jeden punkt kontaktu po uruchomieniu. Prowadzimy zgłoszenie do końca i w razie potrzeby włączamy producenta. Zakres ustalamy w umowie.',
        },
      ],
    },
    {
      typ: 'karty',
      tytul: 'Patrzymy z trzech stron naraz',
      lead: 'Waga każdej z nich zależy od Twojego projektu.',
      lancuch: ['Pieniądze', 'Praca na co dzień', 'Kolejne lata'],
      elementy: [
        { tytul: 'Pieniądze', tekst: 'Koszt inwestycji, możliwe oszczędności, koszt utrzymania, okres zwrotu.' },
        { tytul: 'Praca na co dzień', tekst: 'Wydajność, pomyłki, zajęta powierzchnia, ergonomia, powtarzalność.' },
        { tytul: 'Kolejne lata', tekst: 'Wzrost wolumenu, skalowanie, zmiany w firmie, ryzyka techniczne i organizacyjne.' },
      ],
      stopka: 'Gdy automatyzacja nie ma sensu, mówimy o tym otwarcie i podpowiadamy, co możesz poprawić inaczej.',
    },
    {
      typ: 'kroki',
      id: 'przyklad',
      tytul: '„Kompletacja jest za wolna. Potrzebujemy automatyzacji.”',
      lead: 'Tak często zaczyna się rozmowa. Oto, co robimy dalej.',
      film: 'petla-przenosnik',
      kroki: [
        { nr: '01', tytul: 'Identyfikacja problemu', tekst: 'Przeprowadzamy rozmowy między działami. Szukamy prawdziwej przyczyny problemu.' },
        { nr: '02', tytul: 'Sprawdzamy dane', tekst: 'Profil zamówień, rotacja indeksów, szczyty, czas przejścia zamówienia przez kolejne etapy.' },
        { nr: '03', tytul: 'Idziemy ścieżką zamówienia', tekst: 'Od systemu, przez pobranie i pakowanie, po wysyłkę. Wąskie gardło często leży poza kompletacją.' },
        { nr: '04', tytul: 'Optymalizujemy proces', tekst: 'Sprawdzamy, co da się poprawić bez inwestycji. Reorganizujemy układ stref magazynowych, eliminujemy zbędne przejścia, upraszamy procedury.' },
        { nr: '05', tytul: 'Dopiero wtedy technologia', tekst: 'Jeśli uporządkowany proces nadal nie nadąża za Twoimi planami, dobieramy rozwiązanie na to konkretne ograniczenie.' },
      ],
      stopka: 'Twój problem to punkt wyjścia, nie gotowa diagnoza.',
    },
    {
      typ: 'karty',
      tytul: 'Za tym podejściem stoi praktyka',
      elementy: [
        {
          liczba: '15 +',
          tytul: 'Ponad 15 lat w automatyzacji magazynów',
          tekst: 'Tyle doświadczenia ma nasz zespół: procesy, technologie i wdrożenia od strony praktycznej.',
        },
        {
          tytul: 'Najpierw analiza, potem technologia',
          tekst: 'Po wielu realizacjach wiemy, że automatyzacja nie naprawi złego procesu, najwyżej go przyspieszy. Dlatego rozwiązanie dobieramy po analizie.',
        },
        {
          tytul: 'Dostawa i wdrożenie w jednych rękach',
          tekst: 'Nie kończymy na rekomendacji. Jeśli rozwiązanie jest w naszym zakresie, dostarczamy je i uruchamiamy.',
        },
      ],
      linki: [
        { tekst: 'Poznaj zespół', href: '/o-nas/' },
        { tekst: 'Zobacz wdrożenia technologii, którą dostarczamy', href: '/realizacje/' },
      ],
    },
    {
      typ: 'cta',
      tytul: 'Zanim wybierzesz technologię, poznaj koszt swojego procesu',
      tekst: 'Przyjeżdżamy do Ciebie, oglądamy proces i liczymy, ile dziś kosztuje Cię jedna linia zamówienia. Dostajesz liczbę, którą możesz pokazać zarządowi, nawet jeśli nic u nas nie kupisz.',
      przycisk: { tekst: 'Porozmawiajmy', href: '/kontakt/' },
    },
  ],
};

export default strona;
