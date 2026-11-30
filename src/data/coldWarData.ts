export type TimelineCategory =
  | 'Wszystkie'
  | 'Polityka'
  | 'Kryzysy'
  | 'Opór i Solidarność'
  | 'Upadek';

export interface ComparisonMetric {
  id: string;
  label: string;
  westernTitle: string;
  westernSummary: string;
  westernStats: string;
  easternTitle: string;
  easternSummary: string;
  easternStats: string;
}

export interface MapHotspot {
  id: string;
  city: string;
  country: string;
  bloc: 'west' | 'east' | 'border';
  blocLabel: string;
  coordinates: string;
  svgX: number;
  svgY: number;
  years: string;
  headline: string;
  context: string;
  keyEvents: string[];
  archiveCode: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  dateFull: string;
  title: string;
  category: Exclude<TimelineCategory, 'Wszystkie'>;
  location: string;
  archiveRef: string;
  summary: string;
  details: string;
  significance: string;
}

export interface ArchivalDossier {
  id: string;
  fileCode: string;
  classification: string;
  title: string;
  subtitle: string;
  years: string;
  frontSummary: string;
  keyTerm: string;
  backAnalysis: string;
  primarySourceQuote: string;
  primarySourceAuthor: string;
  archivalFacts: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceRef: string;
}

export const CHURCHILL_TELEGRAM = {
  archiveId: 'DEP-1946-03-05 / FULTON',
  sender: 'WINSTON CHURCHILL · WESTMINSTER COLLEGE, MISSOURI',
  date: '5 MARCA 1946 R.',
  quote:
    'Od Szczecina nad Bałtykiem po Triest nad Adriatykiem opadła żelazna kurtyna w poprzek kontynentu. Za tą linią leżą wszystkie stolice dawnych państw Europy Środkowej i Wschodniej: Warszawa, Berlin, Praga, Wiedeń, Budapeszt, Belgrad, Bukareszt i Sofia.',
  note: 'Fragment przemówienia „Sinews of Peace”, które po raz pierwszy tak dobitnie określiło powojenny podział Europy na dwie wrogie strefy wpływów.',
};

