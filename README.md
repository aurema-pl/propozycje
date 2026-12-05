# Aurema: propozycje wyglądu strony

Podgląd sześciu wersji serwisu aurema.pl. Każda zawiera tę samą treść (wszystkie 14 stron obecnego serwisu), różni się sposobem pokazania.

Adres podglądu: https://aurema-pl.github.io/propozycje/

| Nr | Nazwa | Kierunek |
| --- | --- | --- |
| 1 | Horyzont | w marce: słońce nad horyzontem jako motyw całej strony |
| 2 | Sytuacje | w marce: wejście przez problem klienta, kafle |
| 3 | Przepływ | w marce: jedna linia przez całą stronę, słońce jedzie przy przewijaniu |
| 4 | Nocna zmiana | odważna: ciemna, film w tle |
| 5 | Plakat | odważna: szeryfowe tytuły, duże płaszczyzny koloru |
| 6 | Hala | odważna: rysunek hali przed i po automatyzacji, kolor niesie znaczenie |

To jest podgląd do wyboru kierunku, nie strona produkcyjna. Strony mają `noindex`, formularze niczego nie wysyłają. Właściwa strona: repozytorium `aurema-pl.github.io`.

## Uruchomienie u siebie

```bash
npm ci
npm run dev
```

Podgląd: http://localhost:4331/propozycje/

## Układ

- `src/tresc/` - treść serwisu (jedna dla wszystkich propozycji)
- `src/wspolne/`, `public/wspolne/` - wspólne klocki i bazowy arkusz stylów
- `src/warianty/N/`, `src/pages/N/`, `public/wN/` - propozycja nr N
- `public/media/` - zdjęcia i filmy (materiały producenta)
- `scripts/` - kontrola, czy każda propozycja zawiera całą treść obecnej strony (wymaga zbudowanego repozytorium strony obok, w `../aurema-www`)

Publikacja: po zmianie na `main` strona buduje się i publikuje sama (GitHub Actions, GitHub Pages).
