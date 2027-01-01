# Pasek darmowej dostawy

Pokazuje, ile brakuje do darmowej dostawy, i sam zmienia się z koszykiem.

![Pasek darmowej dostawy](../../docs/obrazy/pasek-darmowej-dostawy.png)

[Zobacz podgląd i skopiuj kod](https://get-smart-commerce.github.io/shoper-dodatki/#pasek-darmowej-dostawy)

**Gdzie umieścić:** Nad stopką, na stronie produktu albo na górze sklepu.

## Co ustawisz bez dotykania kodu

- **Od jakiej kwoty dostawa jest darmowa (zł)**
- **Tekst przy pustym koszyku**. W miejscu {prog} pojawi się kwota z pola wyżej.
- **Tekst, gdy jeszcze brakuje**. W miejscu {kwota} pojawi się brakująca suma.
- **Tekst po osiągnięciu progu**
- **Kolor paska**

## O czym pamiętać

- Wpisz tę samą kwotę, którą masz ustawioną w formach dostawy. Pasek tylko informuje, nie zmienia cen dostawy.
- Kwoty pokazuje w złotych.
- Działa tylko w szablonach Storefront, bo korzysta z ich koszyka.

## Pliki

- `modul.twig` wklej w pole Twig
- `skrypt.js` wklej w pole JS
- `konfiguracja.json` wklej w pole Konfiguracja JSON

Instrukcja krok po kroku jest w [głównym opisie](../../README.md#jak-dodać-do-sklepu).