export const COMPARISON_METRICS: ComparisonMetric[] = [
  {
    id: 'economy',
    label: 'Gospodarka',
    westernTitle: 'Plan Marshalla i wolny rynek',
    westernSummary:
      'Odbudowa Europy Zachodniej dzięki amerykańskiemu programowi pomocy (13,3 mld USD w latach 1948–1951), własność prywatna, swoboda przedsiębiorczości i integracja EWG.',
    westernStats: 'Plan Marshalla: 16 państw · Wzrost PKB RFN 1950–1960: +8% rocznie',
    easternTitle: 'Gospodarka centralnie planowana i RWPG',
    easternSummary:
      'Nacjonalizacja przemysłu, przymusowa kolektywizacja rolnictwa (z wyjątkiem Polski, gdzie przetrwała częściowa własność indywidualna), plany pięcioletnie i priorytet dla przemysłu ciężkiego.',
    easternStats: 'RWPG (1949–1991) · Chroniczne niedobory dóbr konsumpcyjnych',
  },
  {
    id: 'ideology',
    label: 'Ideologia',
    westernTitle: 'Demokracja liberalna i pluralizm',
    westernSummary:
      'Wielopartyjne wybory, trójpodział władzy, konstytucyjna ochrona praw obywatelskich, wolność zrzeszania się oraz gospodarka społeczno-rynkowa.',
    westernStats: 'System wielopartyjny · Wolne wybory powszechne',
    easternTitle: 'Marksizm-leninizm i monopol partii',
    easternSummary:
      'Dyktatura partii komunistycznej (PZPR, KPZR, SED), kontrola aparatu bezpieczeństwa nad społeczeństwem, brak legalnej opozycji i cenzura prewencyjna.',
    easternStats: 'System monopartyjny · Doktryna Breżniewa (ograniczona suwerenność)',
  },
  {
    id: 'military',
    label: 'Sojusze wojskowe',
    westernTitle: 'NATO (Pakt Północnoatlantycki)',
    westernSummary:
      'Utworzony w kwietniu 1949 roku sojusz obronny państw Ameryki Północnej i Europy Zachodniej oparty na Artykule 5 – zasadzie zbiorowej obrony przed agresją.',
    westernStats: 'Założenie: 4 IV 1949 · Parasol nuklearny USA w Europie',
    easternTitle: 'Układ Warszawski',
    easternSummary:
      'Powołany w maju 1955 roku w odpowiedzi na przyjęcie RFN do NATO. W praktyce użyty nie do obrony przed Zachodem, lecz do pacyfikacji własnych państw członkowskich (Węgry 1956, Czechosłowacja 1968).',
    easternStats: 'Założenie: 14 V 1955 · Stacjonowanie Armii Radzieckiej w bloku',
  },
  {
    id: 'daily-life',
    label: 'Życie codzienne',
    westernTitle: 'Społeczeństwo konsumpcyjne i mobilność',
    westernSummary:
      'Powszechny dostęp do samochodów, sprzętu AGD, swoboda podróżowania po Europie Zachodniej oraz dynamiczny rozwój klasy średniej i kultury masowej.',
    westernStats: 'Swoboda paszportowa · Pełna dostępność towarów rynkowych',
    easternTitle: 'Kolejki, kartki i strategia przetrwania',
    easternSummary:
      'Pełne zatrudnienie przy niskich płacach, reglamentacja mięsa, cukru i benzyny, wielogodzinne kolejki pod sklepami oraz powszechność załatwiania dóbr „po znajomości”.',
    easternStats: 'Kartki żywnościowe · Ograniczone przydziały mieszkań z wielkiej płyty',
  },
  {
    id: 'censorship',
    label: 'Cenzura i informacja',
    westernTitle: 'Wolność prasy i niezależne media',
    westernSummary:
      'Brak państwowej cenzury prewencyjnej, zróżnicowany rynek prasowy, debata publiczna oraz finansowanie rozgłośni nadających za Żelazną Kurtynę (RWE, Głos Ameryki).',
    westernStats: 'Pluralizm medialny · Swoboda badań naukowych i sztuki',
    easternTitle: 'GUKPPiW i zagłuszanie eteru',
    easternSummary:
      'Totalna kontrola prasy, radia, telewizji, książek i nawet klepsydr przez urzędy cenzury (w PRL: ul. Mysia w Warszawie). Miliony wydawane na zagłuszanie fal Radia Wolna Europa.',
    easternStats: 'Zapisy na nazwiska i tematy · Kontrola druku i maszyn do pisania',
  },
];

