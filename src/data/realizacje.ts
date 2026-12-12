// Wybrane realizacje – z obecnej strony głównej JAXA-POL (bez dopisywania lat i zakresu).
// Współrzędne miejscowości (dł., szer. geogr.) służą tylko do poglądowej mapy.

export type Kategoria = 'drogi' | 'przemysl' | 'poznan';

export const kategorie: { id: Kategoria | 'wszystkie'; nazwa: string }[] = [
  { id: 'wszystkie', nazwa: 'Wszystkie' },
  { id: 'drogi', nazwa: 'Drogi i mosty' },
  { id: 'przemysl', nazwa: 'Obiekty przemysłowe' },
  { id: 'poznan', nazwa: 'Poznań' },
];

// etykieta: położenie podpisu (l/r/t/b); ciasne: podpis ukryty na wąskich ekranach
export type Miejsce = { id: string; nazwa: string; lon: number; lat: number; etykieta?: 'l' | 'r' | 't' | 'b'; ciasne?: boolean };

export const miejsca: Miejsce[] = [
  { id: 'poznan', nazwa: 'Poznań', lon: 16.93, lat: 52.41, etykieta: 't' },
  { id: 'bielsko', nazwa: 'Bielsko-Biała', lon: 19.04, lat: 49.82, etykieta: 'r' },
  { id: 'goslawice', nazwa: 'Gosławice', lon: 18.25, lat: 52.3, etykieta: 'r', ciasne: true },
  { id: 'koscian', nazwa: 'Kościan', lon: 16.65, lat: 52.09, etykieta: 'l', ciasne: true },
  { id: 'gniezno', nazwa: 'Gniezno', lon: 17.6, lat: 52.54, etykieta: 'r', ciasne: true },
  { id: 'a2', nazwa: 'A2: Nowy Tomyśl – Świecko', lon: 15.4, lat: 52.32, etykieta: 't' },
  { id: 's7', nazwa: 'S7: Skarżysko-Kamienna – Występa', lon: 20.85, lat: 51.05, etykieta: 'r' },
  { id: 'a4', nazwa: 'A4: Wykroty – Krzyżowa', lon: 15.5, lat: 51.25, etykieta: 't' },
];

// Odcinki dróg rysowane jako linie (poglądowo)
export const odcinki: { id: string; od: [number, number]; do: [number, number] }[] = [
  { id: 'a2', od: [16.13, 52.32], do: [14.64, 52.31] },
  { id: 's7', od: [20.9, 51.11], do: [20.8, 50.98] },
  { id: 'a4', od: [15.75, 51.22], do: [15.25, 51.28] },
];

// Inne miejsca wyburzeń wymienione na obecnej stronie (bez szczegółów realizacji)
export const inneMiasta: Miejsce[] = [
  { id: 'warszawa', nazwa: 'Warszawa', lon: 21.01, lat: 52.23, etykieta: 'r' },
  { id: 'szczecin', nazwa: 'Szczecin', lon: 14.55, lat: 53.43, etykieta: 'r' },
  { id: 'sroda', nazwa: 'Środa Wlkp.', lon: 17.28, lat: 52.23, etykieta: 'b', ciasne: true },
];

export type Realizacja = {
  id: string;
  tytul: string;
  miejsce: string;
  miejsca: string[];
  kategorie: Kategoria[];
};

export const realizacje: Realizacja[] = [
  {
    id: 'kaponiera',
    tytul: 'Przebudowa węzła komunikacyjnego Rondo Kaponiera',
    miejsce: 'Poznań',
    miejsca: ['poznan'],
    kategorie: ['drogi', 'poznan'],
  },
  {
    id: 'gorczynski',
    tytul: 'Przebudowa Wiaduktu Górczyńskiego Wschodniego',
    miejsce: 'Poznań',
    miejsca: ['poznan'],
    kategorie: ['drogi', 'poznan'],
  },
  {
    id: 'mtp',
    tytul: 'Rozbiórki na terenie Międzynarodowych Targów Poznańskich',
    miejsce: 'Poznań',
    miejsca: ['poznan'],
    kategorie: ['poznan'],
  },
  {
    id: 'bielsko',
    tytul: 'Prace wyburzeniowo-rozbiórkowe wiaduktu',
    miejsce: 'Bielsko-Biała',
    miejsca: ['bielsko'],
    kategorie: ['drogi'],
  },
  {
    id: 'cukrownie',
    tytul: 'Kompleksowe rozbiórki cukrowni',
    miejsce: 'Gosławice, Kościan, Gniezno',
    miejsca: ['goslawice', 'koscian', 'gniezno'],
    kategorie: ['przemysl'],
  },
  {
    id: 'a2',
    tytul: 'Roboty rozbiórkowe i ziemne przy budowie autostrady A2',
    miejsce: 'odc. Nowy Tomyśl – Świecko',
    miejsca: ['a2'],
    kategorie: ['drogi'],
  },
  {
    id: 's7',
    tytul: 'Roboty rozbiórkowe i ziemne przy budowie drogi S7',
    miejsce: 'odc. Skarżysko-Kamienna – Występa',
    miejsca: ['s7'],
    kategorie: ['drogi'],
  },
  {
    id: 'a4',
    tytul: 'Roboty rozbiórkowe i ziemne przy budowie autostrady A4',
    miejsce: 'odc. Wykroty – Krzyżowa',
    miejsca: ['a4'],
    kategorie: ['drogi'],
  },
  {
    id: 'los',
    tytul: 'Roboty rozbiórkowe i ziemne przy Lewobrzeżnej Oczyszczalni Ścieków',
    miejsce: 'Poznań',
    miejsca: ['poznan'],
    kategorie: ['przemysl', 'poznan'],
  },
];

export const galeria = [1, 2, 3, 4, 5, 6].map((n) => `galeria-${n}`);
