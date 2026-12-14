(window.LANGS = window.LANGS || {}).fr = {
  code: "fr",
  native: "Français",
  ui: {
    docTitle: "Kamil Kalinowski : vision par ordinateur et microscopie optique",
    metaDesc: "Expérience, compétences, publications et projets. Vision par ordinateur et microscopie optique, École polytechnique de Varsovie.",
    langLabel: "Langue de la page",
    name: "Kamil Kalinowski",
    role: "Vision par ordinateur et microscopie optique, doctorant à l’École polytechnique de Varsovie",
    summary: "Matériel, logiciel et tout ce qu’il y a entre les deux. Je fais en sorte que cela fonctionne plus vite, mieux et automatiquement. Je parcours tout le chemin : de l’idée et du montage sur la table optique, en passant par le logiciel et les algorithmes, jusqu’à l’analyse des résultats. Là où les méthodes classiques échouent, je fais appel à l’apprentissage automatique.",
    navLabel: "Sections de la page",
    navWork: "Publications",
    navTimeline: "Chronologie",
    skillsTitle: "Compétences",
    motionStop: "Arrêter les animations",
    motionStart: "Lancer les animations",
    experienceTitle: "Expérience",
    firstAuthor: "1er auteur",
    languagesTitle: "Langues",
    educationTitle: "Formation",
    coursesTitle: "Écoles et cours",
    overviewTitle: "Publications",
    overviewHint: "L’image mène au travail sur la chronologie, le nom de la revue à la publication.",
    pubsJournals: "articles dans des revues scientifiques",
    pubsConf: "communications de conférence",
    pubsLegend: "premier auteur",
    confTitle: "Conférences",
    credits: "Sources des images",
    illustration: "Illustration indicative.",
    source: "source",
    license: "licence",
    timelineTitle: "Chronologie",
    timelineHint: "Faites glisser la chronologie sur le côté pour voir les années précédentes. Cliquez sur une entrée pour les détails.",
    earlier: "plus tôt",
    later: "plus tard",
    today: "aujourd’hui",
    about: "env.",
    nYears: (n) => `${n} ${n === 1 ? "an" : "ans"}`,
    nMonths: (n) => `${n} mois`,
    itemSkills: "Compétences mises en pratique",
    links: "Liens",
    photoAlt: "Kamil Kalinowski",
    posterAlt: "Devant le poster sur le suivi nanométrique des déplacements",
    months: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."]
  },
card: {
    problem: "Problème",
    role: { project: "Ma contribution", work: "Missions", outreach: "Mes tâches" },
    how: "Comment ça marche",
    tags: { project: "Méthodes et outils", work: "Technologies" },
    thesis: "Mémoire", supervisor: "directeur", title: "Titre",
    learned: "Ce que j’ai appris",
    related: { project: "Entrées liées", work: "Projets de cette période", study: "Entrées liées", outreach: "Entrées liées" },
    quote: (s) => `« ${s} »`
  },
  languages: [["polonais", "langue maternelle"], ["anglais", "C1"]],
  skills: {
    code: ["Code", "Python, MATLAB, C++, SQL, GPU, Git, Linux, Docker"],
    images: ["Vision par ordinateur", "Machine Learning, analyse d’images, TensorFlow, OpenCV, scikit-image, SAM, segmentation, recalage, suivi"],
    optics: ["Optique", "holographie numérique, imagerie de phase, vortex optiques, montage de bancs optiques"],
    hardware: ["Matériel", "caméras, platines piézoélectriques, modulateurs SLM et DMD"]
  },
  tiles: {
    microshift: ["Micro-déplacements en holographie", "suivi de pas à partir de 50 nm", "données de la publication dans Optics Letters"],
    clearaim: ["ClearAIM", "mesure de la clarification des tissus"],
    vortex: ["Vortex optiques", "capteur de front d’onde"],
    holloapp: ["HoLLoApp", "reconstruction d’hologrammes"],
    fpm: ["FPM-Align", "phase et fluorescence réunies"],
    cornea: ["Cornée", "franges de biréfringence", "à titre indicatif : photo d’une autre étude"],
    fundus: ["Vaisseaux du fond d’œil"],
    aorta: ["Échographie de l’aorte"]
  },
  pubTopics: {
    ol2026: "micro-déplacements", jpp2026: "HoLLoApp", jstqe2026: "organoïdes", oe2026: "capteur à vortex",
    ai2025: "ClearAIM", spie2025a: "ClearAIM", spie2025b: "HoLLoApp", josaa2025: "vortex et aberrations",
    softx2024: "mise en forme de faisceau", fio2023: "vortex et aberrations", spie2022: "préformes", opo2021: "cornée"
  },
  axis: {
    qci: "Chercheur, QCI Lab", pwr2: "Software Engineer, vortex", feyenally: "Programmeur, FEYENALLY", pwr1: "Software Engineer, préformes",
    phd: "École doctorale", msc: "Master", bsc: "Études d’ingénieur", spie: "Club étudiant SPIE",
    clearaim: "ClearAIM", microshift: "Micro-déplacements", holloapp: "HoLLoApp", fpm: "FPM-Align",
    vortex: "Vortex optiques", doctors: "Logiciel pour ophtalmologues", cornea: "Biréfringence cornéenne", preforms: "Banc pour préformes",
    stypendium: "Bourse Plus", cpsoc2026: "Poster, CPSOC", reviews: "Expertises", pko2025: "Poster, PKO", munich2025: "SPIE, Munich",
    summer2024: "École d’été", opto2024: "OPTO, Prague", opto2021: "Organisation OPTO"
  },
  experience: [
    { item: "qci", when: "10/2024 – auj.", title: "Chercheur", field: "QCI Lab, École polytechnique de Varsovie", detail: "Reconstruction, recalage et analyse d’images de microscopie." },
    { item: "pwr2", when: "06/2023 – 03/2025", title: "Software Engineer", field: "École polytechnique de Wrocław", detail: "Automatisation d’expériences sur les vortex optiques." },
    { item: "feyenally", when: "10/2021 – 10/2023", title: "Programmeur", field: "FEYENALLY, Wrocław", detail: "Vision par ordinateur et apprentissage automatique." },
    { item: "pwr1", when: "06/2020 – 01/2022", title: "Software Engineer", field: "École polytechnique de Wrocław", detail: "Logiciel d’un banc de mesure de préformes de fibres optiques." }
  ],
  education: [
    { item: "phd", when: "depuis 2025", title: "École doctorale de l’École polytechnique de Varsovie", field: "Faculté de mécatronique.", detail: "Sujet : dépasser la limite de résolution imposée par la taille du pixel en microscopie holographique sans lentille. Directeur de thèse : Pr Maciej Trusiak, DSc." },
    { item: "msc", when: "2021–2022", title: "Master, École polytechnique de Wrocław", field: "Optique, ingénierie optique et photonique.", detail: "Mémoire : « Étude des paramètres géométriques de préformes de fibres optiques ». Directeur : Pr Wacław Urbańczyk." },
    { item: "bsc", when: "2017–2021", title: "Études d’ingénieur, École polytechnique de Wrocław", field: "Physique technique, spécialité nano-ingénierie.", detail: "Mémoire sur un banc d’examen de préformes de fibres optiques. Directeur : Pr Wacław Urbańczyk." }
  ],
  courses: [
    "Warsaw Summer School on Advanced Optical Imaging (2024)",
    "École doctorale : Fundamentals of Computer Vision, The Scientist’s Toolbox, Présentations efficaces, Pose de la voix, Logique pratique, Bases de la pédagogie universitaire"
  ],
  viz: {
    time: "temps →",
    microHolo: "hologramme d’une particule", microGrid: "zoom : pixels de la caméra", microMove: "la particule se déplace",
    microStage: "pas de la platine piézo",
    microCoarse: "DFT : précision au pixel", microFine: "Lucas-Kanade : sous le pixel",
    clearSeg: "segmentation de l’échantillon", clearTrans: "transparence", clearArea: "surface",
    vortexSpots: "déplacements des centres de vortex", vortexWave: "front d’onde reconstruit",
    preLaser: "laser", preLiquid: "préforme dans un liquide d’immersion", preCamera: "caméra", preShape: "forme des couches", preIndex: "indice de réfraction n(r)",
    preCaption: "Rotation de la préforme : forme et indice de réfraction sous des angles successifs",
    fpmPhase: "image de phase", fpmFluor: "image de fluorescence", fpmBoth: "les deux images superposées",
    holloSensor: "caméra", holloSample: "échantillon", holloPlane: "propagation", holloRaw: "hologramme sans lentille", holloDone: "image reconstruite",
    corneaEye: "motif de biréfringence", corneaCenter: "recherche du centre de l’œil", corneaUnwrap: "déroulement en rectangle", corneaTrack: "suivi d’une frange",
    aortaThickness: "épaisseur du vaisseau", aortaWidth: "épaisseur au cours du temps", aortaWalls: "suivi automatique des parois aortiques et mesure d’épaisseur en échographie",
    microHoloReal: "hologramme réel, déplacement simulé",
    real: {
      microScan: "la platine piézo déplace l’échantillon, les deux algorithmes suivent la particule",
      microLost: "Lucas-Kanade seul perd la particule lors d’un grand déplacement",
      microKept: "l’hybride DFT + Lucas-Kanade suit jusqu’au bout",
      clear0: "coupe de cerveau au début de la clarification, contour issu de la segmentation",
      clearRun: "images de la mesure : en 72 heures la coupe s’éclaircit et grandit",
      clear71: "après 72 heures",
      clearBack: "depuis le début",
      vortexDetect: "détection des centres de vortex",
      vortexBad: "faisceau avec une aberration introduite",
      vortexFixed: "après correction à l’aide du capteur à vortex",
      holloApp: "l’application HoLLoApp",
      holloRaw: "hologramme brut de la caméra",
      holloAmp: "reconstruction : amplitude",
      holloPhase: "reconstruction : phase",
      fpmOver: "image de phase d’une coupe d’organoïde cérébral",
      fpmPhase: "zoom sur l’image de phase",
      fpmAlign: "alignement de l’image de fluorescence",
      fpmBoth: "superposition : noyaux, neurones, astrocytes",
      cornea2: "recherche du centre de l’œil",
      cornea3: "anneau autour du centre déroulé en rectangle",
      cornea4: "signal des franges extrait, suivi de deux lignes",
      cornea5: "franges reportées sur l’œil",
      dno1: "photographie du fond d’œil",
      dno2: "un filtre hessien renforce les structures tubulaires",
      dno3: "vaisseaux extraits et leurs axes",
      dno4: "bifurcations vasculaires détectées"
    },
    il: {
      pixelsLow: "pixels de la caméra", pixelsHigh: "grille plus fine",
      holo: "hologramme", phone: "photo d’un œil prise au smartphone",
      control: "une seule cadence pour caméra, platine et éclairage", ledMatrix: "matrice LED", stage: "platine", camera: "caméra",
      tracking: "suivi de particules : calculs déportés sur GPU", stipple: "pointillage d’image par diagrammes de Voronoï"
    },
    credit: {
      holo: "Hologramme : Górski et al., J. Phys. Photonics 2026, CC BY 4.0",
      microshift: "Hologramme issu d’une mesure du QCI Lab. Données du graphique : Kalinowski et al., Optics Letters 2026, fig. 5",
      clearaim: "Images et courbes d’une mesure du QCI Lab. Méthode : Kalinowski et al., Advanced Imaging 2025",
      vortex: "Łukowicz et al., Optics Express 2026, extraits de figures, animation indicative",
      fpm: "Krysa et al., IEEE JSTQE 2026, © IEEE, extraits de figures, animation indicative",
      holloapp: "Górski et al., J. Phys. Photonics 2026, CC BY 4.0, extraits de figures, animés",
      cornea: "Photo : Mastropasqua et al., PLOS ONE 2017, CC BY 4.0 ; analyse indicative",
      fundus: "Photo : Mikael Häggström, Wikimedia Commons, CC0 ; analyse indicative"
    }
  },
  cards: {
    kStypendium: { title: "Bourse Plus", sub: "Initiative d’excellence, Polytechnique de Varsovie", chips: ["2025", "2026 : plus haut niveau recherche"] }
  },
  lanes: { study: "Études", work: "Travail", project: "Projets", outreach: "Interventions et distinctions" },
  items: {
    bsc: {
      title: "Études d’ingénieur, physique technique", place: "École polytechnique de Wrocław, Faculté des problèmes fondamentaux de la technique",
      lead: "Sept semestres de physique technique, spécialité nano-ingénierie : des mathématiques et de la physique générale à la physique du solide et des nanostructures, puis à l’optique, la photonique et la programmation.",
      thesis: { about: "Un montage pour l’étude de préformes de fibres optiques.", supervisor: "Pr Wacław Urbańczyk" },
      learned: [
        "Des bases en mathématiques et en physique : de la mécanique et de l’électrodynamique à la mécanique quantique et à la physique du solide.",
        "Optique physique, fibres optiques, spectroscopie, sources et détecteurs de lumière. Les cours d’optique physique et de fibres optiques étaient donnés par le Pr Urbańczyk, plus tard directeur de mes mémoires.",
        "Programmation procédurale et orientée objet, méthodes numériques, MATLAB, et LabVIEW pour piloter des expériences.",
        "Travail en laboratoire : physique, électronique, semi-conducteurs, fibres optiques, ainsi qu’un stage en entreprise."
      ],
      program: {
        title: "Programme",
        groups: [
          ["Mathématiques", "algèbre, analyse, probabilités, méthodes mathématiques de la physique"],
          ["Physique", "physique générale (trois semestres), mécanique analytique et électrodynamique, physique statistique et thermodynamique, physique et mécanique quantiques, deux semestres de travaux pratiques de physique"],
          ["Solide et nanostructures", "physique du solide (dynamique du réseau, semi-conducteurs, magnéto-optique, matériaux magnétiques), physique des nanostructures et des diélectriques, structures de basse dimension, structures épitaxiales de dimension zéro, nanostructures colloïdales, spintronique, matériaux 2D, caractérisation et conception de matériaux semi-conducteurs, cristallographie et diffraction des rayons X"],
          ["Optique et photonique", "optique physique, fibres optiques et structures photoniques, optique du solide, spectroscopie, optoélectronique, sources et détecteurs, technologies opto- et microélectroniques"],
          ["Programmation et calcul", "introduction à la programmation, programmation procédurale et orientée objet, méthodes de calcul en physique, MATLAB, LabVIEW (expériences assistées par ordinateur), analyse de données dans Origin"],
          ["Ingénierie et autres", "électronique, dessin technique, chimie générale et physique, stage en entreprise, anglais B2.2, espagnol A1"]
        ]
      }
    },
    msc: {
      title: "Master, optique", place: "École polytechnique de Wrocław, spécialité ingénierie optique et photonique",
      lead: "Trois semestres d’optique appliquée. Dans mon mémoire de master, j’ai mené à terme le sujet commencé en cycle ingénieur : le montage d’étude des préformes est devenu une mesure automatique de leur géométrie.",
      facts: [["3", "semestres, diplôme de master ingénieur"], ["4,5", "note finale, sur une échelle jusqu’à 5,5"]],
      thesis: {
        title: "Étude des paramètres géométriques des préformes de fibres optiques",
        about: "Un montage avec laser, caméra, cuve de liquide d’immersion et trois platines, un algorithme de détection de la mise au point et d’analyse des figures formées derrière la préforme, une mesure répétée sous de nombreux angles et ma propre interface pour piloter l’ensemble.",
        supervisor: "Pr Wacław Urbańczyk"
      },
      program: {
        title: "Programme de la spécialité",
        groups: [
          ["Imagerie et traitement d’images", "théorie de la formation des images optiques, traitement numérique des images, traitement optique de l’information, systèmes de vision en temps réel"],
          ["Lasers, fibres, photonique", "lasers et spectroscopie laser, éléments des systèmes photoniques, systèmes de télécommunication optique, effets non linéaires dans les fibres optiques, optique non linéaire, introduction à l’optique quantique, modulateurs de lumière"],
          ["Matériaux et technologies", "matériaux optoélectroniques et photoniques, microtechnologies optiques, propriétés optiques des nanostructures"],
          ["Méthodes numériques et matériel", "méthodes numériques en optique, méthodes numériques en physique, microprocesseurs, LabVIEW"]
        ],
        note: "D’après le programme de la spécialité publié par la faculté."
      }
    },
    phd: {
      title: "École doctorale", place: "École polytechnique de Varsovie, Faculté de mécatronique",
      lead: "Un doctorat sur le dépassement de la limite de résolution que la taille du pixel de la caméra impose en microscopie holographique sans lentille.",
      thesis: {
        about: "Trois piliers : multiplexage de l’information holographique, estimation précise des décalages sous-pixel et reconstruction du champ optique. La thèse s’inscrit dans le projet ERC NaNoLens. Discipline : automatique, électronique, électrotechnique et technologies spatiales.",
        supervisor: "Pr Maciej Trusiak"
      },
      program: {
        title: "Cours validés",
        groups: [
          ["Méthodes du chercheur", "Practical logic; Managing information and knowledge: the Scientist’s toolbox; Effective presentations in science, teaching and business; Legal and ethical aspects of research"],
          ["Enseignement", "Méthodologie de l’enseignement supérieur"],
          ["Analyse de données et modélisation", "Bayesian data analysis; Modeling of social behavior"],
          ["Philosophie des sciences", "Introduction to the Philosophy of Quantum Mechanics; The illusion of knowledge and the limits of cognition"]
        ]
      }
    },
    spie: {
      title: "Club étudiant SPIE", place: "École polytechnique de Wrocław",
      lead: "Un club scientifique étudiant d’optique et de photonique. J’en ai été membre actif pendant mes études, à peu près à partir de la fin du cycle ingénieur."
    },

    pwr1: {
      title: "Ingénieur logiciel", place: "École polytechnique de Wrocław, groupe du Pr Wacław Urbańczyk",
      lead: "Poste dans un projet financé par le NCBR, qui a donné naissance à un banc de mesure des préformes de fibres optiques. Mon premier emploi et le premier projet que j’ai mené de l’idée à l’instrument en état de marche.",
      role: [
        "Logiciel pilotant tout le montage : laser, caméra, platines linéaires et rotative.",
        "Balayage automatique avec autofocus et traitement d’images.",
        "Enregistrement et présentation des données dans une interface écrite de zéro."
      ],
      tags: ["pilotage d’instruments", "autofocus", "traitement d’images", "interface utilisateur"]
    },
    feyenally: {
      title: "Programmeur", place: "FEYENALLY, Wrocław",
      lead: "L’entreprise développe des outils mobiles permettant de vérifier soi-même ses défauts de réfraction avec un smartphone, à partir de photos de l’œil.",
      role: [
        "Vision par ordinateur et apprentissage automatique.",
        "Démonstrations du produit lors de conférences.",
        "Présentation des résultats à des personnes extérieures à l’équipe."
      ],
      tags: ["vision par ordinateur", "apprentissage automatique"]
    },
    pwr2: {
      title: "Ingénieur logiciel", place: "École polytechnique de Wrocław, Singular Optics Group",
      lead: "Programmation et automatisation d’expériences avec des vortex optiques dans le groupe du Dr Mateusz Szatkowski, dans un projet financé par le NCN.",
      facts: [["4", "publications du groupe avec ma contribution"], ["11", "dépôts de code"]],
      role: [
        "Méthodes de détection des centres de vortex optiques et tests de leur précision.",
        "Pilotage de platines de translation (dont mon propre pilote pour une platine Thorlabs) et de modulateurs SLM et DMD.",
        "Simulations, notamment du bruit des caméras CCD.",
        "Autofocus et automatisation des mesures sur le montage."
      ],
      tags: ["MATLAB", "Python", "SLM et DMD", "platines Thorlabs", "simulations optiques"]
    },
    qci: {
      title: "Chercheur au QCI Lab", place: "École polytechnique de Varsovie",
      lead: "Algorithmes de reconstruction, de recalage et d’analyse d’images de microscopie dans le groupe du Pr Maciej Trusiak.",
      facts: [["4", "articles de revue"], ["3", "projets financés"]],
      role: [
        "Mes propres méthodes et outils, de l’idée à la publication.",
        "Analyse de données pour des équipes de biologie et de médecine.",
        "Logiciels d’instruments : caméras industrielles, platines piézoélectriques et platines de translation, avec une interface commune en Python et MATLAB.",
        "Projets : ERC NaNoLens (depuis 2025), LIDER µHOLLO (depuis 2026) et INTENCITY (depuis 2026)."
      ],
      tags: ["Python", "MATLAB", "PyTorch", "reconstruction holographique", "recalage d’images", "GPU"]
    },
    preforms: {
      title: "Banc de mesure pour préformes de fibres optiques", place: "École polytechnique de Wrocław, Pr Wacław Urbańczyk, financement NCBR",
      lead: "Un montage qui mesure automatiquement la géométrie et la répartition des contraintes dans les préformes, les barreaux de verre à partir desquels on étire les fibres optiques.",
      facts: [["2", "mémoires : ingénieur et master"], ["1er", "auteur de l’article Proc. SPIE"]],
      problem: "Les préformes à plusieurs gaines et à profil d’indice elliptique doivent être mesurées avant d’être étirées en fibre. La mesure doit être automatique et répétable.",
      role: [
        "J’étais responsable de l’ensemble du projet : de l’assemblage du montage au logiciel, jusqu’à l’acquisition et l’analyse des données.",
        "J’ai assemblé le montage : laser, caméra, objectif, cuve de liquide d’immersion, deux platines linéaires et une platine rotative.",
        "J’ai développé un algorithme de détection de la mise au point et d’analyse des figures formées après le passage du faisceau dans la préforme.",
        "J’ai écrit de zéro le programme qui pilote le montage, enregistre les données et les affiche."
      ],
      how: [
        "La préforme est plongée dans un liquide d’indice adapté et éclairée par un laser.",
        "La caméra enregistre la figure formée derrière la préforme et l’autofocus fait la mise au point.",
        "Une platine fait tourner la préforme et la mesure est répétée sous de nombreux angles.",
        "La série de mesures donne le profil de la préforme dans des sections successives."
      ],
      tags: ["construction de montages optiques", "autofocus", "analyse de figures", "pilotage de platines", "interface utilisateur"]
    },
    cornea: {
      title: "Biréfringence de la cornée", place: "École polytechnique de Wrocław, avec le Visual Optics Group",
      lead: "Un programme d’analyse de photos de l’œil montrant la figure colorée de biréfringence de la cornée.",
      problem: "L’étude comparait les figures de biréfringence de la cornée chez les enfants et les adultes. Pour comparer de nombreuses photos, le tracé des franges colorées doit être déterminé automatiquement et toujours de la même manière.",
      role: [
        "J’ai écrit un programme qui trouve le centre de l’œil et déroule l’iris en rectangle.",
        "Le programme suit les franges colorées et détermine les bords de la figure.",
        "Je suis coauteur de l’article dans Ophthalmic and Physiological Optics."
      ],
      tags: ["traitement d’images", "suivi de structures", "analyse géométrique de figures"]
    },
    doctors: {
      title: "Logiciels pour ophtalmologues", place: "en collaboration avec une ophtalmologue",
      lead: "Deux outils d’analyse d’images médicales, réalisés pendant mes études en dehors de tout projet financé.",
      role: [
        "Images OCT : détection des vaisseaux et de leurs bifurcations, pour repérer plus facilement des anomalies typiques, entre autres, du diabète.",
        "Enregistrements échographiques de l’aorte : détection des parois du vaisseau, suivi sur tout l’enregistrement et mesure des variations d’épaisseur."
      ],
      how: [
        "Un filtre hessien renforce les structures tubulaires d’un rayon donné.",
        "Le résultat donne les lignes centrales des vaisseaux et leurs points de bifurcation.",
        "Dans l’enregistrement échographique, les parois du vaisseau sont appariées et suivies image par image."
      ],
      tags: ["filtres hessiens", "détection de contours", "suivi dans une vidéo"]
    },
    vortex: {
      title: "Vortex optiques : simulation, détection et automatisation", place: "Singular Optics Group, Dr Mateusz Szatkowski, financement NCN",
      lead: "Un capteur de front d’onde dans lequel des vortex optiques font le travail des taches lumineuses ordinaires.",
      facts: [["4", "publications : Optics Express, JOSA A, SoftwareX, FiO + LS"]],
      problem: "Le capteur fonctionne à la manière d’un capteur de Shack-Hartmann : la forme du front d’onde se lit dans les déplacements de nombreux points. Il faut donc trouver le centre de chaque vortex avec une précision sous-pixel, malgré les aberrations et le bruit.",
      role: [
        "J’ai simulé des vortex optiques et développé des méthodes de détection sous-pixel de leurs centres.",
        "J’ai écrit la reconstruction du front d’onde à partir des positions des vortex.",
        "J’ai automatisé le montage : platines de translation, autofocus, modulateur de faisceau.",
        "J’ai écrit un pilote de SLM en MATLAB. Une application complète de mise en forme de faisceaux a ensuite été bâtie dessus (SoftwareX 2024).",
        "Les données de l’article FiO + LS 2023 proviennent entièrement de mon script de simulation et de détection."
      ],
      how: [
        "Le faisceau traverse un système qui forme un vortex optique dans chaque sous-pupille.",
        "La caméra enregistre la grille de vortex et le programme trouve leurs centres.",
        "Les déplacements des centres indiquent l’inclinaison locale du front d’onde.",
        "La forme de tout le front d’onde est reconstruite à partir des inclinaisons."
      ],
      tags: ["MATLAB", "Python", "simulations optiques", "détection sous-pixel", "SLM et DMD", "autofocus"]
    },
    clearaim: {
      title: "ClearAIM : suivi de la clarification des tissus", place: "QCI Lab, avec des équipes de biologistes",
      lead: "Un outil qui mesure automatiquement comment une coupe de tissu devient transparente pendant la clarification optique.",
      facts: [["> 95 %", "IoU de la segmentation"], ["des centaines de milliers", "d’images analysées automatiquement"], ["1er", "auteur de l’article dans Advanced Imaging"]],
      problem: "Une coupe clarifiée est presque transparente : le seuillage classique perd son contour, et détourer à la main les images de mesures de plusieurs heures est irréalisable.",
      role: [
        "J’ai conçu et écrit tout l’outil, de la segmentation au rapport.",
        "J’ai mis en place la segmentation des coupes avec le modèle SAM, puis SAM2.",
        "J’ai ajouté la mesure de la surface et de la transparence au cours du temps, ainsi que des rapports comparant tissus, solutions et épaisseurs de coupe.",
        "En 2026, j’ai étendu l’outil pour traiter toute la base de mesures pluriannuelle de l’équipe, avec contrôle de la complétude des données.",
        "J’ai formé une collègue sans expérience en programmation à utiliser l’outil en autonomie."
      ],
      how: [
        "Une caméra enregistre la coupe pendant de nombreuses heures de clarification.",
        "Le modèle de segmentation trouve le masque de la coupe dans chaque image.",
        "La surface et la transparence sont calculées à partir du masque.",
        "Le rapport compare les courbes pour différents tissus, solutions et épaisseurs."
      ],
      tags: ["Python", "SAM et SAM2", "PyTorch", "OpenCV", "segmentation", "séries temporelles"]
    },
    fpm: {
      title: "FPM-Align : images de phase et de fluorescence réunies", place: "QCI Lab",
      lead: "Un outil qui superpose automatiquement l’image de phase et l’image de fluorescence d’un même échantillon.",
      problem: "Les deux images montrent le même endroit mais ont un aspect totalement différent, si bien qu’un simple appariement des intensités échoue.",
      role: [
        "J’ai écrit l’outil en MATLAB et Python, en m’appuyant sur les points caractéristiques KAZE.",
        "J’ai développé une classe générale qui combine différents estimateurs de transformation affine.",
        "J’ai accéléré l’appariement grâce à une mise à l’échelle dynamique des images.",
        "L’outil a servi dans une étude sur des organoïdes cérébraux. Je suis coauteur de l’article."
      ],
      how: [
        "Des points caractéristiques sont détectés dans les deux images.",
        "Les paires de points correspondants déterminent une transformation affine.",
        "L’image de fluorescence est transformée et superposée à l’image de phase."
      ],
      tags: ["MATLAB", "Python", "recalage multimodal", "points KAZE", "estimateurs affines"]
    },
    microshift: {
      title: "Suivi nanométrique des déplacements en holographie", place: "QCI Lab, projet ERC NaNoLens",
      lead: "Une méthode qui détecte dans des hologrammes des déplacements d’échantillon de quelques dizaines de nanomètres.",
      facts: [["50 nm", "plus petit pas détecté de façon fiable"], ["1er", "auteur de l’article dans Optics Letters"]],
      problem: "L’échantillon se déplace de bien moins qu’un pixel de caméra et les hologrammes sont bruités. Une seule méthode de recalage d’images est soit robuste, soit précise.",
      role: [
        "J’ai comparé des méthodes de recalage d’images (corrélation de phase, Lucas-Kanade, ECC) sur des mesures à déplacement connu.",
        "J’ai proposé une méthode hybride : la corrélation de phase pour l’estimation grossière, Lucas-Kanade pour l’estimation fine.",
        "J’ai réalisé les mesures avec une caméra et une platine piézoélectrique.",
        "J’ai rédigé l’article en tant que premier auteur."
      ],
      how: [
        "Une platine piézoélectrique déplace l’échantillon d’un pas donné et la caméra enregistre des hologrammes.",
        "La corrélation de phase (DFT) trouve le décalage de façon grossière.",
        "L’algorithme de Lucas-Kanade affine le résultat par itérations, en dessous du pixel.",
        "Le résultat est comparé au déplacement commandé de la platine."
      ],
      tags: ["Python", "MATLAB", "recalage d’images", "DFT", "Lucas-Kanade", "platine piézoélectrique"]
    },
    holloapp: {
      title: "HoLLoApp : reconstruction en microscopie sans lentille", place: "QCI Lab, projet d’équipe",
      lead: "L’application ouverte de l’équipe, qui retrouve l’amplitude et la phase d’un échantillon à partir d’un hologramme brut. J’ai contribué à son code et je suis coauteur de l’article.",
      how: [
        "Une caméra sans objectif enregistre l’hologramme de l’échantillon.",
        "L’application propage numériquement le champ jusqu’au plan de l’échantillon.",
        "Le résultat se compose de deux images : amplitude et phase."
      ],
      tags: ["reconstruction holographique", "code ouvert"]
    },

    opto2021: {
      title: "Organisation de la conférence OPTO 2021", place: "en ligne",
      lead: "Une conférence internationale d’optique, tenue à distance en 2021.",
      event: { type: "Organisation de conférence" },
      role: [
        "Supports de promotion et annonces régulières.",
        "Site de la conférence et inscription des participants.",
        "Correspondance avec les participants et les auteurs."
      ]
    },
    opto2024: {
      title: "Présentation à OPTO 2024", place: "Prague",
      lead: "Un résultat de simulation : la position d’un vortex optique se détermine plus précisément, et de façon plus robuste au bruit, que celle d’un faisceau gaussien.",
      event: { type: "Présentation orale", name: "OPTO 2024", date: "22–26 juillet 2024", title: "Gaussian and Laguerre-Gaussian Localization Precision under Noise" }
    },
    summer2024: {
      title: "Warsaw Summer School on Advanced Optical Imaging", place: "Varsovie",
      lead: "Une école d’été sur l’imagerie optique avancée. J’y ai présenté un capteur de front d’onde à lumière structurée et découvert le QCI Lab, que j’ai rejoint un mois plus tard.",
      event: { type: "École d’été et présentation", name: "Warsaw Summer School on Advanced Optical Imaging", date: "3–5 septembre 2024", title: "Spatial Light Modulator-based Wavefront Sensor with Structured Light" }
    },
    munich2025: {
      title: "Présentation à SPIE Optical Metrology", place: "Munich",
      lead: "J’ai présenté ClearAIM : la mesure automatique de la transparence et de la surface d’une coupe de tissu pendant la clarification. Le déplacement a été cofinancé par le programme Initiative d’excellence (IDUB) de l’École polytechnique de Varsovie.",
      event: { type: "Présentation orale", name: "SPIE Optical Metrology 2025", date: "23–26 juin 2025", title: "Dynamic quantitative monitoring of tissue optical clearing" }
    },
    pko2025: {
      title: "Poster à la Conférence polonaise d’optique", place: "Rzeszów",
      lead: "Un poster sur ClearAIM : analyse de la clarification des tissus avec le modèle de segmentation SAM.",
      event: { type: "Poster", name: "Polska Konferencja Optyczna 2025 (Conférence polonaise d’optique)", date: "30 juin – 3 juillet 2025" }
    },
    stypendium: {
      title: "Bourse Plus (Stypendium Plus)", place: "Initiative d’excellence (IDUB), École polytechnique de Varsovie",
      lead: "Une bourse pour doctorants du programme « Initiative d’excellence – Université de recherche », attribuée pour les résultats scientifiques.",
      facts: [["2×", "attribuée : 2025 et 2026"], ["le plus élevé", "palier du critère scientifique en 2026"]],
      event: { type: "Distinction" }
    },
    reviews: {
      title: "Évaluation d’articles pour des revues", place: "dont JOSA A et Optics Letters",
      lead: "J’évalue des manuscrits pour des revues d’optique. Thèmes : mesure de déplacements à l’échelle nanométrique, imagerie de phase quantitative, microscopie ptychographique. J’ai rédigé l’évaluation pour JOSA A à l’invitation directe de l’éditeur.",
      facts: [["4", "évaluations (août 2026)"]],
      event: { type: "Service à la communauté scientifique" }
    },
    cpsoc2026: {
      title: "Poster à CPSOC 2026", place: "Pec pod Sněžkou",
      lead: "Un poster sur la méthode hybride de suivi des déplacements en holographie, celle décrite dans l’article d’Optics Letters.",
      event: { type: "Poster P-06", name: "24th Czech-Polish-Slovak Optical Conference on Wave and Quantum Aspects of Contemporary Optics", date: "14–18 septembre 2026", title: "Hybrid Spectral-Spatial Domain Registration for Nanometric Tracking in Digital In-Line Holographic Microscopy" }
    }
  }
};