export const MAP_HOTSPOTS: MapHotspot[] = [
  {
    id: 'berlin',
    city: 'Berlin',
    country: 'Niemcy (NRD / Berlin Zachodni)',
    bloc: 'border',
    blocLabel: 'Punkt zapalny · Granica światów',
    coordinates: '52°31′N 13°24′E',
    svgX: 356,
    svgY: 205,
    years: '1948–1989',
    headline: 'Miasto przecięte betonem i drutem kolczastym',
    context:
      'Podzielony na cztery strefy okupacyjne Berlin stał się najważniejszym symbolem zimnej wojny. Enklawa Berlina Zachodniego w środku komunistycznej NRD była miejscem blokady lotniczej (1948–1949), powstania robotniczego (1953) oraz budowy Muru Berlińskiego w sierpniu 1961 roku, który przez 28 lat rozdzielał rodziny.',
    keyEvents: [
      '1948–1949: Blokada Berlina i aliancki most powietrzny (ponad 277 tys. lotów)',
      '13 VIII 1961: Wzniesienie Muru Berlińskiego o długości 155 km',
      '9 XI 1989: Otwarcie przejść granicznych i upadek muru',
    ],
    archiveCode: 'AKT-BER-01',
  },
  {
    id: 'gdansk',
    city: 'Gdańsk',
    country: 'Polska (PRL)',
    bloc: 'east',
    blocLabel: 'Blok Wschodni · Kolebka oporu',
    coordinates: '54°21′N 18°39′E',
    svgX: 432,
    svgY: 162,
    years: '1970–1989',
    headline: 'Stocznia, która skruszyła fundamenty bloku',
    context:
      'W grudniu 1970 roku robotnicy Wybrzeża zostali krwawo spacyfikowani po podwyżkach cen. Dziesięć lat później w Stoczni Gdańskiej im. Lenina wybuchł strajk okupacyjny zakończony Porozumieniami Sierpniowymi i rejestracją NSZZ „Solidarność” – pierwszego niezależnego związku zawodowego w całym obozie komunistycznym.',
    keyEvents: [
      'Grudzień 1970: Masakra robotników na Wybrzeżu',
      '31 VIII 1980: Podpisanie Porozumień Sierpniowych i narodziny Solidarności (10 mln członków)',
      '1989: Impuls do obrad Okrągłego Stołu i częściowo wolnych wyborów 4 czerwca',
    ],
    archiveCode: 'AKT-GDA-02',
  },
  {
    id: 'prague',
    city: 'Praga',
    country: 'Czechosłowacja (CSRS)',
    bloc: 'east',
    blocLabel: 'Blok Wschodni · Złamana reforma',
    coordinates: '50°05′N 14°25′E',
    svgX: 376,
    svgY: 266,
    years: '1948–1989',
    headline: 'Od Praskiej Wiosny po Aksamitną Rewolucję',
    context:
      'Po komunistycznym przewrocie w lutym 1948 roku Czechosłowacja znalazła się pod ścisłą kontrolą Moskwy. W 1968 roku Alexander Dubček podjął próbę stworzenia „socjalizmu z ludzką twarzą”, jednak w nocy z 20 na 21 sierpnia wojska pięciu państw Układu Warszawskiego dokonały zbrojnej interwencji.',
    keyEvents: [
      'Luty 1948: Przewrót komunistyczny i śmierć ministra Jana Masaryka',
      'Sierpień 1968: Interwencja Układu Warszawskiego (operacja „Dunaj”)',
      'Listopad 1989: Aksamitna Rewolucja i wybór Václava Havla na prezydenta',
    ],
    archiveCode: 'AKT-PRA-03',
  },
  {
    id: 'budapest',
    city: 'Budapeszt',
    country: 'Węgry (WRL)',
    bloc: 'east',
    blocLabel: 'Blok Wschodni · Krwawe powstanie',
    coordinates: '47°29′N 19°02′E',
    svgX: 444,
    svgY: 325,
    years: '1956–1989',
    headline: 'Pierwszy zbrojny zryw przeciw sowieckiej dominacji',
    context:
      '23 października 1956 roku studenci i robotnicy w Budapeszcie rozpoczęli antykomunistyczne powstanie narodowe. Rząd Imre Nagya ogłosił wycofanie Węgier z Układu Warszawskiego, na co ZSRR odpowiedział brutalną interwencją pancerną, zabijając ok. 2500 Węgrów i zmuszając 200 tys. do emigracji.',
    keyEvents: [
      '23 X – 10 XI 1956: Powstanie Węgierskie stłumione przez czołgi Armii Radzieckiej',
      '1958: Tajny proces i stracenie premiera Imre Nagya',
      'Lato 1989: Symboliczne przecięcie zasieków na granicy węgiersko-austriackiej',
    ],
    archiveCode: 'AKT-BUD-04',
  },
  {
    id: 'moscow',
    city: 'Moskwa',
    country: 'Związek Socjalistycznych Republik Radzieckich',
    bloc: 'east',
    blocLabel: 'Blok Wschodni · Centrum decyzyjne',
    coordinates: '55°45′N 37°37′E',
    svgX: 608,
    svgY: 168,
    years: '1945–1991',
    headline: 'Kreml i doktryna ograniczonej suwerenności',
    context:
      'Polityczne, wojskowe i ideologiczne centrum bloku wschodniego. To na Kremlu zapadały decyzje o sowietyzacji Europy Środkowo-Wschodniej, odrzuceniu Planu Marshalla, interwencjach zbrojnych oraz – w drugiej połowie lat 80. za rządów Michaiła Gorbaczowa – o pierestrojce i odejściu od doktryny Breżniewa.',
    keyEvents: [
      '1947: Powołanie Kominformu i narzucenie modelu stalinowskiego państwom satelickim',
      '1968: Ogłoszenie doktryny Breżniewa uzasadniającej interwencje w bloku',
      '26 XII 1991: Formalne rozwiązanie ZSRR i zakończenie zimnej wojny',
    ],
    archiveCode: 'AKT-MOS-05',
  },
  {
    id: 'washington',
    city: 'Waszyngton',
    country: 'Stany Zjednoczone Ameryki',
    bloc: 'west',
    blocLabel: 'Blok Zachodni · Filar NATO',
    coordinates: '38°54′N 77°02′W',
    svgX: 98,
    svgY: 226,
    years: '1947–1991',
    headline: 'Doktryna powstrzymywania i architektura Zachodu',
    context:
      'Stolica supermocarstwa, które po II wojnie światowej porzuciło izolacjonizm. Doktryna Trumana (1947), Plan Marshalla oraz utworzenie NATO (1949) stworzyły polityczny, gospodarczy i militarny fundament świata zachodniego w rywalizacji ze Związkiem Radzieckim.',
    keyEvents: [
      '1947: Ogłoszenie doktryny Trumana i strategii powstrzymywania (containment)',
      '1948–1951: Finansowanie odbudowy Europy Zachodniej (Plan Marshalla)',
      '1987: Przemówienie Ronalda Reagana w Berlinie („Mr. Gorbachev, tear down this wall!”)',
    ],
    archiveCode: 'AKT-WAS-06',
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'yalta-1945',
    year: '1945',
    dateFull: '4–11 lutego 1945',
    title: 'Konferencja w Jałcie',
    category: 'Polityka',
    location: 'Jałta, Krym (ZSRR)',
    archiveRef: 'SYGN. 1945/02/JAŁ',
    summary:
      'Wielka Trójka (Churchill, Roosevelt, Stalin) ustala powojenny kształt Europy i podział stref wpływów.',
    details:
      'Podczas spotkania przywódców USA, Wielkiej Brytanii i ZSRR zatwierdzono podział Niemiec na strefy okupacyjne oraz przesunięcie granic Polski na zachód przy utracie Kresów Wschodnich. Zapowiedziane „wolne i nieskrępowane wybory” w Europie Środkowej zostały wkrótce sfałszowane przez komunistów wspieranych przez NKWD.',
    significance: 'Polityczny fundament podziału kontynentu na strefę zachodnią i radziecką.',
  },
  {
    id: 'fulton-1946',
    year: '1946',
    dateFull: '5 marca 1946',
    title: 'Przemówienie w Fulton',
    category: 'Polityka',
    location: 'Fulton, Missouri (USA)',
    archiveRef: 'SYGN. 1946/03/FUL',
    summary:
      'Winston Churchill ostrzega przed „żelazną kurtyną”, która opadła od Szczecina po Triest.',
    details:
      'W obecności prezydenta Harry’ego Trumana były premier Wielkiej Brytanii wezwał państwa anglosaskie do zdecydowanego oporu wobec ekspansji ZSRR. Termin „żelazna kurtyna” błyskawicznie wszedł do światowej dyplomacji i publicystyki jako opis podziału Europy.',
    significance: 'Symboliczny początek zimnej wojny w sferze ideologicznej i dyplomatycznej.',
  },
  {
    id: 'berlin-blockade-1948',
    year: '1948',
    dateFull: '24 czerwca 1948 – 12 maja 1949',
    title: 'Blokada Berlina',
    category: 'Kryzysy',
    location: 'Berlin Zachodni',
    archiveRef: 'SYGN. 1948/06/BER',
    summary:
      'ZSRR odcina dostawy lądowe do Berlina Zachodniego; alianci odpowiadają gigantycznym mostem powietrznym.',
    details:
      'W reakcji na reformę walutową w zachodnich strefach Niemiec Stalin zablokował wszystkie drogi, linie kolejowe i kanały prowadzące do Berlina Zachodniego. Przez 322 dni amerykańskie i brytyjskie samoloty dostarczyły mieszkańcom ponad 2,3 mln ton żywności i węgla, zmuszając ZSRR do zniesienia blokady.',
    significance: 'Pierwsza otwarta konfrontacja mocarstw i bezpośredni impuls do powołania NATO (1949).',
  },
  {
    id: 'hungary-1956',
    year: '1956',
    dateFull: '23 października – 10 listopada 1956',
    title: 'Powstanie Węgierskie',
    category: 'Opór i Solidarność',
    location: 'Budapeszt i całe Węgry',
    archiveRef: 'SYGN. 1956/10/BUD',
    summary:
      'Zbrojna rewolucja przeciwko dyktaturze i obecności Armii Radzieckiej brutalnie stłumiona przez Moskwę.',
    details:
      'Demonstracja solidarności z polskim Październikiem przerodziła się w ogólnonarodowe powstanie. Premier Imre Nagy przywrócił system wielopartyjny i ogłosił neutralność Węgier. 4 listopada sowieckie dywizje pancerne wkroczyły do Budapesztu, topiąc zryw we krwi przy bierności państw zachodnich.',
    significance: 'Dowód, że ZSRR utrzyma kontrolę nad blokiem siłą militarną bez względu na koszty.',
  },
  {
    id: 'berlin-wall-1961',
    year: '1961',
    dateFull: '13 sierpnia 1961',
    title: 'Budowa Muru Berlińskiego',
    category: 'Kryzysy',
    location: 'Berlin (NRD)',
    archiveRef: 'SYGN. 1961/08/MUR',
    summary:
      'Władze NRD wznoszą zasieki i betonową barierę wokół Berlina Zachodniego, by zatrzymać masową ucieczkę obywateli.',
    details:
      'W latach 1949–1961 ze wschodnich Niemiec uciekło na Zachód ponad 2,7 mln osób, głównie przez otwartą granicę w Berlinie. Mur – rozbudowany o wieże strażnicze, pola minowe i pas śmierci – stał się najbardziej namacalnym pomnikiem zniewolenia. Podczas prób jego pokonania zginęło co najmniej 140 osób.',
    significance: 'Fizyczne zamurowanie podziału Europy na prawie trzy dekady.',
  },
  {
    id: 'prague-spring-1968',
    year: '1968',
    dateFull: 'styczeń – sierpień 1968',
    title: 'Praska Wiosna',
    category: 'Opór i Solidarność',
    location: 'Praga, Czechosłowacja',
    archiveRef: 'SYGN. 1968/08/PRA',
    summary:
      'Próba demokratyzacji socjalizmu zakończona inwazją pięciu państw Układu Warszawskiego.',
    details:
      'Pod wodzą Alexandra Dubčeka zniesiono cenzurę i przywrócono podstawowe swobody obywatelskie. Moskwa uznała reformy za zagrożenie dla spójności obozu i w nocy z 20 na 21 sierpnia wprowadziła blisko pół miliona żołnierzy (w tym oddziały Ludowego Wojska Polskiego). Rozpoczął się okres tzw. normalizacji.',
    significance: 'Narodziny doktryny Breżniewa i utrata złudzeń co do możliwości zreformowania komunizmu od góry.',
  },
  {
    id: 'solidarity-1980',
    year: '1980',
    dateFull: '31 sierpnia 1980',
    title: 'Powstanie Solidarności',
    category: 'Opór i Solidarność',
    location: 'Gdańsk, Polska',
    archiveRef: 'SYGN. 1980/08/GDA',
    summary:
      'Masowe strajki doprowadzają do utworzenia pierwszego niezależnego związku zawodowego w bloku sowieckim.',
    details:
      'Po fali strajków z lipca i sierpnia 1980 roku Międzyzakładowy Komitet Strajkowy na czele z Lechem Wałęsą wymusił na władzach PRL podpisanie 21 postulatów. NSZZ „Solidarność” zrzeszył blisko 10 milionów Polaków, stając się pokojowym ruchem społecznym, który przetrwał nawet stan wojenny z 13 grudnia 1981 roku.',
    significance: 'Największy masowy ruch oporu w dziejach bloku wschodniego, który zapoczątkował demontaż systemu.',
  },
  {
    id: 'autumn-of-nations-1989',
    year: '1989',
    dateFull: 'czerwiec – grudzień 1989',
    title: 'Jesień Ludów i Upadek Muru',
    category: 'Upadek',
    location: 'Warszawa, Berlin, Praga, Bukareszt',
    archiveRef: 'SYGN. 1989/11/EUR',
    summary:
      'Bezkrwawe (poza Rumunią) obalenie reżimów komunistycznych w Europie Środkowo-Wschodniej.',
    details:
      'Wszystko zaczęło się od zwycięstwa Solidarności w czerwcowych wyborach w Polsce. Następnie Węgry otworzyły granicę z Austrią, 9 listopada tłumy mieszkańców rozebrały Mur Berliński, a w Pradze zwyciężyła Aksamitna Rewolucja. W ciągu kilku miesięcy żelazna kurtyna przestała istnieć.',
    significance: 'Odzyskanie suwerenności przez narody Europy Środkowo-Wschodniej.',
  },
  {
    id: 'ussr-collapse-1991',
    year: '1991',
    dateFull: '26 grudnia 1991',
    title: 'Rozpad ZSRR',
    category: 'Upadek',
    location: 'Moskwa / Ałma-Ata',
    archiveRef: 'SYGN. 1991/12/ZSR',
    summary:
      'Likwidacja Układu Warszawskiego, rozwiązanie Związku Radzieckiego i ostateczny koniec zimnej wojny.',
    details:
      'Po nieudanym puczu Janajewa w sierpniu 1991 roku kolejne republiki związkowe ogłaszały niepodległość. 8 grudnia przywódcy Rosji, Ukrainy i Białorusi podpisali porozumienie białowieskie, a 25 grudnia Michaił Gorbaczow ustąpił ze stanowiska. Następnego dnia Rada Najwyższa ZSRR oficjalnie rozwiązała państwo.',
    significance: 'Koniec dwubiegunowego podziału świata i powstanie 15 niepodległych państw.',
  },
];

