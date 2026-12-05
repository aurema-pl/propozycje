// Propozycje. Numer to katalog w adresie: /propozycje/1/ … /propozycje/6/.
export const WARIANTY = [
  { nr: 1, nazwa: 'Horyzont', typ: 'w marce', opis: 'Spokojny układ wprost z księgi znaku: słońce nad horyzontem, zdjęcie w granacie, rytm jasnych i ciemnych sekcji.' },
  { nr: 2, nazwa: 'Sytuacje', typ: 'w marce', opis: 'Wejście przez problem klienta: wybierasz, co dziś boli w magazynie, i od razu widzisz, co z tym robimy.' },
  { nr: 3, nazwa: 'Przepływ', typ: 'w marce', opis: 'Jedna linia prowadzi przez całą stronę jak droga towaru przez magazyn. Słońce jedzie po niej razem z czytelnikiem.' },
  { nr: 4, nazwa: 'Nocna zmiana', typ: 'odważna', opis: 'Ciemna, filmowa strona: prawdziwy film z pracy urządzeń na pełnym ekranie i bardzo duża typografia.' },
  { nr: 5, nazwa: 'Plakat', typ: 'odważna', opis: 'Układ jak z plakatu: szeryfowy krój w tytułach, wielkie słońce i mocne płaszczyzny koloru.' },
  { nr: 6, nazwa: 'Hala', typ: 'odważna', opis: 'Pierwszy ekran to rysunek hali: ta sama hala przed i po automatyzacji. Kolor znaczy: rudy to dzisiejszy koszt, zielony to zysk, granat to urządzenia.' },
] as const;

export type Wariant = (typeof WARIANTY)[number];
