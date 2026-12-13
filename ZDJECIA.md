# Zdjęcia – JAXA-POL (koncepcja)

Wgraj pliki do `public/zdjecia/` pod nazwami z tabeli. Po wypchnięciu zmian strona przebuduje się
sama i zdjęcia pojawią się w miejscu zaślepek – **bez zmian w kodzie**.

- Formaty: `.jpg` (jak niżej) albo `.webp` o tej samej nazwie (np. `hero.webp` ma pierwszeństwo).
- Opcjonalnie mniejsze wersje: `nazwa-800.webp` i `nazwa-1600.webp` – strona sama dobierze rozmiar.
- Zdjęcia w niskiej rozdzielczości też zadziałają: są przycinane (`object-fit: cover`),
  a zdjęcie w hero jest przyciemnione, więc tekst zawsze jest czytelny.
- Logo: `public/zdjecia/jaxa-pol.logo.png` (oryginał) → przycięta wersja `public/jaxa-pol-logo.png` używana w nagłówku i stopce.
- Zdjęcia poniżej 1000 px szerokości strona traktuje jako „małe”: w hero na komputerze tło jest rozmyte,
  a ostre zdjęcie pokazane w ramce. Po wgraniu większego `hero.jpg` (min. 1600 px) wszystko przełączy się samo.
- Źródło: galeria i podstrony usług na obecnej stronie jaxa-pol.com.pl.

| Plik | Proporcje | Gdzie | Co ma przedstawiać |
|---|---|---|---|
| `hero.jpg` | poziome, min. 1600 px szer. (kadr 16:9 lub szerszy) | góra strony, tło | maszyna przy rozbiórce – najlepiej koparka z szczęką / młotem, obiekt w trakcie wyburzania |
| `wyburzenia.jpg` | 16:10 | karta usługi | wyburzenie budynku lub obiektu (most, wiadukt, komin) |
| `roboty-ziemne.jpg` | 16:10 | karta usługi | koparka / ładowarka przy robotach ziemnych |
| `wykopy.jpg` | 16:10 | karta usługi | wykop szerokoprzestrzenny, profilowanie terenu |
| `stabilizacja.jpg` | 16:10 | karta usługi | stabilizacja podłoża – rozsypywanie spoiwa, mieszanie, zagęszczanie |
| `gruz.jpg` | 16:10 (w sekcji sprzedaży 16:9) | karta usługi + sekcja „Gruz i materiały” | hałda pokruszonego gruzu betonowego / ceglanego |
| `materialy.jpg` | 16:10 | karta usługi | materiały porozbiórkowe na placu (okna, cegła, kostka, belki) |
| `galeria-1.jpg` | 4:3 (duże) | galeria realizacji | najmocniejsze zdjęcie z realizacji (np. rozbiórka wiaduktu) |
| `galeria-2.jpg` … `galeria-6.jpg` | 1:1 (kwadrat) | galeria realizacji | zdjęcia z budów i rozbiórek z obecnej galerii |
| `o-firmie.jpg` | 4:3 | zarezerwowane | baza / plac firmy przy ul. Chemicznej 2A – obecnie nieużywane w układzie, można pominąć |
