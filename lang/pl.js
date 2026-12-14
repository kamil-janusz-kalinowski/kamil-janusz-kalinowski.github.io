(window.LANGS = window.LANGS || {}).pl = {
  code: "pl",
  native: "Polski",
  ui: {
    docTitle: "Kamil Kalinowski: computer vision i mikroskopia optyczna",
    metaDesc: "Doświadczenie, umiejętności, publikacje i projekty. Computer vision i mikroskopia optyczna, Politechnika Warszawska.",
    langLabel: "Język strony",
    name: "Kamil Kalinowski",
    role: "Computer vision i mikroskopia optyczna, doktorant Politechniki Warszawskiej",
    summary: "Hardware, software i wszystko pomiędzy. Sprawiam, że działa to szybciej, lepiej i automatycznie. Przechodzę całą drogę: od pomysłu i układu na stole, przez oprogramowanie i algorytmy, po analizę wyników. Tam, gdzie klasyczne metody zawodzą, sięgam po uczenie maszynowe.",
    navLabel: "Sekcje strony",
    navWork: "Publikacje",
    navTimeline: "Oś czasu",
    skillsTitle: "Umiejętności",
    motionStop: "Zatrzymaj animacje",
    motionStart: "Włącz animacje",
    experienceTitle: "Doświadczenie",
    firstAuthor: "1. autor",
    languagesTitle: "Języki",
    educationTitle: "Wykształcenie",
    coursesTitle: "Szkoły i kursy",
    overviewTitle: "Publikacje",
    overviewHint: "Obraz prowadzi do opisu pracy na osi czasu, a nazwa czasopisma do publikacji.",
    pubsJournals: "artykułów w czasopismach naukowych",
    pubsConf: "publikacje konferencyjne",
    pubsLegend: "pierwszy autor",
    confTitle: "Konferencyjne",
    credits: "Źródła grafik",
    illustration: "Ilustracja poglądowa.",
    source: "źródło",
    license: "licencja",
    timelineTitle: "Oś czasu",
    timelineHint: "Przeciągnij oś w bok, żeby zobaczyć wcześniejsze lata. Kliknij wpis, żeby poznać szczegóły.",
    earlier: "wcześniej",
    later: "później",
    today: "dziś",
    about: "ok.",
    nYears: (n) => `${n} ${n === 1 ? "rok" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "lata" : "lat"}`,
    nMonths: (n) => `${n} mies.`,
        links: "Linki",
    photoAlt: "Kamil Kalinowski",
    posterAlt: "Przy posterze o nanometrycznym śledzeniu przesunięć",
    months: ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"]
  },
  languages: [["polski", "ojczysty"], ["angielski", "C1"]],
  /* umiejętności w nagłówku: [grupa, słowa kluczowe] */
  skills: {
    code: ["Kod", "Python, MATLAB, C++, SQL, GPU, Git, Linux, Docker"],
    images: ["Computer vision", "Machine Learning, analiza obrazu, TensorFlow, OpenCV, scikit-image, SAM, segmentacja, rejestracja, śledzenie"],
    optics: ["Optyka", "holografia cyfrowa, obrazowanie fazy, wiry optyczne, budowa układów"],
    hardware: ["Sprzęt", "kamery, stoliki piezo, modulatory SLM i DMD"]
  },
  /* kafelki prac: nazwa, kilka słów i ewentualna uwaga, skąd obraz, gdy nie pochodzi z podpiętej publikacji.
     fundus i aorta to nazwy przełącznika w panelu osi czasu */
  tiles: {
    microshift: ["Mikroprzesuwy w holografii", "śledzenie kroków od 50 nm", "dane z publikacji w Optics Letters"],
    clearaim: ["ClearAIM", "pomiar oczyszczania tkanek"],
    vortex: ["Wiry optyczne", "czujnik czoła fali"],
    holloapp: ["HoLLoApp", "rekonstrukcja hologramów"],
    fpm: ["FPM-Align", "faza i fluorescencja razem"],
    cornea: ["Rogówka", "prążki dwójłomności", "poglądowo: zdjęcie z innej pracy"],
    fundus: ["Naczynia dna oka"],
    aorta: ["USG aorty"]
  },
  /* publikacje konferencyjne w najkrótszej postaci: o czym */
  pubTopics: {
    ol2026: "mikroprzesuwy", jpp2026: "HoLLoApp", jstqe2026: "organoidy", oe2026: "czujnik z wirami",
    ai2025: "ClearAIM", spie2025a: "ClearAIM", spie2025b: "HoLLoApp", josaa2025: "wiry i aberracje",
    softx2024: "kształtowanie wiązki", fio2023: "wiry i aberracje", spie2022: "preformy", opo2021: "rogówka"
  },
  /* krótkie nazwy wpisów na osi czasu; pełny tytuł pokazuje panel */
  axis: {
    qci: "Badacz, QCI Lab", pwr2: "Software Engineer, wiry", feyenally: "Programista, FEYENALLY", pwr1: "Software Engineer, preformy",
    phd: "Szkoła Doktorska", msc: "Studia magisterskie", bsc: "Studia inżynierskie", spie: "Koło naukowe SPIE",
    clearaim: "ClearAIM", microshift: "Mikroprzesuwy", holloapp: "HoLLoApp", fpm: "FPM-Align",
    vortex: "Wiry optyczne", doctors: "Program dla okulistów", cornea: "Dwójłomność rogówki", preforms: "Układ do preform",
    stypendium: "Stypendium Plus", cpsoc2026: "Poster, CPSOC", reviews: "Recenzje", pko2025: "Poster, PKO", munich2025: "SPIE, Monachium",
    summer2024: "Szkoła letnia", opto2024: "OPTO, Praga", opto2021: "Organizacja OPTO"
  },
  experience: [
    { item: "qci", when: "10.2024 – dziś", title: "Badacz", field: "QCI Lab, Politechnika Warszawska", detail: "Rekonstrukcja, rejestracja i analiza obrazów mikroskopowych." },
    { item: "pwr2", when: "06.2023 – 03.2025", title: "Software Engineer", field: "Politechnika Wrocławska", detail: "Automatyzacja eksperymentów z wirami optycznymi." },
    { item: "feyenally", when: "10.2021 – 10.2023", title: "Programista", field: "FEYENALLY, Wrocław", detail: "Computer vision i uczenie maszynowe." },
    { item: "pwr1", when: "06.2020 – 01.2022", title: "Software Engineer", field: "Politechnika Wrocławska", detail: "Oprogramowanie układu do pomiaru preform światłowodowych." }
  ],
  education: [
    { item: "phd", when: "od 2025", title: "Szkoła Doktorska Politechniki Warszawskiej", field: "Wydział Mechatroniki.", detail: "Temat: przełamanie bariery rozdzielczości narzuconej przez rozmiar piksela w bezsoczewkowej mikroskopii holograficznej. Promotor: dr hab. inż. Maciej Trusiak, prof. uczelni." },
    { item: "msc", when: "2021–2022", title: "Studia magisterskie, Politechnika Wrocławska", field: "Optyka, specjalność inżynieria optyczna i fotoniczna.", detail: "Praca: „Badanie parametrów geometrycznych preform światłowodowych”. Promotor: prof. dr hab. Wacław Urbańczyk." },
    { item: "bsc", when: "2017–2021", title: "Studia inżynierskie, Politechnika Wrocławska", field: "Fizyka techniczna, specjalność nanoinżynieria.", detail: "Praca o układzie do badania preform światłowodowych. Promotor: prof. Wacław Urbańczyk." }
  ],
  courses: [
    "Warsaw Summer School on Advanced Optical Imaging (2024)",
    "Szkoła Doktorska PW: Fundamentals of Computer Vision, The Scientist’s Toolbox, Skuteczne prezentacje, Emisja głosu, Logika praktyczna, Podstawy dydaktyki szkoły wyższej"
  ],
  viz: {
    time: "czas →",
    microHolo: "hologram cząstki", microGrid: "powiększenie: piksele kamery", microMove: "cząstka się przesuwa",
    microStage: "krok stolika piezo",
    microCoarse: "DFT: z dokładnością do piksela", microFine: "Lucas-Kanade: poniżej piksela",
    clearSeg: "segmentacja skrawka", clearTrans: "przezroczystość", clearArea: "pole powierzchni",
    vortexSpots: "przesunięcia środków wirów", vortexWave: "odtworzone czoło fali",
    preLaser: "laser", preLiquid: "preforma w cieczy immersyjnej", preCamera: "kamera", preShape: "kształt warstw", preIndex: "współczynnik załamania n(r)",
    preCaption: "Obrót preformy: kształt i współczynnik załamania w kolejnych kierunkach",
    fpmPhase: "obraz fazowy", fpmFluor: "obraz fluorescencyjny", fpmBoth: "oba obrazy nałożone",
    holloSensor: "kamera", holloSample: "próbka", holloPlane: "propagacja", holloRaw: "hologram bez soczewek", holloDone: "zrekonstruowany obraz",
    corneaEye: "wzór dwójłomności", corneaCenter: "wykrycie środka oka", corneaUnwrap: "rozwinięcie do prostokąta", corneaTrack: "śledzenie prążka",
    aortaThickness: "grubość naczynia", aortaWidth: "grubość w czasie", aortaWalls: "automatyczne śledzenie ścian aorty i pomiar grubości na USG",
    microHoloReal: "prawdziwy hologram, przesunięcie symulowane",
    real: {
      microScan: "stolik piezo przesuwa próbkę, oba algorytmy śledzą cząstkę",
      microLost: "sam Lucas-Kanade gubi cząstkę przy dużym przesunięciu",
      microKept: "hybryda DFT + Lucas-Kanade śledzi do końca",
      clear0: "skrawek mózgu na początku oczyszczania, kontur z segmentacji",
      clearRun: "klatki z pomiaru: przez 72 godziny skrawek się rozjaśnia i rośnie",
      clear71: "po 72 godzinach",
      clearBack: "od początku",
      vortexDetect: "wykrywanie środków wirów",
      vortexBad: "wiązka z wprowadzoną aberracją",
      vortexFixed: "po korekcji na podstawie czujnika z wirami",
      holloApp: "aplikacja HoLLoApp",
      holloRaw: "surowy hologram z kamery",
      holloAmp: "rekonstrukcja: amplituda",
      holloPhase: "rekonstrukcja: faza",
      fpmOver: "obraz fazowy skrawka organoidu mózgowego",
      fpmPhase: "powiększenie obrazu fazowego",
      fpmAlign: "dopasowanie obrazu fluorescencyjnego",
      fpmBoth: "po nałożeniu: jądra, neurony, astrocyty",
      cornea2: "wykrycie środka oka",
      cornea3: "pierścień wokół środka rozwinięty do prostokąta",
      cornea4: "wydzielony sygnał prążków, śledzenie dwóch linii",
      cornea5: "prążki naniesione z powrotem na oko",
      dno1: "zdjęcie dna oka",
      dno2: "filtr hesjanowy wzmacnia struktury o kształcie rurek",
      dno3: "wydzielone naczynia i ich osie",
      dno4: "wykryte rozwidlenia naczyń"
    },
    il: {
      pixelsLow: "piksele kamery", pixelsHigh: "drobniejsza siatka",
      holo: "hologram", phone: "zdjęcie oka smartfonem",
      control: "jeden takt dla kamery, stolika i oświetlenia", ledMatrix: "matryca LED", stage: "stolik", camera: "kamera",
      tracking: "śledzenie cząstek: obliczenia przeniesione na GPU", stipple: "kropkowanie obrazu diagramami Woronoja"
    },
    credit: {
      holo: "Hologram: Górski i in., J. Phys. Photonics 2026, CC BY 4.0",
      microshift: "Hologram z pomiaru w QCI Lab. Dane wykresu: Kalinowski i in., Optics Letters 2026, ryc. 5",
      clearaim: "Klatki i krzywe z pomiaru w QCI Lab. Metoda: Kalinowski i in., Advanced Imaging 2025",
      vortex: "Łukowicz i in., Optics Express 2026, wycinki rycin, animacja poglądowa",
      fpm: "Krysa i in., IEEE JSTQE 2026, © IEEE, wycinki ryciny, animacja poglądowa",
      holloapp: "Górski i in., J. Phys. Photonics 2026, CC BY 4.0, wycinki rycin, animowane",
      cornea: "Zdjęcie: Mastropasqua i in., PLOS ONE 2017, CC BY 4.0; analiza poglądowa",
      fundus: "Zdjęcie: Mikael Häggström, Wikimedia Commons, CC0; analiza poglądowa"
    }
  },
  /* napisy na kartach: mark = hasło w miniaturze, ostatni z chips jest wyróżniony */
  cards: {
    kStypendium: { title: "Stypendium Plus", sub: "IDUB Politechniki Warszawskiej", chips: ["2025", "2026: najwyższy próg naukowy"] }
  },
  lanes: { study: "Studia", work: "Praca", project: "Projekty", outreach: "Wystąpienia i wyróżnienia" },
  /* nagłówki pól w kartach osi czasu */
  card: {
    problem: "Problem",
    role: { project: "Co zrobiłem", work: "Zakres pracy", outreach: "Czym się zajmowałem" },
    how: "Jak to działa",
    tags: { project: "Metody i narzędzia", work: "Technologie" },
    thesis: "Praca dyplomowa", supervisor: "promotor", title: "Tytuł",
    learned: "Czego się nauczyłem",
    related: { project: "Powiązane na osi", work: "Projekty w tym czasie", study: "Powiązane na osi", outreach: "Powiązane na osi" },
    quote: (s) => `„${s}”`
  },
  /* Karty osi czasu. Wspólne: title, place, lead (jedno zdanie: co to jest), facts [[liczba, podpis]] (najwyżej 3).
     Projekt: problem, role (co zrobiłem), how (kroki, schowane pod animacją), tags (metody i narzędzia).
     Praca: role (zakres), tags (technologie). Studia: thesis { title, about, supervisor }, learned, program { title, groups, note }.
     Wystąpienia i wyróżnienia: event { type, name, date, title }, czasem role. Bez haseł o umiejętnościach.
     Źródła treści: docs/projekt.md, wersja 13 */
  items: {
    bsc: {
      title: "Studia inżynierskie, Fizyka Techniczna", place: "Politechnika Wrocławska, Wydział Podstawowych Problemów Techniki",
      lead: "Siedem semestrów fizyki technicznej ze specjalnością Nanoinżynieria: od matematyki i fizyki ogólnej, przez fizykę ciała stałego i nanostruktur, po optykę, fotonikę i programowanie.",
      thesis: { about: "Układ do badania preform światłowodowych.", supervisor: "prof. Wacław Urbańczyk" },
      learned: [
        "Fundament z matematyki i fizyki: od mechaniki i elektrodynamiki po mechanikę kwantową i fizykę ciała stałego.",
        "Optyka fizyczna, światłowody, spektroskopia, źródła i detektory światła. Wykłady z optyki fizycznej i światłowodów prowadził prof. Urbańczyk, późniejszy promotor.",
        "Programowanie proceduralne i obiektowe, metody numeryczne, MATLAB oraz LabVIEW do sterowania eksperymentem.",
        "Praca w laboratorium: fizyka, elektronika, półprzewodniki, światłowody, a do tego praktyka zawodowa."
      ],
      program: {
        title: "Program studiów",
        groups: [
          ["Matematyka", "algebra, analiza matematyczna, rachunek prawdopodobieństwa, matematyczne metody fizyki"],
          ["Fizyka", "fizyka ogólna (trzy semestry), mechanika analityczna i elektrodynamika, fizyka statystyczna i termodynamika, fizyka kwantowa i mechanika kwantowa, dwa semestry laboratorium fizycznego"],
          ["Ciało stałe i nanostruktury", "fizyka ciała stałego (dynamika sieci, półprzewodniki, magnetooptyka, magnetyki), fizyka nanostruktur i dielektryków, struktury niskowymiarowe, epitaksjalne struktury zerowymiarowe, nanostruktury koloidalne, spintronika, materiały 2D, charakteryzacja i projektowanie materiałów półprzewodnikowych, krystalografia i rentgenografia"],
          ["Optyka i fotonika", "optyka fizyczna, światłowody i struktury fotoniczne, optyka ciała stałego, spektroskopia, optoelektronika, źródła i detektory, technologie opto- i mikroelektroniczne"],
          ["Programowanie i obliczenia", "wstęp do programowania, programowanie proceduralne i obiektowe, metody obliczeniowe fizyki, MATLAB, LabVIEW (komputerowe wspomaganie eksperymentu), analiza danych w Origin"],
          ["Inżynieria i pozostałe", "elektronika, grafika inżynierska, chemia ogólna i fizyczna, praktyka zawodowa, angielski B2.2, hiszpański A1"]
        ]
      }
    },
    msc: {
      title: "Studia magisterskie, Optyka", place: "Politechnika Wrocławska, specjalność inżynieria optyczna i fotoniczna",
      lead: "Trzy semestry optyki stosowanej. W pracy magisterskiej dokończyłem temat z inżynierki: z układu do badania preform powstał automatyczny pomiar ich geometrii.",
      facts: [["3", "semestry, tytuł magistra inżyniera"], ["4,5", "ocena na dyplomie"]],
      thesis: {
        title: "Badanie parametrów geometrycznych preform światłowodowych",
        about: "Układ z laserem, kamerą, komorą z cieczą immersyjną i trzema stolikami, algorytm wykrywania ostrości i analizy wzorów powstających za preformą, pomiar powtarzany pod wieloma kątami oraz własny interfejs do obsługi całości.",
        supervisor: "prof. dr hab. Wacław Urbańczyk"
      },
      program: {
        title: "Program specjalności",
        groups: [
          ["Obrazowanie i przetwarzanie obrazu", "teoria odwzorowania optycznego, numeryczna obróbka obrazów, optyczne przetwarzanie informacji, systemy wizyjne czasu rzeczywistego"],
          ["Lasery, światłowody, fotonika", "lasery i spektroskopia laserowa, elementy systemów fotonicznych, systemy telekomunikacji optycznej, zjawiska nieliniowe w światłowodach, optyka nieliniowa, wstęp do optyki kwantowej, modulatory światła"],
          ["Materiały i technologie", "materiały optoelektroniczne i fotoniczne, mikrotechnologie optyczne, optyczne właściwości nanostruktur"],
          ["Metody numeryczne i sprzęt", "metody numeryczne w optyce, metody numeryczne w fizyce, mikroprocesory, LabVIEW"]
        ],
        note: "Na podstawie programu nauczania specjalności opublikowanego przez wydział."
      }
    },
    phd: {
      title: "Szkoła Doktorska", place: "Politechnika Warszawska, Wydział Mechatroniki",
      lead: "Doktorat o przełamaniu bariery rozdzielczości, którą w bezsoczewkowej mikroskopii holograficznej narzuca rozmiar piksela kamery.",
      thesis: {
        about: "Trzy filary: multipleksing informacji holograficznej, precyzyjna estymacja przesunięć poniżej piksela i rekonstrukcja pola optycznego. Rozprawa jest częścią projektu ERC NaNoLens. Dyscyplina: automatyka, elektronika, elektrotechnika i technologie kosmiczne.",
        supervisor: "dr hab. inż. Maciej Trusiak, prof. uczelni"
      },
      program: {
        title: "Zaliczone przedmioty",
        groups: [
          ["Warsztat badacza", "Logika praktyczna; Managing information and knowledge: the Scientist’s toolbox; Skuteczne i efektowne prezentacje w nauce, dydaktyce i biznesie; Prawne i etyczne uwarunkowania działalności naukowej"],
          ["Dydaktyka", "Metodologia prowadzenia zajęć dydaktycznych"],
          ["Analiza danych i modelowanie", "Bayesowska analiza danych; Modeling of social behavior"],
          ["Filozofia nauki", "Introduction to the Philosophy of Quantum Mechanics; Iluzja wiedzy i granice poznania"]
        ]
      }
    },
    spie: {
      title: "Koło naukowe SPIE", place: "Politechnika Wrocławska",
      lead: "Studenckie koło naukowe optyki i fotoniki. Działałem w nim aktywnie w czasie studiów, mniej więcej od końca inżynierki."
    },

    pwr1: {
      title: "Software Engineer", place: "Politechnika Wrocławska, zespół prof. Wacława Urbańczyka",
      lead: "Zatrudnienie przy projekcie NCBR, w którym powstawał układ do pomiaru preform światłowodowych. To moja pierwsza praca i pierwszy projekt przeprowadzony od pomysłu do działającego urządzenia.",
      role: [
        "Oprogramowanie obsługujące cały układ: laser, kamerę, stoliki liniowe i obrotowy.",
        "Automatyczne skanowanie z autofokusem i przetwarzaniem obrazu.",
        "Zapis danych i ich prezentacja w interfejsie napisanym od zera."
      ],
      tags: ["sterowanie aparaturą", "autofokus", "przetwarzanie obrazu", "interfejs użytkownika"]
    },
    feyenally: {
      title: "Programista", place: "FEYENALLY, Wrocław",
      lead: "Firma rozwija mobilne narzędzia do samodzielnego badania wady wzroku smartfonem na podstawie zdjęć oczu.",
      role: [
        "Computer vision i uczenie maszynowe.",
        "Pokazy produktu na konferencjach.",
        "Prezentowanie wyników osobom spoza zespołu."
      ],
      tags: ["computer vision", "uczenie maszynowe"]
    },
    pwr2: {
      title: "Software Engineer", place: "Politechnika Wrocławska, Singular Optics Group",
      lead: "Programowanie i automatyzacja eksperymentów z wirami optycznymi w grupie dr. Mateusza Szatkowskiego, w projekcie NCN.",
      facts: [["4", "publikacje grupy z moim udziałem"], ["11", "repozytoriów kodu"]],
      role: [
        "Metody wykrywania środków wirów optycznych i testy ich dokładności.",
        "Sterowanie stolikami przesuwu (w tym własny sterownik stolika Thorlabs) oraz modulatorami SLM i DMD.",
        "Symulacje, m.in. szumu kamery CCD.",
        "Autofokus i automatyzacja pomiarów w układzie."
      ],
      tags: ["MATLAB", "Python", "SLM i DMD", "stoliki Thorlabs", "symulacje optyczne"]
    },
    qci: {
      title: "Badacz w QCI Lab", place: "Politechnika Warszawska",
      lead: "Algorytmy rekonstrukcji, rejestracji i analizy obrazów mikroskopowych w zespole prof. Macieja Trusiaka.",
      facts: [["4", "artykuły w czasopismach"], ["3", "projekty grantowe"]],
      role: [
        "Własne metody i narzędzia, od pomysłu po publikację.",
        "Analiza danych dla zespołów biologicznych i medycznych.",
        "Oprogramowanie aparatury: kamery przemysłowe, stoliki piezo i stoliki przesuwu, ze wspólnym interfejsem w Pythonie i MATLAB-ie.",
        "Projekty ERC NaNoLens (od 2025), LIDER µHOLLO (od 2026) i INTENCITY (od 2026)."
      ],
      tags: ["Python", "MATLAB", "PyTorch", "rekonstrukcja holograficzna", "rejestracja obrazów", "GPU"]
    },
    preforms: {
      title: "Układ do pomiaru preform światłowodowych", place: "Politechnika Wrocławska, prof. Wacław Urbańczyk, grant NCBR",
      lead: "Układ, który automatycznie mierzy geometrię i rozkład naprężeń w preformach, czyli szklanych prętach, z których wyciąga się światłowody.",
      facts: [["2", "prace dyplomowe: inżynierska i magisterska"], ["1.", "autor publikacji w Proc. SPIE"]],
      problem: "Preformy z wieloma płaszczami i eliptycznym profilem współczynnika załamania trzeba zmierzyć, zanim powstanie z nich włókno. Pomiar ma być automatyczny i powtarzalny.",
      role: [
        "Odpowiadałem za cały projekt: od złożenia układu, przez oprogramowanie, po zbieranie i analizę danych.",
        "Złożyłem układ: laser, kamera, obiektyw, komora z cieczą immersyjną, dwa stoliki liniowe i jeden obrotowy.",
        "Opracowałem algorytm wykrywania ostrości i analizy wzorów powstających po przejściu wiązki przez preformę.",
        "Napisałem od zera program, który steruje układem, zapisuje dane i je pokazuje."
      ],
      how: [
        "Preforma jest zanurzona w cieczy immersyjnej i prześwietlana laserem.",
        "Kamera rejestruje wzór powstający za preformą, a autofokus ustawia ostrość.",
        "Stolik obraca preformę i pomiar powtarza się pod wieloma kątami.",
        "Z serii pomiarów powstaje profil preformy w kolejnych przekrojach."
      ],
      tags: ["budowa układu optycznego", "autofokus", "analiza wzorów", "sterowanie stolikami", "interfejs użytkownika"]
    },
    cornea: {
      title: "Dwójłomność rogówki", place: "Politechnika Wrocławska, z Visual Optics Group",
      lead: "Program do analizy zdjęć oka, na których widać barwny wzór dwójłomności rogówki.",
      problem: "Badanie porównywało wzory dwójłomności rogówki u dzieci i dorosłych. Żeby zestawić ze sobą wiele zdjęć, przebieg barwnych prążków trzeba wyznaczać automatycznie i zawsze w ten sam sposób.",
      role: [
        "Napisałem program, który znajduje środek oka i rozwija tęczówkę do prostokąta.",
        "Program śledzi przebieg barwnych prążków i wyznacza krawędzie wzoru.",
        "Jestem współautorem publikacji w Ophthalmic and Physiological Optics."
      ],
      tags: ["przetwarzanie obrazu", "śledzenie struktur", "analiza geometrii wzoru"]
    },
    doctors: {
      title: "Oprogramowanie dla okulistów", place: "we współpracy z lekarzem okulistą",
      lead: "Dwa narzędzia do analizy obrazów medycznych, zrobione w czasie studiów poza projektami grantowymi.",
      role: [
        "Obrazy OCT: wykrywanie naczyń i ich rozwidleń, żeby łatwiej wskazywać nieprawidłowości typowe m.in. dla cukrzycy.",
        "Nagrania USG aorty: wykrywanie ścian naczynia, ich śledzenie przez całe nagranie i pomiar zmian grubości."
      ],
      how: [
        "Filtr hesjanowy wzmacnia struktury o kształcie rurek o zadanym promieniu.",
        "Z wyniku powstają osie naczyń i punkty ich rozwidleń.",
        "W nagraniu USG ściany naczynia są łączone w pary i śledzone klatka po klatce."
      ],
      tags: ["filtry hesjanowe", "wykrywanie krawędzi", "śledzenie w nagraniach wideo"]
    },
    vortex: {
      title: "Wiry optyczne: symulacje, detekcja i automatyzacja", place: "Singular Optics Group, dr Mateusz Szatkowski, grant NCN",
      lead: "Czujnik czoła fali, w którym zamiast zwykłych plamek światła pracują wiry optyczne.",
      facts: [["4", "publikacje: Optics Express, JOSA A, SoftwareX, FiO + LS"]],
      problem: "Czujnik działa podobnie do czujnika Shacka-Hartmanna: kształt czoła fali odczytuje się z przesunięć wielu punktów. Trzeba więc znaleźć środek każdego wiru z dokładnością lepszą niż piksel, mimo aberracji i szumu.",
      role: [
        "Symulowałem wiry optyczne i opracowałem metody wykrywania ich środków poniżej piksela.",
        "Napisałem rekonstrukcję czoła fali z położeń wirów.",
        "Zautomatyzowałem układ: stoliki przesuwu, autofokus, modulator wiązki.",
        "Napisałem sterownik modulatora SLM w MATLAB-ie. Powstała na nim cała aplikacja do kształtowania wiązki (SoftwareX 2024).",
        "Dane do pracy z FiO + LS 2023 pochodzą w całości z mojego skryptu do symulacji i detekcji."
      ],
      how: [
        "Wiązka przechodzi przez układ, który w każdej podaperturze tworzy wir optyczny.",
        "Kamera rejestruje siatkę wirów, a program wyznacza ich środki.",
        "Przesunięcia środków mówią, jak lokalnie nachylone jest czoło fali.",
        "Z nachyleń odtwarzany jest kształt całego czoła fali."
      ],
      tags: ["MATLAB", "Python", "symulacje optyczne", "detekcja poniżej piksela", "SLM i DMD", "autofokus"]
    },
    clearaim: {
      title: "ClearAIM: monitorowanie oczyszczania tkanek", place: "QCI Lab, z zespołami biologicznymi",
      lead: "Narzędzie, które automatycznie mierzy, jak skrawek tkanki staje się przezroczysty w trakcie oczyszczania optycznego.",
      facts: [["> 95%", "IoU segmentacji"], ["setki tysięcy", "klatek analizowanych automatycznie"], ["1.", "autor publikacji w Advanced Imaging"]],
      problem: "Oczyszczony skrawek jest prawie przezroczysty, więc klasyczne progowanie gubi jego granice, a ręczne obrysowanie klatek z wielogodzinnych pomiarów jest niewykonalne.",
      role: [
        "Zaprojektowałem i napisałem całe narzędzie, od segmentacji po raport.",
        "Wdrożyłem segmentację skrawka modelem SAM, a później SAM2.",
        "Dodałem pomiar pola powierzchni i przezroczystości w czasie oraz raporty porównujące tkanki, roztwory i grubości skrawków.",
        "W 2026 rozbudowałem narzędzie tak, żeby obsługiwało całą wieloletnią bazę pomiarów zespołu, z kontrolą kompletności danych.",
        "Przeszkoliłem współpracowniczkę bez przygotowania programistycznego do samodzielnej pracy z narzędziem."
      ],
      how: [
        "Kamera nagrywa skrawek przez wiele godzin oczyszczania.",
        "Model segmentacji wyznacza maskę skrawka w każdej klatce.",
        "Z maski liczone są pole powierzchni i przezroczystość.",
        "Raport zestawia krzywe dla różnych tkanek, roztworów i grubości."
      ],
      tags: ["Python", "SAM i SAM2", "PyTorch", "OpenCV", "segmentacja", "serie czasowe"]
    },
    fpm: {
      title: "FPM-Align: obraz fazowy i fluorescencyjny razem", place: "QCI Lab",
      lead: "Narzędzie, które automatycznie nakłada na siebie obraz fazowy i fluorescencyjny tej samej próbki.",
      problem: "Oba obrazy pokazują to samo miejsce, ale wyglądają zupełnie inaczej, więc zwykłe dopasowanie jasności zawodzi.",
      role: [
        "Napisałem narzędzie w MATLAB-ie i Pythonie oparte na cechach KAZE.",
        "Zrobiłem uniwersalną klasę łączącą różne estymatory przekształcenia afinicznego.",
        "Przyspieszyłem dopasowanie przez dynamiczne skalowanie obrazu.",
        "Narzędzie posłużyło w badaniu organoidów mózgowych. Jestem współautorem publikacji."
      ],
      how: [
        "W obu obrazach wykrywane są punkty charakterystyczne.",
        "Pary pasujących punktów wyznaczają przekształcenie afiniczne.",
        "Obraz fluorescencyjny jest przekształcany i nakładany na fazowy."
      ],
      tags: ["MATLAB", "Python", "rejestracja międzymodalna", "cechy KAZE", "estymatory afiniczne"]
    },
    microshift: {
      title: "Nanometryczne śledzenie przesunięć w holografii", place: "QCI Lab, projekt ERC NaNoLens",
      lead: "Metoda wykrywania przesunięć próbki o dziesiątki nanometrów na hologramach.",
      facts: [["50 nm", "najmniejszy wiarygodnie wykryty krok"], ["1.", "autor publikacji w Optics Letters"]],
      problem: "Ruch próbki jest dużo mniejszy niż piksel kamery, a hologramy są zaszumione. Pojedyncza metoda rejestracji obrazów jest albo odporna, albo dokładna.",
      role: [
        "Porównałem metody rejestracji obrazów (korelacja fazowa, Lucas-Kanade, ECC) na pomiarach o znanym przesunięciu.",
        "Zaproponowałem metodę hybrydową: korelacja fazowa zgrubnie, Lucas-Kanade dokładnie.",
        "Prowadziłem pomiary z kamerą i stolikiem piezo.",
        "Napisałem publikację jako pierwszy autor."
      ],
      how: [
        "Stolik piezo przesuwa próbkę o zadany krok, kamera rejestruje hologramy.",
        "Korelacja fazowa (DFT) zgrubnie znajduje przesunięcie.",
        "Algorytm Lucasa-Kanadego iteracyjnie doprecyzowuje wynik poniżej piksela.",
        "Wynik jest porównywany z zadanym ruchem stolika."
      ],
      tags: ["Python", "MATLAB", "rejestracja obrazów", "DFT", "Lucas-Kanade", "stolik piezo"]
    },
    holloapp: {
      title: "HoLLoApp: rekonstrukcja w mikroskopii bezsoczewkowej", place: "QCI Lab, zespołowo",
      lead: "Otwarta aplikacja zespołu, która z surowego hologramu odtwarza amplitudę i fazę próbki. Mam wkład w jej kod i jestem współautorem publikacji.",
      how: [
        "Kamera bez obiektywu rejestruje hologram próbki.",
        "Aplikacja numerycznie propaguje pole do płaszczyzny próbki.",
        "Wynikiem są dwa obrazy: amplituda i faza."
      ],
      tags: ["rekonstrukcja holograficzna", "otwarty kod"]
    },

    opto2021: {
      title: "Organizacja konferencji OPTO 2021", place: "online",
      lead: "Międzynarodowa konferencja optyczna, w 2021 roku prowadzona zdalnie.",
      event: { type: "Organizacja konferencji" },
      role: [
        "Materiały promocyjne i regularne ogłoszenia.",
        "Strona konferencji i rejestracja uczestników.",
        "Korespondencja z uczestnikami i autorami."
      ]
    },
    opto2024: {
      title: "Wystąpienie na OPTO 2024", place: "Praga",
      lead: "Wynik symulacji: położenie wiru optycznego da się wyznaczyć dokładniej i odporniej na szum niż położenie wiązki gaussowskiej.",
      event: { type: "Wystąpienie", name: "OPTO 2024", date: "22–26 lipca 2024", title: "Gaussian and Laguerre-Gaussian Localization Precision under Noise" }
    },
    summer2024: {
      title: "Warsaw Summer School on Advanced Optical Imaging", place: "Warszawa",
      lead: "Szkoła letnia o zaawansowanym obrazowaniu optycznym. Przedstawiłem na niej czujnik czoła fali ze światłem strukturalnym i poznałem QCI Lab, do którego miesiąc później dołączyłem.",
      event: { type: "Szkoła letnia i prezentacja", name: "Warsaw Summer School on Advanced Optical Imaging", date: "3–5 września 2024", title: "Spatial Light Modulator-based Wavefront Sensor with Structured Light" }
    },
    munich2025: {
      title: "Wystąpienie na SPIE Optical Metrology", place: "Monachium",
      lead: "Przedstawiłem ClearAIM: automatyczny pomiar przezroczystości i pola powierzchni skrawka w trakcie oczyszczania tkanek. Wyjazd współfinansował program IDUB Politechniki Warszawskiej.",
      event: { type: "Wystąpienie", name: "SPIE Optical Metrology 2025", date: "23–26 czerwca 2025", title: "Dynamic quantitative monitoring of tissue optical clearing" }
    },
    pko2025: {
      title: "Poster na Polskiej Konferencji Optycznej", place: "Rzeszów",
      lead: "Poster o ClearAIM: analiza oczyszczania tkanek z modelem segmentacji SAM.",
      event: { type: "Poster", name: "Polska Konferencja Optyczna 2025", date: "30 czerwca – 3 lipca 2025" }
    },
    stypendium: {
      title: "Stypendium Plus", place: "IDUB Politechniki Warszawskiej",
      lead: "Stypendium dla doktorantów z programu Inicjatywa Doskonałości – Uczelnia Badawcza, przyznawane za wyniki naukowe.",
      facts: [["2×", "przyznane: 2025 i 2026"], ["najwyższy", "próg kryterium naukowego w 2026"]],
      event: { type: "Wyróżnienie" }
    },
    reviews: {
      title: "Recenzje dla czasopism", place: "m.in. JOSA A i Optics Letters",
      lead: "Recenzuję manuskrypty dla czasopism optycznych. Tematy: pomiar przesunięć w skali nanometrów, ilościowe obrazowanie fazy, mikroskopia ptychograficzna. Recenzję dla JOSA A pisałem na bezpośrednie zaproszenie redaktora.",
      facts: [["4", "recenzje (stan z sierpnia 2026)"]],
      event: { type: "Działalność naukowa" }
    },
    cpsoc2026: {
      title: "Poster na CPSOC 2026", place: "Pec pod Sněžkou",
      lead: "Poster o hybrydowej metodzie śledzenia przesunięć w holografii, tej samej, którą opisuje publikacja w Optics Letters.",
      event: { type: "Poster P-06", name: "24th Czech-Polish-Slovak Optical Conference on Wave and Quantum Aspects of Contemporary Optics", date: "14–18 września 2026", title: "Hybrid Spectral-Spatial Domain Registration for Nanometric Tracking in Digital In-Line Holographic Microscopy" }
    }
  }
};
