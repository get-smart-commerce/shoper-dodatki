# Wysyłka dzisiaj

Odlicza czas do wysyłki tego samego dnia. Zna weekendy i polskie święta.

![Wysyłka dzisiaj](../../docs/obrazy/wysylka-dzisiaj.png)

[Zobacz podgląd i skopiuj kod](https://get-smart-commerce.github.io/shoper-dodatki/#wysylka-dzisiaj)

**Gdzie umieścić:** Na stronie produktu, blisko przycisku zakupu.

## Co ustawisz bez dotykania kodu

- **Do której godziny zamówienie wychodzi tego samego dnia**
- **Czy wysyłasz w soboty**
- **Dodatkowe dni bez wysyłki**. Na przykład 2027-05-28, 2027-08-16. Święta są już uwzględnione.
- **Kolor**

## O czym pamiętać

- Godzina liczy się według czasu w Polsce, także gdy klient jest za granicą.
- Dni urlopu dopisz w polu z dodatkowymi dniami wolnymi.

## Pliki

- `modul.twig` wklej w pole Twig
- `skrypt.js` wklej w pole JS
- `konfiguracja.json` wklej w pole Konfiguracja JSON

Instrukcja krok po kroku jest w [głównym opisie](../../README.md#jak-dodać-do-sklepu).
