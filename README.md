# Darmowe dodatki do sklepu Shoper

Siedem gotowych dodatków do sklepu na Shoperze. Ustawiasz kolory i teksty, widzisz podgląd i kopiujesz kod. Nie musisz umieć programować.

### [Otwórz stronę z podglądem i kopiowaniem kodu](https://smart-commerce.pl/dodatki-shoper)

| Dodatek | Co robi | Storefront | Starszy RWD |
|---|---|---|---|
| [Pasek darmowej dostawy](dodatki/pasek-darmowej-dostawy) | Pokazuje, ile brakuje do darmowej dostawy | tak | nie |
| [Wysyłka dzisiaj](dodatki/wysylka-dzisiaj) | Odlicza czas do wysyłki, zna weekendy i polskie święta | tak | tak |
| [Pasek ogłoszeń](dodatki/pasek-ogloszen) | Trzy krótkie komunikaty na zmianę | tak | tak |
| [Dymek kontaktowy](dodatki/dymek-kontaktowy) | Telefon, WhatsApp, Messenger i e-mail w rogu | tak | tak |
| [Kod do skopiowania](dodatki/kod-rabatowy) | Kod rabatowy kopiowany jednym kliknięciem | tak | tak |
| [Przed i po](dodatki/przed-i-po) | Dwa zdjęcia z suwakiem | tak | tak |
| [Efekty sezonowe](dodatki/efekty-sezonowe) | Śnieg, serca, liście albo konfetti | tak | tak |

## Jak dodać do sklepu

**Storefront.** Własne moduły wymagają abonamentu Shoper Premium.

1. W panelu otwórz **Wygląd i treści**, **Wygląd sklepu** i edycję szablonu, a potem dodaj **moduł własny**.
2. Wpisz nazwę i wybierz typ **Moduł układu strony**.
3. Wklej kody w pola **Twig**, **JS** i **Konfiguracja JSON**. Zapisz.
4. W edytorze układu strony wstaw moduł w wybrane miejsce. Teksty i kolory zmienisz tam jak w każdym innym module.

**Starszy szablon RWD.**

1. Na stronie z podglądem wybierz **Starszy szablon RWD** i skopiuj cały kod.
2. W edytorze wyglądu dodaj **Moduł własny** w trybie **HTML**, wyłącz edytor wizualny i wklej kod.
3. Zapisz i sprawdź sklep.

Nowy dodatek sprawdź najpierw na kopii szablonu albo w sklepie testowym.

## Dobrze wiedzieć

- Dodatki nie zbierają danych o klientach i niczego nie wysyłają na zewnątrz.
- Nie ładują obcych bibliotek ani czcionek.
- Działają na telefonie i z klawiatury.
- Nie ma tu liczników "ile osób ogląda" ani fałszywych odliczań. Takie chwyty wprowadzają klientów w błąd.

## Potrzebujesz pomocy?

Napisz przez [smart-commerce.pl](https://smart-commerce.pl/shoper-api). Wstawimy dodatek, dopasujemy go do szablonu albo przygotujemy własny. Błąd możesz zgłosić w zakładce [Issues](https://github.com/get-smart-commerce/shoper-dodatki/issues).

## Dla programistów

Po zmianie w `dodatki/` uruchom `node narzedzia/build.cjs`. Polecenie przebuduje opisy dodatków. Aby zapisać też stronę z podglądem, podaj ścieżkę: `node narzedzia/build.cjs podglad.html`.

Licencja MIT. Projekt niezależny, nie jest oficjalnym produktem Shopera.
