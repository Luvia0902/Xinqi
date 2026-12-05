/* ==========================================================================
   全站預設資料（八大靈性服務、價目、見證、專欄、Q&A、品牌設定與版面排序）
   ========================================================================== */
(function (global) {
  const STORAGE_KEY = "universe_light_soul_config_v1";

  const DEFAULT_SITE_DATA = {
    brand: {
      name: "宇宙之光心靈療癒",
      englishName: "Universe Light Soul",
      symbol: "✦",
      tagline: "連結高頻宇宙光流，喚醒內在神性與靈魂藍圖",
      description:
        "結合阿卡西紀錄、希塔療癒、靈氣能量與廟宇神聖傳訊，陪伴每位靈魂穿越迷惘、釋放深層印記，回到平靜、豐盛與清醒的生命軌道。",
      lineId: "@universelightsoul",
      lineUrl: "https://line.me/R/ti/p/@universelightsoul",
      instagram: "@universe.light.soul",
      email: "hello@universelightsoul.com",
      location: "台北市大安區光頻靜心空間（預約制 / 全球線上同步）",
      hours: "週二至週日 10:30 – 20:30（週一公休）",
      copyright: "© 2026 宇宙之光心靈療癒 Universe Light Soul. All Rights Reserved."
    },
    theme: {
      bgDeep: "#070614",
      accentGold: "#ebc886",
      accentViolet: "#a78bfa"
    },
    homeHero: {
      kicker: "✦ COSMIC LIGHT & SOUL HEALING",
      title: "在宇宙之光中，聽見靈魂最溫柔的指引",
      subtitle:
        "當外在世界喧囂紛亂，答案始終安住在你的光裡。透過八大靈性療癒系統與神聖傳訊，協助你清理能量淤塞、對齊靈魂使命，迎向豐盛與內在自由。",
      primaryCta: "立即預約一對一療癒",
      secondaryCta: "探索八大靈性服務",
      stats: [
        { value: "2,800+", label: "累計一對一療癒個案" },
        { value: "98.6%", label: "個案深度共鳴推薦" },
        { value: "8 大系統", label: "東西方整合能量療癒" }
      ]
    },
    pageSections: {
      index: [
        { id: "hero", label: "首頁主視覺 Hero", visible: true },
        { id: "featuredServices", label: "精選八大靈性服務", visible: true },
        { id: "philosophy", label: "療癒理念與三大承諾", visible: true },
        { id: "featuredTestimonials", label: "客戶見證精選", visible: true },
        { id: "featuredArticles", label: "最新廟宇傳訊與專欄", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      about: [
        { id: "aboutHero", label: "關於我們頁首", visible: true },
        { id: "founder", label: "創辦人與療癒師介紹", visible: true },
        { id: "values", label: "核心價值與能量倫理", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      services: [
        { id: "servicesHero", label: "八大服務頁首", visible: true },
        { id: "servicesGrid", label: "八大靈性療癒列表", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      pricing: [
        { id: "pricingHero", label: "服務價目頁首", visible: true },
        { id: "pricingPlans", label: "價目方案與切換", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      testimonials: [
        { id: "testimonialsHero", label: "客戶見證頁首", visible: true },
        { id: "testimonialsGrid", label: "客戶見證牆", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      articles: [
        { id: "articlesHero", label: "專欄頁首", visible: true },
        { id: "articlesGrid", label: "廟宇傳訊與身心靈專欄", visible: true }
      ],
      faq: [
        { id: "faqHero", label: "常見問題頁首", visible: true },
        { id: "faqAccordion", label: "Q&A 手風琴列表", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      booking: [
        { id: "bookingHero", label: "預約諮詢頁首", visible: true },
        { id: "bookingForm", label: "預約表單與 LINE 複製", visible: true }
      ]
    },
    about: {
      kicker: "✦ ABOUT UNIVERSE LIGHT SOUL",
      title: "以純淨之光為橋，連結天地智慧與日常覺醒",
      subtitle: "我們相信真正的靈性不是逃離現實，而是帶著清明與愛，活出腳踏實地的豐盛人生。",
      healerName: "星語療癒師 Aurelia",
      healerTitle: "宇宙之光創辦人｜高階阿卡西解讀師｜希塔療癒認證導師｜廟宇傳訊者",
      healerSymbol: "☽",
      bio1: "歷經十餘年東西方能量修習與實務個案累積，星語療癒師擅長將西方細膩的潛意識與能量療癒技術，結合東方古老廟宇神聖傳訊的慈悲智慧，為現代人提供既溫柔又具落地行動力的靈魂指引。",
      bio2: "每一次個案都是一場神聖的共鳴。我們不製造恐懼、不強加依賴，而是陪伴你看見自身原本就具足的光與力量，找回對生命的信任與主導權。",
      credentials: [
        "國際阿卡西紀錄高階解讀師",
        "美國 THInK 希塔療癒認證執行師",
        "臼井靈氣師父級（Reiki Master）",
        "家族系統排列與業力療癒引導師",
        "東方神聖場域與廟宇傳訊實踐者"
      ],
      values: [
        {
          icon: "✧",
          title: "純淨中立的管道",
          desc: "每次療癒前皆進行嚴謹的能量淨化與結界保護，確保傳遞的訊息純粹、慈悲且以個案最高福祉為依歸。"
        },
        {
          icon: "◎",
          title: "靈性與現實並重",
          desc: "不只看見能量層面的根源，更提供具體可執行的日常轉化練習，讓療癒真正落實於關係、事業與財務。"
        },
        {
          icon: "❋",
          title: "絕對隱私與尊重",
          desc: "所有個案紀錄與生命故事皆嚴格保密，在無批判、完全安全的高頻空間中，讓靈魂得以安心敞開。"
        }
      ]
    },
    services: [
      {
        id: "akashic",
        icon: "📜",
        tag: "靈魂資料庫",
        title: "阿卡西紀錄深度解讀",
        shortDesc: "開啟靈魂的宇宙圖書館，洞察今生天賦、關係課題、事業方向與反覆卡關的深層原因。",
        fullDesc:
          "阿卡西紀錄（Akashic Records）記載著每個靈魂從誕生至今的所有旅程、選擇與潛能。透過神聖祈禱文連結你的靈魂紀錄，我們將與你的指導靈與高我對話，針對感情、職涯、金錢流向與生命使命提供清晰、溫柔且具前瞻性的指引。",
        duration: "90 分鐘",
        price: "NT$ 3,600",
        suitableFor: "面臨人生重大抉擇、想知道天賦使命、或渴望釐清伴侶與人際靈魂契約者。"
      },
      {
        id: "theta",
        icon: "🌌",
        tag: "潛意識重塑",
        title: "希塔療癒信念挖掘",
        shortDesc: "進入 θ 腦波深層頻率，溫柔拔除限制性信念與原生家庭創傷，下載豐盛與自我價值感。",
        fullDesc:
          "許多努力卻仍感匱乏或關係受阻的狀態，往往源自潛意識底層的隱形程式。希塔療癒透過深層挖掘技術，精準找到核心根源信念，在最高造物主純粹的光與愛中釋放恐懼、愧疚與委屈，並重新下載安全感、自信與顯化豐盛的頻率。",
        duration: "90 分鐘",
        price: "NT$ 3,800",
        suitableFor: "長期自我懷疑、金錢留不住、重複遇到相似感情模式或渴望深層情緒釋放者。"
      },
      {
        id: "reiki",
        icon: "✨",
        tag: "能量修復",
        title: "宇宙靈氣能量平衡",
        shortDesc: "引導高頻生命能量流經全身氣場，舒緩焦慮失眠與身心耗竭，重啟自癒與平靜狀態。",
        fullDesc:
          "靈氣（Reiki）是一種溫和而強大的宇宙生命能量。無論透過實體雙手傳導或遠距量子共振，皆能有效清理停滯的情緒濁氣、修補氣場破洞，幫助高度緊繃的神經系統回歸深度放鬆，特別適合高壓職場人士與高敏感族群。",
        duration: "60 分鐘",
        price: "NT$ 2,400",
        suitableFor: "經常感到疲憊、容易吸收他人負能量、淺眠焦慮或需要快速補充能量者。"
      },
      {
        id: "pastlife",
        icon: "⏳",
        tag: "靈魂溯源",
        title: "前世回溯與靈魂藍圖",
        shortDesc: "溫柔回溯影響今生的前世記憶片段，解除舊有誓言與業力糾纏，找回遺落的靈魂碎片。",
        fullDesc:
          "某些莫名的恐懼、一見如故的宿命感，或對特定場域的強烈悸動，常與靈魂過往印記息息相關。在安全清醒的引導下，我們帶你看見關鍵前世片段，理解靈魂學習的課題並溫柔切斷不再適用的古老誓言（如貧窮誓言、犧牲誓言）。",
        duration: "100 分鐘",
        price: "NT$ 4,200",
        suitableFor: "對特定關係或恐懼有強烈宿命感、希望完整理解靈魂成長脈絡者。"
      },
      {
        id: "chakra",
        icon: "🪷",
        tag: "脈輪光體",
        title: "七大脈輪清理與光體活化",
        shortDesc: "全面掃描並調頻海底輪至頂輪的能量中心，打通身心氣脈，提升直覺力與顯化磁場。",
        fullDesc:
          "透過能量感知結合音叉、水晶光頻與引導冥想，逐一檢測七大脈輪的過旺或阻塞狀態。清理負面乙太管線後，將高頻金色與紫羅蘭光流注入光體，讓你的行動力、心輪敞開度與第三眼直覺恢復和諧共振。",
        duration: "75 分鐘",
        price: "NT$ 3,000",
        suitableFor: "感覺能量停滯、直覺變鈍、創意卡關或剛結束一段耗能關係者。"
      },
      {
        id: "temple",
        icon: "🏮",
        tag: "東方神聖傳訊",
        title: "廟宇神聖傳訊與神諭指引",
        shortDesc: "連結東方慈悲神明與守護靈智慧，轉譯高頻神諭訊息，為流年運勢與人生轉折點燈。",
        fullDesc:
          "融合東方廟宇文化與純淨高頻傳訊，以不迷信、不恐嚇的現代靈性視角，協助你接收來自有緣神明、菩薩或東方守護靈的慈悲叮嚀。內容涵蓋流年能量重點、貴人方位、心性修煉與具體轉運祝福建議。",
        duration: "60 分鐘",
        price: "NT$ 2,800",
        suitableFor: "與東方神明有深厚連結、面臨流年轉換、創業決策或想了解守護靈訊息者。"
      },
      {
        id: "ancestral",
        icon: "🌿",
        tag: "家族系統",
        title: "祖先業力與家族能量療癒",
        shortDesc: "溫柔看見並釋放代代相傳的家族情緒模式與匱乏印記，承接祖先的祝福而非重擔。",
        fullDesc:
          "我們不僅繼承家族的基因，也常無意識承擔了上一代未竟的遺憾與焦慮。透過光頻家族系統療癒，我們向祖先表達敬意，將不屬於你的重擔溫柔歸還，並開啟家族愛與豐盛的流動，為自己與下一代建立全新起點。",
        duration: "90 分鐘",
        price: "NT$ 3,900",
        suitableFor: "覺得自己重複父母的婚姻或財務困境、與原生家庭關係緊繃者。"
      },
      {
        id: "space",
        icon: "💎",
        tag: "場域結界",
        title: "居家空間淨化與水晶陣配置",
        shortDesc: "清理住宅或工作室的殘留濁氣與低頻印記，量身規劃高頻能量水晶陣與聚財安神結界。",
        fullDesc:
          "環境能量深刻影響居住者的睡眠、情緒與運勢。我們提供遠距或到府空間能量掃描與淨化儀式，並依據空間格局與居住者需求，設計專屬的水晶陣擺放與日常維護指引，讓家成為真正滋養靈魂的聖殿。",
        duration: "75 分鐘",
        price: "NT$ 3,500",
        suitableFor: "剛搬新家、開店創業、家中氣氛沉重或希望提升睡眠與聚財磁場者。"
      }
    ],
    pricingCategories: [
      { id: "single", label: "單次深度療癒" },
      { id: "bundle", label: "靈魂蛻變套組" },
      { id: "remote", label: "遠距／空間專案" }
    ],
    pricingPlans: [
      {
        id: "p1",
        category: "single",
        name: "靈氣脈輪輕修復",
        price: "NT$ 2,400",
        duration: "60 分鐘｜線上／實體",
        featured: false,
        badge: "",
        desc: "適合初次體驗能量療癒，快速釋放壓力與情緒緊繃。",
        features: [
          "全身氣場掃描與能量狀態回饋",
          "宇宙靈氣深度灌注與放鬆",
          "負面乙太管線溫柔清理",
          "課後專屬 7 日能量穩固建議"
        ]
      },
      {
        id: "p2",
        category: "single",
        name: "阿卡西 × 希塔雙重解讀療癒",
        price: "NT$ 4,600",
        duration: "110 分鐘｜最受歡迎",
        featured: true,
        badge: "最推薦",
        desc: "先看清靈魂藍圖，再立即拔除核心阻礙信念，一次到位。",
        features: [
          "阿卡西紀錄靈魂藍圖與課題解讀",
          "希塔療癒深層限制性信念挖掘",
          "高頻豐盛與愛之感覺下載",
          "全程重點文字摘要與 14 日追蹤"
        ]
      },
      {
        id: "p3",
        category: "single",
        name: "廟宇神聖傳訊流年指引",
        price: "NT$ 2,800",
        duration: "60 分鐘｜線上／實體",
        featured: false,
        badge: "",
        desc: "連結東方高頻守護智慧，為未來半年至一年的選擇點燈。",
        features: [
          "有緣神明與守護靈核心訊息轉譯",
          "事業、感情與健康流年能量提醒",
          "個人專屬祈福與行善轉運建議",
          "高頻祝福能量點化"
        ]
      },
      {
        id: "p4",
        category: "bundle",
        name: "21 天靈魂喚醒三部曲",
        price: "NT$ 9,800",
        duration: "3 次 × 90 分鐘（原價 NT$ 11,400）",
        featured: true,
        badge: "人氣蛻變",
        desc: "專為處於人生轉折期、渴望徹底翻轉舊模式的靈魂設計。",
        features: [
          "第 1 堂：阿卡西紀錄釐清生命藍圖",
          "第 2 堂：希塔深層潛意識與情緒釋放",
          "第 3 堂：七大脈輪活化與顯化對齊",
          "21 天 LINE 溫柔文字陪伴與冥想音檔"
        ]
      },
      {
        id: "p5",
        category: "bundle",
        name: "深度家族與前世圓滿專案",
        price: "NT$ 12,800",
        duration: "4 次 × 90 分鐘（原價 NT$ 15,600）",
        featured: false,
        badge: "",
        desc: "從家族根源到前世誓言全面清理，迎向全新生命週期。",
        features: [
          "祖先業力與家族能量系統療癒",
          "前世回溯與舊誓言解除儀式",
          "兩次客製化希塔信念重建",
          "專屬光頻祝福水晶小禮一份"
        ]
      },
      {
        id: "p6",
        category: "remote",
        name: "居家／工作室空間淨化結界",
        price: "NT$ 3,500",
        duration: "75 分鐘｜遠距平面圖／到府另議",
        featured: false,
        badge: "",
        desc: "重塑空間磁場，讓居住與辦公環境成為高頻滋養場域。",
        features: [
          "空間能量場掃描與濁氣淨化",
          "空間光柱與防禦結界建立",
          "量身訂製水晶陣配置圖",
          "日常空間養護儀式指南"
        ]
      },
      {
        id: "p7",
        category: "remote",
        name: "遠距連續 7 日光頻祝福",
        price: "NT$ 2,200",
        duration: "連續 7 晚遠距傳送",
        featured: true,
        badge: "高頻護持",
        desc: "適合面臨考試、手術、專案衝刺或低潮期需要持續光流護持者。",
        features: [
          "每晚 20 分鐘遠距靈氣與紫羅蘭火焰淨化",
          "第 1 日與第 7 日能量變化文字回饋",
          "專屬個人正向肯定語錄",
          "免約時間，睡前輕鬆接收能量"
        ]
      }
    ],
    testimonials: [
      {
        id: "t1",
        name: "林小姐・品牌主理人",
        service: "阿卡西紀錄 × 希塔療癒",
        category: "事業豐盛",
        rating: 5,
        quote:
          "原本在創業與轉型之間焦慮了大半年，做完阿卡西解讀後整個腦袋像被撥開迷霧一樣清晰！希塔挖掘更讓我發現自己潛意識裡害怕『成功會失去自由』的信念，釋放完兩週內竟然順利簽下兩個理想合作案。"
      },
      {
        id: "t2",
        name: "陳先生・軟體工程師",
        service: "宇宙靈氣能量平衡",
        category: "身心釋放",
        rating: 5,
        quote:
          "本來對能量療癒半信半疑，但長期高壓失眠讓我決定試試看。遠距靈氣過程中雙手明顯感覺溫熱、胸口緊繃慢慢化開，當晚睡了這半年來最沉的一覺，真的很神奇又很安心。"
      },
      {
        id: "t3",
        name: "張小姐・插畫家",
        service: "廟宇神聖傳訊",
        category: "神諭指引",
        rating: 5,
        quote:
          "星語老師轉譯的媽祖與觀音訊息非常溫柔，完全沒有傳統問事的壓迫感，反而點出我一直忽略的內在委屈。聽完眼淚直接掉下來，感覺真的被深深接住與祝福。"
      },
      {
        id: "t4",
        name: "吳小姐・心理助人工作者",
        service: "祖先業力與家族能量療癒",
        category: "關係療癒",
        rating: 5,
        quote:
          "一直覺得自己在感情裡總是不自覺過度付出，透過家族能量療癒看見了外婆與媽媽那一代的隱忍模式。儀式結束後，我第一次打從心底覺得自己值得被溫柔對待，和伴侶的溝通也變得好輕鬆。"
      },
      {
        id: "t5",
        name: "黃小姐・美業空間經營者",
        service: "居家空間淨化與水晶陣",
        category: "空間磁場",
        rating: 5,
        quote:
          "新工作室剛裝潢好總覺得悶悶的、客人留不住。請老師做完空間淨化並照著配置白水晶與黃水晶陣後，不只我自己進門心情變超好，連客人都說店裡氣場很舒服、很想多待一會兒！"
      },
      {
        id: "t6",
        name: "許小姐・自由接案設計師",
        service: "21 天靈魂喚醒三部曲",
        category: "事業豐盛",
        rating: 5,
        quote:
          "這 21 天是我人生最值得的投資。從一開始的自我懷疑，到第三週穩穩站回自己的力量裡，老師每次給的日常練習都很接地氣，讓我真正把靈性活進每一天的選擇裡。"
      }
    ],
    articles: [
      {
        id: "a1",
        category: "廟宇傳訊",
        date: "2026-11-28",
        readTime: "4 分鐘閱讀",
        title: "【觀音菩薩冬日傳訊】別急著追趕外在的浪，先安穩你內在的舟",
        excerpt:
          "在年末能量快速翻轉的時刻，許多靈魂感到莫名疲憊與急躁。慈悲光流提醒我們：放慢腳步不是停滯，而是在為明年的躍升校準方向。",
        content: [
          "在近日清晨靜心連結時，一道如月光般清澈柔和的白金色光流緩緩降臨。這份來自觀音慈悲場域的訊息，特別獻給此刻正覺得『我是不是不夠快、不夠好』的你。",
          "訊息中說道：「孩子，大海起風時，最有力量的不是拼命划槳的人，而是懂得收帆、穩住船心的人。你過去一年的每一滴汗水與眼淚，宇宙都已悉數記下，沒有一步是白走的。」",
          "年末是能量結算與重新定錨的黃金期。建議這週為自己留出三個 15 分鐘的空白時段，關掉手機通知，雙手輕放胸口，深呼吸三次並對自己說：『我允許自己先休息，我已走在最適合我的時間軸上。』",
          "當你不再用焦慮推動自己，真正屬於你的貴人與機會，反而會在最平靜的時刻自然靠岸。"
        ]
      },
      {
        id: "a2",
        category: "身心靈覺察",
        date: "2026-11-15",
        readTime: "5 分鐘閱讀",
        title: "為什麼越努力想顯化豐盛，卻越覺得匱乏？三個潛意識隱形卡點",
        excerpt:
          "寫滿了感恩日記、每天念肯定語，金錢與機會卻依然停滯？關鍵往往不在表意識的努力，而在底層未被看見的安全感印記。",
        content: [
          "在無數次希塔療癒與阿卡西個案中，我們最常聽到的一句話就是：「老師，我明明很努力了，也做了很多顯化練習，為什麼還是卡住？」",
          "第一個常見卡點是『把努力與痛苦綁定』。如果潛意識相信「錢必須很辛苦才賺得到」，那麼當輕鬆的機會靠近時，你反而會下意識推開它或覺得不配得。",
          "第二個卡點是『家族忠誠度』。有時我們不敢比父母過得更輕鬆豐盛，因為內心深處害怕一旦過得太好，就會與原生家庭產生距離感。",
          "第三個卡點則是『用匱乏的頻率去許願』。真正的顯化不是從「我好缺，拜託給我」出發，而是先在日常微小的事物裡練習感受「我此刻已經被支持著」。當頻率對齊了，外在實相就會開始溫柔回應你。"
        ]
      },
      {
        id: "a3",
        category: "廟宇傳訊",
        date: "2026-10-30",
        readTime: "4 分鐘閱讀",
        title: "【月老與心輪智慧】真正的靈魂伴侶，會讓你更像自己而不是更委屈",
        excerpt:
          "在感情裡總是不斷猜測與消耗？這篇神聖傳訊帶你分辨「業力拉扯」與「靈魂共振」的差別，重新打開健康的心輪磁場。",
        content: [
          "許多人在走進廟宇祈求姻緣時，心裡帶著的是對孤單的恐懼，或是想證明自己值得被愛。但高頻的愛之智慧溫柔地提醒：帶著空洞去尋找另一半，只會吸引來同樣想索取的人。",
          "業力關係往往伴隨著劇烈的情緒起伏、反覆的推拉與不斷縮小的自我；而高頻共振的伴侶關係，雖然依然會有磨合，但核心底色是安心、尊重與共同成長。",
          "試著在今晚靜心時觀想一道粉金色的光流進心輪，先對過去在愛裡受過傷的自己說聲謝謝。當你不再為了留住誰而委屈自己，真正與你同頻的靈魂，才能在光裡認出你。"
        ]
      },
      {
        id: "a4",
        category: "能量保養",
        date: "2026-10-12",
        readTime: "3 分鐘閱讀",
        title: "高敏感族群必學：每天 3 分鐘氣場淨化與能量結界法",
        excerpt:
          "搭完捷運、開完會就覺得莫名疲憊想哭？學會簡單有效的金色光球保護法，不再無意識吸收周遭人的低頻情緒。",
        content: [
          "如果你總是能瞬間察覺別人的不開心，或在人多的地方很快耗盡電力，這代表你的能量感知天線非常敏銳，是一份珍貴的天賦，只是需要加上一層溫柔的濾網。",
          "每天出門前，花 1 分鐘閉上眼睛，想像頭頂上方降下一道溫暖的金色光瀑，由頭頂流向腳底，將殘留的雜訊沖入大地轉化。",
          "接著觀想自己被一顆半透明、閃耀著金紫色微光的光球包圍，並在心裡設定意圖：『這道光球只允許愛、清晰與善意流進來，不屬於我的情緒將溫柔滑落。』",
          "晚上回家洗澡時，搭配粗鹽輕搓肩膀與後頸，就能讓整天的疲憊徹底歸零，保持輕盈明亮的磁場。"
        ]
      }
    ],
    faqs: [
      {
        id: "f1",
        q: "線上遠距療癒的效果，會不會比實體見面差？",
        a: "完全不會！能量與意識不受空間與距離限制。我們有超過七成的個案來自海外或台灣各地，皆透過線上語音／視訊進行。許多個案回饋，在家中熟悉的環境更能徹底放鬆，反而更容易進入深層療癒狀態。"
      },
      {
        id: "f2",
        q: "我完全沒有靈性經驗或體質，也可以預約嗎？",
        a: "當然可以！靈性療癒不需要任何特殊體質或背景。療癒師會用平易近人、貼近日常的語言引導你，你只需要帶著開放的心，把目前遇到的困擾或想了解的問題告訴我們即可。"
      },
      {
        id: "f3",
        q: "八大服務這麼多，不知道該選哪一項怎麼辦？",
        a: "你可以先在「預約諮詢」表單中選擇『由療癒師為我推薦最適合項目』，並簡述你目前的狀態（例如感情、事業、情緒或運勢）。我們會在 LINE 上免費為你初步評估並給予建議。"
      },
      {
        id: "f4",
        q: "療癒前需要做什麼準備？可以錄音或做筆記嗎？",
        a: "建議提前準備 2～4 個最想釐清的問題、一杯溫開水，以及安靜不受打擾的空間。個案過程歡迎自行做筆記，部分解讀項目也開放個人留存錄音（不對外公開），方便日後反覆回味。"
      },
      {
        id: "f5",
        q: "療癒後會不會有「好轉反應」或情緒波動？",
        a: "少數個案在深層能量清理後的 1～3 天內，可能會覺得特別想睡、多夢或短暫釋放情緒，這是身體與潛意識正在重新整合的自然現象。多喝溫水、早點休息即可平穩度過，若有任何疑問也可隨時透過 LINE 聯繫我們。"
      },
      {
        id: "f6",
        q: "靈性療癒可以取代醫療或心理諮商嗎？",
        a: "不行喔！靈性與能量療癒屬於身心靈輔助與自我探索工具，不能取代專業醫師診斷、藥物治療或臨床心理諮商。若您目前有身心醫療需求，請務必持續配合專業醫療照護。"
      }
    ],
    ctaBanner: {
      kicker: "✦ BEGIN YOUR JOURNEY",
      title: "準備好為靈魂開啟下一段光之旅程了嗎？",
      desc: "無論你此刻正處於迷惘、轉折或渴望突破，我們都在這裡以溫柔而穩定的光，陪伴你看見答案。",
      buttonText: "前往預約諮詢"
    },
    booking: {
      kicker: "✦ BOOK A SESSION",
      title: "預約一對一靈性療癒諮詢",
      subtitle: "填寫下方資料後，系統將自動為您整理專屬預約訊息，一鍵複製即可貼至官方 LINE 快速確認時段。",
      notice: "※ 預約制服務：送出 LINE 訊息後，將於 24 小時內回覆可預約時段與匯款資訊，完成後即保留您的專屬光頻時間。"
    }
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function deepMerge(base, override) {
    if (!override || typeof override !== "object") return deepClone(base);
    if (Array.isArray(base)) {
      return Array.isArray(override) ? deepClone(override) : deepClone(base);
    }
    const result = deepClone(base);
    Object.keys(override).forEach((key) => {
      if (
        override[key] &&
        typeof override[key] === "object" &&
        !Array.isArray(override[key]) &&
        base[key] &&
        typeof base[key] === "object" &&
        !Array.isArray(base[key])
      ) {
        result[key] = deepMerge(base[key], override[key]);
      } else {
        result[key] = deepClone(override[key]);
      }
    });
    return result;
  }

  const SiteStore = {
    getDefaults() {
      return deepClone(DEFAULT_SITE_DATA);
    },
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return deepClone(DEFAULT_SITE_DATA);
        const parsed = JSON.parse(raw);
        return deepMerge(DEFAULT_SITE_DATA, parsed);
      } catch (err) {
        console.warn("讀取自訂設定失敗，改用預設資料：", err);
        return deepClone(DEFAULT_SITE_DATA);
      }
    },
    save(data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      global.dispatchEvent(new CustomEvent("siteDataUpdated", { detail: data }));
    },
    reset() {
      localStorage.removeItem(STORAGE_KEY);
      const fresh = deepClone(DEFAULT_SITE_DATA);
      global.dispatchEvent(new CustomEvent("siteDataUpdated", { detail: fresh }));
      return fresh;
    },
    getByPath(obj, path) {
      return path.split(".").reduce((acc, part) => (acc == null ? undefined : acc[part]), obj);
    },
    setByPath(obj, path, value) {
      const parts = path.split(".");
      let cursor = obj;
      for (let i = 0; i < parts.length - 1; i++) {
        const key = parts[i];
        if (cursor[key] === undefined) cursor[key] = {};
        cursor = cursor[key];
      }
      cursor[parts[parts.length - 1]] = value;
    }
  };

  global.DEFAULT_SITE_DATA = DEFAULT_SITE_DATA;
  global.SiteStore = SiteStore;
})(window);
