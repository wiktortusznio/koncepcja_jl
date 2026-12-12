// Wszystkie dane firmy w jednym miejscu. Źródło: obecna strona jaxa-pol.com.pl (brief).
// Nic tu nie jest wymyślone – braki oznaczone [DO UZUPEŁNIENIA] / [DO POTWIERDZENIA].

export const site = {
  typ: 'koncepcja' as const,
  nazwa: 'JAXA-POL',
  nazwaPelna: 'JAXA-POL Spółka z ograniczoną odpowiedzialnością',
  nazwaKrotka: 'JAXA-POL Sp. z o.o.',
  tytul: 'JAXA-POL – wyburzenia, rozbiórki i roboty ziemne w całej Polsce | Poznań',
  opis:
    'JAXA-POL z Poznania: wyburzenia i rozbiórki, roboty ziemne, wykopy, stabilizacja podłoża, kruszenie i sprzedaż gruzu oraz materiałów porozbiórkowych. Od 1990 roku, w całej Polsce.',
  odRoku: 1990,

  adres: {
    ulica: 'ul. Chemiczna 2A',
    kod: '61-013',
    miasto: 'Poznań',
    mapy: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('JAXA-POL, Chemiczna 2A, 61-013 Poznań'),
  },

  telefonGlowny: '601 088 844',
  telefonyBiura: ['+48 61 87 80 847', '+48 61 87 80 205'],
  faks: '+48 61 87 80 206',
  email: 'biuro@jaxa-pol.com.pl',
  facebook: '', // [DO UZUPEŁNIENIA] – adres profilu z obecnej strony

  sprzedaz: {
    osoba: 'Rafał Stasiak',
    telefon: '502 495 504',
    adres: 'ul. Chemiczna 2A, Poznań',
  },

  pfr: 'Firma otrzymała subwencję w ramach programu „Tarcza Finansowa 2.0 PFR”.',

  // Formularz: pusty klucz = tryb demo (nic nie jest wysyłane).
  web3formsKey: '',

  koncepcja: {
    tekst: 'Wstępna koncepcja nowej strony przygotowana przez Witrynownię. To nie jest oficjalna strona JAXA-POL.',
    link: 'https://witrynownia.com',
  },

  // Flagi sekcji
  sekcje: {
    realizacje: true,
    wyburzenieCzyRozbiorka: true,
    parkMaszynowy: true,
    materialy: true,
    referencje: true,
    faq: true,
  },
};

export const atuty = [
  { tytul: 'Od 1990 roku na rynku', tekst: 'Na rynku budowlanym nieprzerwanie od 1990 roku.' },
  { tytul: 'Własna baza transportowa', tekst: 'Pracujemy na terenie całej Polski, z własnym transportem.' },
  { tytul: 'BHP i ochrona środowiska', tekst: 'Zgodnie z przepisami BHP i sztuką budowlaną, bez szkód dla środowiska.' },
];

export type Usluga = {
  id: string;
  tytul: string;
  tag: 'Usługa' | 'Sprzedaż';
  zdjecie: string;
  ikona: 'wyburzenia' | 'ziemne' | 'wykopy' | 'stabilizacja' | 'gruz' | 'materialy';
  krotko: string;
  szczegoly: string[];
  dopisek?: string;
};

export const uslugi: Usluga[] = [
  {
    id: 'wyburzenia',
    tytul: 'Wyburzenia i rozbiórki',
    tag: 'Usługa',
    zdjecie: 'wyburzenia',
    ikona: 'wyburzenia',
    krotko: 'Budynki i obiekty inżynieryjne – od domów po mosty, wiadukty i kominy.',
    szczegoly: [
      'Wyburzenia budynków i obiektów inżynieryjnych',
      'Mosty, wiadukty, kominy, domy',
      'Rozbiórki z odzyskiem elementów do ponownego wykorzystania',
      'Prace zgodne z przepisami BHP i sztuką budowlaną',
    ],
  },
  {
    id: 'roboty-ziemne',
    tytul: 'Roboty ziemne',
    tag: 'Usługa',
    zdjecie: 'roboty-ziemne',
    ikona: 'ziemne',
    krotko: 'Kompleksowe roboty ziemne na terenie całej Polski.',
    szczegoly: [
      'Kompleksowa realizacja robót ziemnych',
      'Praca na terenie całej Polski',
      'Własna baza transportowa',
    ],
  },
  {
    id: 'wykopy',
    tytul: 'Wykopy',
    tag: 'Usługa',
    zdjecie: 'wykopy',
    ikona: 'wykopy',
    krotko: 'Makroniwelacja, wykopy szerokoprzestrzenne i jamiste, podbudowy pod hale i ulice.',
    szczegoly: [
      'Makroniwelacja i profilowanie terenu',
      'Wykopy szerokoprzestrzenne i jamiste',
      'Podbudowy pod hale i ulice',
      'Podnoszenie terenu i wymiana gruntu',
      'Transport materiałów sypkich z załadunkiem i rozładunkiem',
      'Prace przygotowawcze: wytyczanie, oznakowanie instalacji, oczyszczenie terenu, drogi dojazdowe, odwodnienie powierzchniowe, roboty geodezyjne',
    ],
  },
  {
    id: 'stabilizacja',
    tytul: 'Stabilizacja podłoża',
    tag: 'Usługa',
    zdjecie: 'stabilizacja',
    ikona: 'stabilizacja',
    krotko: 'Wzmacnianie gruntów wapnem, cementem i popiołami lotnymi – pod drogi, parkingi i place.',
    szczegoly: [
      'Spoiwa: wapno, cement, popioły lotne',
      'Sypanie spoiwa, mieszanie, zagęszczanie i profilowanie',
      'Wzmacnianie gruntów',
      'Przy budowie dróg, ścieżek, parkingów i placów',
    ],
  },
  {
    id: 'gruz',
    tytul: 'Gruz betonowy i ceglany',
    tag: 'Sprzedaż',
    zdjecie: 'gruz',
    ikona: 'gruz',
    krotko: 'Pokruszony beton, cegła i mieszanka – kruszywo z recyklingu pod drogi i posadzki.',
    szczegoly: [
      'Pokruszony beton, cegła i mieszanka',
      'Podsypka pod posadzki i nawierzchnie',
      'Kruszywo z recyklingu do budowy dróg i utwardzania nawierzchni',
    ],
    dopisek: 'W zależności od dostępności.',
  },
  {
    id: 'materialy',
    tytul: 'Materiały porozbiórkowe',
    tag: 'Sprzedaż',
    zdjecie: 'materialy',
    ikona: 'materialy',
    krotko: 'Okna, drzwi, bramy, blacha, konstrukcje hal, kostka, belki i cegła z rozbiórek.',
    szczegoly: [
      'Okna (także balkonowe), drzwi przeciwpożarowe, bramy i bramy garażowe',
      'Blacha trapezowa, wełna mineralna 4 i 8 cm',
      'Grzejniki CO, lampy przemysłowe i zewnętrzne',
      'Konstrukcje hal magazynowych',
      'Kostka brukowa i granitowa, belki drewniane i stropowe, cegła porozbiórkowa',
    ],
    dopisek: 'W zależności od stanu magazynowego.',
  },
];