export const ARCHIVAL_DOSSIERS: ArchivalDossier[] = [
  {
    id: 'censorship-rfe',
    fileCode: 'TECZKA IPN-04/RWE',
    classification: 'ODTAJNIONE',
    title: 'Cenzura i Radio Wolna Europa',
    subtitle: 'Kontrola słowa oraz walka o wolny eter',
    years: '1946–1990',
    frontSummary:
      'Każda książka, artykuł prasowy, piosenka, a nawet nekrolog musiały uzyskać pieczątkę cenzora. Jedyną przeciwwagą było potajemne słuchanie zagranicznych rozgłośni.',
    keyTerm: 'GUKPPiW · „Zagłuszarki”',
    backAnalysis:
      'W PRL kontrolę nad przekazem sprawował Główny Urząd Kontroli Prasy, Publikacji i Widowisk (tzw. urząd na ulicy Mysiej w Warszawie). Cenzorzy posługiwali się tajną „Księgą zapisów i zaleceń”, zakazującą m.in. pisania o zbrodni katyńskiej, katastrofach przemysłowych czy strajkach. Aby odciąć obywateli od rzetelnych wiadomości, państwa bloku zbudowały sieć tysięcy nadajników zagłuszających audycje Radia Wolna Europa nadawanego z Monachium (od 1952 r. pod kierunkiem Jana Nowaka-Jeziorańskiego).',
    primarySourceQuote:
      '„Nie wolno dopuszczać do publikacji jakichkolwiek informacji o skali zanieczyszczenia wód na Śląsku oraz o wysokości zadłużenia zagranicznego PRL.”',
    primarySourceAuthor: 'Wytyczna GUKPPiW, czarna księga cenzury PRL, lata 70.',
    archivalFacts: [
      'Cenzura obejmowała nawet bilety wizytowe, etykiety zapałczane i hasła na sztandarach.',
      'Mimo zagłuszania w latach 80. Radia Wolna Europa słuchało regularnie od 40% do 60% dorosłych Polaków.',
    ],
  },
  {
    id: 'shortage-economy',
    fileCode: 'TECZKA GUS-1981/KRT',
    classification: 'ODTAJNIONE',
    title: 'Gospodarka niedoboru i kartki',
    subtitle: 'Codzienność pustych półek i reglamentacji',
    years: '1952–1989',
    frontSummary:
      'System centralnego planowania nie potrafił zaspokoić podstawowych potrzeb ludności. Pieniądz tracił znaczenie wobec towaru dostępnego wyłącznie na kartki lub w kolejkach.',
    keyTerm: 'Reglamentacja · „Komitety kolejkowe”',
    backAnalysis:
      'Ekonomista János Kornai nazwał ten system „gospodarką niedoboru”. Przemysł ciężki i zbrojeniowy pochłaniał zasoby kosztem produkcji żywności, odzieży czy mieszkań. W PRL kartki wprowadzono na cukier (1976), a od 1981 roku reglamentacją objęto mięso, masło, mąkę, czekoladę, alkohol, buty i benzynę. Zakup pralki lub mebli wymagał wielodniowego stania w nocnych kolejkach i prowadzenia list społecznych.',
    primarySourceQuote:
      '„Kto rano idzie po mięso, ten stoi do południa. Za rzuceniem papieru toaletowego ustawia się ogonek na całą długość ulicy.”',
    primarySourceAuthor: 'Relacja prasowa z kroniki miejskiej, Warszawa, 1982 r.',
    archivalFacts: [
      'W 1981 r. podstawowy przydział mięsa na osobę fizyczną wynosił ok. 2,5–3,5 kg miesięcznie.',
      'Towary luksusowe (dżinsy, czekolada, elektronika) kupowano za dewizy w sklepach Pewex i Baltona.',
    ],
  },
  {
    id: 'passports-borders',
    fileCode: 'TECZKA MSW-74/PAS',
    classification: 'ODTAJNIONE',
    title: 'Paszporty i kontrola granic',
    subtitle: 'Państwo jako strefa zamknięta',
    years: '1945–1989',
    frontSummary:
      'Obywatele bloku wschodniego nie przechowywali paszportów w domu. Każdy wyjazd za granicę wymagał zezwolenia milicji i służb bezpieczeństwa.',
    keyTerm: 'Biuro Paszportów MSW · „Zastrzeżenie wyjazdu”',
    backAnalysis:
      'Paszport był własnością państwa, a nie dokumentem prawa do przemieszczania się. Po powrocie z podróży dokument należało zwrócić na komendę w ciągu kilkunastu dni. Władze wykorzystywały odmowę wydania paszportu jako karę wobec opozycjonistów, intelektualistów i rodzin emigrantów. Przekroczenie granicy zachodniej (m.in. wewnętrznej granicy niemieckiej lub granicy Czechosłowacji z Austrią) było traktowane jako przestępstwo „nielegalnego przekroczenia granicy” i groziło śmiercią od kul straży granicznej.',
    primarySourceQuote:
      '„Obywatelowi odmawia się wydania dokumentu uprawniającego do przekroczenia granicy z uwagi na ważne względy państwowe i postawę wrogą ustrojowi.”',
    primarySourceAuthor: 'Typowa formuła odmowna Wydziału Paszportów KW MO',
    archivalFacts: [
      'Dopiero pod koniec lat 80. zaczęto wydawać paszporty ważne na wszystkie kraje świata z prawem trzymania ich w domu.',
      'Wyjazdy do państw socjalistycznych (np. NRD, Węgry) odbywały się okresowo na podstawie pieczątki w dowodzie osobistym.',
    ],
  },
  {
    id: 'samizdat-underground',
    fileCode: 'TECZKA KULT-76/OB2',
    classification: 'ODTAJNIONE',
    title: 'Kultura podziemna / Drugi obieg',
    subtitle: 'Wolne słowo powielane w konspiracji',
    years: '1976–1989',
    frontSummary:
      'Gdy oficjalne wydawnictwa podlegały cenzurze, opozycja stworzyła niezależną sieć druku książek, prasy i kaset magnetofonowych – największą w całym bloku sowieckim.',
    keyTerm: 'Bibula · Samizdat · NOWA',
    backAnalysis:
      'Po powstaniu Komitetu Obrony Robotników (1976) i Niezależnej Oficyny Wydawniczej NOWA (1977) rozkwitł polski drugi obieg wydawniczy. Książki George’a Orwella, Czesława Miłosza, Gustawa Herlinga-Grudzińskiego czy Zbigniewa Herberta drukowano w piwnicach i mieszkaniach na prymitywnych powielaczach spirytusowych, sitodruku i offsetach przemycanych z Zachodu. Kolportaż był nielegalny i karany aresztem oraz konfiskatą sprzętu.',
    primarySourceQuote:
      '„Pierwszy numer odbito w nakładzie pięciuset egzemplarzy na ręcznym powielaczu, farba brudziła palce, ale ludzie czytali go przez jedną noc.”',
    primarySourceAuthor: 'Wspomnienia drukarza podziemnego wydawnictwa, Kraków 1979 r.',
    archivalFacts: [
      'W latach 1976–1989 w Polsce ukazało się ponad 4500 tytułów książek i broszur oraz blisko 3000 czasopism poza cenzurą.',
      'Do konspiracyjnej kultury należały też domowe projekcje filmów, podziemne spektakle teatralne oraz kasety z nagraniami Jacka Kaczmarskiego i Przemysława Gintrowskiego.',
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question:
      'Między jakimi dwoma miastami według przemówienia Winstona Churchilla z 1946 roku opadła „żelazna kurtyna”?',
    options: [
      'Od Gdańska po Sofię',
      'Od Szczecina po Triest',
      'Od Berlina po Budapeszt',
      'Od Królewca po Belgrad',
    ],
    correctIndex: 1,
    explanation:
      '5 marca 1946 r. w Fulton Churchill użył słynnej frazy: „Od Szczecina nad Bałtykiem po Triest nad Adriatykiem opadła żelazna kurtyna w poprzek kontynentu”.',
    sourceRef: 'Archiwum Depesz · Fulton 1946',
  },
  {
    id: 'q2',
    question:
      'Które wydarzenie z lat 1948–1949 zmusiło aliantów zachodnich do uruchomienia gigantycznego mostu powietrznego?',
    options: [
      'Budowa Muru Berlińskiego',
      'Przewrót komunistyczny w Pradze',
      'Radziecka blokada Berlina Zachodniego',
      'Powstanie Układu Warszawskiego',
    ],
    correctIndex: 2,
    explanation:
      'W odpowiedzi na odcięcie dróg lądowych i kolejowych przez ZSRR alianci przez 322 dni zaopatrywali Berlin Zachodni drogą powietrzną, wykonując ponad 277 tysięcy lotów.',
    sourceRef: 'Kalendarium · Kryzysy 1948',
  },
  {
    id: 'q3',
    question:
      'Czym zajmował się Główny Urząd Kontroli Prasy, Publikacji i Widowisk (GUKPPiW) w PRL?',
    options: [
      'Rozdziałem kartek na mięso i benzynę',
      'Wydawaniem paszportów wyjazdowych do NRD',
      'Prewencyjną cenzurą prasy, książek, radia i widowisk',
      'Koordynacją dostaw w ramach RWPG',
    ],
    correctIndex: 2,
    explanation:
      'GUKPPiW (z siedzibą przy ul. Mysiej w Warszawie) sprawował instytucjonalną cenzurę prewencyjną – bez jego zgody nie mógł ukazać się żaden oficjalny druk ani audycja.',
    sourceRef: 'Teczka IPN-04/RWE',
  },
  {
    id: 'q4',
    question:
      'Które miasto i zakład pracy stały się w sierpniu 1980 roku miejscem narodzin NSZZ „Solidarność”?',
    options: [
      'Stocznia Gdańska im. Lenina w Gdańsku',
      'Kopalnia „Wujek” w Katowicach',
      'Zakłady Cegielskiego w Poznaniu',
      'Huta im. Lenina w Krakowie',
    ],
    correctIndex: 0,
    explanation:
      '31 sierpnia 1980 r. w Stoczni Gdańskiej podpisano Porozumienia Sierpniowe, które zalegalizowały pierwszy niezależny związek zawodowy w całym bloku wschodnim.',
    sourceRef: 'Kalendarium · Opór i Solidarność 1980',
  },
  {
    id: 'q5',
    question:
      'Jak w czasach PRL określano konspiracyjny rynek wydawniczy książek i prasy publikowanych poza cenzurą?',
    options: [
      'Plan pięcioletni',
      'Drugi obieg (bibuła)',
      'Most powietrzny',
      'Doktryna powstrzymywania',
    ],
    correctIndex: 1,
    explanation:
      'Drugi obieg (potocznie „bibuła”, w ZSRR „samizdat”) stanowił potężną sieć tajnych drukarń i kolportażu, w ramach której w PRL wydano ponad 4500 zakazanych książek i broszur.',
    sourceRef: 'Teczka KULT-76/OB2',
  },
];
