(window.LANGS = window.LANGS || {}).de = {
  code: "de",
  native: "Deutsch",
  ui: {
    docTitle: "Kamil Kalinowski: Computer Vision und optische Mikroskopie",
    metaDesc: "Berufserfahrung, Kenntnisse, Publikationen und Projekte. Computer Vision und optische Mikroskopie, Technische Universität Warschau.",
    langLabel: "Sprache der Seite",
    name: "Kamil Kalinowski",
    role: "Computer Vision und optische Mikroskopie, Doktorand an der Technischen Universität Warschau",
    summary: "Hardware, Software und alles dazwischen. Ich sorge dafür, dass es schneller, besser und automatisch läuft. Ich gehe den ganzen Weg: von der Idee und dem Aufbau auf dem optischen Tisch über Software und Algorithmen bis zur Auswertung der Ergebnisse. Wo klassische Methoden scheitern, setze ich maschinelles Lernen ein.",
    navLabel: "Abschnitte der Seite",
    navWork: "Publikationen",
    navTimeline: "Zeitleiste",
    skillsTitle: "Kenntnisse",
    motionStop: "Animationen anhalten",
    motionStart: "Animationen abspielen",
    experienceTitle: "Berufserfahrung",
    firstAuthor: "Erstautor",
    languagesTitle: "Sprachen",
    educationTitle: "Ausbildung",
    coursesTitle: "Schulen und Kurse",
    overviewTitle: "Publikationen",
    overviewHint: "Das Bild führt zur Arbeit auf der Zeitleiste, der Zeitschriftenname zur Publikation.",
    pubsJournals: "Artikel in wissenschaftlichen Zeitschriften",
    pubsConf: "Konferenzbeiträge",
    pubsLegend: "Erstautor",
    confTitle: "Konferenzbeiträge",
    credits: "Bildquellen",
    illustration: "Beispielhafte Darstellung.",
    source: "Quelle",
    license: "Lizenz",
    timelineTitle: "Zeitleiste",
    timelineHint: "Ziehen Sie die Zeitleiste zur Seite, um frühere Jahre zu sehen. Ein Klick auf einen Eintrag zeigt Details.",
    earlier: "früher",
    later: "später",
    today: "heute",
    about: "ca.",
    nYears: (n) => `${n} ${n === 1 ? "Jahr" : "Jahre"}`,
    nMonths: (n) => `${n} Mon.`,
    itemSkills: "Angewandte Fähigkeiten",
    links: "Links",
    photoAlt: "Kamil Kalinowski",
    posterAlt: "Am Poster über nanometrische Verschiebungsverfolgung",
    months: ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."]
  },
card: {
    problem: "Problem",
    role: { project: "Mein Beitrag", work: "Aufgaben", outreach: "Meine Aufgaben" },
    how: "So funktioniert es",
    tags: { project: "Methoden und Werkzeuge", work: "Technologien" },
    thesis: "Abschlussarbeit", supervisor: "Betreuer", title: "Titel",
    learned: "Was ich gelernt habe",
    related: { project: "Verwandte Einträge", work: "Projekte in dieser Zeit", study: "Verwandte Einträge", outreach: "Verwandte Einträge" },
    quote: (s) => `„${s}“`
  },
  languages: [["Polnisch", "Muttersprache"], ["Englisch", "C1"]],
  skills: {
    code: ["Code", "Python, MATLAB, C++, SQL, GPU, Git, Linux, Docker"],
    images: ["Computer Vision", "Machine Learning, Bildanalyse, TensorFlow, OpenCV, scikit-image, SAM, Segmentierung, Registrierung, Tracking"],
    optics: ["Optik", "digitale Holografie, Phasenbildgebung, optische Wirbel, Aufbau optischer Systeme"],
    hardware: ["Hardware", "Kameras, Piezo-Tische, SLM- und DMD-Modulatoren"]
  },
  tiles: {
    microshift: ["Verschiebungen in der Holografie", "Verfolgung von Schritten ab 50 nm", "Daten aus der Publikation in Optics Letters"],
    clearaim: ["ClearAIM", "Messung der Gewebeklärung"],
    vortex: ["Optische Wirbel", "Wellenfrontsensor"],
    holloapp: ["HoLLoApp", "Rekonstruktion von Hologrammen"],
    fpm: ["FPM-Align", "Phase und Fluoreszenz vereint"],
    cornea: ["Hornhaut", "Doppelbrechungs­streifen", "beispielhaft: Foto aus einer anderen Studie"],
    fundus: ["Gefäße des Augenhintergrunds"],
    aorta: ["Aorten-Ultraschall"]
  },
  pubTopics: {
    ol2026: "Mikroverschiebungen", jpp2026: "HoLLoApp", jstqe2026: "Organoide", oe2026: "Wirbelsensor",
    ai2025: "ClearAIM", spie2025a: "ClearAIM", spie2025b: "HoLLoApp", josaa2025: "Wirbel und Aberrationen",
    softx2024: "Strahlformung", fio2023: "Wirbel und Aberrationen", spie2022: "Preformen", opo2021: "Hornhaut"
  },
  axis: {
    qci: "Forscher, QCI Lab", pwr2: "Software Engineer, Wirbel", feyenally: "Programmierer, FEYENALLY", pwr1: "Software Engineer, Preformen",
    phd: "Doktorandenschule", msc: "Masterstudium", bsc: "Ingenieurstudium", spie: "SPIE-Studierendengruppe",
    clearaim: "ClearAIM", microshift: "Mikroverschiebungen", holloapp: "HoLLoApp", fpm: "FPM-Align",
    vortex: "Optische Wirbel", doctors: "Software für Augenärzte", cornea: "Hornhaut-Doppelbrechung", preforms: "Preform-Messaufbau",
    stypendium: "Stipendium Plus", cpsoc2026: "Poster, CPSOC", reviews: "Gutachten", pko2025: "Poster, PKO", munich2025: "SPIE, München",
    summer2024: "Sommerschule", opto2024: "OPTO, Prag", opto2021: "Organisation OPTO"
  },
  experience: [
    { item: "qci", when: "10.2024 – heute", title: "Forscher", field: "QCI Lab, Technische Universität Warschau", detail: "Rekonstruktion, Registrierung und Analyse von Mikroskopiebildern." },
    { item: "pwr2", when: "06.2023 – 03.2025", title: "Software Engineer", field: "Technische Universität Wrocław", detail: "Automatisierung von Experimenten mit optischen Wirbeln." },
    { item: "feyenally", when: "10.2021 – 10.2023", title: "Programmierer", field: "FEYENALLY, Wrocław", detail: "Computer Vision und maschinelles Lernen." },
    { item: "pwr1", when: "06.2020 – 01.2022", title: "Software Engineer", field: "Technische Universität Wrocław", detail: "Software für einen Messaufbau für Glasfaser-Preformen." }
  ],
  education: [
    { item: "phd", when: "seit 2025", title: "Doktorandenschule der Technischen Universität Warschau", field: "Fakultät für Mechatronik.", detail: "Thema: Überwindung der durch die Pixelgröße vorgegebenen Auflösungsgrenze in der linsenlosen holografischen Mikroskopie. Betreuer: Prof. Maciej Trusiak, DSc." },
    { item: "msc", when: "2021–2022", title: "Masterstudium, Technische Universität Wrocław", field: "Optik, optische Technik und Photonik.", detail: "Abschlussarbeit: „Untersuchung geometrischer Parameter von Glasfaser-Preformen“. Betreuer: Prof. Wacław Urbańczyk." },
    { item: "bsc", when: "2017–2021", title: "Ingenieurstudium, Technische Universität Wrocław", field: "Technische Physik, Vertiefung Nanotechnik.", detail: "Abschlussarbeit über einen Aufbau zur Untersuchung von Glasfaser-Preformen. Betreuer: Prof. Wacław Urbańczyk." }
  ],
  courses: [
    "Warsaw Summer School on Advanced Optical Imaging (2024)",
    "Doktorandenschule der TU Warschau: Fundamentals of Computer Vision, The Scientist’s Toolbox, Wirkungsvoll präsentieren, Stimmbildung, Praktische Logik, Grundlagen der Hochschuldidaktik"
  ],
  viz: {
    time: "Zeit →",
    microHolo: "Hologramm eines Partikels", microGrid: "Ausschnitt: Kamerapixel", microMove: "das Partikel bewegt sich",
    microStage: "Schritt des Piezotischs",
    microCoarse: "DFT: pixelgenau", microFine: "Lucas-Kanade: subpixelgenau",
    clearSeg: "Segmentierung der Probe", clearTrans: "Transparenz", clearArea: "Fläche",
    vortexSpots: "Verschiebung der Wirbelzentren", vortexWave: "rekonstruierte Wellenfront",
    preLaser: "Laser", preLiquid: "Preform in Immersionsflüssigkeit", preCamera: "Kamera", preShape: "Form der Schichten", preIndex: "Brechungsindex n(r)",
    preCaption: "Drehung der Preform: Form und Brechungsindex aus verschiedenen Richtungen",
    fpmPhase: "Phasenbild", fpmFluor: "Fluoreszenzbild", fpmBoth: "beide Bilder überlagert",
    holloSensor: "Kamera", holloSample: "Probe", holloPlane: "Propagation", holloRaw: "linsenloses Hologramm", holloDone: "rekonstruiertes Bild",
    corneaEye: "Doppelbrechungsmuster", corneaCenter: "Augenmitte finden", corneaUnwrap: "Abrollen zum Rechteck", corneaTrack: "Streifenverfolgung",
    aortaThickness: "Gefäßdicke", aortaWidth: "Dicke im Zeitverlauf", aortaWalls: "automatische Verfolgung der Aortenwände und Dickenmessung im Ultraschall",
    microHoloReal: "echtes Hologramm, simulierte Verschiebung",
    real: {
      microScan: "der Piezotisch verschiebt die Probe, beide Algorithmen folgen dem Partikel",
      microLost: "Lucas-Kanade allein verliert das Partikel bei großer Verschiebung",
      microKept: "der Hybrid aus DFT und Lucas-Kanade folgt bis zum Ende",
      clear0: "Hirnschnitt zu Beginn der Klärung, Kontur aus der Segmentierung",
      clearRun: "Bilder aus der Messung: in 72 Stunden wird der Schnitt klarer und größer",
      clear71: "nach 72 Stunden",
      clearBack: "von vorn",
      vortexDetect: "Erkennung der Wirbelzentren",
      vortexBad: "Strahl mit eingebrachter Aberration",
      vortexFixed: "nach Korrektur mithilfe des Wirbelsensors",
      holloApp: "die Anwendung HoLLoApp",
      holloRaw: "rohes Kamerahologramm",
      holloAmp: "Rekonstruktion: Amplitude",
      holloPhase: "Rekonstruktion: Phase",
      fpmOver: "Phasenbild eines Schnitts eines Hirnorganoids",
      fpmPhase: "Vergrößerung des Phasenbilds",
      fpmAlign: "Ausrichten des Fluoreszenzbilds",
      fpmBoth: "überlagert: Zellkerne, Neuronen, Astrozyten",
      cornea2: "Augenmitte finden",
      cornea3: "Ring um die Mitte, zum Rechteck abgerollt",
      cornea4: "extrahiertes Streifensignal, Verfolgung zweier Linien",
      cornea5: "Streifen zurück auf das Auge projiziert",
      dno1: "Aufnahme des Augenhintergrunds",
      dno2: "ein Hesse-Filter verstärkt röhrenförmige Strukturen",
      dno3: "extrahierte Gefäße und ihre Mittellinien",
      dno4: "erkannte Gefäßverzweigungen"
    },
    il: {
      pixelsLow: "Kamerapixel", pixelsHigh: "feineres Raster",
      holo: "Hologramm", phone: "Augenfoto mit dem Smartphone",
      control: "ein Takt für Kamera, Tisch und Beleuchtung", ledMatrix: "LED-Matrix", stage: "Tisch", camera: "Kamera",
      tracking: "Partikelverfolgung: Berechnungen auf die GPU verlagert", stipple: "Bildpunktierung mit Voronoi-Diagrammen"
    },
    credit: {
      holo: "Hologramm: Górski et al., J. Phys. Photonics 2026, CC BY 4.0",
      microshift: "Hologramm aus einer Messung im QCI Lab. Daten des Diagramms: Kalinowski et al., Optics Letters 2026, Abb. 5",
      clearaim: "Bilder und Kurven aus einer Messung im QCI Lab. Methode: Kalinowski et al., Advanced Imaging 2025",
      vortex: "Łukowicz et al., Optics Express 2026, Abbildungsausschnitte, beispielhafte Animation",
      fpm: "Krysa et al., IEEE JSTQE 2026, © IEEE, Abbildungsausschnitte, beispielhafte Animation",
      holloapp: "Górski et al., J. Phys. Photonics 2026, CC BY 4.0, Abbildungsausschnitte, animiert",
      cornea: "Foto: Mastropasqua et al., PLOS ONE 2017, CC BY 4.0; beispielhafte Analyse",
      fundus: "Foto: Mikael Häggström, Wikimedia Commons, CC0; beispielhafte Analyse"
    }
  },
  cards: {
    kStypendium: { title: "Stipendium Plus", sub: "Exzellenzinitiative, TU Warschau", chips: ["2025", "2026: höchste Forschungsstufe"] }
  },
  lanes: { study: "Studium", work: "Arbeit", project: "Projekte", outreach: "Vorträge und Auszeichnungen" },
  items: {
    bsc: {
      title: "Ingenieurstudium, Technische Physik", place: "Technische Universität Wrocław, Fakultät für Grundlagenprobleme der Technik",
      lead: "Sieben Semester Technische Physik mit der Vertiefung Nanoengineering: von Mathematik und allgemeiner Physik über Festkörperphysik und Nanostrukturen bis zu Optik, Photonik und Programmierung.",
      thesis: { about: "Ein Aufbau zur Untersuchung von Glasfaser-Preformen.", supervisor: "Prof. Wacław Urbańczyk" },
      learned: [
        "Grundlagen in Mathematik und Physik: von Mechanik und Elektrodynamik bis zu Quantenmechanik und Festkörperphysik.",
        "Physikalische Optik, Lichtwellenleiter, Spektroskopie, Lichtquellen und Detektoren. Die Vorlesungen zu physikalischer Optik und Lichtwellenleitern hielt Prof. Urbańczyk, später Betreuer meiner Abschlussarbeiten.",
        "Prozedurale und objektorientierte Programmierung, numerische Methoden, MATLAB sowie LabVIEW zur Steuerung von Experimenten.",
        "Laborarbeit: Physik, Elektronik, Halbleiter, Lichtwellenleiter, dazu ein Industriepraktikum."
      ],
      program: {
        title: "Studieninhalte",
        groups: [
          ["Mathematik", "Algebra, Analysis, Wahrscheinlichkeitsrechnung, mathematische Methoden der Physik"],
          ["Physik", "allgemeine Physik (drei Semester), analytische Mechanik und Elektrodynamik, statistische Physik und Thermodynamik, Quantenphysik und Quantenmechanik, zwei Semester Physiklabor"],
          ["Festkörper und Nanostrukturen", "Festkörperphysik (Gitterdynamik, Halbleiter, Magnetooptik, magnetische Materialien), Physik der Nanostrukturen und Dielektrika, niedrigdimensionale Strukturen, epitaktische nulldimensionale Strukturen, kolloidale Nanostrukturen, Spintronik, 2D-Materialien, Charakterisierung und Design von Halbleitermaterialien, Kristallographie und Röntgenbeugung"],
          ["Optik und Photonik", "physikalische Optik, Lichtwellenleiter und photonische Strukturen, Festkörperoptik, Spektroskopie, Optoelektronik, Quellen und Detektoren, opto- und mikroelektronische Technologien"],
          ["Programmierung und Rechnen", "Einführung in die Programmierung, prozedurale und objektorientierte Programmierung, Rechenmethoden der Physik, MATLAB, LabVIEW (rechnergestützte Experimente), Datenanalyse in Origin"],
          ["Ingenieurfächer und Sonstiges", "Elektronik, technisches Zeichnen, allgemeine und physikalische Chemie, Industriepraktikum, Englisch B2.2, Spanisch A1"]
        ]
      }
    },
    msc: {
      title: "Masterstudium, Optik", place: "Technische Universität Wrocław, Vertiefung optische und photonische Technik",
      lead: "Drei Semester angewandte Optik. In der Masterarbeit habe ich das Thema aus dem Ingenieurstudium abgeschlossen: Aus dem Aufbau zur Untersuchung von Preformen wurde eine automatische Messung ihrer Geometrie.",
      facts: [["3", "Semester, Abschluss Mag. Ing."], ["4,5", "Abschlussnote, Skala bis 5,5"]],
      thesis: {
        title: "Untersuchung der geometrischen Parameter von Glasfaser-Preformen",
        about: "Ein Aufbau mit Laser, Kamera, Küvette mit Immersionsflüssigkeit und drei Verstelltischen, ein Algorithmus zur Schärfeerkennung und zur Analyse der hinter der Preform entstehenden Muster, eine Messung unter vielen Winkeln und eine eigene Bedienoberfläche für das Ganze.",
        supervisor: "Prof. Wacław Urbańczyk"
      },
      program: {
        title: "Inhalte der Vertiefung",
        groups: [
          ["Abbildung und Bildverarbeitung", "Theorie der optischen Abbildung, numerische Bildverarbeitung, optische Informationsverarbeitung, Echtzeit-Bildverarbeitungssysteme"],
          ["Laser, Fasern, Photonik", "Laser und Laserspektroskopie, Elemente photonischer Systeme, optische Telekommunikationssysteme, nichtlineare Effekte in Lichtwellenleitern, nichtlineare Optik, Einführung in die Quantenoptik, Lichtmodulatoren"],
          ["Materialien und Technologien", "optoelektronische und photonische Materialien, optische Mikrotechnologien, optische Eigenschaften von Nanostrukturen"],
          ["Numerische Methoden und Hardware", "numerische Methoden in der Optik, numerische Methoden in der Physik, Mikroprozessoren, LabVIEW"]
        ],
        note: "Nach dem von der Fakultät veröffentlichten Studienplan der Vertiefung."
      }
    },
    phd: {
      title: "Doktorandenschule", place: "Technische Universität Warschau, Fakultät für Mechatronik",
      lead: "Promotion über das Überwinden der Auflösungsgrenze, die die Pixelgröße der Kamera in der linsenlosen holographischen Mikroskopie setzt.",
      thesis: {
        about: "Drei Säulen: Multiplexing holographischer Information, präzise Schätzung von Subpixel-Verschiebungen und Rekonstruktion des optischen Feldes. Die Arbeit ist Teil des ERC-Projekts NaNoLens. Disziplin: Automatik, Elektronik, Elektrotechnik und Raumfahrttechnologien.",
        supervisor: "Prof. Dr. habil. Maciej Trusiak"
      },
      program: {
        title: "Abgeschlossene Kurse",
        groups: [
          ["Handwerkszeug des Forschers", "Practical logic; Managing information and knowledge: the Scientist’s toolbox; Effective presentations in science, teaching and business; Legal and ethical aspects of research"],
          ["Lehre", "Methodik der Hochschullehre"],
          ["Datenanalyse und Modellierung", "Bayesian data analysis; Modeling of social behavior"],
          ["Wissenschaftsphilosophie", "Introduction to the Philosophy of Quantum Mechanics; The illusion of knowledge and the limits of cognition"]
        ]
      }
    },
    spie: {
      title: "Studentische SPIE-Gruppe", place: "Technische Universität Wrocław",
      lead: "Eine studentische Forschungsgruppe für Optik und Photonik. Ich war während des Studiums aktives Mitglied, etwa ab dem Ende des Ingenieurstudiums."
    },

    pwr1: {
      title: "Softwareingenieur", place: "Technische Universität Wrocław, Gruppe von Prof. Wacław Urbańczyk",
      lead: "Anstellung in einem vom NCBR geförderten Projekt, in dem ein Messaufbau für Glasfaser-Preformen entstand. Meine erste Stelle und das erste Projekt, das ich von der Idee bis zum funktionierenden Gerät geführt habe.",
      role: [
        "Software für den gesamten Aufbau: Laser, Kamera, Linear- und Drehtische.",
        "Automatisches Scannen mit Autofokus und Bildverarbeitung.",
        "Speicherung und Darstellung der Daten in einer von Grund auf geschriebenen Oberfläche."
      ],
      tags: ["Gerätesteuerung", "Autofokus", "Bildverarbeitung", "Benutzeroberfläche"]
    },
    feyenally: {
      title: "Programmierer", place: "FEYENALLY, Wrocław",
      lead: "Das Unternehmen entwickelt mobile Werkzeuge, mit denen sich Fehlsichtigkeiten anhand von Augenfotos per Smartphone selbst prüfen lassen.",
      role: [
        "Computer Vision und maschinelles Lernen.",
        "Produktdemonstrationen auf Konferenzen.",
        "Vorstellung der Ergebnisse vor Personen außerhalb des Teams."
      ],
      tags: ["Computer Vision", "maschinelles Lernen"]
    },
    pwr2: {
      title: "Softwareingenieur", place: "Technische Universität Wrocław, Singular Optics Group",
      lead: "Programmierung und Automatisierung von Experimenten mit optischen Wirbeln in der Gruppe von Dr. Mateusz Szatkowski, in einem vom NCN geförderten Projekt.",
      facts: [["4", "Publikationen der Gruppe mit meinem Beitrag"], ["11", "Code-Repositories"]],
      role: [
        "Methoden zur Detektion der Zentren optischer Wirbel und Tests ihrer Genauigkeit.",
        "Steuerung von Verstelltischen (darunter ein eigener Treiber für einen Thorlabs-Tisch) sowie von SLM- und DMD-Modulatoren.",
        "Simulationen, unter anderem des Rauschens von CCD-Kameras.",
        "Autofokus und Automatisierung der Messungen im Aufbau."
      ],
      tags: ["MATLAB", "Python", "SLM und DMD", "Thorlabs-Tische", "optische Simulationen"]
    },
    qci: {
      title: "Wissenschaftler im QCI Lab", place: "Technische Universität Warschau",
      lead: "Algorithmen zur Rekonstruktion, Registrierung und Analyse mikroskopischer Bilder in der Gruppe von Prof. Maciej Trusiak.",
      facts: [["4", "Zeitschriftenartikel"], ["3", "geförderte Projekte"]],
      role: [
        "Eigene Methoden und Werkzeuge, von der Idee bis zur Publikation.",
        "Datenanalyse für Teams aus Biologie und Medizin.",
        "Gerätesoftware: Industriekameras, Piezotische und Verstelltische, mit gemeinsamer Schnittstelle in Python und MATLAB.",
        "Projekte: ERC NaNoLens (seit 2025), LIDER µHOLLO (seit 2026) und INTENCITY (seit 2026)."
      ],
      tags: ["Python", "MATLAB", "PyTorch", "holographische Rekonstruktion", "Bildregistrierung", "GPU"]
    },
    preforms: {
      title: "Messaufbau für Glasfaser-Preformen", place: "Technische Universität Wrocław, Prof. Wacław Urbańczyk, NCBR-Förderung",
      lead: "Ein Aufbau, der Geometrie und Spannungsverteilung in Preformen automatisch misst, also in den Glasstäben, aus denen Lichtwellenleiter gezogen werden.",
      facts: [["2", "Abschlussarbeiten: Ingenieur und Master"], ["1.", "Autor des Beitrags in Proc. SPIE"]],
      problem: "Preformen mit mehreren Mänteln und elliptischem Brechzahlprofil müssen vermessen werden, bevor daraus eine Faser gezogen wird. Die Messung muss automatisch und wiederholbar sein.",
      role: [
        "Ich war für das gesamte Projekt verantwortlich: vom Aufbau über die Software bis zur Erfassung und Auswertung der Daten.",
        "Ich habe den Aufbau zusammengestellt: Laser, Kamera, Objektiv, Küvette mit Immersionsflüssigkeit, zwei Lineartische und einen Drehtisch.",
        "Ich habe einen Algorithmus zur Schärfeerkennung und zur Analyse der Muster entwickelt, die nach dem Durchgang des Strahls durch die Preform entstehen.",
        "Ich habe das Programm, das den Aufbau steuert, die Daten speichert und sie anzeigt, von Grund auf geschrieben."
      ],
      how: [
        "Die Preform taucht in eine Flüssigkeit mit angepasster Brechzahl und wird mit einem Laser beleuchtet.",
        "Die Kamera nimmt das Muster hinter der Preform auf, der Autofokus stellt scharf.",
        "Ein Tisch dreht die Preform, und die Messung wird unter vielen Winkeln wiederholt.",
        "Die Messreihe ergibt das Profil der Preform in aufeinanderfolgenden Querschnitten."
      ],
      tags: ["Aufbau optischer Systeme", "Autofokus", "Musteranalyse", "Steuerung von Verstelltischen", "Benutzeroberfläche"]
    },
    cornea: {
      title: "Doppelbrechung der Hornhaut", place: "Technische Universität Wrocław, mit der Visual Optics Group",
      lead: "Ein Programm zur Analyse von Augenfotos, auf denen das farbige Doppelbrechungsmuster der Hornhaut zu sehen ist.",
      problem: "Die Studie verglich die Doppelbrechungsmuster der Hornhaut bei Kindern und Erwachsenen. Um viele Aufnahmen zu vergleichen, muss der Verlauf der farbigen Streifen automatisch und immer auf dieselbe Weise bestimmt werden.",
      role: [
        "Ich habe ein Programm geschrieben, das die Augenmitte findet und die Iris zu einem Rechteck abwickelt.",
        "Das Programm verfolgt die farbigen Streifen und bestimmt die Ränder des Musters.",
        "Ich bin Mitautor der Arbeit in Ophthalmic and Physiological Optics."
      ],
      tags: ["Bildverarbeitung", "Verfolgung von Strukturen", "geometrische Musteranalyse"]
    },
    doctors: {
      title: "Software für Augenärzte", place: "in Zusammenarbeit mit einer Augenärztin",
      lead: "Zwei Werkzeuge zur Analyse medizinischer Bilder, entstanden während des Studiums außerhalb geförderter Projekte.",
      role: [
        "OCT-Bilder: Erkennung von Gefäßen und ihren Verzweigungen, damit sich unter anderem für Diabetes typische Auffälligkeiten leichter zeigen lassen.",
        "Ultraschallaufnahmen der Aorta: Erkennung der Gefäßwände, ihre Verfolgung über die gesamte Aufnahme und Messung der Dickenänderung."
      ],
      how: [
        "Ein Hesse-Filter verstärkt röhrenförmige Strukturen mit vorgegebenem Radius.",
        "Aus dem Ergebnis entstehen die Mittellinien der Gefäße und ihre Verzweigungspunkte.",
        "In der Ultraschallaufnahme werden die Gefäßwände gepaart und Bild für Bild verfolgt."
      ],
      tags: ["Hesse-Filter", "Kantenerkennung", "Verfolgung im Video"]
    },
    vortex: {
      title: "Optische Wirbel: Simulation, Detektion und Automatisierung", place: "Singular Optics Group, Dr. Mateusz Szatkowski, NCN-Förderung",
      lead: "Ein Wellenfrontsensor, in dem optische Wirbel die Arbeit gewöhnlicher Lichtflecke übernehmen.",
      facts: [["4", "Publikationen: Optics Express, JOSA A, SoftwareX, FiO + LS"]],
      problem: "Der Sensor arbeitet ähnlich wie ein Shack-Hartmann-Sensor: Die Form der Wellenfront wird aus den Verschiebungen vieler Punkte abgelesen. Deshalb muss das Zentrum jedes Wirbels subpixelgenau gefunden werden, trotz Aberrationen und Rauschen.",
      role: [
        "Ich habe optische Wirbel simuliert und Methoden zur subpixelgenauen Detektion ihrer Zentren entwickelt.",
        "Ich habe die Rekonstruktion der Wellenfront aus den Wirbelpositionen geschrieben.",
        "Ich habe den Aufbau automatisiert: Verstelltische, Autofokus, Strahlmodulator.",
        "Ich habe einen SLM-Treiber in MATLAB geschrieben. Darauf entstand später eine vollständige Anwendung zur Strahlformung (SoftwareX 2024).",
        "Die Daten der Arbeit FiO + LS 2023 stammen vollständig aus meinem Skript zur Simulation und Detektion."
      ],
      how: [
        "Der Strahl durchläuft ein System, das in jeder Subapertur einen optischen Wirbel erzeugt.",
        "Die Kamera nimmt das Wirbelgitter auf, und das Programm findet die Zentren.",
        "Die Verschiebungen der Zentren zeigen, wie die Wellenfront lokal geneigt ist.",
        "Aus den Neigungen wird die Form der gesamten Wellenfront rekonstruiert."
      ],
      tags: ["MATLAB", "Python", "optische Simulationen", "Subpixel-Detektion", "SLM und DMD", "Autofokus"]
    },
    clearaim: {
      title: "ClearAIM: Überwachung des Gewebe-Clearings", place: "QCI Lab, mit Teams aus der Biologie",
      lead: "Ein Werkzeug, das automatisch misst, wie ein Gewebeschnitt beim optischen Clearing transparent wird.",
      facts: [["> 95 %", "IoU der Segmentierung"], ["Hunderttausende", "automatisch ausgewertete Bilder"], ["1.", "Autor der Arbeit in Advanced Imaging"]],
      problem: "Ein geklärter Schnitt ist fast durchsichtig, daher verliert klassisches Schwellenwertverfahren seine Kontur, und das händische Umranden der Bilder aus vielstündigen Messungen ist nicht machbar.",
      role: [
        "Ich habe das gesamte Werkzeug entworfen und geschrieben, von der Segmentierung bis zum Bericht.",
        "Ich habe die Segmentierung der Schnitte mit dem Modell SAM und später SAM2 eingeführt.",
        "Ich habe die Messung von Fläche und Transparenz über die Zeit sowie Berichte ergänzt, die Gewebe, Lösungen und Schnittdicken vergleichen.",
        "2026 habe ich das Werkzeug so erweitert, dass es die gesamte mehrjährige Messdatenbank des Teams verarbeitet, mit Prüfung der Datenvollständigkeit.",
        "Ich habe eine Kollegin ohne Programmiererfahrung für die selbstständige Arbeit mit dem Werkzeug eingearbeitet."
      ],
      how: [
        "Eine Kamera nimmt den Schnitt über viele Stunden des Clearings auf.",
        "Das Segmentierungsmodell findet die Maske des Schnitts in jedem Bild.",
        "Aus der Maske werden Fläche und Transparenz berechnet.",
        "Der Bericht vergleicht die Kurven für verschiedene Gewebe, Lösungen und Dicken."
      ],
      tags: ["Python", "SAM und SAM2", "PyTorch", "OpenCV", "Segmentierung", "Zeitreihen"]
    },
    fpm: {
      title: "FPM-Align: Phasen- und Fluoreszenzbilder zusammen", place: "QCI Lab",
      lead: "Ein Werkzeug, das das Phasenbild und das Fluoreszenzbild derselben Probe automatisch übereinanderlegt.",
      problem: "Beide Bilder zeigen dieselbe Stelle, sehen aber völlig unterschiedlich aus, daher versagt ein einfacher Helligkeitsabgleich.",
      role: [
        "Ich habe das Werkzeug in MATLAB und Python geschrieben, auf Basis von KAZE-Merkmalen.",
        "Ich habe eine allgemeine Klasse entwickelt, die verschiedene Schätzer affiner Transformationen kombiniert.",
        "Ich habe den Abgleich durch dynamische Bildskalierung beschleunigt.",
        "Das Werkzeug wurde in einer Studie zu Hirnorganoiden eingesetzt. Ich bin Mitautor der Arbeit."
      ],
      how: [
        "In beiden Bildern werden Merkmalspunkte erkannt.",
        "Paare zusammengehöriger Punkte bestimmen eine affine Transformation.",
        "Das Fluoreszenzbild wird transformiert und über das Phasenbild gelegt."
      ],
      tags: ["MATLAB", "Python", "multimodale Registrierung", "KAZE-Merkmale", "affine Schätzer"]
    },
    microshift: {
      title: "Nanometergenaue Verschiebungsverfolgung in der Holographie", place: "QCI Lab, ERC-Projekt NaNoLens",
      lead: "Eine Methode, die Probenverschiebungen von einigen zehn Nanometern in Hologrammen erkennt.",
      facts: [["50 nm", "kleinster zuverlässig erkannter Schritt"], ["1.", "Autor der Arbeit in Optics Letters"]],
      problem: "Die Probe bewegt sich um viel weniger als ein Kamerapixel, und die Hologramme sind verrauscht. Eine einzelne Methode der Bildregistrierung ist entweder robust oder präzise.",
      role: [
        "Ich habe Methoden der Bildregistrierung (Phasenkorrelation, Lucas-Kanade, ECC) an Messungen mit bekannter Verschiebung verglichen.",
        "Ich habe eine hybride Methode vorgeschlagen: Phasenkorrelation für die grobe, Lucas-Kanade für die feine Schätzung.",
        "Ich habe die Messungen mit Kamera und Piezotisch durchgeführt.",
        "Ich habe die Arbeit als Erstautor verfasst."
      ],
      how: [
        "Ein Piezotisch verschiebt die Probe um einen vorgegebenen Schritt, die Kamera nimmt Hologramme auf.",
        "Die Phasenkorrelation (DFT) findet die Verschiebung grob.",
        "Der Lucas-Kanade-Algorithmus verfeinert das Ergebnis iterativ unter ein Pixel.",
        "Das Ergebnis wird mit der vorgegebenen Tischbewegung verglichen."
      ],
      tags: ["Python", "MATLAB", "Bildregistrierung", "DFT", "Lucas-Kanade", "Piezotisch"]
    },
    holloapp: {
      title: "HoLLoApp: Rekonstruktion in der linsenlosen Mikroskopie", place: "QCI Lab, Teamprojekt",
      lead: "Die offene Anwendung des Teams, die aus einem rohen Hologramm Amplitude und Phase der Probe gewinnt. Ich habe zum Code beigetragen und bin Mitautor der Arbeit.",
      how: [
        "Eine Kamera ohne Objektiv nimmt das Hologramm der Probe auf.",
        "Die Anwendung propagiert das Feld numerisch in die Probenebene.",
        "Das Ergebnis sind zwei Bilder: Amplitude und Phase."
      ],
      tags: ["holographische Rekonstruktion", "offener Quellcode"]
    },

    opto2021: {
      title: "Organisation der Konferenz OPTO 2021", place: "online",
      lead: "Eine internationale Optikkonferenz, 2021 als Online-Veranstaltung.",
      event: { type: "Konferenzorganisation" },
      role: [
        "Werbematerialien und regelmäßige Ankündigungen.",
        "Konferenzwebsite und Anmeldung der Teilnehmenden.",
        "Korrespondenz mit Teilnehmenden und Autoren."
      ]
    },
    opto2024: {
      title: "Vortrag auf der OPTO 2024", place: "Prag",
      lead: "Ein Simulationsergebnis: Die Position eines optischen Wirbels lässt sich präziser und rauschrobuster bestimmen als die Position eines Gaußstrahls.",
      event: { type: "Vortrag", name: "OPTO 2024", date: "22.–26. Juli 2024", title: "Gaussian and Laguerre-Gaussian Localization Precision under Noise" }
    },
    summer2024: {
      title: "Warsaw Summer School on Advanced Optical Imaging", place: "Warschau",
      lead: "Eine Sommerschule zu fortgeschrittener optischer Bildgebung. Ich habe dort einen Wellenfrontsensor mit strukturiertem Licht vorgestellt und das QCI Lab kennengelernt, zu dem ich einen Monat später gewechselt bin.",
      event: { type: "Sommerschule und Präsentation", name: "Warsaw Summer School on Advanced Optical Imaging", date: "3.–5. September 2024", title: "Spatial Light Modulator-based Wavefront Sensor with Structured Light" }
    },
    munich2025: {
      title: "Vortrag auf der SPIE Optical Metrology", place: "München",
      lead: "Ich habe ClearAIM vorgestellt: die automatische Messung von Transparenz und Fläche eines Gewebeschnitts während des Clearings. Die Reise wurde vom Programm Exzellenzinitiative (IDUB) der TU Warschau mitfinanziert.",
      event: { type: "Vortrag", name: "SPIE Optical Metrology 2025", date: "23.–26. Juni 2025", title: "Dynamic quantitative monitoring of tissue optical clearing" }
    },
    pko2025: {
      title: "Poster auf der Polnischen Optikkonferenz", place: "Rzeszów",
      lead: "Ein Poster zu ClearAIM: Analyse des Gewebe-Clearings mit dem Segmentierungsmodell SAM.",
      event: { type: "Poster", name: "Polska Konferencja Optyczna 2025 (Polnische Optikkonferenz)", date: "30. Juni – 3. Juli 2025" }
    },
    stypendium: {
      title: "Stipendium Plus (Stypendium Plus)", place: "Exzellenzinitiative (IDUB), TU Warschau",
      lead: "Ein Stipendium für Promovierende aus dem Programm „Exzellenzinitiative – Forschungsuniversität“, vergeben für Forschungsergebnisse.",
      facts: [["2×", "verliehen: 2025 und 2026"], ["höchste", "Stufe des Forschungskriteriums 2026"]],
      event: { type: "Auszeichnung" }
    },
    reviews: {
      title: "Gutachten für Fachzeitschriften", place: "u. a. JOSA A und Optics Letters",
      lead: "Ich begutachte Manuskripte für Optikzeitschriften. Themen: Verschiebungsmessung im Nanometerbereich, quantitative Phasenbildgebung, ptychographische Mikroskopie. Das Gutachten für JOSA A entstand auf direkte Einladung des Herausgebers.",
      facts: [["4", "Gutachten (Stand August 2026)"]],
      event: { type: "Dienst an der Fachgemeinschaft" }
    },
    cpsoc2026: {
      title: "Poster auf der CPSOC 2026", place: "Pec pod Sněžkou",
      lead: "Ein Poster zur hybriden Methode der Verschiebungsverfolgung in der Holographie, derselben, die in der Arbeit in Optics Letters beschrieben ist.",
      event: { type: "Poster P-06", name: "24th Czech-Polish-Slovak Optical Conference on Wave and Quantum Aspects of Contemporary Optics", date: "14.–18. September 2026", title: "Hybrid Spectral-Spatial Domain Registration for Nanometric Tracking in Digital In-Line Holographic Microscopy" }
    }
  }
};
