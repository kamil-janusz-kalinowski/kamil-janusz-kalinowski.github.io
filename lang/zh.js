(window.LANGS = window.LANGS || {}).zh = {
  code: "zh-CN",
  native: "中文",
  ui: {
    docTitle: "Kamil Kalinowski：计算机视觉与光学显微成像",
    metaDesc: "工作经历、技能、论文与项目。计算机视觉与光学显微成像，华沙理工大学。",
    langLabel: "页面语言",
    name: "Kamil Kalinowski",
    role: "计算机视觉与光学显微成像，华沙理工大学博士生",
    summary: "硬件、软件，以及两者之间的一切。我让它们运行得更快、更好、更自动化。我走完整个流程：从一个想法和光学平台上的实验装置，经过软件与算法，直到结果分析。在传统方法失效的地方，我使用机器学习。",
    navLabel: "页面栏目",
    navWork: "论文",
    navTimeline: "时间线",
    skillsTitle: "技能",
    motionStop: "暂停动画",
    motionStart: "播放动画",
    experienceTitle: "工作经历",
    firstAuthor: "第一作者",
    languagesTitle: "语言",
    educationTitle: "教育背景",
    coursesTitle: "暑期学校与课程",
    overviewTitle: "论文",
    overviewHint: "点击图片可在时间线上查看该项工作，点击期刊名称可查看论文。",
    pubsJournals: "篇期刊论文",
    pubsConf: "篇会议论文",
    pubsLegend: "第一作者",
    confTitle: "会议论文",
    credits: "图片来源",
    illustration: "示意图。",
    source: "来源",
    license: "许可协议",
    timelineTitle: "时间线",
    timelineHint: "左右拖动时间线可查看更早的年份。点击条目查看详情。",
    earlier: "更早",
    later: "更晚",
    today: "至今",
    about: "约",
    nYears: (n) => `${n}年`,
    nMonths: (n) => `${n}个月`,
    date: (y, m) => `${y}年${m}月`,
    yearOnly: (y) => `${y}年`,
    join: "",
    listSep: "、",
    meta: (place, period, time) => `${place}，${period}${time ? `（${time}）` : ""}`,
    itemSkills: "实践中运用的技能",
    links: "链接",
    photoAlt: "Kamil Kalinowski",
    posterAlt: "在纳米级位移追踪的海报旁"
  },
card: {
    problem: "问题",
    role: { project: "我做了什么", work: "工作内容", outreach: "我负责的事项" },
    how: "工作原理",
    tags: { project: "方法与工具", work: "技术" },
    thesis: "学位论文", supervisor: "导师", title: "题目",
    learned: "我学到了什么",
    related: { project: "相关条目", work: "这一时期的项目", study: "相关条目", outreach: "相关条目" },
    quote: (s) => `“${s}”`
  },
  languages: [["波兰语", "母语"], ["英语", "C1"]],
  skills: {
    code: ["编程", "Python、MATLAB、C++、SQL、GPU、Git、Linux、Docker"],
    images: ["计算机视觉", "机器学习、图像分析、TensorFlow、OpenCV、scikit-image、SAM、分割、配准、追踪"],
    optics: ["光学", "数字全息、相位成像、光学涡旋、光路搭建"],
    hardware: ["硬件", "相机、压电位移台、SLM 与 DMD 调制器"]
  },
  tiles: {
    microshift: ["全息中的微位移", "追踪 50 nm 起的步进", "数据来自 Optics Letters 论文"],
    clearaim: ["ClearAIM", "组织透明化的测量"],
    vortex: ["光学涡旋", "波前传感器"],
    holloapp: ["HoLLoApp", "全息图重建"],
    fpm: ["FPM-Align", "相位与荧光合一"],
    cornea: ["角膜", "双折射条纹", "示意：照片来自另一项研究"],
    fundus: ["眼底血管"],
    aorta: ["主动脉超声"]
  },
  pubTopics: {
    ol2026: "微位移", jpp2026: "HoLLoApp", jstqe2026: "类器官", oe2026: "涡旋传感器",
    ai2025: "ClearAIM", spie2025a: "ClearAIM", spie2025b: "HoLLoApp", josaa2025: "涡旋与像差",
    softx2024: "光束整形", fio2023: "涡旋与像差", spie2022: "光纤预制棒", opo2021: "角膜"
  },
  axis: {
    qci: "研究人员，QCI Lab", pwr2: "软件工程师（涡旋）", feyenally: "程序员，FEYENALLY", pwr1: "软件工程师（预制棒）",
    phd: "博士研究生院", msc: "硕士学习", bsc: "工学本科", spie: "SPIE 学生社团",
    clearaim: "ClearAIM", microshift: "微位移追踪", holloapp: "HoLLoApp", fpm: "FPM-Align",
    vortex: "光学涡旋", doctors: "眼科医生软件", cornea: "角膜双折射", preforms: "预制棒测量装置",
    stypendium: "Plus 奖学金", cpsoc2026: "海报，CPSOC", reviews: "审稿", pko2025: "海报，PKO", munich2025: "SPIE，慕尼黑",
    summer2024: "暑期学校", opto2024: "OPTO，布拉格", opto2021: "组织 OPTO"
  },
  experience: [
    { item: "qci", when: "2024.10 – 至今", title: "研究人员", field: "QCI Lab，华沙理工大学", detail: "显微图像的重建、配准与分析。" },
    { item: "pwr2", when: "2023.06 – 2025.03", title: "软件工程师", field: "弗罗茨瓦夫理工大学", detail: "光学涡旋实验的自动化。" },
    { item: "feyenally", when: "2021.10 – 2023.10", title: "程序员", field: "FEYENALLY，弗罗茨瓦夫", detail: "计算机视觉与机器学习。" },
    { item: "pwr1", when: "2020.06 – 2022.01", title: "软件工程师", field: "弗罗茨瓦夫理工大学", detail: "光纤预制棒测量装置的软件。" }
  ],
  education: [
    { item: "phd", when: "2025年至今", title: "华沙理工大学博士研究生院", field: "机电工程学院。", detail: "课题：突破无透镜全息显微中由像素尺寸决定的分辨率极限。导师：Maciej Trusiak 教授。" },
    { item: "msc", when: "2021–2022", title: "硕士学习，弗罗茨瓦夫理工大学", field: "光学、光学工程与光子学。", detail: "论文：《光纤预制棒几何参数研究》。导师：Wacław Urbańczyk 教授。" },
    { item: "bsc", when: "2017–2021", title: "工学本科，弗罗茨瓦夫理工大学", field: "技术物理，纳米工程方向。", detail: "论文内容为光纤预制棒检测装置。导师：Wacław Urbańczyk 教授。" }
  ],
  courses: [
    "Warsaw Summer School on Advanced Optical Imaging（2024）",
    "博士研究生院课程：Fundamentals of Computer Vision、The Scientist’s Toolbox、有效演讲、发声训练、实用逻辑、高校教学法基础"
  ],
  viz: {
    time: "时间 →",
    microHolo: "颗粒全息图", microGrid: "放大：相机像素", microMove: "颗粒在移动",
    microStage: "压电位移台步数",
    microCoarse: "DFT：像素级精度", microFine: "Lucas-Kanade：亚像素精度",
    clearSeg: "样本分割", clearTrans: "透明度", clearArea: "面积",
    vortexSpots: "涡旋中心的位移", vortexWave: "重建的波前",
    preLaser: "激光器", preLiquid: "浸没液中的预制棒", preCamera: "相机", preShape: "各层形状", preIndex: "折射率 n(r)",
    preCaption: "旋转预制棒：从各个方向获得形状与折射率",
    fpmPhase: "相位图像", fpmFluor: "荧光图像", fpmBoth: "两幅图像叠加",
    holloSensor: "相机", holloSample: "样本", holloPlane: "传播", holloRaw: "无透镜全息图", holloDone: "重建图像",
    corneaEye: "双折射图样", corneaCenter: "定位眼球中心", corneaUnwrap: "展开为矩形", corneaTrack: "追踪条纹",
    aortaThickness: "血管厚度", aortaWidth: "厚度随时间变化", aortaWalls: "超声图像中主动脉壁的自动追踪与厚度测量",
    microHoloReal: "真实全息图，模拟位移",
    real: {
      microScan: "压电位移台移动样品，两种算法都能跟踪颗粒",
      microLost: "位移较大时，单独的 Lucas-Kanade 会丢失颗粒",
      microKept: "DFT + Lucas-Kanade 混合方法一直跟踪到最后",
      clear0: "透明化开始时的脑切片，轮廓来自分割结果",
      clearRun: "测量中的实拍帧：72 小时内切片逐渐变透明并膨胀",
      clear71: "72 小时后",
      clearBack: "从头开始",
      vortexDetect: "检测涡旋中心",
      vortexBad: "引入像差的光束",
      vortexFixed: "基于涡旋传感器校正之后",
      holloApp: "HoLLoApp 应用程序",
      holloRaw: "相机原始全息图",
      holloAmp: "重建：振幅",
      holloPhase: "重建：相位",
      fpmOver: "脑类器官切片的相位图像",
      fpmPhase: "相位图像局部放大",
      fpmAlign: "配准荧光图像",
      fpmBoth: "叠加后：细胞核、神经元、星形胶质细胞",
      cornea2: "定位眼球中心",
      cornea3: "将中心周围的环带展开为矩形",
      cornea4: "提取条纹信号，追踪两条线",
      cornea5: "将条纹映射回眼球",
      dno1: "眼底照片",
      dno2: "Hessian 滤波器增强管状结构",
      dno3: "提取的血管及其中心线",
      dno4: "检测到的血管分叉点"
    },
    il: {
      pixelsLow: "相机像素", pixelsHigh: "更细的网格",
      holo: "全息图", phone: "用手机拍摄的眼部照片",
      control: "相机、位移台与照明统一节拍", ledMatrix: "LED 阵列", stage: "位移台", camera: "相机",
      tracking: "颗粒追踪：计算迁移到 GPU", stipple: "用 Voronoi 图对图像做点绘"
    },
    credit: {
      holo: "全息图：Górski 等，J. Phys. Photonics 2026，CC BY 4.0",
      microshift: "全息图来自 QCI Lab 的一次测量。图中数据：Kalinowski 等，Optics Letters 2026，图 5",
      clearaim: "图像和曲线来自 QCI Lab 的一次测量。方法：Kalinowski 等，Advanced Imaging 2025",
      vortex: "Łukowicz 等，Optics Express 2026，论文插图裁剪，示意动画",
      fpm: "Krysa 等，IEEE JSTQE 2026，© IEEE，论文插图裁剪，示意动画",
      holloapp: "Górski 等，J. Phys. Photonics 2026，CC BY 4.0，论文插图裁剪并制成动画",
      cornea: "照片：Mastropasqua 等，PLOS ONE 2017，CC BY 4.0；示意性分析",
      fundus: "照片：Mikael Häggström，Wikimedia Commons，CC0；示意性分析"
    }
  },
  cards: {
    kStypendium: { title: "Plus 奖学金", sub: "华沙理工大学卓越计划", chips: ["2025", "2026：科研最高档"] }
  },
  lanes: { study: "学习", work: "工作", project: "项目", outreach: "报告与荣誉" },
  items: {
    bsc: {
      title: "工学本科，技术物理", place: "弗罗茨瓦夫理工大学，技术基础问题学院",
      lead: "七个学期的技术物理，方向为纳米工程：从数学和普通物理，到固体物理和纳米结构，再到光学、光子学和编程。",
      thesis: { about: "用于研究光纤预制棒的实验装置。", supervisor: "Wacław Urbańczyk 教授" },
      learned: [
        "数学和物理基础：从力学、电动力学到量子力学和固体物理。",
        "物理光学、光纤、光谱学、光源与探测器。物理光学和光纤课程由 Urbańczyk 教授讲授，他后来成为我两篇学位论文的导师。",
        "面向过程和面向对象编程、数值方法、MATLAB，以及用于控制实验的 LabVIEW。",
        "实验室工作：物理、电子学、半导体、光纤，另有一次企业实习。"
      ],
      program: {
        title: "课程内容",
        groups: [
          ["数学", "代数、数学分析、概率论、物理中的数学方法"],
          ["物理", "普通物理（三个学期）、分析力学与电动力学、统计物理与热力学、量子物理与量子力学、两个学期的物理实验"],
          ["固体与纳米结构", "固体物理（晶格动力学、半导体、磁光学、磁性材料）、纳米结构与电介质物理、低维结构、外延零维结构、胶体纳米结构、自旋电子学、二维材料、半导体材料的表征与设计、晶体学与 X 射线衍射"],
          ["光学与光子学", "物理光学、光纤与光子结构、固体光学、光谱学、光电子学、光源与探测器、光电子与微电子工艺"],
          ["编程与计算", "编程导论、面向过程和面向对象编程、物理计算方法、MATLAB、LabVIEW（计算机辅助实验）、Origin 数据分析"],
          ["工程及其他", "电子学、工程制图、普通化学与物理化学、企业实习、英语 B2.2、西班牙语 A1"]
        ]
      }
    },
    msc: {
      title: "硕士学习，光学", place: "弗罗茨瓦夫理工大学，光学与光子工程方向",
      lead: "三个学期的应用光学。在硕士论文中，我完成了本科阶段开始的课题：研究预制棒的装置发展为对其几何形状的自动测量。",
      facts: [["3", "个学期，工学硕士学位"], ["4.5", "毕业成绩，最高 5.5"]],
      thesis: {
        title: "光纤预制棒几何参数的研究",
        about: "一套包含激光器、相机、浸没液槽和三个位移台的装置，一种用于检测对焦并分析预制棒后方图样的算法，在多个角度重复进行的测量，以及我自己编写的操作界面。",
        supervisor: "Wacław Urbańczyk 教授"
      },
      program: {
        title: "方向课程",
        groups: [
          ["成像与图像处理", "光学成像理论、数字图像处理、光学信息处理、实时视觉系统"],
          ["激光、光纤、光子学", "激光与激光光谱学、光子系统元件、光通信系统、光纤中的非线性效应、非线性光学、量子光学导论、光调制器"],
          ["材料与工艺", "光电子与光子材料、光学微加工技术、纳米结构的光学性质"],
          ["数值方法与硬件", "光学中的数值方法、物理中的数值方法、微处理器、LabVIEW"]
        ],
        note: "依据学院公布的方向培养方案。"
      }
    },
    phd: {
      title: "博士研究生院", place: "华沙理工大学，机电一体化学院",
      lead: "博士课题：突破无透镜全息显微中相机像素尺寸带来的分辨率限制。",
      thesis: {
        about: "三个支柱：全息信息的复用、亚像素位移的精确估计、光场的重建。论文属于 ERC 项目 NaNoLens。学科：自动化、电子、电气工程与空间技术。",
        supervisor: "Maciej Trusiak 教授"
      },
      program: {
        title: "已修课程",
        groups: [
          ["科研基本功", "Practical logic; Managing information and knowledge: the Scientist’s toolbox; Effective presentations in science, teaching and business; Legal and ethical aspects of research"],
          ["教学", "高等教育教学法"],
          ["数据分析与建模", "Bayesian data analysis; Modeling of social behavior"],
          ["科学哲学", "Introduction to the Philosophy of Quantum Mechanics; The illusion of knowledge and the limits of cognition"]
        ]
      }
    },
    spie: {
      title: "SPIE 学生社团", place: "弗罗茨瓦夫理工大学",
      lead: "光学与光子学方向的学生科研社团。我在读期间是活跃成员，大约从本科后期开始。"
    },

    pwr1: {
      title: "软件工程师", place: "弗罗茨瓦夫理工大学，Wacław Urbańczyk 教授课题组",
      lead: "受聘于 NCBR 资助的项目，该项目建成了一套光纤预制棒测量系统。这是我的第一份工作，也是我第一个从想法做到可用仪器的项目。",
      role: [
        "控制整套装置的软件：激光器、相机、直线和旋转位移台。",
        "带自动对焦和图像处理的自动扫描。",
        "在从零编写的界面中保存和展示数据。"
      ],
      tags: ["仪器控制", "自动对焦", "图像处理", "用户界面"]
    },
    feyenally: {
      title: "程序员", place: "FEYENALLY，弗罗茨瓦夫",
      lead: "公司开发移动端工具，让用户用智能手机根据眼部照片自行检查屈光不正。",
      role: [
        "计算机视觉与机器学习。",
        "在会议上演示产品。",
        "向团队以外的人介绍成果。"
      ],
      tags: ["计算机视觉", "机器学习"]
    },
    pwr2: {
      title: "软件工程师", place: "弗罗茨瓦夫理工大学，Singular Optics Group",
      lead: "在 Mateusz Szatkowski 博士课题组从事光学涡旋实验的编程与自动化，项目由 NCN 资助。",
      facts: [["4", "篇有我贡献的课题组论文"], ["11", "个代码仓库"]],
      role: [
        "光学涡旋中心的检测方法及其精度测试。",
        "位移台（包括我为 Thorlabs 位移台编写的驱动）以及 SLM 和 DMD 调制器的控制。",
        "仿真，包括 CCD 相机噪声。",
        "装置中的自动对焦与测量自动化。"
      ],
      tags: ["MATLAB", "Python", "SLM 与 DMD", "Thorlabs 位移台", "光学仿真"]
    },
    qci: {
      title: "QCI Lab 研究人员", place: "华沙理工大学",
      lead: "在 Maciej Trusiak 教授课题组研究显微图像的重建、配准与分析算法。",
      facts: [["4", "篇期刊论文"], ["3", "个资助项目"]],
      role: [
        "自己的方法和工具，从想法到发表。",
        "为生物和医学团队做数据分析。",
        "仪器软件：工业相机、压电位移台和位移台，在 Python 和 MATLAB 中使用统一接口。",
        "项目：ERC NaNoLens（自 2025 年）、LIDER µHOLLO（自 2026 年）和 INTENCITY（自 2026 年）。"
      ],
      tags: ["Python", "MATLAB", "PyTorch", "全息重建", "图像配准", "GPU"]
    },
    preforms: {
      title: "光纤预制棒测量系统", place: "弗罗茨瓦夫理工大学，Wacław Urbańczyk 教授，NCBR 资助",
      lead: "一套自动测量预制棒几何形状和应力分布的装置。预制棒是用来拉制光纤的玻璃棒。",
      facts: [["2", "篇学位论文：本科和硕士"], ["第 1", "作者，Proc. SPIE 论文"]],
      problem: "具有多层包层和椭圆折射率分布的预制棒，必须在拉制成光纤之前完成测量。测量必须自动且可重复。",
      role: [
        "我负责整个项目：从搭建装置、编写软件，到采集和分析数据。",
        "我搭建了装置：激光器、相机、物镜、浸没液槽、两个直线位移台和一个旋转位移台。",
        "我开发了检测对焦并分析光束穿过预制棒后所成图样的算法。",
        "我从零编写了控制装置、保存数据并显示数据的程序。"
      ],
      how: [
        "预制棒浸入折射率匹配的液体中，并用激光照明。",
        "相机记录预制棒后方形成的图样，自动对焦完成调焦。",
        "位移台旋转预制棒，在多个角度重复测量。",
        "这一系列测量给出预制棒在各个截面上的轮廓。"
      ],
      tags: ["搭建光学装置", "自动对焦", "图样分析", "位移台控制", "用户界面"]
    },
    cornea: {
      title: "角膜双折射", place: "弗罗茨瓦夫理工大学，与 Visual Optics Group 合作",
      lead: "一个分析眼部照片的程序，照片中可以看到角膜彩色的双折射图样。",
      problem: "该研究比较儿童和成人的角膜双折射图样。要比较大量照片，彩色条纹的走向必须自动确定，并且每次都用同样的方式。",
      role: [
        "我编写了程序，找到眼睛中心并把虹膜展开成矩形。",
        "程序跟踪彩色条纹并确定图样的边缘。",
        "我是 Ophthalmic and Physiological Optics 论文的合著者。"
      ],
      tags: ["图像处理", "结构跟踪", "图样的几何分析"]
    },
    doctors: {
      title: "面向眼科医生的软件", place: "与一位眼科医生合作",
      lead: "两个医学图像分析工具，在读期间完成，不属于任何资助项目。",
      role: [
        "OCT 图像：检测血管及其分叉，便于指出例如糖尿病的典型异常。",
        "主动脉超声录像：检测血管壁，在整段录像中跟踪它们，并测量厚度变化。"
      ],
      how: [
        "Hessian 滤波器增强给定半径的管状结构。",
        "由结果得到血管中心线及其分叉点。",
        "在超声录像中，把血管壁配对并逐帧跟踪。"
      ],
      tags: ["Hessian 滤波", "边缘检测", "视频中的跟踪"]
    },
    vortex: {
      title: "光学涡旋：仿真、检测与自动化", place: "Singular Optics Group，Mateusz Szatkowski 博士，NCN 资助",
      lead: "一种波前传感器，由光学涡旋承担普通光斑的作用。",
      facts: [["4", "篇论文：Optics Express、JOSA A、SoftwareX、FiO + LS"]],
      problem: "该传感器的工作方式类似 Shack-Hartmann 传感器：波前形状从许多点的位移中读出。因此，尽管存在像差和噪声，也必须以亚像素精度找到每个涡旋的中心。",
      role: [
        "我仿真了光学涡旋，并开发了亚像素检测其中心的方法。",
        "我编写了由涡旋位置重建波前的程序。",
        "我实现了装置的自动化：位移台、自动对焦、光束调制器。",
        "我用 MATLAB 编写了 SLM 驱动。后来在此基础上开发出完整的光束整形应用（SoftwareX 2024）。",
        "FiO + LS 2023 论文中的数据全部来自我的仿真与检测脚本。"
      ],
      how: [
        "光束通过一个系统，在每个子孔径中形成一个光学涡旋。",
        "相机记录涡旋阵列，程序找到它们的中心。",
        "中心的位移说明波前在局部如何倾斜。",
        "由这些倾斜重建出整个波前的形状。"
      ],
      tags: ["MATLAB", "Python", "光学仿真", "亚像素检测", "SLM 与 DMD", "自动对焦"]
    },
    clearaim: {
      title: "ClearAIM：组织透明化监测", place: "QCI Lab，与生物学团队合作",
      lead: "一个自动测量组织切片在光学透明化过程中如何变透明的工具。",
      facts: [["> 95%", "分割 IoU"], ["数十万", "帧图像自动分析"], ["第 1", "作者，Advanced Imaging 论文"]],
      problem: "透明化后的切片几乎是透明的，传统阈值法会丢失它的轮廓，而对持续许多小时的测量逐帧手工勾画并不现实。",
      role: [
        "我设计并编写了整个工具，从分割到报告。",
        "我引入了用 SAM 模型（后来是 SAM2）进行的切片分割。",
        "我加入了面积和透明度随时间的测量，以及比较不同组织、溶液和切片厚度的报告。",
        "2026 年，我扩展了工具，使其能处理团队多年积累的全部测量数据，并检查数据完整性。",
        "我培训了一位没有编程经验的同事独立使用该工具。"
      ],
      how: [
        "相机在许多小时的透明化过程中记录切片。",
        "分割模型在每一帧中找到切片的掩膜。",
        "由掩膜计算面积和透明度。",
        "报告比较不同组织、溶液和厚度的曲线。"
      ],
      tags: ["Python", "SAM 与 SAM2", "PyTorch", "OpenCV", "分割", "时间序列"]
    },
    fpm: {
      title: "FPM-Align：相位图像与荧光图像的叠合", place: "QCI Lab",
      lead: "一个自动把同一样品的相位图像和荧光图像叠合在一起的工具。",
      problem: "两幅图像显示的是同一位置，但外观完全不同，所以简单的灰度匹配行不通。",
      role: [
        "我用 MATLAB 和 Python 编写了该工具，基于 KAZE 特征点。",
        "我开发了一个通用类，组合多种仿射变换估计器。",
        "我通过动态缩放图像加快了匹配。",
        "该工具用于一项脑类器官研究。我是论文的合著者。"
      ],
      how: [
        "在两幅图像中检测特征点。",
        "相互对应的点对确定一个仿射变换。",
        "荧光图像经过变换后叠加到相位图像上。"
      ],
      tags: ["MATLAB", "Python", "多模态配准", "KAZE 特征", "仿射估计器"]
    },
    microshift: {
      title: "全息中的纳米级位移跟踪", place: "QCI Lab，ERC 项目 NaNoLens",
      lead: "一种在全息图中检测几十纳米量级样品位移的方法。",
      facts: [["50 nm", "可靠检测到的最小步长"], ["第 1", "作者，Optics Letters 论文"]],
      problem: "样品的移动远小于相机的一个像素，而且全息图带有噪声。单独一种图像配准方法要么稳健，要么精确。",
      role: [
        "我在位移已知的测量数据上比较了多种图像配准方法（相位相关、Lucas-Kanade、ECC）。",
        "我提出了一种混合方法：相位相关做粗估计，Lucas-Kanade 做精估计。",
        "我用相机和压电位移台完成了测量。",
        "我作为第一作者撰写了论文。"
      ],
      how: [
        "压电位移台把样品移动设定的步长，相机记录全息图。",
        "相位相关（DFT）粗略地找到位移。",
        "Lucas-Kanade 算法迭代地把结果细化到一个像素以下。",
        "把结果与位移台的设定运动进行比较。"
      ],
      tags: ["Python", "MATLAB", "图像配准", "DFT", "Lucas-Kanade", "压电位移台"]
    },
    holloapp: {
      title: "HoLLoApp：无透镜显微中的重建", place: "QCI Lab，团队项目",
      lead: "团队的开源应用，从原始全息图恢复样品的振幅和相位。我为代码做了贡献，并且是论文的合著者。",
      how: [
        "不带物镜的相机记录样品的全息图。",
        "应用把光场数值传播到样品平面。",
        "结果是两幅图像：振幅和相位。"
      ],
      tags: ["全息重建", "开源代码"]
    },

    opto2021: {
      title: "OPTO 2021 会议的组织工作", place: "线上",
      lead: "一场国际光学会议，2021 年以线上形式举办。",
      event: { type: "会议组织" },
      role: [
        "宣传材料和定期发布的通知。",
        "会议网站和参会者注册。",
        "与参会者和作者的联络。"
      ]
    },
    opto2024: {
      title: "OPTO 2024 口头报告", place: "布拉格",
      lead: "一项仿真结果：与高斯光束相比，光学涡旋的位置可以确定得更精确，对噪声也更稳健。",
      event: { type: "口头报告", name: "OPTO 2024", date: "2024 年 7 月 22–26 日", title: "Gaussian and Laguerre-Gaussian Localization Precision under Noise" }
    },
    summer2024: {
      title: "Warsaw Summer School on Advanced Optical Imaging", place: "华沙",
      lead: "一所关于先进光学成像的暑期学校。我在那里介绍了使用结构光的波前传感器，并认识了 QCI Lab，一个月后加入了该课题组。",
      event: { type: "暑期学校与报告", name: "Warsaw Summer School on Advanced Optical Imaging", date: "2024 年 9 月 3–5 日", title: "Spatial Light Modulator-based Wavefront Sensor with Structured Light" }
    },
    munich2025: {
      title: "SPIE Optical Metrology 口头报告", place: "慕尼黑",
      lead: "我介绍了 ClearAIM：在透明化过程中自动测量组织切片的透明度和面积。此行由华沙理工大学“卓越计划”（IDUB）共同资助。",
      event: { type: "口头报告", name: "SPIE Optical Metrology 2025", date: "2025 年 6 月 23–26 日", title: "Dynamic quantitative monitoring of tissue optical clearing" }
    },
    pko2025: {
      title: "波兰光学会议海报", place: "热舒夫",
      lead: "关于 ClearAIM 的海报：用 SAM 分割模型分析组织透明化。",
      event: { type: "海报", name: "Polska Konferencja Optyczna 2025（波兰光学会议）", date: "2025 年 6 月 30 日 – 7 月 3 日" }
    },
    stypendium: {
      title: "Plus 奖学金（Stypendium Plus）", place: "卓越计划（IDUB），华沙理工大学",
      lead: "面向博士生的奖学金，来自“卓越计划 – 研究型大学”项目，按科研成果评定。",
      facts: [["2×", "获得：2025 年和 2026 年"], ["最高", "档，2026 年科研标准"]],
      event: { type: "荣誉" }
    },
    reviews: {
      title: "期刊审稿", place: "包括 JOSA A 和 Optics Letters",
      lead: "我为光学期刊审阅稿件。主题：纳米尺度的位移测量、定量相位成像、叠层成像显微。JOSA A 的审稿是应编辑直接邀请完成的。",
      facts: [["4", "次审稿（截至 2026 年 8 月）"]],
      event: { type: "学术服务" }
    },
    cpsoc2026: {
      title: "CPSOC 2026 海报", place: "Pec pod Sněžkou",
      lead: "关于全息位移跟踪混合方法的海报，即 Optics Letters 论文中描述的方法。",
      event: { type: "海报 P-06", name: "24th Czech-Polish-Slovak Optical Conference on Wave and Quantum Aspects of Contemporary Optics", date: "2026 年 9 月 14–18 日", title: "Hybrid Spectral-Spatial Domain Registration for Nanometric Tracking in Digital In-Line Holographic Microscopy" }
    }
  }
};
