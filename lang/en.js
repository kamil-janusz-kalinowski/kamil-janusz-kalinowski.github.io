(window.LANGS = window.LANGS || {}).en = {
  code: "en",
  native: "English",
  ui: {
    docTitle: "Kamil Kalinowski: computer vision and optical microscopy",
    metaDesc: "Experience, skills, publications and projects. Computer vision and optical microscopy, Warsaw University of Technology.",
    langLabel: "Page language",
    name: "Kamil Kalinowski",
    role: "Computer vision and optical microscopy, PhD candidate at Warsaw University of Technology",
    summary: "Hardware, software and everything in between. I make it all work faster, better and automatically. I cover the whole path: from an idea and a setup on the optical table, through software and algorithms, to the analysis of results. Where classical methods fail, I turn to machine learning.",
    navLabel: "Page sections",
    navWork: "Publications",
    navTimeline: "Timeline",
    skillsTitle: "Skills",
    motionStop: "Pause animations",
    motionStart: "Play animations",
    experienceTitle: "Experience",
    firstAuthor: "1st author",
    languagesTitle: "Languages",
    educationTitle: "Education",
    coursesTitle: "Schools and courses",
    overviewTitle: "Publications",
    overviewHint: "An image takes you to the project on the timeline, a journal name to the publication.",
    pubsJournals: "peer-reviewed journal articles",
    pubsConf: "conference papers",
    pubsLegend: "first author",
    confTitle: "Conference papers",
    credits: "Image sources",
    illustration: "Illustrative graphic.",
    source: "source",
    license: "licence",
    timelineTitle: "Timeline",
    timelineHint: "Drag the timeline sideways to see earlier years. Click an entry for details.",
    earlier: "earlier",
    later: "later",
    today: "present",
    about: "approx.",
    nYears: (n) => `${n} ${n === 1 ? "yr" : "yrs"}`,
    nMonths: (n) => `${n} ${n === 1 ? "mo" : "mos"}`,
    itemSkills: "Skills put into practice",
    links: "Links",
    photoAlt: "Kamil Kalinowski",
    posterAlt: "Next to the poster on nanometric displacement tracking",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  },
card: {
    problem: "Problem",
    role: { project: "What I did", work: "Scope of work", outreach: "What I handled" },
    how: "How it works",
    tags: { project: "Methods and tools", work: "Technologies" },
    thesis: "Thesis", supervisor: "supervisor", title: "Title",
    learned: "What I learned",
    related: { project: "Related on the timeline", work: "Projects in this period", study: "Related on the timeline", outreach: "Related on the timeline" }
  },
  languages: [["Polish", "native"], ["English", "C1"]],
  skills: {
    code: ["Code", "Python, MATLAB, C++, SQL, GPU, Git, Linux, Docker"],
    images: ["Computer vision", "Machine Learning, image analysis, TensorFlow, OpenCV, scikit-image, SAM, segmentation, registration, tracking"],
    optics: ["Optics", "digital holography, phase imaging, optical vortices, building optical setups"],
    hardware: ["Hardware", "cameras, piezo stages, SLM and DMD modulators"]
  },
  tiles: {
    microshift: ["Displacement tracking in holography", "tracking steps from 50 nm", "data from the Optics Letters publication"],
    clearaim: ["ClearAIM", "measuring tissue clearing"],
    vortex: ["Optical vortices", "wavefront sensor"],
    holloapp: ["HoLLoApp", "hologram reconstruction"],
    fpm: ["FPM-Align", "phase and fluorescence together"],
    cornea: ["Cornea", "birefringence fringes", "illustration: photo from another study"],
    fundus: ["Fundus vessels"],
    aorta: ["Aortic ultrasound"]
  },
  pubTopics: {
    ol2026: "micro-displacements", jpp2026: "HoLLoApp", jstqe2026: "organoids", oe2026: "vortex sensor",
    ai2025: "ClearAIM", spie2025a: "ClearAIM", spie2025b: "HoLLoApp", josaa2025: "vortices and aberrations",
    softx2024: "beam shaping", fio2023: "vortices and aberrations", spie2022: "preforms", opo2021: "cornea"
  },
  axis: {
    qci: "Researcher, QCI Lab", pwr2: "Software Engineer, vortices", feyenally: "Programmer, FEYENALLY", pwr1: "Software Engineer, preforms",
    phd: "Doctoral School", msc: "MSc studies", bsc: "BEng studies", spie: "SPIE student club",
    clearaim: "ClearAIM", microshift: "Micro-displacements", holloapp: "HoLLoApp", fpm: "FPM-Align",
    vortex: "Optical vortices", doctors: "Software for eye doctors", cornea: "Corneal birefringence", preforms: "Preform setup",
    stypendium: "Plus Scholarship", cpsoc2026: "Poster, CPSOC", reviews: "Peer reviews", pko2025: "Poster, PKO", munich2025: "SPIE, Munich",
    summer2024: "Summer school", opto2024: "OPTO, Prague", opto2021: "OPTO organiser"
  },
  experience: [
    { item: "qci", when: "10/2024 – present", title: "Researcher", field: "QCI Lab, Warsaw University of Technology", detail: "Reconstruction, registration and analysis of microscopy images." },
    { item: "pwr2", when: "06/2023 – 03/2025", title: "Software Engineer", field: "Wrocław University of Science and Technology", detail: "Automation of experiments with optical vortices." },
    { item: "feyenally", when: "10/2021 – 10/2023", title: "Programmer", field: "FEYENALLY, Wrocław", detail: "Computer vision and machine learning." },
    { item: "pwr1", when: "06/2020 – 01/2022", title: "Software Engineer", field: "Wrocław University of Science and Technology", detail: "Software for a fibre-optic preform measurement setup." }
  ],
  education: [
    { item: "phd", when: "since 2025", title: "Doctoral School, Warsaw University of Technology", field: "Faculty of Mechatronics.", detail: "Topic: overcoming the resolution limit imposed by pixel size in lensless holographic microscopy. Supervisor: Prof. Maciej Trusiak, DSc." },
    { item: "msc", when: "2021–2022", title: "MSc studies, Wrocław University of Science and Technology", field: "Optics, specialisation in optical and photonic engineering.", detail: "Thesis: “Study of the geometrical parameters of fibre-optic preforms”. Supervisor: Prof. Wacław Urbańczyk." },
    { item: "bsc", when: "2017–2021", title: "BEng studies, Wrocław University of Science and Technology", field: "Technical physics, nanoengineering.", detail: "Thesis on a setup for examining fibre-optic preforms. Supervisor: Prof. Wacław Urbańczyk." }
  ],
  courses: [
    "Warsaw Summer School on Advanced Optical Imaging (2024)",
    "WUT Doctoral School: Fundamentals of Computer Vision, The Scientist’s Toolbox, Effective Presentations, Voice Training, Practical Logic, Fundamentals of Higher Education Teaching"
  ],
  viz: {
    time: "time →",
    microHolo: "particle hologram", microGrid: "zoom: camera pixels", microMove: "the particle moves",
    microStage: "piezo stage step",
    microCoarse: "DFT: pixel accuracy", microFine: "Lucas-Kanade: sub-pixel",
    clearSeg: "sample segmentation", clearTrans: "transparency", clearArea: "surface area",
    vortexSpots: "shifts of vortex centres", vortexWave: "reconstructed wavefront",
    preLaser: "laser", preLiquid: "preform in immersion liquid", preCamera: "camera", preShape: "layer shapes", preIndex: "refractive index n(r)",
    preCaption: "Rotating the preform: shape and refractive index from successive angles",
    fpmPhase: "phase image", fpmFluor: "fluorescence image", fpmBoth: "both images overlaid",
    holloSensor: "camera", holloSample: "sample", holloPlane: "propagation", holloRaw: "lensless hologram", holloDone: "reconstructed image",
    corneaEye: "birefringence pattern", corneaCenter: "finding the eye centre", corneaUnwrap: "unwrapping to a rectangle", corneaTrack: "tracking a fringe",
    aortaThickness: "vessel thickness", aortaWidth: "thickness over time", aortaWalls: "automatic aortic wall tracking and thickness measurement on ultrasound",
    microHoloReal: "real hologram, simulated shift",
    real: {
      microScan: "the piezo stage moves the sample, both algorithms follow the particle",
      microLost: "Lucas-Kanade alone loses the particle at a large shift",
      microKept: "the DFT + Lucas-Kanade hybrid tracks to the end",
      clear0: "brain slice at the start of clearing, contour from segmentation",
      clearRun: "frames from the measurement: over 72 hours the slice becomes clearer and grows",
      clear71: "after 72 hours",
      clearBack: "from the start",
      vortexDetect: "detecting vortex centres",
      vortexBad: "beam with an introduced aberration",
      vortexFixed: "after correction based on the vortex sensor",
      holloApp: "the HoLLoApp application",
      holloRaw: "raw camera hologram",
      holloAmp: "reconstruction: amplitude",
      holloPhase: "reconstruction: phase",
      fpmOver: "phase image of a brain organoid slice",
      fpmPhase: "zoom into the phase image",
      fpmAlign: "aligning the fluorescence image",
      fpmBoth: "overlaid: nuclei, neurons, astrocytes",
      cornea2: "finding the eye centre",
      cornea3: "a ring around the centre unwrapped into a rectangle",
      cornea4: "extracted fringe signal, two lines tracked",
      cornea5: "fringes mapped back onto the eye",
      dno1: "fundus photograph",
      dno2: "a Hessian filter enhances tube-like structures",
      dno3: "extracted vessels and their centrelines",
      dno4: "detected vessel bifurcations"
    },
    il: {
      pixelsLow: "camera pixels", pixelsHigh: "finer grid",
      holo: "hologram", phone: "eye photo taken with a smartphone",
      control: "one clock for camera, stage and illumination", ledMatrix: "LED matrix", stage: "stage", camera: "camera",
      tracking: "particle tracking: computation moved to the GPU", stipple: "image stippling with Voronoi diagrams"
    },
    credit: {
      holo: "Hologram: Górski et al., J. Phys. Photonics 2026, CC BY 4.0",
      microshift: "Hologram from a QCI Lab measurement. Plot data: Kalinowski et al., Optics Letters 2026, Fig. 5",
      clearaim: "Frames and curves from a QCI Lab measurement. Method: Kalinowski et al., Advanced Imaging 2025",
      vortex: "Łukowicz et al., Optics Express 2026, figure crops, illustrative animation",
      fpm: "Krysa et al., IEEE JSTQE 2026, © IEEE, figure crops, illustrative animation",
      holloapp: "Górski et al., J. Phys. Photonics 2026, CC BY 4.0, figure crops, animated",
      cornea: "Photo: Mastropasqua et al., PLOS ONE 2017, CC BY 4.0; illustrative analysis",
      fundus: "Photo: Mikael Häggström, Wikimedia Commons, CC0; illustrative analysis"
    }
  },
  cards: {
    kStypendium: { title: "Plus Scholarship", sub: "Excellence Initiative, Warsaw University of Technology", chips: ["2025", "2026: top research tier"] }
  },
  lanes: { study: "Studies", work: "Work", project: "Projects", outreach: "Talks and awards" },
  items: {
    bsc: {
      title: "BEng studies, Technical Physics", place: "Wrocław University of Science and Technology, Faculty of Fundamental Problems of Technology",
      lead: "Seven semesters of technical physics with a specialisation in nanoengineering: from mathematics and general physics, through solid-state physics and nanostructures, to optics, photonics and programming.",
      thesis: { about: "A setup for examining fibre-optic preforms.", supervisor: "Prof. Wacław Urbańczyk" },
      learned: [
        "A foundation in mathematics and physics: from mechanics and electrodynamics to quantum mechanics and solid-state physics.",
        "Physical optics, optical fibres, spectroscopy, light sources and detectors. The lectures on physical optics and optical fibres were given by Prof. Urbańczyk, later my thesis supervisor.",
        "Procedural and object-oriented programming, numerical methods, MATLAB, and LabVIEW for controlling experiments.",
        "Laboratory work: physics, electronics, semiconductors, optical fibres, plus an industrial placement."
      ],
      program: {
        title: "Curriculum",
        groups: [
          ["Mathematics", "algebra, calculus, probability, mathematical methods of physics"],
          ["Physics", "general physics (three semesters), analytical mechanics and electrodynamics, statistical physics and thermodynamics, quantum physics and quantum mechanics, two semesters of physics laboratory"],
          ["Solid state and nanostructures", "solid-state physics (lattice dynamics, semiconductors, magneto-optics, magnetic materials), physics of nanostructures and dielectrics, low-dimensional structures, epitaxial zero-dimensional structures, colloidal nanostructures, spintronics, 2D materials, characterisation and design of semiconductor materials, crystallography and X-ray diffraction"],
          ["Optics and photonics", "physical optics, optical fibres and photonic structures, solid-state optics, spectroscopy, optoelectronics, sources and detectors, opto- and microelectronic technologies"],
          ["Programming and computing", "introduction to programming, procedural and object-oriented programming, computational methods in physics, MATLAB, LabVIEW (computer-aided experiments), data analysis in Origin"],
          ["Engineering and other", "electronics, engineering graphics, general and physical chemistry, industrial placement, English B2.2, Spanish A1"]
        ]
      }
    },
    msc: {
      title: "MSc studies, Optics", place: "Wrocław University of Science and Technology, specialisation in optical and photonic engineering",
      lead: "Three semesters of applied optics. In my master’s thesis I completed the topic started in my BEng: the setup for examining preforms became an automatic measurement of their geometry.",
      facts: [["3", "semesters, MSc Eng. degree"], ["4.5", "final grade, on a scale up to 5.5"]],
      thesis: {
        title: "Study of the geometrical parameters of fibre-optic preforms",
        about: "A setup with a laser, a camera, an immersion-liquid chamber and three stages, an algorithm for focus detection and for analysing the patterns formed behind the preform, a measurement repeated at many angles, and my own interface to run it all.",
        supervisor: "Prof. Wacław Urbańczyk"
      },
      program: {
        title: "Specialisation curriculum",
        groups: [
          ["Imaging and image processing", "theory of optical imaging, numerical image processing, optical information processing, real-time vision systems"],
          ["Lasers, fibres, photonics", "lasers and laser spectroscopy, elements of photonic systems, optical telecommunication systems, nonlinear effects in optical fibres, nonlinear optics, introduction to quantum optics, light modulators"],
          ["Materials and technologies", "optoelectronic and photonic materials, optical microtechnologies, optical properties of nanostructures"],
          ["Numerical methods and hardware", "numerical methods in optics, numerical methods in physics, microprocessors, LabVIEW"]
        ],
        note: "Based on the specialisation curriculum published by the faculty."
      }
    },
    phd: {
      title: "Doctoral School", place: "Warsaw University of Technology, Faculty of Mechatronics",
      lead: "A PhD on overcoming the resolution limit that the camera pixel size imposes in lensless holographic microscopy.",
      thesis: {
        about: "Three pillars: multiplexing of holographic information, precise estimation of sub-pixel shifts, and reconstruction of the optical field. The thesis is part of the ERC NaNoLens project. Discipline: automation, electronics, electrical engineering and space technologies.",
        supervisor: "Prof. Maciej Trusiak, DSc"
      },
      program: {
        title: "Completed courses",
        groups: [
          ["Researcher’s workshop", "Practical logic; Managing information and knowledge: the Scientist’s toolbox; Effective presentations in science, teaching and business; Legal and ethical aspects of research"],
          ["Teaching", "Methodology of academic teaching"],
          ["Data analysis and modelling", "Bayesian data analysis; Modeling of social behavior"],
          ["Philosophy of science", "Introduction to the Philosophy of Quantum Mechanics; The illusion of knowledge and the limits of cognition"]
        ]
      }
    },
    spie: {
      title: "SPIE student club", place: "Wrocław University of Science and Technology",
      lead: "A student research club in optics and photonics. I was an active member during my studies, roughly from the end of my BEng."
    },

    pwr1: {
      title: "Software Engineer", place: "Wrocław University of Science and Technology, group of Prof. Wacław Urbańczyk",
      lead: "Employed on an NCBR-funded project that built a measurement setup for fibre-optic preforms. My first job, and the first project I carried from an idea to a working instrument.",
      role: [
        "Software running the whole setup: laser, camera, linear and rotary stages.",
        "Automatic scanning with autofocus and image processing.",
        "Data storage and presentation in an interface written from scratch."
      ],
      tags: ["instrument control", "autofocus", "image processing", "user interface"]
    },
    feyenally: {
      title: "Programmer", place: "FEYENALLY, Wrocław",
      lead: "The company develops mobile tools for self-examination of refractive errors with a smartphone, based on eye photos.",
      role: [
        "Computer vision and machine learning.",
        "Product demonstrations at conferences.",
        "Presenting results to people outside the team."
      ],
      tags: ["computer vision", "machine learning"]
    },
    pwr2: {
      title: "Software Engineer", place: "Wrocław University of Science and Technology, Singular Optics Group",
      lead: "Programming and automation of experiments with optical vortices in the group of Dr Mateusz Szatkowski, within an NCN-funded project.",
      facts: [["4", "group publications I contributed to"], ["11", "code repositories"]],
      role: [
        "Methods for detecting the centres of optical vortices, and tests of their accuracy.",
        "Control of translation stages (including my own driver for a Thorlabs stage) and of SLM and DMD modulators.",
        "Simulations, including CCD camera noise.",
        "Autofocus and measurement automation in the setup."
      ],
      tags: ["MATLAB", "Python", "SLM and DMD", "Thorlabs stages", "optical simulations"]
    },
    qci: {
      title: "Researcher at QCI Lab", place: "Warsaw University of Technology",
      lead: "Algorithms for reconstruction, registration and analysis of microscopy images in the group of Prof. Maciej Trusiak.",
      facts: [["4", "journal articles"], ["3", "grant-funded projects"]],
      role: [
        "My own methods and tools, from idea to publication.",
        "Data analysis for biology and medical teams.",
        "Instrument software: industrial cameras, piezo stages and translation stages, with a shared interface in Python and MATLAB.",
        "Projects: ERC NaNoLens (since 2025), LIDER µHOLLO (since 2026) and INTENCITY (since 2026)."
      ],
      tags: ["Python", "MATLAB", "PyTorch", "holographic reconstruction", "image registration", "GPU"]
    },
    preforms: {
      title: "Measurement setup for fibre-optic preforms", place: "Wrocław University of Science and Technology, Prof. Wacław Urbańczyk, NCBR grant",
      lead: "A setup that automatically measures the geometry and stress distribution in preforms, the glass rods from which optical fibres are drawn.",
      facts: [["2", "theses: BEng and MSc"], ["1st", "author of the Proc. SPIE paper"]],
      problem: "Preforms with multiple claddings and an elliptical refractive index profile have to be measured before they are drawn into fibre. The measurement must be automatic and repeatable.",
      role: [
        "I was responsible for the whole project: from assembling the setup, through the software, to collecting and analysing the data.",
        "I assembled the setup: laser, camera, lens, immersion-liquid chamber, two linear stages and one rotary stage.",
        "I developed an algorithm for focus detection and for analysing the patterns formed after the beam passes through the preform.",
        "I wrote from scratch the program that controls the setup, stores the data and displays it."
      ],
      how: [
        "The preform is immersed in an index-matching liquid and illuminated with a laser.",
        "The camera records the pattern formed behind the preform, and autofocus sets the focus.",
        "A stage rotates the preform and the measurement is repeated at many angles.",
        "The series of measurements gives the profile of the preform in successive cross-sections."
      ],
      tags: ["building an optical setup", "autofocus", "pattern analysis", "stage control", "user interface"]
    },
    cornea: {
      title: "Corneal birefringence", place: "Wrocław University of Science and Technology, with the Visual Optics Group",
      lead: "A program for analysing eye photographs that show the coloured birefringence pattern of the cornea.",
      problem: "The study compared corneal birefringence patterns in children and adults. To compare many photographs, the course of the coloured fringes has to be determined automatically and always in the same way.",
      role: [
        "I wrote a program that finds the centre of the eye and unwraps the iris into a rectangle.",
        "The program tracks the coloured fringes and determines the edges of the pattern.",
        "I am a co-author of the paper in Ophthalmic and Physiological Optics."
      ],
      tags: ["image processing", "structure tracking", "geometric analysis of patterns"]
    },
    doctors: {
      title: "Software for ophthalmologists", place: "with an ophthalmologist",
      lead: "Two tools for medical image analysis, built during my studies outside any grant-funded project.",
      role: [
        "OCT images: detection of vessels and their bifurcations, to make it easier to point out abnormalities typical of diabetes, among others.",
        "Aortic ultrasound recordings: detection of the vessel walls, tracking them through the whole recording and measuring changes in thickness."
      ],
      how: [
        "A Hessian filter enhances tube-like structures of a given radius.",
        "The result gives the vessel centrelines and their bifurcation points.",
        "In an ultrasound recording the vessel walls are paired and tracked frame by frame."
      ],
      tags: ["Hessian filters", "edge detection", "tracking in video"]
    },
    vortex: {
      title: "Optical vortices: simulation, detection and automation", place: "Singular Optics Group, Dr Mateusz Szatkowski, NCN grant",
      lead: "A wavefront sensor in which optical vortices do the work of ordinary light spots.",
      facts: [["4", "publications: Optics Express, JOSA A, SoftwareX, FiO + LS"]],
      problem: "The sensor works much like a Shack-Hartmann sensor: the shape of the wavefront is read from the displacements of many points. So the centre of each vortex has to be found with sub-pixel accuracy, despite aberrations and noise.",
      role: [
        "I simulated optical vortices and developed methods for sub-pixel detection of their centres.",
        "I wrote the wavefront reconstruction from the vortex positions.",
        "I automated the setup: translation stages, autofocus, beam modulator.",
        "I wrote an SLM driver in MATLAB. A complete beam-shaping application was later built on it (SoftwareX 2024).",
        "The data for the FiO + LS 2023 paper come entirely from my simulation and detection script."
      ],
      how: [
        "The beam passes through a setup that forms an optical vortex in each sub-aperture.",
        "The camera records the grid of vortices and the program finds their centres.",
        "The displacements of the centres tell how the wavefront is tilted locally.",
        "The shape of the whole wavefront is reconstructed from the tilts."
      ],
      tags: ["MATLAB", "Python", "optical simulations", "sub-pixel detection", "SLM and DMD", "autofocus"]
    },
    clearaim: {
      title: "ClearAIM: monitoring tissue clearing", place: "QCI Lab, with biology teams",
      lead: "A tool that automatically measures how a tissue slice becomes transparent during optical clearing.",
      facts: [["> 95%", "segmentation IoU"], ["hundreds of thousands", "of frames analysed automatically"], ["1st", "author of the Advanced Imaging paper"]],
      problem: "A cleared slice is almost transparent, so classical thresholding loses its boundary, and outlining frames by hand from measurements lasting many hours is not feasible.",
      role: [
        "I designed and wrote the whole tool, from segmentation to the report.",
        "I deployed slice segmentation with the SAM model, and later SAM2.",
        "I added measurement of surface area and transparency over time, and reports comparing tissues, solutions and slice thicknesses.",
        "In 2026 I extended the tool to handle the team’s entire multi-year measurement database, with data completeness checks.",
        "I trained a colleague with no programming background to work with the tool on her own."
      ],
      how: [
        "A camera records the slice over many hours of clearing.",
        "The segmentation model finds the mask of the slice in every frame.",
        "Surface area and transparency are computed from the mask.",
        "The report compares the curves for different tissues, solutions and thicknesses."
      ],
      tags: ["Python", "SAM and SAM2", "PyTorch", "OpenCV", "segmentation", "time series"]
    },
    fpm: {
      title: "FPM-Align: phase and fluorescence images together", place: "QCI Lab",
      lead: "A tool that automatically overlays the phase image and the fluorescence image of the same sample.",
      problem: "Both images show the same place but look completely different, so simple intensity matching fails.",
      role: [
        "I wrote the tool in MATLAB and Python, based on KAZE features.",
        "I built a general class that combines different affine transform estimators.",
        "I sped up the matching with dynamic image scaling.",
        "The tool was used in a study of brain organoids. I am a co-author of the paper."
      ],
      how: [
        "Feature points are detected in both images.",
        "Pairs of matching points determine an affine transform.",
        "The fluorescence image is transformed and overlaid on the phase image."
      ],
      tags: ["MATLAB", "Python", "multimodal registration", "KAZE features", "affine estimators"]
    },
    microshift: {
      title: "Nanometric displacement tracking in holography", place: "QCI Lab, ERC NaNoLens project",
      lead: "A method for detecting sample displacements of tens of nanometres in holograms.",
      facts: [["50 nm", "smallest reliably detected step"], ["1st", "author of the Optics Letters paper"]],
      problem: "The sample moves by much less than a camera pixel, and the holograms are noisy. A single image registration method is either robust or precise.",
      role: [
        "I compared image registration methods (phase correlation, Lucas-Kanade, ECC) on measurements with a known displacement.",
        "I proposed a hybrid method: phase correlation for the coarse estimate, Lucas-Kanade for the fine one.",
        "I carried out the measurements with a camera and a piezo stage.",
        "I wrote the paper as first author."
      ],
      how: [
        "A piezo stage moves the sample by a set step and the camera records holograms.",
        "Phase correlation (DFT) finds the shift coarsely.",
        "The Lucas-Kanade algorithm iteratively refines the result below one pixel.",
        "The result is compared with the commanded stage motion."
      ],
      tags: ["Python", "MATLAB", "image registration", "DFT", "Lucas-Kanade", "piezo stage"]
    },
    holloapp: {
      title: "HoLLoApp: reconstruction in lensless microscopy", place: "QCI Lab, team project",
      lead: "The team’s open application that recovers the amplitude and phase of a sample from a raw hologram. I contributed to its code and am a co-author of the paper.",
      how: [
        "A camera without a lens records the hologram of the sample.",
        "The application numerically propagates the field to the sample plane.",
        "The result is two images: amplitude and phase."
      ],
      tags: ["holographic reconstruction", "open-source code"]
    },

    opto2021: {
      title: "Organisation of the OPTO 2021 conference", place: "online",
      lead: "An international optics conference, held remotely in 2021.",
      event: { type: "Conference organisation" },
      role: [
        "Promotional materials and regular announcements.",
        "Conference website and participant registration.",
        "Correspondence with participants and authors."
      ]
    },
    opto2024: {
      title: "Talk at OPTO 2024", place: "Prague",
      lead: "A simulation result: the position of an optical vortex can be determined more precisely, and more robustly against noise, than the position of a Gaussian beam.",
      event: { type: "Talk", name: "OPTO 2024", date: "22–26 July 2024", title: "Gaussian and Laguerre-Gaussian Localization Precision under Noise" }
    },
    summer2024: {
      title: "Warsaw Summer School on Advanced Optical Imaging", place: "Warsaw",
      lead: "A summer school on advanced optical imaging. I presented a wavefront sensor using structured light there and got to know QCI Lab, which I joined a month later.",
      event: { type: "Summer school and presentation", name: "Warsaw Summer School on Advanced Optical Imaging", date: "3–5 September 2024", title: "Spatial Light Modulator-based Wavefront Sensor with Structured Light" }
    },
    munich2025: {
      title: "Talk at SPIE Optical Metrology", place: "Munich",
      lead: "I presented ClearAIM: automatic measurement of the transparency and surface area of a tissue slice during clearing. The trip was co-funded by the Excellence Initiative (IDUB) programme of Warsaw University of Technology.",
      event: { type: "Talk", name: "SPIE Optical Metrology 2025", date: "23–26 June 2025", title: "Dynamic quantitative monitoring of tissue optical clearing" }
    },
    pko2025: {
      title: "Poster at the Polish Optical Conference", place: "Rzeszów",
      lead: "A poster on ClearAIM: analysis of tissue clearing with the SAM segmentation model.",
      event: { type: "Poster", name: "Polish Optical Conference 2025 (Polska Konferencja Optyczna)", date: "30 June – 3 July 2025" }
    },
    stypendium: {
      title: "Plus Scholarship (Stypendium Plus)", place: "Excellence Initiative (IDUB), Warsaw University of Technology",
      lead: "A scholarship for doctoral students from the Excellence Initiative – Research University programme, awarded for research results.",
      facts: [["2×", "awarded: 2025 and 2026"], ["highest", "tier of the research criterion in 2026"]],
      event: { type: "Award" }
    },
    reviews: {
      title: "Peer review for journals", place: "including JOSA A and Optics Letters",
      lead: "I review manuscripts for optics journals. Topics: nanometre-scale displacement measurement, quantitative phase imaging, ptychographic microscopy. I wrote the JOSA A review at the editor’s direct invitation.",
      facts: [["4", "reviews (as of August 2026)"]],
      event: { type: "Academic service" }
    },
    cpsoc2026: {
      title: "Poster at CPSOC 2026", place: "Pec pod Sněžkou",
      lead: "A poster on the hybrid method for tracking displacements in holography, the same one described in the Optics Letters paper.",
      event: { type: "Poster P-06", name: "24th Czech-Polish-Slovak Optical Conference on Wave and Quantum Aspects of Contemporary Optics", date: "14–18 September 2026", title: "Hybrid Spectral-Spatial Domain Registration for Nanometric Tracking in Digital In-Line Holographic Microscopy" }
    }
  }
};
