// Menu, stopka i dane spółki. 1:1 z obecnej strony.
import type { Link } from './typy.ts';

export const MENU: (Link & { podmenu?: Link[] })[] = [
  { tekst: 'Jak działamy', href: '/w-czym-mozemy-pomoc/' },
  {
    tekst: 'Technologia',
    href: '/technologia/',
    podmenu: [
      { tekst: 'Wszystkie technologie', href: '/technologia/' },
      { tekst: 'Składowanie', href: '/technologia/skladowanie/' },
      { tekst: 'Transport', href: '/technologia/transport/' },
      { tekst: 'Kompletacja', href: '/technologia/kompletacja/' },
      { tekst: 'Oprogramowanie', href: '/technologia/oprogramowanie/' },
    ],
  },
  { tekst: 'Dla kogo', href: '/branze/' },
  { tekst: 'Realizacje', href: '/realizacje/' },
  { tekst: 'O nas', href: '/o-nas/' },
];

export const MENU_PRZYCISK: Link = { tekst: 'Umów rozmowę', href: '/kontakt/' };

export const STOPKA = {
  haslo: 'Najpierw proces. Potem technologia.',
  przycisk: { tekst: 'Umów rozmowę', href: '/kontakt/' } as Link,
  kolumny: [
    {
      tytul: 'Oferta',
      linki: [
        { tekst: 'W czym możemy pomóc', href: '/w-czym-mozemy-pomoc/' },
        { tekst: 'Technologia', href: '/technologia/' },
        { tekst: 'Branże', href: '/branze/' },
        { tekst: 'Realizacje', href: '/realizacje/' },
      ],
    },
    {
      tytul: 'Aurema',
      linki: [
        { tekst: 'O nas', href: '/o-nas/' },
        { tekst: 'Nasza społeczność', href: '/spolecznosc/' },
        { tekst: 'Materiały do pobrania', href: '/materialy-do-pobrania/' },
        { tekst: 'Kontakt', href: '/kontakt/' },
      ],
    },
  ] as { tytul: string; linki: Link[] }[],
  kontakt: {
    tytul: 'Kontakt',
    teksty: ['[DO UZUPEŁNIENIA]', '[DO UZUPEŁNIENIA]', 'ul. Dereniowa 25, 05-825 Książenice'],
    linki: [
      { tekst: 'LinkedIn · Ewa Kowalska', href: 'https://www.linkedin.com/in/ewakowalska-fkidea/' },
      { tekst: 'LinkedIn · Marcin Maj', href: 'https://www.linkedin.com/in/marcinmaj2016/' },
    ] as Link[],
  },
  prawa: '© 2026 AUREMA sp. z o.o.',
  dane: 'ul. Dereniowa 25, 05-825 Książenice · KRS 0001256028 · NIP 5291870670 · REGON 545317864 · kapitał zakładowy 5 000 zł · Sąd Rejonowy dla m.st. Warszawy w Warszawie, XIV Wydział Gospodarczy KRS',
  linki: [
    { tekst: 'Polityka prywatności', href: '/polityka-prywatnosci/' },
    { tekst: 'Cookies', href: '/polityka-prywatnosci/#cookies' },
  ] as Link[],
};

export const FIRMA = {
  nazwa: 'AUREMA sp. z o.o.',
  marka: 'Aurema',
  ulica: 'ul. Dereniowa 25',
  kod: '05-825',
  miasto: 'Książenice',
  krs: '0001256028',
  nip: '5291870670',
  regon: '545317864',
};
