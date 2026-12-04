import type { Strona } from '../typy.ts';

const strona: Strona = {
  slug: 'realizacje',
  tytul: 'Realizacje - AUREMA',
  opis: '',
  sekcje: [
    {
      typ: 'wstep',
      tytul: 'Rozwiązania w praktyce',
      lead: 'Realizacje w liczbach',
      lead2: 'Każde z nich rozwiązywało inny problem. Sprawdź, które jest najbliżej Twojego.',
      kotwice: [
        { tekst: 'BESKO', href: '#besko' },
        { tekst: 'Sinful', href: '#sinful' },
        { tekst: 'SkatePro', href: '#skatepro' },
        { tekst: 'Kvik', href: '#kvik' },
        { tekst: 'Cykelpartner', href: '#cykelpartner' },
        { tekst: 'Szpital Gødstrup', href: '#szpital-godstrup' },
        { tekst: 'OFITE', href: '#ofite' },
      ],
    },
    {
      typ: 'realizacje',
      tryb: 'pelne',
      elementy: [{ id: 'besko' }, { id: 'sinful' }, { id: 'skatepro' }, { id: 'kvik' }, { id: 'cykelpartner' }, { id: 'szpital-godstrup' }],
    },
    {
      typ: 'realizacje',
      tryb: 'pelne',
      ton: 'ciemny',
      elementy: [{ id: 'ofite' }],
    },
    {
      typ: 'karty',
      tytul: 'Trzy rzeczy, które powtarzają się przy każdym wdrożeniu',
      elementy: [
        {
          tytul: 'Wysokość zamiast powierzchni',
          tekst: 'SkatePro i Sinful rozwiązały problem miejsca bez wynajmowania większej hali. To najczęstszy motyw w tym zestawie.',
        },
        {
          tytul: 'Liczy się koszt linii, nie prędkość maszyny',
          tekst: 'BESKO mierzyło koszt kompletacji jednej linii zamówienia, nie tace na godzinę. Dokładnie tak liczymy w audycie.',
        },
        {
          tytul: 'Nie trzeba automatyzować wszystkiego naraz',
          tekst: 'Cykelpartner objął automatyką tylko szybko rotujący asortyment. BESKO zaczęło od jednego obszaru i rozszerzało system dalej.',
        },
      ],
      link: { tekst: 'Policz koszt swojego procesu', href: '/#kalkulator' },
    },
    {
      typ: 'cta',
      tytul: 'Porozmawiajmy',
      tekst: 'Pierwsze wdrożenia dostają od nas nieproporcjonalnie dużo uwagi. To działa w obie strony i mówimy o tym otwarcie.',
      przycisk: { tekst: 'Porozmawiajmy', href: '/kontakt/' },
    },
  ],
};

export default strona;
