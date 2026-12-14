(window.LANGS = window.LANGS || {}).it = {
  code: "it",
  native: "Italiano",
  ui: {
    docTitle: "Kamil Kalinowski: visione artificiale e microscopia ottica",
    metaDesc: "Esperienza, competenze, pubblicazioni e progetti. Visione artificiale e microscopia ottica, Politecnico di Varsavia.",
    langLabel: "Lingua della pagina",
    name: "Kamil Kalinowski",
    role: "Visione artificiale e microscopia ottica, dottorando al Politecnico di Varsavia",
    summary: "Hardware, software e tutto ciò che sta nel mezzo. Faccio in modo che funzioni più in fretta, meglio e in automatico. Percorro l’intera strada: dall’idea e dal setup sul banco ottico, attraverso software e algoritmi, fino all’analisi dei risultati. Dove i metodi classici falliscono, ricorro al machine learning.",
    navLabel: "Sezioni della pagina",
    navWork: "Pubblicazioni",
    navTimeline: "Cronologia",
    skillsTitle: "Competenze",
    motionStop: "Ferma le animazioni",
    motionStart: "Avvia le animazioni",
    experienceTitle: "Esperienza",
    firstAuthor: "1º autore",
    languagesTitle: "Lingue",
    educationTitle: "Formazione",
    coursesTitle: "Scuole e corsi",
    overviewTitle: "Pubblicazioni",
    overviewHint: "L’immagine porta al lavoro sulla cronologia, il nome della rivista alla pubblicazione.",
    pubsJournals: "articoli su riviste scientifiche",
    pubsConf: "pubblicazioni di conferenza",
    pubsLegend: "primo autore",
    confTitle: "Conferenze",
    credits: "Fonti delle immagini",
    illustration: "Illustrazione indicativa.",
    source: "fonte",
    license: "licenza",
    timelineTitle: "Cronologia",
    timelineHint: "Trascina la cronologia di lato per vedere gli anni precedenti. Fai clic su una voce per i dettagli.",
    earlier: "prima",
    later: "dopo",
    today: "oggi",
    about: "circa",
    nYears: (n) => `${n} ${n === 1 ? "anno" : "anni"}`,
    nMonths: (n) => `${n} ${n === 1 ? "mese" : "mesi"}`,
    itemSkills: "Competenze messe in pratica",
    links: "Link",
    photoAlt: "Kamil Kalinowski",
    posterAlt: "Accanto al poster sul tracciamento nanometrico degli spostamenti",
    months: ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"]
  },
card: {
    problem: "Problema",
    role: { project: "Il mio contributo", work: "Mansioni", outreach: "Di cosa mi sono occupato" },
    how: "Come funziona",
    tags: { project: "Metodi e strumenti", work: "Tecnologie" },
    thesis: "Tesi", supervisor: "relatore", title: "Titolo",
    learned: "Cosa ho imparato",
    related: { project: "Voci collegate", work: "Progetti di questo periodo", study: "Voci collegate", outreach: "Voci collegate" },
    quote: (s) => `«${s}»`
  },
  languages: [["polacco", "madrelingua"], ["inglese", "C1"]],
  skills: {
    code: ["Codice", "Python, MATLAB, C++, SQL, GPU, Git, Linux, Docker"],
    images: ["Visione artificiale", "Machine Learning, analisi delle immagini, TensorFlow, OpenCV, scikit-image, SAM, segmentazione, registrazione, tracciamento"],
    optics: ["Ottica", "olografia digitale, imaging di fase, vortici ottici, costruzione di setup ottici"],
    hardware: ["Hardware", "fotocamere, traslatori piezoelettrici, modulatori SLM e DMD"]
  },
  tiles: {
    microshift: ["Microspostamenti in olografia", "tracciamento di passi da 50 nm", "dati dalla pubblicazione su Optics Letters"],
    clearaim: ["ClearAIM", "misura della chiarificazione dei tessuti"],
    vortex: ["Vortici ottici", "sensore di fronte d’onda"],
    holloapp: ["HoLLoApp", "ricostruzione di ologrammi"],
    fpm: ["FPM-Align", "fase e fluorescenza insieme"],
    cornea: ["Cornea", "frange di birifrangenza", "a titolo indicativo: foto di un altro studio"],
    fundus: ["Vasi del fondo oculare"],
    aorta: ["Ecografia dell’aorta"]
  },
  pubTopics: {
    ol2026: "microspostamenti", jpp2026: "HoLLoApp", jstqe2026: "organoidi", oe2026: "sensore a vortici",
    ai2025: "ClearAIM", spie2025a: "ClearAIM", spie2025b: "HoLLoApp", josaa2025: "vortici e aberrazioni",
    softx2024: "modellazione del fascio", fio2023: "vortici e aberrazioni", spie2022: "preforme", opo2021: "cornea"
  },
  axis: {
    qci: "Ricercatore, QCI Lab", pwr2: "Software Engineer, vortici", feyenally: "Programmatore, FEYENALLY", pwr1: "Software Engineer, preforme",
    phd: "Scuola di dottorato", msc: "Laurea magistrale", bsc: "Laurea in ingegneria", spie: "Gruppo studentesco SPIE",
    clearaim: "ClearAIM", microshift: "Microspostamenti", holloapp: "HoLLoApp", fpm: "FPM-Align",
    vortex: "Vortici ottici", doctors: "Software per oculisti", cornea: "Birifrangenza corneale", preforms: "Setup per preforme",
    stypendium: "Borsa Plus", cpsoc2026: "Poster, CPSOC", reviews: "Revisioni", pko2025: "Poster, PKO", munich2025: "SPIE, Monaco",
    summer2024: "Scuola estiva", opto2024: "OPTO, Praga", opto2021: "Organizzazione OPTO"
  },
  experience: [
    { item: "qci", when: "10/2024 – oggi", title: "Ricercatore", field: "QCI Lab, Politecnico di Varsavia", detail: "Ricostruzione, registrazione e analisi di immagini di microscopia." },
    { item: "pwr2", when: "06/2023 – 03/2025", title: "Software Engineer", field: "Politecnico di Breslavia", detail: "Automazione di esperimenti con vortici ottici." },
    { item: "feyenally", when: "10/2021 – 10/2023", title: "Programmatore", field: "FEYENALLY, Breslavia", detail: "Visione artificiale e machine learning." },
    { item: "pwr1", when: "06/2020 – 01/2022", title: "Software Engineer", field: "Politecnico di Breslavia", detail: "Software per un sistema di misura di preforme per fibre ottiche." }
  ],
  education: [
    { item: "phd", when: "dal 2025", title: "Scuola di dottorato del Politecnico di Varsavia", field: "Facoltà di Meccatronica.", detail: "Tema: superare il limite di risoluzione imposto dalla dimensione del pixel nella microscopia olografica senza lenti. Relatore: Prof. Maciej Trusiak, DSc." },
    { item: "msc", when: "2021–2022", title: "Laurea magistrale, Politecnico di Breslavia", field: "Ottica, ingegneria ottica e fotonica.", detail: "Tesi: «Studio dei parametri geometrici di preforme per fibre ottiche». Relatore: Prof. Wacław Urbańczyk." },
    { item: "bsc", when: "2017–2021", title: "Laurea in ingegneria, Politecnico di Breslavia", field: "Fisica tecnica, indirizzo nanoingegneria.", detail: "Tesi su un sistema per esaminare preforme per fibre ottiche. Relatore: Prof. Wacław Urbańczyk." }
  ],
  courses: [
    "Warsaw Summer School on Advanced Optical Imaging (2024)",
    "Scuola di dottorato: Fundamentals of Computer Vision, The Scientist’s Toolbox, Presentazioni efficaci, Educazione della voce, Logica pratica, Fondamenti di didattica universitaria"
  ],
  viz: {
    time: "tempo →",
    microHolo: "ologramma di una particella", microGrid: "ingrandimento: pixel della camera", microMove: "la particella si muove",
    microStage: "passo del tavolino piezoelettrico",
    microCoarse: "DFT: precisione al pixel", microFine: "Lucas-Kanade: sotto il pixel",
    clearSeg: "segmentazione del campione", clearTrans: "trasparenza", clearArea: "area",
    vortexSpots: "spostamenti dei centri dei vortici", vortexWave: "fronte d’onda ricostruito",
    preLaser: "laser", preLiquid: "preforma in liquido di immersione", preCamera: "camera", preShape: "forma degli strati", preIndex: "indice di rifrazione n(r)",
    preCaption: "Rotazione della preforma: forma e indice di rifrazione da angoli successivi",
    fpmPhase: "immagine di fase", fpmFluor: "immagine di fluorescenza", fpmBoth: "le due immagini sovrapposte",
    holloSensor: "camera", holloSample: "campione", holloPlane: "propagazione", holloRaw: "ologramma senza lenti", holloDone: "immagine ricostruita",
    corneaEye: "figura di birifrangenza", corneaCenter: "ricerca del centro dell’occhio", corneaUnwrap: "srotolamento in rettangolo", corneaTrack: "tracciamento di una frangia",
    aortaThickness: "spessore del vaso", aortaWidth: "spessore nel tempo", aortaWalls: "tracciamento automatico delle pareti aortiche e misura dello spessore in ecografia",
    microHoloReal: "ologramma reale, spostamento simulato",
    real: {
      microScan: "il tavolino piezoelettrico sposta il campione, entrambi gli algoritmi seguono la particella",
      microLost: "Lucas-Kanade da solo perde la particella con uno spostamento grande",
      microKept: "l’ibrido DFT + Lucas-Kanade la segue fino alla fine",
      clear0: "fetta di cervello all’inizio della chiarificazione, contorno dalla segmentazione",
      clearRun: "fotogrammi della misura: in 72 ore la fetta diventa più trasparente e cresce",
      clear71: "dopo 72 ore",
      clearBack: "dall’inizio",
      vortexDetect: "rilevamento dei centri dei vortici",
      vortexBad: "fascio con un’aberrazione introdotta",
      vortexFixed: "dopo la correzione con il sensore a vortici",
      holloApp: "l’applicazione HoLLoApp",
      holloRaw: "ologramma grezzo della camera",
      holloAmp: "ricostruzione: ampiezza",
      holloPhase: "ricostruzione: fase",
      fpmOver: "immagine di fase di una fetta di organoide cerebrale",
      fpmPhase: "ingrandimento dell’immagine di fase",
      fpmAlign: "allineamento dell’immagine di fluorescenza",
      fpmBoth: "sovrapposte: nuclei, neuroni, astrociti",
      cornea2: "ricerca del centro dell’occhio",
      cornea3: "anello attorno al centro srotolato in un rettangolo",
      cornea4: "segnale delle frange estratto, tracciamento di due linee",
      cornea5: "frange riportate sull’occhio",
      dno1: "fotografia del fondo oculare",
      dno2: "un filtro hessiano esalta le strutture tubolari",
      dno3: "vasi estratti e loro assi",
      dno4: "biforcazioni vascolari rilevate"
    },
    il: {
      pixelsLow: "pixel della camera", pixelsHigh: "griglia più fine",
      holo: "ologramma", phone: "foto dell’occhio con lo smartphone",
      control: "un unico ritmo per camera, traslatore e illuminazione", ledMatrix: "matrice LED", stage: "traslatore", camera: "camera",
      tracking: "tracciamento di particelle: calcoli spostati su GPU", stipple: "puntinatura di immagini con diagrammi di Voronoi"
    },
    credit: {
      holo: "Ologramma: Górski et al., J. Phys. Photonics 2026, CC BY 4.0",
      microshift: "Ologramma da una misura del QCI Lab. Dati del grafico: Kalinowski et al., Optics Letters 2026, fig. 5",
      clearaim: "Fotogrammi e curve da una misura del QCI Lab. Metodo: Kalinowski et al., Advanced Imaging 2025",
      vortex: "Łukowicz et al., Optics Express 2026, ritagli di figure, animazione indicativa",
      fpm: "Krysa et al., IEEE JSTQE 2026, © IEEE, ritagli di figura, animazione indicativa",
      holloapp: "Górski et al., J. Phys. Photonics 2026, CC BY 4.0, ritagli di figure, animati",
      cornea: "Foto: Mastropasqua et al., PLOS ONE 2017, CC BY 4.0; analisi indicativa",
      fundus: "Foto: Mikael Häggström, Wikimedia Commons, CC0; analisi indicativa"
    }
  },
  cards: {
    kStypendium: { title: "Borsa Plus", sub: "Iniziativa di eccellenza, Politecnico di Varsavia", chips: ["2025", "2026: massima fascia di ricerca"] }
  },
  lanes: { study: "Studi", work: "Lavoro", project: "Progetti", outreach: "Interventi e premi" },
  items: {
    bsc: {
      title: "Laurea in ingegneria, Fisica tecnica", place: "Politecnico di Breslavia, Facoltà di Problemi fondamentali della tecnica",
      lead: "Sette semestri di fisica tecnica con specializzazione in nanoingegneria: dalla matematica e dalla fisica generale, attraverso la fisica dello stato solido e le nanostrutture, fino a ottica, fotonica e programmazione.",
      thesis: { about: "Un apparato per lo studio delle preforme di fibra ottica.", supervisor: "Prof. Wacław Urbańczyk" },
      learned: [
        "Basi di matematica e fisica: dalla meccanica e dall’elettrodinamica alla meccanica quantistica e alla fisica dello stato solido.",
        "Ottica fisica, fibre ottiche, spettroscopia, sorgenti e rivelatori di luce. Le lezioni di ottica fisica e di fibre ottiche erano tenute dal Prof. Urbańczyk, in seguito relatore delle mie tesi.",
        "Programmazione procedurale e a oggetti, metodi numerici, MATLAB e LabVIEW per il controllo degli esperimenti.",
        "Lavoro di laboratorio: fisica, elettronica, semiconduttori, fibre ottiche, più un tirocinio in azienda."
      ],
      program: {
        title: "Piano di studi",
        groups: [
          ["Matematica", "algebra, analisi matematica, probabilità, metodi matematici della fisica"],
          ["Fisica", "fisica generale (tre semestri), meccanica analitica ed elettrodinamica, fisica statistica e termodinamica, fisica e meccanica quantistica, due semestri di laboratorio di fisica"],
          ["Stato solido e nanostrutture", "fisica dello stato solido (dinamica reticolare, semiconduttori, magneto-ottica, materiali magnetici), fisica delle nanostrutture e dei dielettrici, strutture a bassa dimensionalità, strutture epitassiali zero-dimensionali, nanostrutture colloidali, spintronica, materiali 2D, caratterizzazione e progettazione di materiali semiconduttori, cristallografia e diffrazione dei raggi X"],
          ["Ottica e fotonica", "ottica fisica, fibre ottiche e strutture fotoniche, ottica dello stato solido, spettroscopia, optoelettronica, sorgenti e rivelatori, tecnologie opto- e microelettroniche"],
          ["Programmazione e calcolo", "introduzione alla programmazione, programmazione procedurale e a oggetti, metodi di calcolo in fisica, MATLAB, LabVIEW (esperimenti assistiti dal computer), analisi dei dati in Origin"],
          ["Ingegneria e altro", "elettronica, disegno tecnico, chimica generale e fisica, tirocinio in azienda, inglese B2.2, spagnolo A1"]
        ]
      }
    },
    msc: {
      title: "Laurea magistrale, Ottica", place: "Politecnico di Breslavia, specializzazione in ingegneria ottica e fotonica",
      lead: "Tre semestri di ottica applicata. Nella tesi magistrale ho portato a termine il tema iniziato alla triennale: l’apparato per lo studio delle preforme è diventato una misura automatica della loro geometria.",
      facts: [["3", "semestri, titolo di ingegnere magistrale"], ["4,5", "voto finale, su una scala fino a 5,5"]],
      thesis: {
        title: "Studio dei parametri geometrici delle preforme di fibra ottica",
        about: "Un apparato con laser, fotocamera, vaschetta con liquido di immersione e tre tavolini, un algoritmo per il rilevamento della messa a fuoco e per l’analisi delle figure che si formano dietro la preforma, una misura ripetuta a molti angoli e una mia interfaccia per gestire il tutto.",
        supervisor: "Prof. Wacław Urbańczyk"
      },
      program: {
        title: "Piano della specializzazione",
        groups: [
          ["Formazione ed elaborazione delle immagini", "teoria della formazione delle immagini ottiche, elaborazione numerica delle immagini, elaborazione ottica dell’informazione, sistemi di visione in tempo reale"],
          ["Laser, fibre, fotonica", "laser e spettroscopia laser, elementi dei sistemi fotonici, sistemi di telecomunicazione ottica, effetti non lineari nelle fibre ottiche, ottica non lineare, introduzione all’ottica quantistica, modulatori di luce"],
          ["Materiali e tecnologie", "materiali optoelettronici e fotonici, microtecnologie ottiche, proprietà ottiche delle nanostrutture"],
          ["Metodi numerici e hardware", "metodi numerici in ottica, metodi numerici in fisica, microprocessori, LabVIEW"]
        ],
        note: "Secondo il piano della specializzazione pubblicato dalla facoltà."
      }
    },
    phd: {
      title: "Scuola di dottorato", place: "Politecnico di Varsavia, Facoltà di Meccatronica",
      lead: "Un dottorato sul superamento del limite di risoluzione che la dimensione del pixel della fotocamera impone nella microscopia olografica senza lenti.",
      thesis: {
        about: "Tre pilastri: multiplexing dell’informazione olografica, stima precisa degli spostamenti subpixel e ricostruzione del campo ottico. La tesi fa parte del progetto ERC NaNoLens. Disciplina: automatica, elettronica, elettrotecnica e tecnologie spaziali.",
        supervisor: "Prof. Maciej Trusiak"
      },
      program: {
        title: "Corsi superati",
        groups: [
          ["Strumenti del ricercatore", "Practical logic; Managing information and knowledge: the Scientist’s toolbox; Effective presentations in science, teaching and business; Legal and ethical aspects of research"],
          ["Didattica", "Metodologia dell’insegnamento universitario"],
          ["Analisi dei dati e modellizzazione", "Bayesian data analysis; Modeling of social behavior"],
          ["Filosofia della scienza", "Introduction to the Philosophy of Quantum Mechanics; The illusion of knowledge and the limits of cognition"]
        ]
      }
    },
    spie: {
      title: "Gruppo studentesco SPIE", place: "Politecnico di Breslavia",
      lead: "Un gruppo scientifico studentesco di ottica e fotonica. Ne sono stato membro attivo durante gli studi, all’incirca dalla fine della triennale."
    },

    pwr1: {
      title: "Ingegnere del software", place: "Politecnico di Breslavia, gruppo del Prof. Wacław Urbańczyk",
      lead: "Impiego in un progetto finanziato dall’NCBR, in cui è nato un sistema di misura per preforme di fibra ottica. Il mio primo lavoro e il primo progetto che ho portato dall’idea allo strumento funzionante.",
      role: [
        "Software che gestisce l’intero apparato: laser, fotocamera, tavolini lineari e rotante.",
        "Scansione automatica con autofocus ed elaborazione delle immagini.",
        "Salvataggio e presentazione dei dati in un’interfaccia scritta da zero."
      ],
      tags: ["controllo di strumenti", "autofocus", "elaborazione delle immagini", "interfaccia utente"]
    },
    feyenally: {
      title: "Programmatore", place: "FEYENALLY, Breslavia",
      lead: "L’azienda sviluppa strumenti mobili per controllare da soli i difetti di rifrazione con lo smartphone, a partire da fotografie dell’occhio.",
      role: [
        "Visione artificiale e apprendimento automatico.",
        "Dimostrazioni del prodotto ai congressi.",
        "Presentazione dei risultati a persone esterne al team."
      ],
      tags: ["visione artificiale", "apprendimento automatico"]
    },
    pwr2: {
      title: "Ingegnere del software", place: "Politecnico di Breslavia, Singular Optics Group",
      lead: "Programmazione e automazione di esperimenti con vortici ottici nel gruppo del Dr. Mateusz Szatkowski, in un progetto finanziato dall’NCN.",
      facts: [["4", "pubblicazioni del gruppo con il mio contributo"], ["11", "repository di codice"]],
      role: [
        "Metodi di rilevamento dei centri dei vortici ottici e test della loro accuratezza.",
        "Controllo di tavolini di traslazione (compreso un mio driver per un tavolino Thorlabs) e di modulatori SLM e DMD.",
        "Simulazioni, tra cui il rumore delle fotocamere CCD.",
        "Autofocus e automazione delle misure nell’apparato."
      ],
      tags: ["MATLAB", "Python", "SLM e DMD", "tavolini Thorlabs", "simulazioni ottiche"]
    },
    qci: {
      title: "Ricercatore al QCI Lab", place: "Politecnico di Varsavia",
      lead: "Algoritmi di ricostruzione, registrazione e analisi di immagini di microscopia nel gruppo del Prof. Maciej Trusiak.",
      facts: [["4", "articoli su rivista"], ["3", "progetti finanziati"]],
      role: [
        "Metodi e strumenti miei, dall’idea alla pubblicazione.",
        "Analisi dei dati per gruppi di biologia e medicina.",
        "Software per strumenti: fotocamere industriali, tavolini piezoelettrici e di traslazione, con un’interfaccia comune in Python e MATLAB.",
        "Progetti: ERC NaNoLens (dal 2025), LIDER µHOLLO (dal 2026) e INTENCITY (dal 2026)."
      ],
      tags: ["Python", "MATLAB", "PyTorch", "ricostruzione olografica", "registrazione di immagini", "GPU"]
    },
    preforms: {
      title: "Sistema di misura per preforme di fibra ottica", place: "Politecnico di Breslavia, Prof. Wacław Urbańczyk, finanziamento NCBR",
      lead: "Un apparato che misura automaticamente la geometria e la distribuzione delle tensioni nelle preforme, le barre di vetro da cui si tirano le fibre ottiche.",
      facts: [["2", "tesi: triennale e magistrale"], ["1º", "autore dell’articolo in Proc. SPIE"]],
      problem: "Le preforme con più mantelli e profilo d’indice ellittico vanno misurate prima di essere tirate in fibra. La misura deve essere automatica e ripetibile.",
      role: [
        "Ero responsabile dell’intero progetto: dall’assemblaggio dell’apparato al software, fino alla raccolta e all’analisi dei dati.",
        "Ho assemblato l’apparato: laser, fotocamera, obiettivo, vaschetta con liquido di immersione, due tavolini lineari e uno rotante.",
        "Ho sviluppato un algoritmo per il rilevamento della messa a fuoco e per l’analisi delle figure che si formano dopo il passaggio del fascio nella preforma.",
        "Ho scritto da zero il programma che controlla l’apparato, salva i dati e li visualizza."
      ],
      how: [
        "La preforma è immersa in un liquido a indice adattato e illuminata da un laser.",
        "La fotocamera registra la figura che si forma dietro la preforma e l’autofocus mette a fuoco.",
        "Un tavolino ruota la preforma e la misura viene ripetuta a molti angoli.",
        "La serie di misure fornisce il profilo della preforma in sezioni successive."
      ],
      tags: ["costruzione di apparati ottici", "autofocus", "analisi di figure", "controllo dei tavolini", "interfaccia utente"]
    },
    cornea: {
      title: "Birifrangenza della cornea", place: "Politecnico di Breslavia, con il Visual Optics Group",
      lead: "Un programma per l’analisi di fotografie dell’occhio in cui si vede la figura colorata di birifrangenza della cornea.",
      problem: "Lo studio confrontava le figure di birifrangenza della cornea in bambini e adulti. Per confrontare molte fotografie, l’andamento delle frange colorate va determinato automaticamente e sempre nello stesso modo.",
      role: [
        "Ho scritto un programma che trova il centro dell’occhio e srotola l’iride in un rettangolo.",
        "Il programma segue le frange colorate e determina i bordi della figura.",
        "Sono coautore dell’articolo su Ophthalmic and Physiological Optics."
      ],
      tags: ["elaborazione delle immagini", "tracciamento di strutture", "analisi geometrica di figure"]
    },
    doctors: {
      title: "Software per oculisti", place: "in collaborazione con un’oculista",
      lead: "Due strumenti di analisi di immagini mediche, realizzati durante gli studi al di fuori di progetti finanziati.",
      role: [
        "Immagini OCT: rilevamento dei vasi e delle loro biforcazioni, per indicare più facilmente anomalie tipiche, tra l’altro, del diabete.",
        "Registrazioni ecografiche dell’aorta: rilevamento delle pareti del vaso, loro tracciamento lungo tutta la registrazione e misura delle variazioni di spessore."
      ],
      how: [
        "Un filtro hessiano mette in risalto le strutture tubolari di un dato raggio.",
        "Dal risultato si ricavano le linee centrali dei vasi e i loro punti di biforcazione.",
        "Nella registrazione ecografica le pareti del vaso vengono accoppiate e seguite fotogramma per fotogramma."
      ],
      tags: ["filtri hessiani", "rilevamento dei bordi", "tracciamento nel video"]
    },
    vortex: {
      title: "Vortici ottici: simulazione, rilevamento e automazione", place: "Singular Optics Group, Dr. Mateusz Szatkowski, finanziamento NCN",
      lead: "Un sensore di fronte d’onda in cui i vortici ottici svolgono il lavoro delle normali macchie di luce.",
      facts: [["4", "pubblicazioni: Optics Express, JOSA A, SoftwareX, FiO + LS"]],
      problem: "Il sensore funziona in modo simile a uno Shack-Hartmann: la forma del fronte d’onda si legge dagli spostamenti di molti punti. Bisogna quindi trovare il centro di ogni vortice con precisione subpixel, nonostante aberrazioni e rumore.",
      role: [
        "Ho simulato vortici ottici e sviluppato metodi di rilevamento subpixel dei loro centri.",
        "Ho scritto la ricostruzione del fronte d’onda a partire dalle posizioni dei vortici.",
        "Ho automatizzato l’apparato: tavolini di traslazione, autofocus, modulatore del fascio.",
        "Ho scritto un driver per SLM in MATLAB. Su di esso è nata in seguito un’applicazione completa per la sagomatura dei fasci (SoftwareX 2024).",
        "I dati dell’articolo FiO + LS 2023 provengono interamente dal mio script di simulazione e rilevamento."
      ],
      how: [
        "Il fascio attraversa un sistema che forma un vortice ottico in ogni sottoapertura.",
        "La fotocamera registra la griglia di vortici e il programma ne trova i centri.",
        "Gli spostamenti dei centri indicano l’inclinazione locale del fronte d’onda.",
        "Dalle inclinazioni si ricostruisce la forma dell’intero fronte d’onda."
      ],
      tags: ["MATLAB", "Python", "simulazioni ottiche", "rilevamento subpixel", "SLM e DMD", "autofocus"]
    },
    clearaim: {
      title: "ClearAIM: monitoraggio della chiarificazione dei tessuti", place: "QCI Lab, con gruppi di biologi",
      lead: "Uno strumento che misura automaticamente come una sezione di tessuto diventa trasparente durante la chiarificazione ottica.",
      facts: [["> 95%", "IoU della segmentazione"], ["centinaia di migliaia", "di fotogrammi analizzati automaticamente"], ["1º", "autore dell’articolo su Advanced Imaging"]],
      problem: "Una sezione chiarificata è quasi trasparente, quindi la sogliatura classica ne perde il contorno, e contornare a mano i fotogrammi di misure di molte ore è impraticabile.",
      role: [
        "Ho progettato e scritto l’intero strumento, dalla segmentazione al report.",
        "Ho introdotto la segmentazione delle sezioni con il modello SAM e poi con SAM2.",
        "Ho aggiunto la misura dell’area e della trasparenza nel tempo e report che confrontano tessuti, soluzioni e spessori delle sezioni.",
        "Nel 2026 ho esteso lo strumento per gestire l’intera base di misure pluriennale del gruppo, con controllo della completezza dei dati.",
        "Ho formato una collega senza esperienza di programmazione a lavorare con lo strumento in autonomia."
      ],
      how: [
        "Una fotocamera registra la sezione per molte ore di chiarificazione.",
        "Il modello di segmentazione trova la maschera della sezione in ogni fotogramma.",
        "Dalla maschera si calcolano l’area e la trasparenza.",
        "Il report confronta le curve per tessuti, soluzioni e spessori diversi."
      ],
      tags: ["Python", "SAM e SAM2", "PyTorch", "OpenCV", "segmentazione", "serie temporali"]
    },
    fpm: {
      title: "FPM-Align: immagini di fase e di fluorescenza insieme", place: "QCI Lab",
      lead: "Uno strumento che sovrappone automaticamente l’immagine di fase e quella di fluorescenza dello stesso campione.",
      problem: "Le due immagini mostrano lo stesso punto ma hanno un aspetto del tutto diverso, perciò il semplice confronto delle intensità fallisce.",
      role: [
        "Ho scritto lo strumento in MATLAB e Python, basandomi sui punti caratteristici KAZE.",
        "Ho sviluppato una classe generale che combina diversi stimatori di trasformazioni affini.",
        "Ho accelerato l’allineamento con il ridimensionamento dinamico delle immagini.",
        "Lo strumento è stato usato in uno studio sugli organoidi cerebrali. Sono coautore dell’articolo."
      ],
      how: [
        "In entrambe le immagini vengono rilevati punti caratteristici.",
        "Le coppie di punti corrispondenti determinano una trasformazione affine.",
        "L’immagine di fluorescenza viene trasformata e sovrapposta a quella di fase."
      ],
      tags: ["MATLAB", "Python", "registrazione multimodale", "punti KAZE", "stimatori affini"]
    },
    microshift: {
      title: "Tracciamento nanometrico degli spostamenti in olografia", place: "QCI Lab, progetto ERC NaNoLens",
      lead: "Un metodo che rileva negli ologrammi spostamenti del campione di decine di nanometri.",
      facts: [["50 nm", "passo minimo rilevato in modo affidabile"], ["1º", "autore dell’articolo su Optics Letters"]],
      problem: "Il campione si sposta molto meno di un pixel della fotocamera e gli ologrammi sono rumorosi. Un singolo metodo di registrazione delle immagini è robusto oppure preciso.",
      role: [
        "Ho confrontato metodi di registrazione delle immagini (correlazione di fase, Lucas-Kanade, ECC) su misure con spostamento noto.",
        "Ho proposto un metodo ibrido: correlazione di fase per la stima grossolana, Lucas-Kanade per quella fine.",
        "Ho eseguito le misure con fotocamera e tavolino piezoelettrico.",
        "Ho scritto l’articolo come primo autore."
      ],
      how: [
        "Un tavolino piezoelettrico sposta il campione di un passo prefissato e la fotocamera registra gli ologrammi.",
        "La correlazione di fase (DFT) trova lo spostamento in modo grossolano.",
        "L’algoritmo di Lucas-Kanade affina il risultato in modo iterativo, sotto il pixel.",
        "Il risultato viene confrontato con il movimento comandato al tavolino."
      ],
      tags: ["Python", "MATLAB", "registrazione di immagini", "DFT", "Lucas-Kanade", "tavolino piezoelettrico"]
    },
    holloapp: {
      title: "HoLLoApp: ricostruzione nella microscopia senza lenti", place: "QCI Lab, progetto di gruppo",
      lead: "L’applicazione aperta del gruppo, che ricava ampiezza e fase del campione da un ologramma grezzo. Ho contribuito al codice e sono coautore dell’articolo.",
      how: [
        "Una fotocamera senza obiettivo registra l’ologramma del campione.",
        "L’applicazione propaga numericamente il campo fino al piano del campione.",
        "Il risultato sono due immagini: ampiezza e fase."
      ],
      tags: ["ricostruzione olografica", "codice aperto"]
    },

    opto2021: {
      title: "Organizzazione del congresso OPTO 2021", place: "online",
      lead: "Un congresso internazionale di ottica, svolto a distanza nel 2021.",
      event: { type: "Organizzazione di congresso" },
      role: [
        "Materiali promozionali e annunci regolari.",
        "Sito del congresso e iscrizione dei partecipanti.",
        "Corrispondenza con partecipanti e autori."
      ]
    },
    opto2024: {
      title: "Intervento a OPTO 2024", place: "Praga",
      lead: "Un risultato di simulazione: la posizione di un vortice ottico si determina con più precisione, e con più robustezza al rumore, di quella di un fascio gaussiano.",
      event: { type: "Intervento orale", name: "OPTO 2024", date: "22–26 luglio 2024", title: "Gaussian and Laguerre-Gaussian Localization Precision under Noise" }
    },
    summer2024: {
      title: "Warsaw Summer School on Advanced Optical Imaging", place: "Varsavia",
      lead: "Una scuola estiva sull’imaging ottico avanzato. Vi ho presentato un sensore di fronte d’onda a luce strutturata e ho conosciuto il QCI Lab, a cui mi sono unito un mese dopo.",
      event: { type: "Scuola estiva e presentazione", name: "Warsaw Summer School on Advanced Optical Imaging", date: "3–5 settembre 2024", title: "Spatial Light Modulator-based Wavefront Sensor with Structured Light" }
    },
    munich2025: {
      title: "Intervento a SPIE Optical Metrology", place: "Monaco di Baviera",
      lead: "Ho presentato ClearAIM: la misura automatica della trasparenza e dell’area di una sezione di tessuto durante la chiarificazione. Il viaggio è stato cofinanziato dal programma Iniziativa di eccellenza (IDUB) del Politecnico di Varsavia.",
      event: { type: "Intervento orale", name: "SPIE Optical Metrology 2025", date: "23–26 giugno 2025", title: "Dynamic quantitative monitoring of tissue optical clearing" }
    },
    pko2025: {
      title: "Poster al Congresso polacco di ottica", place: "Rzeszów",
      lead: "Un poster su ClearAIM: analisi della chiarificazione dei tessuti con il modello di segmentazione SAM.",
      event: { type: "Poster", name: "Polska Konferencja Optyczna 2025 (Congresso polacco di ottica)", date: "30 giugno – 3 luglio 2025" }
    },
    stypendium: {
      title: "Borsa Plus (Stypendium Plus)", place: "Iniziativa di eccellenza (IDUB), Politecnico di Varsavia",
      lead: "Una borsa per dottorandi del programma «Iniziativa di eccellenza – Università di ricerca», assegnata per i risultati scientifici.",
      facts: [["2×", "assegnata: 2025 e 2026"], ["il più alto", "livello del criterio scientifico nel 2026"]],
      event: { type: "Riconoscimento" }
    },
    reviews: {
      title: "Revisione di articoli per riviste", place: "tra cui JOSA A e Optics Letters",
      lead: "Revisiono manoscritti per riviste di ottica. Temi: misura di spostamenti su scala nanometrica, imaging di fase quantitativo, microscopia pticografica. La revisione per JOSA A è nata su invito diretto dell’editor.",
      facts: [["4", "revisioni (agosto 2026)"]],
      event: { type: "Servizio alla comunità scientifica" }
    },
    cpsoc2026: {
      title: "Poster a CPSOC 2026", place: "Pec pod Sněžkou",
      lead: "Un poster sul metodo ibrido di tracciamento degli spostamenti in olografia, lo stesso descritto nell’articolo su Optics Letters.",
      event: { type: "Poster P-06", name: "24th Czech-Polish-Slovak Optical Conference on Wave and Quantum Aspects of Contemporary Optics", date: "14–18 settembre 2026", title: "Hybrid Spectral-Spatial Domain Registration for Nanometric Tracking in Digital In-Line Holographic Microscopy" }
    }
  }
};
