/* Dane niezależne od języka. Teksty: lang/<kod>.js (po id).
   from/to: "RRRR-MM"; to:null = trwa. approx = daty przybliżone.
   yearOnly = w panelu sam rok.
   vis = animacje pokazywane w panelu (viz.js, ilustracje.js); photo = zdjęcie zamiast animacji.
   lanes = grupy na osi czasu, w tej kolejności. */
window.DATA = {
  lanes: ["work", "study", "project", "outreach"],

  items: [
    { id: "bsc", lane: "study", from: "2017-10", to: "2021-02", approx: true, vis: ["kStudia"] },
    { id: "msc", lane: "study", from: "2021-02", to: "2022-09", approx: true, vis: ["kMagister"] },
    { id: "phd", lane: "study", from: "2025-02", to: null, vis: ["pixels"] },
    { id: "spie", lane: "study", from: "2020-06", to: "2022-09", approx: true, vis: ["kSpie"] },

    { id: "pwr1", lane: "work", from: "2020-06", to: "2022-01", vis: ["preforms"] },
    { id: "feyenally", lane: "work", from: "2021-10", to: "2023-10", vis: ["phone"] },
    { id: "pwr2", lane: "work", from: "2023-06", to: "2025-03", vis: ["vortex"] },
    { id: "qci", lane: "work", from: "2024-10", to: null, vis: ["holo"] },

    { id: "preforms", lane: "project", from: "2019-01", to: "2022-12", approx: true, vis: ["preforms"], pubs: ["spie2022"] },
    { id: "cornea", lane: "project", from: "2020-06", to: "2021-05", approx: true, vis: ["cornea"], pubs: ["opo2021"] },
    { id: "doctors", lane: "project", from: "2021-03", to: "2022-10", approx: true, vis: ["fundus", "aorta"] },
    { id: "vortex", lane: "project", from: "2022-03", to: "2025-03", approx: true, vis: ["vortex"], pubs: ["oe2026", "josaa2025", "softx2024", "fio2023"] },
    { id: "clearaim", lane: "project", from: "2024-09", to: null, vis: ["clearaim"], pubs: ["ai2025", "spie2025a"], links: [["GitHub", "https://github.com/QCI-LAB/ClearAIM"]] },
    { id: "fpm", lane: "project", from: "2025-03", to: "2025-05", vis: ["fpm"], pubs: ["jstqe2026"] },
    { id: "microshift", lane: "project", from: "2025-04", to: "2026-06", approx: true, vis: ["microshift"], pubs: ["ol2026"] },
    { id: "holloapp", lane: "project", from: "2025-04", to: "2026-05", approx: true, vis: ["holloapp"], pubs: ["jpp2026", "spie2025b"], links: [["GitHub", "https://github.com/QCI-LAB/QCI_HoLLoApp"]] },

    { id: "opto2021", lane: "outreach", from: "2021-06", to: "2021-07", approx: true, vis: ["kOpto21"] },
    { id: "opto2024", lane: "outreach", from: "2024-07", to: "2024-07", vis: [], photo: "assets/opto2024.webp" },
    { id: "summer2024", lane: "outreach", from: "2024-09", to: "2024-09", vis: ["kSzkola"] },
    { id: "munich2025", lane: "outreach", from: "2025-06", to: "2025-06", vis: ["clearaim"], pubs: ["spie2025a"] },
    { id: "pko2025", lane: "outreach", from: "2025-07", to: "2025-07", vis: ["clearaim"] },
    { id: "stypendium", lane: "outreach", from: "2026-03", to: "2026-03", yearOnly: true, vis: ["kStypendium"] },
    { id: "reviews", lane: "outreach", from: "2025-06", to: "2026-08", approx: true, vis: ["kRecenzje"] },
    { id: "cpsoc2026", lane: "outreach", from: "2026-09", to: "2026-09", vis: [], photo: "assets/przy-posterze.webp", photoAlt: "posterAlt" }
  ],

  /* wpisy powiązane: klikalne w karcie i obrysowane na osi. Konferencja prowadzi do projektu,
     projekt do pracy i studiów, praca do swoich projektów */
  related: {
    bsc: ["preforms", "pwr1", "spie"], msc: ["preforms", "pwr1", "doctors"], phd: ["qci", "microshift"],
    pwr1: ["preforms", "bsc", "msc"], pwr2: ["vortex", "opto2024", "summer2024"],
    qci: ["clearaim", "microshift", "fpm", "holloapp", "phd"],
    preforms: ["pwr1", "bsc", "msc"], vortex: ["pwr2", "opto2024", "summer2024"],
    clearaim: ["qci", "munich2025", "pko2025"], fpm: ["qci"], microshift: ["qci", "cpsoc2026", "phd"], holloapp: ["qci"],
    opto2024: ["vortex", "pwr2"], summer2024: ["vortex", "qci"], munich2025: ["clearaim"], pko2025: ["clearaim"],
    stypendium: ["phd"], cpsoc2026: ["microshift"]
  },

  /* kafelki sekcji publikacji, w tej kolejności. item = wpis na osi czasu, pubs = artykuły pod obrazem.
     Każdy artykuł z czasopisma powinien być pod którymś kafelkiem; konferencyjne (conf) są wypisane osobno. */
  overview: [
    { viz: "clearaim", item: "clearaim", pubs: ["ai2025"] },
    { viz: "microshift", item: "microshift", pubs: ["ol2026"] },
    { viz: "vortex", item: "vortex", pubs: ["oe2026", "josaa2025", "softx2024"] },
    { viz: "holloapp", item: "holloapp", pubs: ["jpp2026"] },
    { viz: "fpm", item: "fpm", pubs: ["jstqe2026"] },
    { viz: "cornea", item: "cornea", pubs: ["opo2021"] }
  ],

  /* źródła grafik pod animacjami (klucz = viz). CC BY wymaga linku do źródła i licencji */
  sources: {
    microshift: { url: "https://doi.org/10.1364/OL.599613" },
    holo: { url: "https://doi.org/10.1088/2515-7647/ae8b49", license: ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"] },
    clearaim: { url: "https://doi.org/10.3788/AI.2025.10022" },
    vortex: { url: "https://arxiv.org/abs/2510.07998" },
    fpm: { url: "https://doi.org/10.1109/JSTQE.2025.3650095" },
    holloapp: { url: "https://doi.org/10.1088/2515-7647/ae8b49", license: ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"] },
    cornea: { url: "https://doi.org/10.1371/journal.pone.0178397", license: ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"] },
    fundus: { url: "https://commons.wikimedia.org/wiki/File:Fundus_photograph_of_normal_left_eye.jpg", license: ["CC0", "https://creativecommons.org/publicdomain/zero/1.0/"] }
  },

  skills: ["code", "images", "optics", "hardware"],

  /* short = nazwa na klocku publikacji; first = pierwszy autor; conf = publikacja konferencyjna */
  pubs: [
    { id: "ol2026", year: 2026, first: true, short: "Optics Letters", title: "Hybrid spectral-spatial domain registration for nanometric tracking in digital in-line holographic microscopy", venue: "Optics Letters 51(11)", doi: "10.1364/OL.599613" },
    { id: "jpp2026", year: 2026, short: "J. Phys. Photonics", title: "HoLLoApp: a reconstruction tool for high-throughput label-free complex-field imaging in lensless holographic microscopy", venue: "Journal of Physics: Photonics 8(3)", doi: "10.1088/2515-7647/ae8b49" },
    { id: "jstqe2026", year: 2026, short: "IEEE JSTQE", title: "High space-bandwidth product label-free examination of iPSC-derived brain organoids via Fourier ptychographic microscopy", venue: "IEEE Journal of Selected Topics in Quantum Electronics 32(4)", doi: "10.1109/JSTQE.2025.3650095" },
    { id: "oe2026", year: 2026, short: "Optics Express", title: "Accurate and noise-robust wavefront reconstruction with an optical vortex wavefront sensor", venue: "Optics Express 34(2)", url: "https://arxiv.org/abs/2510.07998" },
    { id: "ai2025", year: 2025, first: true, short: "Advanced Imaging", title: "ClearAIM: dynamic quantitative label-free monitoring of tissue optical clearing", venue: "Advanced Imaging 2(2)", doi: "10.3788/AI.2025.10022" },
    { id: "spie2025a", year: 2025, first: true, conf: true, short: "Proc. SPIE",title: "Dynamic quantitative monitoring of tissue optical clearing", venue: "Proc. SPIE 13571", doi: "10.1117/12.3062056" },
    { id: "spie2025b", year: 2025, conf: true, short: "Proc. SPIE",title: "HoLLoApp: efficient data processing application for lensless digital holographic microscopy", venue: "Proc. SPIE 13571", doi: "10.1117/12.3069512" },
    { id: "josaa2025", year: 2025, short: "JOSA A", title: "Optical vortex trajectories as probes for wavefront aberrations", venue: "Journal of the Optical Society of America A 42", url: "https://arxiv.org/abs/2504.08643" },
    { id: "softx2024", year: 2024, short: "SoftwareX", title: "Binary complex amplitude application: an all-in-one Matlab application for advanced laser beam shaping with digital micromirror device", venue: "SoftwareX 27", doi: "10.1016/j.softx.2024.101870" },
    { id: "fio2023", year: 2023, conf: true, short: "FiO + LS",title: "Aberration detection through phase singularity movement trajectory", venue: "Frontiers in Optics + Laser Science, JM4A.102", doi: "10.1364/FIO.2023.JM4A.102" },
    { id: "spie2022", year: 2022, first: true, conf: true, short: "Proc. SPIE",title: "A bifunctional system for measuring geometrical parameters and stress distribution in fiber optic preforms", venue: "Proc. SPIE 12502", doi: "10.1117/12.2663386" },
    { id: "opo2021", year: 2021, short: "OPO", title: "Comparative analysis of the corneal birefringence pattern in healthy children and adults", venue: "Ophthalmic and Physiological Optics 41(4)", doi: "10.1111/opo.12835" }
  ],

  contact: [
    ["LinkedIn", "https://www.linkedin.com/in/kamilkalinowski98"],
    ["GitHub", "https://github.com/kamil-janusz-kalinowski"],
    ["ORCID", "https://orcid.org/0009-0002-9210-4335"]
  ]
};
