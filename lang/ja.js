(window.LANGS = window.LANGS || {}).ja = {
  code: "ja",
  native: "日本語",
  ui: {
    docTitle: "Kamil Kalinowski：コンピュータビジョンと光学顕微鏡",
    metaDesc: "職歴、スキル、論文、プロジェクト。コンピュータビジョンと光学顕微鏡、ワルシャワ工科大学。",
    langLabel: "ページの言語",
    name: "Kamil Kalinowski",
    role: "コンピュータビジョンと光学顕微鏡、ワルシャワ工科大学 博士課程",
    summary: "ハードウェア、ソフトウェア、そしてその間にあるすべて。より速く、より良く、自動で動くようにします。アイデアと光学定盤上の装置づくりから、ソフトウェアとアルゴリズム、結果の解析まで、全工程を手がけます。従来の手法では難しいところには、機械学習を使います。",
    navLabel: "ページ内の項目",
    navWork: "論文",
    navTimeline: "年表",
    skillsTitle: "スキル",
    motionStop: "アニメーションを停止",
    motionStart: "アニメーションを再生",
    experienceTitle: "職歴",
    firstAuthor: "筆頭著者",
    languagesTitle: "言語",
    educationTitle: "学歴",
    coursesTitle: "サマースクール・講習",
    overviewTitle: "論文",
    overviewHint: "画像をクリックすると年表の該当する研究へ、誌名をクリックすると論文へ移動します。",
    pubsJournals: "本の学術誌論文",
    pubsConf: "本の会議論文",
    pubsLegend: "筆頭著者",
    confTitle: "会議論文",
    credits: "画像の出典",
    illustration: "イメージ図。",
    source: "出典",
    license: "ライセンス",
    timelineTitle: "年表",
    timelineHint: "年表を横にドラッグすると以前の年を表示できます。項目をクリックすると詳細が表示されます。",
    earlier: "前へ",
    later: "次へ",
    today: "現在",
    about: "約",
    nYears: (n) => `${n}年`,
    nMonths: (n) => `${n}か月`,
    date: (y, m) => `${y}年${m}月`,
    yearOnly: (y) => `${y}年`,
    join: "",
    listSep: "、",
    meta: (place, period, time) => `${place}、${period}${time ? `（${time}）` : ""}`,
    itemSkills: "実践したスキル",
    links: "リンク",
    photoAlt: "Kamil Kalinowski",
    posterAlt: "ナノメートル精度の変位追跡に関するポスターの前で"
  },
card: {
    problem: "課題",
    role: { project: "担当したこと", work: "業務内容", outreach: "担当したこと" },
    how: "しくみ",
    tags: { project: "手法とツール", work: "技術" },
    thesis: "学位論文", supervisor: "指導教員", title: "題目",
    learned: "学んだこと",
    related: { project: "関連する項目", work: "この時期のプロジェクト", study: "関連する項目", outreach: "関連する項目" },
    quote: (s) => `「${s}」`
  },
  languages: [["ポーランド語", "母語"], ["英語", "C1"]],
  skills: {
    code: ["プログラミング", "Python、MATLAB、C++、SQL、GPU、Git、Linux、Docker"],
    images: ["画像認識", "機械学習、画像解析、TensorFlow、OpenCV、scikit-image、SAM、セグメンテーション、位置合わせ、追跡"],
    optics: ["光学", "デジタルホログラフィ、位相イメージング、光渦、光学系の構築"],
    hardware: ["ハードウェア", "カメラ、ピエゾステージ、SLM・DMD 変調器"]
  },
  tiles: {
    microshift: ["ホログラフィの微小変位", "50 nm からのステップ追跡", "データは Optics Letters の論文より"],
    clearaim: ["ClearAIM", "組織透明化の計測"],
    vortex: ["光渦", "波面センサ"],
    holloapp: ["HoLLoApp", "ホログラム再構成"],
    fpm: ["FPM-Align", "位相像と蛍光像の統合"],
    cornea: ["角膜", "複屈折縞", "参考：別の研究の写真"],
    fundus: ["眼底血管"],
    aorta: ["大動脈超音波"]
  },
  pubTopics: {
    ol2026: "微小変位", jpp2026: "HoLLoApp", jstqe2026: "オルガノイド", oe2026: "光渦センサ",
    ai2025: "ClearAIM", spie2025a: "ClearAIM", spie2025b: "HoLLoApp", josaa2025: "光渦と収差",
    softx2024: "ビーム整形", fio2023: "光渦と収差", spie2022: "プリフォーム", opo2021: "角膜"
  },
  axis: {
    qci: "研究員、QCI Lab", pwr2: "ソフトウェア技術者（光渦）", feyenally: "プログラマー、FEYENALLY", pwr1: "ソフトウェア技術者（母材）",
    phd: "博士課程", msc: "修士課程", bsc: "工学士課程", spie: "SPIE 学生サークル",
    clearaim: "ClearAIM", microshift: "微小変位", holloapp: "HoLLoApp", fpm: "FPM-Align",
    vortex: "光渦", doctors: "眼科医向けソフト", cornea: "角膜の複屈折", preforms: "母材測定装置",
    stypendium: "Plus 奨学金", cpsoc2026: "ポスター、CPSOC", reviews: "査読", pko2025: "ポスター、PKO", munich2025: "SPIE、ミュンヘン",
    summer2024: "サマースクール", opto2024: "OPTO、プラハ", opto2021: "OPTO 運営"
  },
  experience: [
    { item: "qci", when: "2024.10 – 現在", title: "研究員", field: "QCI Lab、ワルシャワ工科大学", detail: "顕微鏡画像の再構成、位置合わせ、解析。" },
    { item: "pwr2", when: "2023.06 – 2025.03", title: "ソフトウェアエンジニア", field: "ヴロツワフ工科大学", detail: "光渦を用いた実験の自動化。" },
    { item: "feyenally", when: "2021.10 – 2023.10", title: "プログラマー", field: "FEYENALLY、ヴロツワフ", detail: "コンピュータビジョンと機械学習。" },
    { item: "pwr1", when: "2020.06 – 2022.01", title: "ソフトウェアエンジニア", field: "ヴロツワフ工科大学", detail: "光ファイバ母材の測定装置向けソフトウェア。" }
  ],
  education: [
    { item: "phd", when: "2025年〜", title: "ワルシャワ工科大学 博士課程", field: "メカトロニクス学部。", detail: "テーマ：レンズレスホログラフィック顕微鏡における画素サイズに起因する分解能限界の突破。指導教員：Maciej Trusiak 教授。" },
    { item: "msc", when: "2021–2022", title: "修士課程、ヴロツワフ工科大学", field: "光学、光工学、フォトニクス。", detail: "修士論文「光ファイバ母材の幾何パラメータの研究」。指導教員：Wacław Urbańczyk 教授。" },
    { item: "bsc", when: "2017–2021", title: "工学士課程、ヴロツワフ工科大学", field: "応用物理学、ナノ工学専攻。", detail: "光ファイバ母材の検査装置に関する卒業論文。指導教員：Wacław Urbańczyk 教授。" }
  ],
  courses: [
    "Warsaw Summer School on Advanced Optical Imaging（2024）",
    "博士課程の講習：Fundamentals of Computer Vision、The Scientist’s Toolbox、効果的なプレゼンテーション、発声法、実践論理学、大学教授法の基礎"
  ],
  viz: {
    time: "時間 →",
    microHolo: "粒子のホログラム", microGrid: "拡大：カメラの画素", microMove: "粒子が移動する",
    microStage: "ピエゾステージのステップ",
    microCoarse: "DFT：画素単位の精度", microFine: "Lucas-Kanade：サブピクセル",
    clearSeg: "試料のセグメンテーション", clearTrans: "透明度", clearArea: "面積",
    vortexSpots: "光渦中心の変位", vortexWave: "再構成した波面",
    preLaser: "レーザー", preLiquid: "浸液中の母材", preCamera: "カメラ", preShape: "各層の形状", preIndex: "屈折率 n(r)",
    preCaption: "母材を回転：各方向から形状と屈折率を測定",
    fpmPhase: "位相像", fpmFluor: "蛍光像", fpmBoth: "2つの画像の重ね合わせ",
    holloSensor: "カメラ", holloSample: "試料", holloPlane: "伝搬", holloRaw: "レンズレスホログラム", holloDone: "再構成像",
    corneaEye: "複屈折パターン", corneaCenter: "眼の中心の検出", corneaUnwrap: "長方形への展開", corneaTrack: "縞の追跡",
    aortaThickness: "血管の厚さ", aortaWidth: "厚さの時間変化", aortaWalls: "超音波画像での大動脈壁の自動追跡と厚さ測定",
    microHoloReal: "実際のホログラム、変位はシミュレーション",
    real: {
      microScan: "ピエゾステージが試料を動かし、どちらのアルゴリズムも粒子を追跡する",
      microLost: "変位が大きくなると Lucas-Kanade 単独では粒子を見失う",
      microKept: "DFT + Lucas-Kanade のハイブリッドは最後まで追跡する",
      clear0: "透明化開始時の脳切片、輪郭はセグメンテーション結果",
      clearRun: "測定で撮影したフレーム：72時間で切片が透明になり大きくなる",
      clear71: "72時間後",
      clearBack: "最初から",
      vortexDetect: "光渦中心の検出",
      vortexBad: "収差を与えたビーム",
      vortexFixed: "光渦センサに基づく補正後",
      holloApp: "アプリケーション HoLLoApp",
      holloRaw: "カメラの生ホログラム",
      holloAmp: "再構成：振幅",
      holloPhase: "再構成：位相",
      fpmOver: "脳オルガノイド切片の位相像",
      fpmPhase: "位相像の拡大",
      fpmAlign: "蛍光像の位置合わせ",
      fpmBoth: "重ね合わせ：核、ニューロン、アストロサイト",
      cornea2: "眼の中心の検出",
      cornea3: "中心周りのリングを長方形に展開",
      cornea4: "縞の信号を抽出し、2本の線を追跡",
      cornea5: "縞を眼の画像に戻して表示",
      dno1: "眼底写真",
      dno2: "ヘッセ行列フィルタで管状構造を強調",
      dno3: "抽出した血管とその中心線",
      dno4: "検出した血管分岐点"
    },
    il: {
      pixelsLow: "カメラの画素", pixelsHigh: "より細かい格子",
      holo: "ホログラム", phone: "スマートフォンで撮影した眼の写真",
      control: "カメラ・ステージ・照明を一つのクロックで制御", ledMatrix: "LEDアレイ", stage: "ステージ", camera: "カメラ",
      tracking: "粒子追跡：計算をGPUへ移行", stipple: "ボロノイ図による画像の点描"
    },
    credit: {
      holo: "ホログラム：Górski ら、J. Phys. Photonics 2026、CC BY 4.0",
      microshift: "ホログラムは QCI Lab での測定によるもの。グラフのデータ：Kalinowski ら、Optics Letters 2026、図5",
      clearaim: "画像と曲線は QCI Lab での測定によるもの。手法：Kalinowski ら、Advanced Imaging 2025",
      vortex: "Łukowicz ら、Optics Express 2026、論文図の切り抜き、イメージアニメーション",
      fpm: "Krysa ら、IEEE JSTQE 2026、© IEEE、論文図の切り抜き、イメージアニメーション",
      holloapp: "Górski ら、J. Phys. Photonics 2026、CC BY 4.0、論文図の切り抜きをアニメーション化",
      cornea: "写真：Mastropasqua ら、PLOS ONE 2017、CC BY 4.0；解析はイメージ",
      fundus: "写真：Mikael Häggström、Wikimedia Commons、CC0；解析はイメージ"
    }
  },
  cards: {
    kStypendium: { title: "Plus 奨学金", sub: "ワルシャワ工科大学 卓越研究イニシアチブ", chips: ["2025", "2026：研究部門の最上位区分"] }
  },
  lanes: { study: "学業", work: "仕事", project: "プロジェクト", outreach: "発表・受賞" },
  items: {
    bsc: {
      title: "工学士課程、技術物理学", place: "ヴロツワフ工科大学 技術基礎問題学部",
      lead: "ナノエンジニアリングを専門とする技術物理学の7学期。数学と一般物理から、固体物理とナノ構造を経て、光学、フォトニクス、プログラミングまで。",
      thesis: { about: "光ファイバープリフォームを調べるための装置。", supervisor: "Wacław Urbańczyk 教授" },
      learned: [
        "数学と物理の基礎：力学、電磁気学から量子力学、固体物理まで。",
        "物理光学、光ファイバー、分光学、光源と検出器。物理光学と光ファイバーの講義は Urbańczyk 教授が担当し、のちに私の学位論文の指導教員となりました。",
        "手続き型およびオブジェクト指向プログラミング、数値計算法、MATLAB、実験制御のための LabVIEW。",
        "実験室での作業：物理、電子工学、半導体、光ファイバー、さらに企業でのインターンシップ。"
      ],
      program: {
        title: "カリキュラム",
        groups: [
          ["数学", "代数学、解析学、確率論、物理数学"],
          ["物理", "一般物理（3学期）、解析力学と電磁気学、統計物理と熱力学、量子物理と量子力学、物理実験（2学期）"],
          ["固体とナノ構造", "固体物理（格子力学、半導体、磁気光学、磁性材料）、ナノ構造と誘電体の物理、低次元構造、エピタキシャルゼロ次元構造、コロイドナノ構造、スピントロニクス、2次元材料、半導体材料の評価と設計、結晶学とX線回折"],
          ["光学とフォトニクス", "物理光学、光ファイバーとフォトニック構造、固体光学、分光学、オプトエレクトロニクス、光源と検出器、光・マイクロエレクトロニクス技術"],
          ["プログラミングと計算", "プログラミング入門、手続き型およびオブジェクト指向プログラミング、物理の計算手法、MATLAB、LabVIEW（コンピュータ支援実験）、Origin によるデータ解析"],
          ["工学その他", "電子工学、製図、一般化学と物理化学、企業インターンシップ、英語 B2.2、スペイン語 A1"]
        ]
      }
    },
    msc: {
      title: "修士課程、光学", place: "ヴロツワフ工科大学 光学・フォトニクス工学専攻",
      lead: "応用光学の3学期。修士論文では、学士課程で始めたテーマを完成させました。プリフォームを調べる装置は、その形状を自動で測定する装置になりました。",
      facts: [["3", "学期、工学修士"], ["4.5", "最終成績（5.5 が最高）"]],
      thesis: {
        title: "光ファイバープリフォームの幾何学的パラメータの研究",
        about: "レーザー、カメラ、浸液セル、3台のステージからなる装置、合焦検出とプリフォームの後方にできるパターンを解析するアルゴリズム、多数の角度で繰り返す測定、そして全体を操作する自作のインターフェース。",
        supervisor: "Wacław Urbańczyk 教授"
      },
      program: {
        title: "専攻のカリキュラム",
        groups: [
          ["結像と画像処理", "光学結像理論、数値画像処理、光情報処理、リアルタイムビジョンシステム"],
          ["レーザー、ファイバー、フォトニクス", "レーザーとレーザー分光、フォトニックシステムの要素、光通信システム、光ファイバー中の非線形効果、非線形光学、量子光学入門、光変調器"],
          ["材料と技術", "オプトエレクトロニクス材料とフォトニック材料、光マイクロ技術、ナノ構造の光学特性"],
          ["数値計算とハードウェア", "光学の数値計算法、物理の数値計算法、マイクロプロセッサ、LabVIEW"]
        ],
        note: "学部が公開している専攻カリキュラムに基づきます。"
      }
    },
    phd: {
      title: "博士課程", place: "ワルシャワ工科大学 メカトロニクス学部",
      lead: "レンズレスホログラフィック顕微鏡において、カメラの画素サイズが課す分解能の限界を超えることをテーマとする博士研究。",
      thesis: {
        about: "三つの柱：ホログラフィック情報の多重化、サブピクセル変位の高精度推定、光波面の再構成。本研究は ERC プロジェクト NaNoLens の一部です。分野：自動制御、電子工学、電気工学、宇宙技術。",
        supervisor: "Maciej Trusiak 教授"
      },
      program: {
        title: "修了した科目",
        groups: [
          ["研究者の基礎技能", "Practical logic; Managing information and knowledge: the Scientist’s toolbox; Effective presentations in science, teaching and business; Legal and ethical aspects of research"],
          ["教育", "大学教育の方法論"],
          ["データ解析とモデリング", "Bayesian data analysis; Modeling of social behavior"],
          ["科学哲学", "Introduction to the Philosophy of Quantum Mechanics; The illusion of knowledge and the limits of cognition"]
        ]
      }
    },
    spie: {
      title: "SPIE 学生サークル", place: "ヴロツワフ工科大学",
      lead: "光学とフォトニクスの学生研究サークル。学士課程の終わり頃から在学中を通じて、活発なメンバーでした。"
    },

    pwr1: {
      title: "ソフトウェアエンジニア", place: "ヴロツワフ工科大学 Wacław Urbańczyk 教授の研究グループ",
      lead: "NCBR の助成プロジェクトでの雇用。このプロジェクトで光ファイバープリフォームの測定装置が生まれました。初めての仕事であり、アイデアから動く装置まで自分で仕上げた最初のプロジェクトです。",
      role: [
        "装置全体を制御するソフトウェア：レーザー、カメラ、直動ステージと回転ステージ。",
        "オートフォーカスと画像処理を備えた自動スキャン。",
        "ゼロから書いたインターフェースでのデータの保存と表示。"
      ],
      tags: ["機器制御", "オートフォーカス", "画像処理", "ユーザーインターフェース"]
    },
    feyenally: {
      title: "プログラマー", place: "FEYENALLY、ヴロツワフ",
      lead: "同社は、眼の写真をもとにスマートフォンで屈折異常を自分で調べられるモバイルツールを開発しています。",
      role: [
        "コンピュータビジョンと機械学習。",
        "学会での製品デモ。",
        "チーム外の人への成果の説明。"
      ],
      tags: ["コンピュータビジョン", "機械学習"]
    },
    pwr2: {
      title: "ソフトウェアエンジニア", place: "ヴロツワフ工科大学 Singular Optics Group",
      lead: "Mateusz Szatkowski 博士のグループで、NCN の助成プロジェクトとして、光渦を用いた実験のプログラミングと自動化を担当。",
      facts: [["4", "本、自分が貢献したグループの論文"], ["11", "個のコードリポジトリ"]],
      role: [
        "光渦の中心を検出する手法とその精度の検証。",
        "移動ステージ（Thorlabs 製ステージ用の自作ドライバを含む）と SLM・DMD 変調器の制御。",
        "CCD カメラのノイズなどのシミュレーション。",
        "装置のオートフォーカスと測定の自動化。"
      ],
      tags: ["MATLAB", "Python", "SLM と DMD", "Thorlabs ステージ", "光学シミュレーション"]
    },
    qci: {
      title: "QCI Lab 研究員", place: "ワルシャワ工科大学",
      lead: "Maciej Trusiak 教授のグループで、顕微鏡画像の再構成、位置合わせ、解析のアルゴリズムを開発。",
      facts: [["4", "本の学術誌論文"], ["3", "件の助成プロジェクト"]],
      role: [
        "アイデアから論文発表まで、自分の手法とツール。",
        "生物学・医学チームのためのデータ解析。",
        "機器ソフトウェア：産業用カメラ、ピエゾステージ、移動ステージ。Python と MATLAB で共通のインターフェース。",
        "プロジェクト：ERC NaNoLens（2025年から）、LIDER µHOLLO（2026年から）、INTENCITY（2026年から）。"
      ],
      tags: ["Python", "MATLAB", "PyTorch", "ホログラム再構成", "画像位置合わせ", "GPU"]
    },
    preforms: {
      title: "光ファイバープリフォームの測定装置", place: "ヴロツワフ工科大学 Wacław Urbańczyk 教授、NCBR 助成",
      lead: "プリフォーム（光ファイバーを線引きする元になるガラス棒）の形状と応力分布を自動で測定する装置。",
      facts: [["2", "本の学位論文：学士と修士"], ["第1", "著者、Proc. SPIE 論文"]],
      problem: "複数のクラッドと楕円形の屈折率分布をもつプリフォームは、ファイバーに線引きする前に測定する必要があります。測定は自動で、再現性がなければなりません。",
      role: [
        "装置の組み立てからソフトウェア、データの取得と解析まで、プロジェクト全体を担当しました。",
        "装置を組み立てました：レーザー、カメラ、対物レンズ、浸液セル、直動ステージ2台、回転ステージ1台。",
        "合焦検出と、ビームがプリフォームを通過した後にできるパターンを解析するアルゴリズムを開発しました。",
        "装置を制御し、データを保存して表示するプログラムをゼロから書きました。"
      ],
      how: [
        "プリフォームを屈折率を合わせた液体に浸し、レーザーで照明します。",
        "カメラがプリフォームの後方にできるパターンを記録し、オートフォーカスがピントを合わせます。",
        "ステージがプリフォームを回転させ、多数の角度で測定を繰り返します。",
        "一連の測定から、各断面でのプリフォームのプロファイルが得られます。"
      ],
      tags: ["光学系の構築", "オートフォーカス", "パターン解析", "ステージ制御", "ユーザーインターフェース"]
    },
    cornea: {
      title: "角膜の複屈折", place: "ヴロツワフ工科大学、Visual Optics Group と共同",
      lead: "角膜の色のついた複屈折パターンが写った眼の写真を解析するプログラム。",
      problem: "この研究では、子どもと大人の角膜の複屈折パターンを比較しました。多数の写真を比べるには、色のついた縞の走り方を自動で、しかも常に同じ方法で求める必要があります。",
      role: [
        "眼の中心を見つけ、虹彩を長方形に展開するプログラムを書きました。",
        "プログラムは色のついた縞を追跡し、パターンの縁を求めます。",
        "Ophthalmic and Physiological Optics 掲載論文の共著者です。"
      ],
      tags: ["画像処理", "構造の追跡", "パターンの幾何学的解析"]
    },
    doctors: {
      title: "眼科医向けソフトウェア", place: "眼科医との共同作業",
      lead: "医用画像を解析する二つのツール。在学中に、助成プロジェクトとは別に作りました。",
      role: [
        "OCT 画像：血管とその分岐を検出し、糖尿病などに特徴的な異常を指摘しやすくします。",
        "大動脈の超音波動画：血管壁を検出し、動画全体で追跡して、厚さの変化を測定します。"
      ],
      how: [
        "ヘッセ行列フィルタが、指定した半径の管状構造を強調します。",
        "その結果から、血管の中心線と分岐点が得られます。",
        "超音波動画では、血管壁を対にして1フレームずつ追跡します。"
      ],
      tags: ["ヘッセ行列フィルタ", "エッジ検出", "動画での追跡"]
    },
    vortex: {
      title: "光渦：シミュレーション、検出、自動化", place: "Singular Optics Group、Mateusz Szatkowski 博士、NCN 助成",
      lead: "通常の光スポットの役割を光渦が担う波面センサー。",
      facts: [["4", "本の論文：Optics Express、JOSA A、SoftwareX、FiO + LS"]],
      problem: "このセンサーはシャック・ハルトマンセンサーと同じように働き、波面の形を多数の点の変位から読み取ります。そのため、収差やノイズがあっても、各光渦の中心をサブピクセル精度で求めなければなりません。",
      role: [
        "光渦をシミュレーションし、その中心をサブピクセル精度で検出する手法を開発しました。",
        "光渦の位置から波面を再構成する処理を書きました。",
        "装置を自動化しました：移動ステージ、オートフォーカス、ビーム変調器。",
        "MATLAB で SLM ドライバを書きました。のちにこれを土台として、ビーム整形の完全なアプリケーションが作られました（SoftwareX 2024）。",
        "FiO + LS 2023 の論文のデータは、すべて私のシミュレーション・検出スクリプトによるものです。"
      ],
      how: [
        "ビームは、各サブ開口に光渦を作る光学系を通ります。",
        "カメラが光渦の格子を記録し、プログラムがその中心を見つけます。",
        "中心の変位から、波面が局所的にどう傾いているかがわかります。",
        "傾きから波面全体の形を再構成します。"
      ],
      tags: ["MATLAB", "Python", "光学シミュレーション", "サブピクセル検出", "SLM と DMD", "オートフォーカス"]
    },
    clearaim: {
      title: "ClearAIM：組織透明化のモニタリング", place: "QCI Lab、生物学チームと共同",
      lead: "組織切片が光学的透明化の過程でどのように透明になっていくかを自動で測定するツール。",
      facts: [["> 95%", "セグメンテーションの IoU"], ["数十万", "フレームを自動解析"], ["第1", "著者、Advanced Imaging 論文"]],
      problem: "透明化した切片はほとんど透けて見えるため、従来のしきい値処理では輪郭を見失います。また、何時間にもわたる測定のフレームを手作業で縁取ることは現実的ではありません。",
      role: [
        "セグメンテーションからレポートまで、ツール全体を設計して書きました。",
        "SAM モデル、のちに SAM2 による切片のセグメンテーションを導入しました。",
        "面積と透明度の時間変化の測定と、組織・溶液・切片の厚さを比較するレポートを追加しました。",
        "2026年には、チームが数年かけて蓄積した測定データベース全体を扱えるようにツールを拡張し、データの完全性チェックも加えました。",
        "プログラミング経験のない同僚が、このツールを一人で使えるように指導しました。"
      ],
      how: [
        "カメラが、何時間にもわたる透明化の間、切片を記録します。",
        "セグメンテーションモデルが、各フレームで切片のマスクを見つけます。",
        "マスクから面積と透明度を計算します。",
        "レポートが、組織・溶液・厚さごとの曲線を比較します。"
      ],
      tags: ["Python", "SAM と SAM2", "PyTorch", "OpenCV", "セグメンテーション", "時系列"]
    },
    fpm: {
      title: "FPM-Align：位相画像と蛍光画像を重ねる", place: "QCI Lab",
      lead: "同じ試料の位相画像と蛍光画像を自動で重ね合わせるツール。",
      problem: "二つの画像は同じ場所を写していますが、見た目がまったく異なるため、単純な輝度のマッチングでは合いません。",
      role: [
        "KAZE 特徴点に基づくツールを MATLAB と Python で書きました。",
        "複数のアフィン変換推定器を組み合わせる汎用クラスを開発しました。",
        "画像の動的なスケーリングでマッチングを高速化しました。",
        "このツールは脳オルガノイドの研究で使われました。私はその論文の共著者です。"
      ],
      how: [
        "両方の画像で特徴点を検出します。",
        "対応する点の組からアフィン変換が決まります。",
        "蛍光画像を変換し、位相画像に重ねます。"
      ],
      tags: ["MATLAB", "Python", "マルチモーダル位置合わせ", "KAZE 特徴点", "アフィン推定器"]
    },
    microshift: {
      title: "ホログラフィーにおけるナノメートル変位追跡", place: "QCI Lab、ERC プロジェクト NaNoLens",
      lead: "ホログラムから、数十ナノメートルの試料変位を検出する手法。",
      facts: [["50 nm", "確実に検出できた最小ステップ"], ["第1", "著者、Optics Letters 論文"]],
      problem: "試料の動きはカメラの1画素よりはるかに小さく、ホログラムにはノイズがあります。単一の画像位置合わせ手法は、頑健か高精度かのどちらかです。",
      role: [
        "変位が既知の測定データで、画像位置合わせ手法（位相相関、Lucas-Kanade、ECC）を比較しました。",
        "ハイブリッド手法を提案しました：粗い推定に位相相関、細かい推定に Lucas-Kanade。",
        "カメラとピエゾステージを使って測定を行いました。",
        "筆頭著者として論文を執筆しました。"
      ],
      how: [
        "ピエゾステージが試料を決まったステップで動かし、カメラがホログラムを記録します。",
        "位相相関（DFT）が変位を粗く求めます。",
        "Lucas-Kanade アルゴリズムが、結果を1画素以下まで反復的に精密化します。",
        "結果を、ステージに指令した動きと比較します。"
      ],
      tags: ["Python", "MATLAB", "画像位置合わせ", "DFT", "Lucas-Kanade", "ピエゾステージ"]
    },
    holloapp: {
      title: "HoLLoApp：レンズレス顕微鏡での再構成", place: "QCI Lab、チームプロジェクト",
      lead: "生のホログラムから試料の振幅と位相を取り出す、チームのオープンなアプリケーション。私はそのコードに貢献し、論文の共著者です。",
      how: [
        "対物レンズのないカメラが試料のホログラムを記録します。",
        "アプリケーションが光波を試料面まで数値的に伝搬させます。",
        "結果は二つの画像、振幅と位相です。"
      ],
      tags: ["ホログラム再構成", "オープンソース"]
    },

    opto2021: {
      title: "OPTO 2021 会議の運営", place: "オンライン",
      lead: "光学の国際会議。2021年はオンラインで開催されました。",
      event: { type: "会議運営" },
      role: [
        "広報資料と定期的な告知。",
        "会議のウェブサイトと参加登録。",
        "参加者や著者との連絡。"
      ]
    },
    opto2024: {
      title: "OPTO 2024 での口頭発表", place: "プラハ",
      lead: "シミュレーションの結果：光渦の位置は、ガウスビームの位置よりも高精度に、かつノイズに強く求められます。",
      event: { type: "口頭発表", name: "OPTO 2024", date: "2024年7月22–26日", title: "Gaussian and Laguerre-Gaussian Localization Precision under Noise" }
    },
    summer2024: {
      title: "Warsaw Summer School on Advanced Optical Imaging", place: "ワルシャワ",
      lead: "先端光学イメージングのサマースクール。構造化光を用いた波面センサーを発表し、QCI Lab を知りました。その1か月後に同ラボに加わりました。",
      event: { type: "サマースクールと発表", name: "Warsaw Summer School on Advanced Optical Imaging", date: "2024年9月3–5日", title: "Spatial Light Modulator-based Wavefront Sensor with Structured Light" }
    },
    munich2025: {
      title: "SPIE Optical Metrology での口頭発表", place: "ミュンヘン",
      lead: "ClearAIM を発表しました：組織透明化中の切片の透明度と面積の自動測定。渡航費の一部は、ワルシャワ工科大学の卓越研究イニシアチブ（IDUB）の助成を受けました。",
      event: { type: "口頭発表", name: "SPIE Optical Metrology 2025", date: "2025年6月23–26日", title: "Dynamic quantitative monitoring of tissue optical clearing" }
    },
    pko2025: {
      title: "ポーランド光学会議でのポスター発表", place: "ジェシュフ",
      lead: "ClearAIM に関するポスター：セグメンテーションモデル SAM による組織透明化の解析。",
      event: { type: "ポスター", name: "Polska Konferencja Optyczna 2025（ポーランド光学会議）", date: "2025年6月30日 – 7月3日" }
    },
    stypendium: {
      title: "Plus 奨学金（Stypendium Plus）", place: "ワルシャワ工科大学 卓越研究イニシアチブ（IDUB）",
      lead: "「卓越研究イニシアチブ – 研究大学」プログラムによる博士課程学生向けの奨学金。研究成果に対して授与されます。",
      facts: [["2×", "受給：2025年と2026年"], ["最上位", "区分、2026年の研究基準"]],
      event: { type: "表彰" }
    },
    reviews: {
      title: "学術誌の査読", place: "JOSA A、Optics Letters など",
      lead: "光学分野の学術誌の原稿を査読しています。テーマ：ナノメートルスケールの変位測定、定量位相イメージング、タイコグラフィ顕微鏡。JOSA A の査読は、編集者からの直接の依頼によるものです。",
      facts: [["4", "件の査読（2026年8月時点）"]],
      event: { type: "学術コミュニティへの貢献" }
    },
    cpsoc2026: {
      title: "CPSOC 2026 ポスター発表", place: "Pec pod Sněžkou",
      lead: "ホログラフィーにおけるハイブリッド変位追跡手法のポスター。Optics Letters の論文で述べた手法と同じものです。",
      event: { type: "ポスター P-06", name: "24th Czech-Polish-Slovak Optical Conference on Wave and Quantum Aspects of Contemporary Optics", date: "2026年9月14–18日", title: "Hybrid Spectral-Spatial Domain Registration for Nanometric Tracking in Digital In-Line Holographic Microscopy" }
    }
  }
};
