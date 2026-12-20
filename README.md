# Mateusz Zmuda: portfolio

Strona z moimi trzema głównymi aplikacjami: [Smart Kalkulator](https://github.com/mzmuda101-prog/smart-kalkulator-pwa), [Documents Workbench](https://github.com/mzmuda101-prog/documents-workbench-pwa) i [Sheet Workbench](https://github.com/mzmuda101-prog/sheet-workbench-pwa). Działa po polsku i angielsku.

**Na żywo: [mateusz-portfolio-cyan.vercel.app](https://mateusz-portfolio-cyan.vercel.app)**

![Strona główna portfolio](docs/images/portfolio.jpg)

## Co jest na stronie

- podgląd trzech aplikacji w pierwszym ekranie,
- opis każdej aplikacji z pełnymi zrzutami (kliknięcie powiększa), demem i kodem,
- „Jak pracuję”, wcześniejsze projekty i kontakt.

Link `?project=` przewija od razu do wybranej aplikacji, np. `/?project=sheet-workbench-pwa`. Wartości: `smart-kalkulator-pwa`, `documents-workbench-pwa`, `sheet-workbench-pwa`.

To zwykły HTML, CSS i JavaScript: bez frameworka, bez kroku budowania i bez zapytań do innych serwerów przy ładowaniu.

## Uruchomienie i sprawdzenie

```bash
python3 -m http.server 8000     # potem otwórz http://127.0.0.1:8000/
scripts/check.sh                # wymaga Node.js, Pythona 3 i curl
TEST_PORT=4200 scripts/check.sh # gdy port 4194 jest zajęty
```

`check.sh` sprawdza składnię JS, pary tekstów PL/EN, zgodność polskich tekstów w HTML z tłumaczeniami, istnienie plików, wspólną wersję `?v=`, wymiary obrazka podglądu linku i odpowiedzi HTTP.

## Pliki

| Ścieżka | Co zawiera |
| --- | --- |
| `index.html` | cała treść strony po polsku |
| `styles.css` | jedyny plik stylów |
| `scripts/translations.js` | teksty PL i EN |
| `scripts/script.js` | język, podgląd zrzutów, powiększenie, magnetyczne przyciski |
| `scripts/check.sh` | sprawdzenie przed publikacją |
| `scripts/sync-metrics.mjs` | pobiera wersje aplikacji i liczbę testów z ich repozytoriów |
| `assets/opt/` | zrzuty, ikony, `og-image.jpg` (podgląd linku, 1200×630) |
| `assets/fonts/` | Cormorant Garamond i Manrope |
| `docs/images/` | zrzut do tego README |
| `vercel.json` | cache fontów na Vercel |

## Jak zaktualizować projekt

1. **Tekst:** zmień go w `scripts/translations.js` w `pl` i `en`, a polską wersję także w `index.html` (ten sam klucz w `data-i18n`).
2. **Wersja, technologie, linki:** popraw w bloku `<article class="case">` danej aplikacji w `index.html`.
3. **Zrzut:** zrób go w 2880×1800 (komputer) i zapisz w dwóch szerokościach, pod nazwą używaną w `index.html`:

   ```bash
   cwebp -q 84 -resize 1920 0 zrzut.png -o assets/opt/nazwa-1920.webp
   cwebp -q 84 -resize 1120 0 zrzut.png -o assets/opt/nazwa-1120.webp
   ```

   Zrzut z telefonu (780×1688) zapisz jako jeden plik `…-mobile.webp`.
4. **Wersja plików:** po zmianie CSS, JS lub ikon podmień `?v=…` w całym `index.html` na nową, wszędzie taką samą.
5. Uruchom `scripts/check.sh`.

## Automatyczna synchronizacja wersji

Wersje trzech aplikacji i liczba testów w `index.html` (elementy z `data-sync`) aktualizują się same. Codziennie o 4:00 UTC (albo ręcznie w zakładce Actions) GitHub Action uruchamia `scripts/sync-metrics.mjs`, które czyta pliki z gałęzi `main` trzech publicznych repozytoriów. Gdy coś się zmieniło, Action puszcza `scripts/check.sh` i dopiero wtedy commituje na `main`. Przeglądarka odwiedzającego nie pyta GitHuba o nic. Błąd pobrania lub nietypowa wersja przerywa skrypt bez zmiany plików. Podgląd bez zapisu: `node scripts/sync-metrics.mjs --dry-run`.

## Publikacja

`main` to produkcja: Vercel publikuje każdą zmianę, która tam trafi. Pracuj na osobnej gałęzi i otwórz pull request, sprawdź podgląd od Vercel i dopiero wtedy scal.

## Licencja

Kod źródłowy tej strony jest udostępniony na licencji `MIT`.

Wyjątek:
teksty portfolio, logo, identyfikacja wizualna, zrzuty ekranów, grafiki oraz inne materiały brandingowe i prezentacyjne pozostają własnością Mateusza Zmudy i nie są objęte swobodnym ponownym wykorzystaniem jako gotowy branding lub portfolio 1:1 bez wyraźnej zgody autora.