export const materialy = [
  'Okna',
  'Okna balkonowe',
  'Drzwi przeciwpożarowe',
  'Bramy',
  'Bramy garażowe',
  'Blacha trapezowa',
  'Wełna mineralna 4 cm',
  'Wełna mineralna 8 cm',
  'Grzejniki CO',
  'Lampy przemysłowe',
  'Lampy zewnętrzne',
  'Konstrukcje hal magazynowych',
  'Kostka brukowa',
  'Kostka granitowa',
  'Belki drewniane',
  'Belki stropowe',
  'Cegła porozbiórkowa',
];

export const gruz = [
  { nazwa: 'Gruz betonowy', opis: 'pokruszony beton' },
  { nazwa: 'Gruz ceglany', opis: 'pokruszona cegła' },
  { nazwa: 'Mieszanka', opis: 'beton i cegła' },
];

export const sprzet = [
  {
    id: 'wywrotka',
    nazwa: 'Samochody samowyładowcze 4-osiowe',
    opis: 'Transport urobku, gruzu i materiałów sypkich.',
    marki: 'm.in. Mercedes Actros, Volvo FM',
  },
  {
    id: 'ciagnik',
    nazwa: 'Ciągniki siodłowe z naczepami',
    opis: 'Naczepy wywrotki i niskopodwoziowe – także do przewozu maszyn.',
    marki: 'naczepy: wywrotka, niskopodwoziowa',
  },
  {
    id: 'koparka',
    nazwa: 'Koparki gąsienicowe',
    opis: 'Z młotem i szczęką wyburzeniową – do rozbiórek i robót ziemnych.',
    marki: 'm.in. Komatsu PC 290, Doosan DX 300 / DX 340',
  },
  {
    id: 'minikoparka',
    nazwa: 'Minikoparka',
    opis: 'Mniejsza maszyna do robót ziemnych.',
    marki: 'm.in. Komatsu WB 93',
  },
  {
    id: 'ladowarka',
    nazwa: 'Ładowarka',
    opis: 'Załadunek i przemieszczanie materiałów na placu.',
    marki: 'm.in. CAT 906',
  },
];

export const faq = [
  {
    pytanie: 'Czy działacie w całej Polsce?',
    odpowiedz:
      'Tak. Pracujemy na terenie całej Polski – wyburzaliśmy m.in. w Poznaniu, Warszawie, Gnieźnie, Szczecinie, Kościanie i Środzie Wielkopolskiej. Jesteśmy też otwarci na współpracę z inwestorami zagranicznymi.',
  },
  {
    pytanie: 'Czy macie własny transport?',
    odpowiedz:
      'Tak, mamy własną bazę transportową: samochody samowyładowcze 4-osiowe oraz ciągniki siodłowe z naczepami wywrotkami i niskopodwoziowymi.',
  },
  {
    pytanie: 'Czym różni się wyburzenie od rozbiórki?',
    odpowiedz:
      'Wyburzenie to całkowita destrukcja obiektu. Rozbiórka pozwala ponownie wykorzystać elementy budynku – często prowadzi się ją ręcznie.',
  },
  {
    pytanie: 'Czy można u was kupić gruz lub materiały porozbiórkowe?',
    odpowiedz:
      'Tak – zarówno firmy, jak i osoby prywatne. Sprzedajemy gruz betonowy, ceglany i mieszankę oraz materiały porozbiórkowe, w zależności od stanu magazynowego. Odbiór: ul. Chemiczna 2A w Poznaniu, kontakt: Rafał Stasiak, 502 495 504.',
  },
];

export const rodzajeObiektu = [
  'Budynek mieszkalny',
  'Budynek przemysłowy / hala',
  'Most / wiadukt',
  'Komin',
  'Droga / plac / parking',
  'Teren pod inwestycję',
  'Inny',
];
