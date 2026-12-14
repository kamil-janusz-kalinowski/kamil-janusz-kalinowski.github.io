# Strona o mnie

CV w formie strony: umiejętności, publikacje z obrazami prac, oś czasu ze szczegółami. Statyczne pliki, bez budowania.

## Uruchomienie
Otwórz `index.html` w przeglądarce (dwuklik wystarczy).

## Edycja
- Teksty (nagłówek, kafelki, wpisy na osi i ich umiejętności): `lang/pl.js`.
- Daty, publikacje, obrazki i linki wpisów: `data.js`.
- Nowa publikacja: pozycja w `pubs`; artykuł z czasopisma dopisać też do `pubs` któregoś kafelka w `overview`, konferencyjna dostaje `conf: true` i temat w `pubTopics`.
- Nowy wpis na osi: pozycja w `items` w `data.js` (`vis` to animacja) oraz tekst i krótka nazwa na osi (`axis`) w `lang/pl.js` pod tym samym `id`. Czas trwania i paski liczą się same z `from` i `to`.
- Nowa animacja: `viz.js` albo `ilustracje.js`. Nowa karta: `card(...)` w `ilustracje.js` (sama grafika; z napisami tylko `infographic(...)` i teksty w `cards` w `lang/pl.js`). Wiersze doświadczenia: `experience` w `lang/pl.js`.

## Hosting (GitHub Pages)
Strona nie wymaga budowania: GitHub Pages serwuje pliki wprost z gałęzi `strona`, folder `/`. Pusty plik `.nojekyll` wyłącza przetwarzanie przez Jekylla.

Po zmianie skryptów lub stylów podbić znacznik `?v=` w `index.html`, inaczej przeglądarki pokażą starą wersję z pamięci.

## Wydajność
- Płótno animacji ma tyle pikseli, ile zajmuje na ekranie (`prepare` i `fit` w `viz.js`), a obrazy pobiera dopiero, gdy zbliży się do ekranu.
- Wczytywany jest jeden plik językowy (`lang/wybor.js` dopisuje właściwy `<script>`).
- Obrazy prac są w WebP. Tło nagłówka (`tlo.js`) liczy się po wczytaniu strony, na telefonie w połowie rozdzielczości.
- Oś czasu: w `arrange` najpierw wszystkie pomiary, potem zmiany stylu.

## Animacje na rycinach
`filmy.js`: jedna funkcja czasu na pracę (`VIZ.film`). ClearAIM gra na 36 klatkach z pomiaru (`clearaim-przebieg.webp`, arkusz 6×6) i zmierzonych krzywych; mikroprzesuwy na hologramie z pomiaru i danych z ryc. 5 publikacji w Optics Letters. Obraz wypełnia pole bez liter paneli, przejścia są ruchem (bez wygaszania całej klatki), pętla wraca płynnie. Podpisy kroków: `viz.real` w `lang/pl.js`. Warstwa `do-zgody/fpm-fluor.png` to barwne piksele z `fpm-4.jpg`.

## Oś czasu
Pozioma, 12 px na miesiąc (`MONTH` w `app.js`; linie lat w `style.css` co 144 px), przewijana w bok. Tory w grupach układają się same z szerokości napisów (`arrange`).

## Ruch
Animacje grają domyślnie, także przy systemowym „ogranicz ruch”. Zatrzymuje je przycisk w nagłówku (`localStorage`, klucz `animacje`). Strona nie ma układu wydruku ani zapisu do PDF.

## Tło
Prążki hologramu w nagłówku rysuje `tlo.js` (siła: stałe `LIGHT` i `DARK`); gradienty pasów są w `style.css` pod „ciemne pasy”.

## Języki
`lang/<kod>.js` (pl, en, de, fr, es, it, zh, ja), lista z flagami w nagłówku (flagi rysowane w SVG w `app.js`), wybór w `lang/wybor.js`: `?lang=de` w adresie, potem zapamiętany wybór, język przeglądarki, na końcu angielski. Polski jest wzorcem: każdą zmianę tekstu trzeba powtórzyć w pozostałych plikach. Nowy język: plik w `lang/` i wpis na liście w `lang/wybor.js`.
