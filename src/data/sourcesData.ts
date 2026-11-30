export type SourceCategory =
  | 'Wszystkie'
  | 'Źródła pierwotne'
  | 'Archiwa i muzea'
  | 'Opracowania i portale'
  | 'Literatura naukowa';

export interface HistoricalSource {
  id: string;
  archiveCode: string;
  category: Exclude<SourceCategory, 'Wszystkie'>;
  title: string;
  authorOrInstitution: string;
  publicationInfo: string;
  usedInSections: string;
  description: string;
  url?: string;
  accessDate?: string;
  accessTimestampIso?: string;
}

export const ACCESS_DATE_DISPLAY = '30.11.2026 (30 listopada 2026 r.)';
export const ACCESS_DATE_SHORT = '30.11.2026';
export const ACCESS_TIMESTAMP_ISO = '2026-11-30T16:33:00+01:00';

export const HISTORICAL_SOURCES: HistoricalSource[] = [
  {
    id: 'src-churchill-fulton',
    archiveCode: 'BIB-01',
    category: 'Źródła pierwotne',
    title: 'The Sinews of Peace („Iron Curtain Speech”) — pełny tekst przemówienia w Fulton',
    authorOrInstitution: 'Winston S. Churchill · America’s National Churchill Museum',
    publicationInfo: 'Westminster College, Fulton (Missouri), 5 marca 1946 r.',
    usedInSections: 'Strona główna · Kalendarium (1946) · Test',
    description:
      'Oryginalny zapis wystąpienia byłego premiera Wielkiej Brytanii, z którego pochodzi cytat otwierający aplikację („Od Szczecina nad Bałtykiem po Triest nad Adriatykiem opadła żelazna kurtyna...”).',
    url: 'https://www.nationalchurchillmuseum.org/sinews-of-peace-iron-curtain-speech.html',
    accessDate: ACCESS_DATE_SHORT,
    accessTimestampIso: ACCESS_TIMESTAMP_ISO,
  },
  {
    id: 'src-marshall-plan',
    archiveCode: 'BIB-02',
    category: 'Źródła pierwotne',
    title: 'Marshall Plan (1948) — dokumenty źródłowe i ustawa o odbudowie Europy',
    authorOrInstitution: 'U.S. National Archives and Records Administration (NARA)',
    publicationInfo: 'Zbiory dokumentów przełomowych USA, 3 kwietnia 1948 r.',
    usedInSections: 'Dwa Światy (Gospodarka) · Waszyngton',
    description:
      'Zdigitalizowane akty prawne i dane dotyczące amerykańskiego programu pomocy gospodarczej dla 16 państw Europy Zachodniej o łącznej wartości ponad 13 mld USD.',
    url: 'https://www.archives.gov/milestone-documents/marshall-plan',
    accessDate: ACCESS_DATE_SHORT,
    accessTimestampIso: ACCESS_TIMESTAMP_ISO,
  },
  {
    id: 'src-nato-history',
    archiveCode: 'BIB-03',
    category: 'Archiwa i muzea',
    title: 'A Short History of NATO — powstanie Paktu Północnoatlantyckiego i Artykuł 5',
    authorOrInstitution: 'North Atlantic Treaty Organization (NATO Archives)',
    publicationInfo: 'Bruksela, oficjalne archiwum historyczne NATO',
    usedInSections: 'Dwa Światy (Sojusze wojskowe) · Blokada Berlina (1948)',
    description:
      'Kronika utworzenia sojuszu w 1949 r., reakcji Zachodu na blokadę Berlina oraz roli paktu w architekturze bezpieczeństwa zimnej wojny.',
    url: 'https://www.nato.int/en/about-us/nato-history/a-short-history-of-nato',
    accessDate: ACCESS_DATE_SHORT,
    accessTimestampIso: ACCESS_TIMESTAMP_ISO,
  },
  {
    id: 'src-muzhp-kurtyna',
    archiveCode: 'BIB-04',
    category: 'Archiwa i muzea',
    title: 'Rozdzieranie żelaznej kurtyny. Gesty wolności i pojednania',
    authorOrInstitution: 'Muzeum Historii Polski (muzhp.pl)',
    publicationInfo: 'Katalog wystawy czasowej Muzeum Historii Polski, Warszawa',
    usedInSections: 'Kalendarium (1989) · Budapeszt · Praga · Berlin',
    description:
      'Opracowanie muzealne ukazujące proces erozji żelaznej kurtyny, symboliczne przecięcie zasieków na granicy węgiersko-austriackiej oraz przemiany roku 1989.',
    url: 'https://muzhp.pl/wystawy/rozdzieranie-zelaznej-kurtyny-gesty-wolnosci-i-pojednania',
    accessDate: ACCESS_DATE_SHORT,
    accessTimestampIso: ACCESS_TIMESTAMP_ISO,
  },
  {
    id: 'src-ipn-cenzura',
    archiveCode: 'BIB-05',
    category: 'Archiwa i muzea',
    title: 'Kontrola słowa, perlustracja i cenzura w PRL — zasoby portalu Przystanek Historia',
    authorOrInstitution: 'Instytut Pamięci Narodowej · Przystanek Historia',
    publicationInfo: 'Portal edukacyjno-naukowy IPN, Warszawa',
    usedInSections: 'Teczka IPN-04/RWE (Cenzura i RWE) · Test',
    description:
      'Dokumentacja mechanizmów cenzury prewencyjnej, kontroli korespondencji oraz działań aparatu bezpieczeństwa wobec wolnego słowa i zagranicznych rozgłośni.',
    url: 'https://przystanekhistoria.pl/pa2/tematy/stan-wojenny/60540,List-ktory-nosi-znamiona-zbrodni.html',
    accessDate: ACCESS_DATE_SHORT,
    accessTimestampIso: ACCESS_TIMESTAMP_ISO,
  },
  {
    id: 'src-ipn-bibliografia',
    archiveCode: 'BIB-06',
    category: 'Archiwa i muzea',
    title: 'Teka edukacyjna IPN: Stan wojenny 1981–1983 i niezależny ruch wydawniczy',
    authorOrInstitution: 'Biuro Edukacji Narodowej IPN (edukacja.ipn.gov.pl)',
    publicationInfo: 'Materiały dydaktyczne Instytutu Pamięci Narodowej',
    usedInSections: 'Teczka KULT-76/OB2 (Drugi obieg) · Gdańsk',
    description:
      'Zestawienie źródeł i literatury dokumentujących działalność opozycji demokratycznej, drugi obieg wydawniczy oraz represje po 13 grudnia 1981 r.',
    url: 'https://edukacja.ipn.gov.pl/edu/materialy-edukacyjne/teki-edukacyjn/stan-wojenny-19811983/155923,Bibliografia.html',
    accessDate: ACCESS_DATE_SHORT,
    accessTimestampIso: ACCESS_TIMESTAMP_ISO,
  },
  {
    id: 'src-encysol',
    archiveCode: 'BIB-07',
    category: 'Opracowania i portale',
    title: 'Encyklopedia Solidarności — hasła dotyczące Porozumień Sierpniowych i opozycji',
    authorOrInstitution: 'Instytut Pamięci Narodowej · Stowarzyszenie Pokolenie',
    publicationInfo: 'Wydawnictwo encyklopedyczne online (encysol.pl)',
    usedInSections: 'Kalendarium (1980) · Gdańsk · Test',
    description:
      'Recenzowane biogramy i hasła rzeczowe opisujące strajk w Stoczni Gdańskiej w sierpniu 1980 r., powstanie NSZZ „Solidarność” oraz podziemne oficyny wydawnicze.',
    url: 'https://encysol.pl/',
    accessDate: ACCESS_DATE_SHORT,
    accessTimestampIso: ACCESS_TIMESTAMP_ISO,
  },
  {
    id: 'src-dzieje-fulton',
    archiveCode: 'BIB-08',
    category: 'Opracowania i portale',
    title: '5 marca 1946 r. Winston Churchill ogłosił zapadnięcie „żelaznej kurtyny”',
    authorOrInstitution: 'Portal Historyczny Dzieje.pl (PAP / MKiDN)',
    publicationInfo: 'Polska Agencja Prasowa, dział artykułów historycznych',
    usedInSections: 'Strona główna · Kalendarium (1945–1946)',
    description:
      'Omówienie tła geopolitycznego przemówienia w Fulton, reakcji Stalina oraz skutków konferencji jałtańskiej dla Europy Środkowo-Wschodniej.',
    url: 'https://dzieje.pl/artykuly-historyczne/5-marca-1946-r-winston-churchill-oglosil-zapadniecie-zelaznej-kurtyny',
    accessDate: ACCESS_DATE_SHORT,
    accessTimestampIso: ACCESS_TIMESTAMP_ISO,
  },
  {
    id: 'src-polskieradio-fulton',
    archiveCode: 'BIB-09',
    category: 'Opracowania i portale',
    title: 'Słynne przemówienie Winstona Churchilla rozpoczęło zimną wojnę',
    authorOrInstitution: 'Polskie Radio · Serwis Historyczny',
    publicationInfo: 'Audycje i opracowania archiwalne Polskiego Radia',
    usedInSections: 'Strona główna · Teczka IPN-04/RWE (Radio Wolna Europa)',
    description:
      'Kontekst radiowy i polityczny narodzin zimnej wojny oraz roli zachodnich rozgłośni w przełamywaniu monopolu informacyjnego w bloku wschodnim.',
    url: 'https://reportaz.polskieradio.pl/artykul/1066814,Slynne-przemowienie-Winstona-Churchilla-rozpoczelo-zimna-wojne',
    accessDate: ACCESS_DATE_SHORT,
    accessTimestampIso: ACCESS_TIMESTAMP_ISO,
  },
  {
    id: 'src-book-applebaum',
    archiveCode: 'LIT-01',
    category: 'Literatura naukowa',
    title: 'Za żelazną kurtyną. Ujarzmienie Europy Wschodniej 1944–1956',
    authorOrInstitution: 'Anne Applebaum',
    publicationInfo: 'Wydawnictwo Świat Książki, Warszawa 2013 (ISBN 978-83-7943-242-4)',
    usedInSections: 'Kalendarium (1945–1956) · Budapeszt · Paszporty i cenzura',
    description:
      'Synteza historyczna przedstawiająca metody przejmowania władzy przez partie komunistyczne, sowietyzację instytucji, cenzurę oraz opór społeczny w Europie Środkowej.',
  },
  {
    id: 'src-book-paczkowski',
    archiveCode: 'LIT-02',
    category: 'Literatura naukowa',
    title: 'Pół wieku dziejów Polski 1939–1989',
    authorOrInstitution: 'Andrzej Paczkowski',
    publicationInfo: 'Wydawnictwo Naukowe PWN, Warszawa 2005 (ISBN 83-01-14487-4)',
    usedInSections: 'Teczki archiwalne · Gdańsk · Kalendarium (1980–1989)',
    description:
      'Podstawowy podręcznik akademicki obejmujący historię polityczną i społeczną PRL, system kartkowy, kontrolę paszportową oraz dzieje Solidarności.',
  },
  {
    id: 'src-book-kornai',
    archiveCode: 'LIT-03',
    category: 'Literatura naukowa',
    title: 'Niedobór w gospodarce (Economics of Shortage)',
    authorOrInstitution: 'János Kornai',
    publicationInfo: 'Państwowe Wydawnictwo Ekonomiczne, Warszawa 1985 (wyd. oryg. 1980)',
    usedInSections: 'Dwa Światy (Gospodarka) · Teczka GUS-1981/KRT',
    description:
      'Klasyczna analiza ekonomiczna wyjaśniająca strukturalne przyczyny chronicznych braków towarów, kolejek i reglamentacji w gospodarce centralnie planowanej.',
  },
];
