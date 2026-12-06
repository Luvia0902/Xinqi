/* ==========================================================================
   全站預設資料（心錡靈性與道醫養生美學空間：品牌、各頁區塊、六大服務、三大價目分類、反饋、專欄、Q&A）
   ========================================================================== */
(function (global) {
  const STORAGE_KEY = "xinqi_daoist_warm_v3";

  const DEFAULT_SITE_DATA = {
    brand: {
      name: "心錡靈性與道醫養生美學空間",
      englishName: "Xinqi Spiritual Sanctuary",
      symbol: "✦",
      tagline: "宇宙光能 × 東方道韻養生：沉靜、正念、身心合一的療癒聖殿",
      description:
        "融合宇宙高維光能（靈氣、阿卡西、水晶金字塔）與東方道家生命觀（道醫養生、觀元辰、銅鑼音波療癒），摒除浮誇與恐懼行銷，陪伴每位旅人回到清明、踏實的自我覺察。",
      lineId: "@xinqi.sanctuary",
      lineUrl: "https://line.me/R/ti/p/@xinqi.sanctuary",
      instagram: "@xinqi.sanctuary",
      email: "hello@xinqisanctuary.com",
      location: "台北市大安區靜心療癒空間（一對一預約制 / 全球線上同步）",
      hours: "週二至週日 10:30 – 20:30（週一公休）",
      copyright: "© 2026 心錡靈性與道醫養生美學空間 Xinqi Spiritual Sanctuary. All Rights Reserved."
    },
    theme: {
      bgDeep: "#F5EFE4",
      accentGold: "#B6893B",
      accentViolet: "#6D5998"
    },
    homeHero: {
      kicker: "✦ COSMIC LIGHT × EASTERN TAOIST WELLNESS",
      title: "宇宙光能與東方道韻交會，安頓身心的清明聖殿",
      subtitle:
        "以靈氣掃描、阿卡西解讀、觀元辰與道醫呼吸養生為橋，協助你釋放潛意識壓力與能量淤塞，不製造恐懼、不強加依賴，溫柔回歸身心合一的穩定軌道。",
      primaryCta: "預約一對一諮詢",
      secondaryCta: "探索療癒與課程",
      image: "./assets/images/sanctuary-hero.jpg",
      imageCaption: "✦ 聖殿頌缽、天然水晶與靜心養生空間",
      stat1Value: "2,800+",
      stat1Label: "一對一能量與覺察陪伴",
      stat2Value: "4 大領域",
      stat2Label: "宇宙光能 × 東方道醫整合",
      stat3Value: "100% 預約制",
      stat3Label: "純淨安全結界與隱私守護"
    },
    homeSections: {
      coreDomains: {
        kicker: "✦ FOUR CORE DOMAINS",
        title: "四大核心療癒與養生領域",
        desc: "融合宇宙高維光能與東方道家生命哲學，陪伴身心回到清明、踏實的平衡狀態。",
        ctaText: ""
      },
      featuredServices: {
        kicker: "✦ SACRED HEALING SERVICES",
        title: "精選療癒與身心靈調理",
        desc: "從靈氣 Scan、觀元辰、阿卡西解讀到水晶金字塔防護，提供清明而踏實的一對一陪伴。",
        ctaText: "探索完整療癒服務與課程 →"
      },
      philosophy: {
        kicker: "✦ OUR PHILOSOPHY",
        title: "正念引導・不製造恐懼的靜心聖殿",
        desc: "摒除浮誇與焦慮話術，讓宇宙光能與東方道韻成為你回歸自我覺察的穩定力量。",
        ctaText: ""
      },
      featuredTestimonials: {
        kicker: "✦ SOUL TESTIMONIALS",
        title: "來自靈魂的真實見證",
        desc: "每一次真實的淚水與釋放，都是生命重新展開的起點。",
        ctaText: "閱讀更多客戶反饋 →"
      },
      featuredArticles: {
        kicker: "✦ TAOIST & SPIRITUAL JOURNAL",
        title: "最新道韻與靈性專欄",
        desc: "結合日常感知練習、銅鑼音波靜心與道醫生活養生智慧。",
        ctaText: "瀏覽全部傳訊與專欄 →"
      }
    },
    pageHeaders: {
      services: {
        kicker: "✦ SIX CORE HEALING MODALITIES",
        title: "六大核心療癒服務",
        subtitle: "點擊任一卡片可展開完整介紹與適合對象；開啟左側「視覺化編輯」即可自由增刪改項目。"
      },
      pricing: {
        kicker: "✦ ENERGY EXCHANGE & COURSES",
        title: "價目與課程",
        subtitle: "支援「一對一能量療癒」、「工作坊與團體共修」與「道醫養生與文化講座」三大分類切換。"
      },
      testimonials: {
        kicker: "✦ CLIENT FEEDBACK",
        title: "療癒反饋",
        subtitle: "依服務類別篩選真實體驗心得，見證靈氣、觀元辰與銅鑼浴帶來的正向轉化。"
      },
      articles: {
        kicker: "✦ TAOIST WELLNESS & SPIRITUAL JOURNAL",
        title: "道韻與靈性專欄",
        subtitle: "精選日常感知練習、音波與靜心、道醫與生活養生專文，支援鍵盤 Tab 聚焦閱讀完整內文。"
      },
      faq: {
        kicker: "✦ FREQUENTLY ASKED QUESTIONS",
        title: "常見 Q&A",
        subtitle: "關於初次體驗、遠距能量掃描、銅鑼浴健康注意事項與預約改期的完整說明。"
      }
    },
    navigation: {
      items: [
        { page: "index", href: "index.html", label: "首頁" },
        { page: "about", href: "about.html", label: "關於與理念" },
        { page: "services", href: "services.html", label: "療癒服務" },
        { page: "pricing", href: "pricing.html", label: "價目與課程" },
        { page: "testimonials", href: "testimonials.html", label: "療癒反饋" },
        { page: "articles", href: "articles.html", label: "道韻專欄" },
        { page: "faq", href: "faq.html", label: "常見 Q&A" },
        { page: "booking", href: "booking.html", label: "預約諮詢", isCta: true }
      ],
      footerCol1Title: "空間導覽",
      footerCol1Links: [
        { label: "首頁", href: "index.html" },
        { label: "關於與理念", href: "about.html" },
        { label: "療癒服務", href: "services.html" },
        { label: "價目與課程", href: "pricing.html" }
      ],
      footerCol2Title: "道韻資源",
      footerCol2Links: [
        { label: "療癒反饋", href: "testimonials.html" },
        { label: "道韻與靈性專欄", href: "articles.html" },
        { label: "常見 Q&A", href: "faq.html" },
        { label: "預約諮詢", href: "booking.html" }
      ]
    },
    coreDomains: [
      {
        id: "d1",
        icon: "✨",
        tag: "",
        title: "能量與靈氣療癒",
        desc: "透過全身能量掃描（Scan）與宇宙靈氣傳送，溫和疏通緊繃淤塞，重啟身心自癒節律。"
      },
      {
        id: "d2",
        icon: "🏮",
        tag: "",
        title: "靈魂訊息與觀元辰",
        desc: "結合東方觀元辰探訪與阿卡西高維訊息解讀，以清明理性視角釐清人生方向與內在盲點。"
      },
      {
        id: "d3",
        icon: "🔺",
        tag: "",
        title: "水晶與感知覺察訓練",
        desc: "運用水晶金字塔結界與超嗅覺氣味雷達練習，校準潛意識直覺並過濾外在環境雜訊。"
      },
      {
        id: "d4",
        icon: "🥁",
        tag: "",
        title: "銅鑼音波與道醫養生",
        desc: "以宇宙最小音頻震動搭配道家呼吸吐納與魂魄調養觀，讓深層壓力在共振中自然化開。"
      }
    ],
    pageSections: {
      index: [
        { id: "hero", label: "首頁主視覺 Hero", visible: true },
        { id: "coreDomains", label: "四大核心領域概覽", visible: true },
        { id: "featuredServices", label: "精選服務與課程卡片", visible: true },
        { id: "philosophy", label: "OUR PHILOSOPHY 理念區塊", visible: true },
        { id: "featuredTestimonials", label: "精選個案反饋", visible: true },
        { id: "featuredArticles", label: "最新道韻與靈性專欄", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      about: [
        { id: "aboutHero", label: "品牌緣起與核心理念", visible: true },
        { id: "founder", label: "靜謐空間與服務原則", visible: true },
        { id: "timeline", label: "修持與學習歷程時間軸", visible: true },
        { id: "values", label: "核心價值與正念倫理", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      services: [
        { id: "servicesHero", label: "療癒服務頁首", visible: true },
        { id: "servicesGrid", label: "六大核心療癒服務列表", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      pricing: [
        { id: "pricingHero", label: "價目與課程頁首", visible: true },
        { id: "pricingPlans", label: "三大分類價目與課程方案", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      testimonials: [
        { id: "testimonialsHero", label: "療癒反饋頁首", visible: true },
        { id: "testimonialsGrid", label: "依服務類別篩選反饋牆", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      articles: [
        { id: "articlesHero", label: "道韻與靈性專欄頁首", visible: true },
        { id: "articlesGrid", label: "三大專欄分類文章列表", visible: true }
      ],
      faq: [
        { id: "faqHero", label: "常見 Q&A 頁首", visible: true },
        { id: "faqAccordion", label: "Q&A 手風琴折疊問答", visible: true },
        { id: "cta", label: "底部預約行動呼籲", visible: true }
      ],
      booking: [
        { id: "bookingHero", label: "預約諮詢頁首", visible: true },
        { id: "bookingForm", label: "預約表單與 LINE 複製", visible: true }
      ]
    },
    aboutSections: {
      timeline: {
        kicker: "✦ PRACTICE & LINEAGE TIMELINE",
        title: "修持與學習歷程時間軸",
        desc: "從能量掃描實務到東方道醫典籍研習，一步一腳印積累沉靜而穩定的陪伴力量。"
      },
      values: {
        kicker: "✦ OUR PHILOSOPHY",
        title: "正念引導・不製造恐懼的靜心聖殿",
        desc: "摒除浮誇與焦慮話術，讓宇宙光能與東方道韻成為你回歸自我覺察的穩定力量。"
      }
    },
    about: {
      kicker: "✦ ABOUT XINQI SANCTUARY",
      title: "融合宇宙光能與東方道醫智慧，陪你走回清明踏實的日常",
      subtitle:
        "我們相信真正的靈性不是逃離現實，也不是製造恐懼，而是透過呼吸、覺察與能量校準，讓身心回到原本具足的穩定秩序。",
      healerName: "心錡老師（Xinqi）",
      healerTitle: "心錡美學空間創辦人｜靈氣能量執行師｜阿卡西解讀師｜道醫養生研習者",
      healerSymbol: "☯",
      image: "./assets/images/healing-room.jpg",
      imageCaption: "台北大安區一對一預約制靜謐場域・每次個案前後皆執行淨化與結界維護",
      bio1: "在多年能量療癒實務中，我們看見現代人同時面臨「外在資訊過載」與「內在氣脈失衡」的雙重消耗。因此心錡空間將西方細膩的靈氣掃描、水晶金字塔感知與阿卡西訊息解讀，結合東方道教典籍中的呼吸吐納、魂魄調養與觀元辰智慧。",
      bio2: "每一次一對一陪伴皆採預約制進行，並在開始前完成場域淨化與安全結界。我們不販賣焦慮、不渲染神秘恐嚇，只提供溫柔而具落地行動力的指引，陪伴你聽見自己內在真正的聲音。",
      credentials: [
        "靈氣能量傳送與全身掃描（Scan）實務",
        "阿卡西紀錄與高維訊息解讀師",
        "東方觀元辰心靈空間引導",
        "道教典籍與道醫生命觀研習",
        "水晶金字塔與超嗅覺感知訓練",
        "銅鑼浴音波靜心共修引導"
      ],
      timeline: [
        {
          step: "STAGE 01｜能量感知起點",
          title: "靈氣能量傳送與全身能量掃描（Scan）實務",
          desc: "從雙手與氣場感知起步，學習精準辨識身體緊繃與能量淤塞點，建立溫和、非侵入式的生命能量傳導基礎。"
        },
        {
          step: "STAGE 02｜高維訊息與東方探訪",
          title: "觀元辰與阿卡西紀錄訊息解讀修習",
          desc: "整合東方心靈內在居所探訪（觀元辰）與西方靈魂資料庫解讀（阿卡西），以理性、中立且慈悲的語言轉譯生命課題。"
        },
        {
          step: "STAGE 03｜道韻生命哲學",
          title: "道教典籍與道醫養生生命觀研習",
          desc: "深入研習道家「呼吸、養生、魂魄」與順應四時節氣的調養智慧，將靈性覺察落實於日常作息與氣脈平衡。"
        },
        {
          step: "STAGE 04｜感知覺察與音波共修",
          title: "水晶金字塔感知訓練與銅鑼浴音波整合",
          desc: "透過水晶金字塔氣場校準、超嗅覺感知練習與銅鑼最小音頻震動，協助現代人釋放潛意識壓力、建立自我防護力。"
        }
      ],
      values: [
        {
          icon: "✧",
          title: "正念引導・不製造恐懼",
          desc: "摒除恐嚇式算命與製造依賴的話術，所有訊息皆以安定心神、啟發自我覺察與自由意志為核心。"
        },
        {
          icon: "◎",
          title: "宇宙光能 × 東方道醫並重",
          desc: "能量清理與道家呼吸養生相輔相成，讓療癒不只停留在當下感受，更能落實於睡眠、情緒與日常節律。"
        },
        {
          icon: "❋",
          title: "純淨結界・絕對隱私守護",
          desc: "台北一對一預約制空間於每次個案前後皆執行淨化儀式，所有生命故事與隱私紀錄均嚴格保密。"
        }
      ]
    },
    services: [
      {
        id: "reiki-scan",
        icon: "✨",
        tag: "01｜能量掃描與傳送",
        image: "",
        title: "靈氣能量傳送與全身能量掃描（Scan）",
        shortDesc: "感知身體緊繃與能量淤塞位置，溫和注入高頻生命能量，協助神經系統回歸平靜與自癒。",
        fullDesc:
          "療癒師將先進行全身氣場掃描（Scan），辨識肩頸、胸口、腹腔或七大脈輪的緊繃與停滯區域，再透過溫和穩定的宇宙靈氣流清理濁氣並補充生命能量，特別適合長期高壓、淺眠或容易耗竭的族群。",
        duration: "60 分鐘",
        price: "NT$ 2,600",
        suitableFor: "經常感到身心緊繃、睡眠品質不佳、容易吸收他人情緒者。"
      },
      {
        id: "yuanchen",
        icon: "🏮",
        tag: "02｜東方心靈空間",
        image: "",
        title: "觀元辰（心靈內在居所探訪）",
        shortDesc: "溫和探訪象徵個人生命狀態的內在居所，檢視事業、財庫、感情與身心格局並進行整理。",
        fullDesc:
          "以清醒、正念且不迷信的方式引導或代觀內在元辰居所（大廳格局、廚房財庫、臥房關係與本命樹狀態），看見潛意識對目前生活的投射，並進行溫和的能量掃除與添補光華，搭配日常可執行的生活調整建議。",
        duration: "90 分鐘",
        price: "NT$ 3,800",
        suitableFor: "想了解近期運勢格局、改善守財與人際關係、或渴望調整生活狀態者。"
      },
      {
        id: "akashic",
        icon: "📜",
        tag: "03｜靈魂資料庫",
        image: "./assets/images/akashic-sacred-light.jpg",
        title: "阿卡西紀錄與高維訊息解讀",
        shortDesc: "以清晰文字與高維洞見，釐清今生天賦、關係課題、職涯方向與反覆卡關的深層原因。",
        fullDesc:
          "透過神聖祈禱文連結你的阿卡西靈魂資料庫，與指導靈及高我進行中立而慈悲的對話。我們將把抽象的能量訊息轉譯為具體可理解的文字洞見，幫助你在人生十字路口做出清明抉擇。",
        duration: "90 分鐘",
        price: "NT$ 3,600",
        suitableFor: "面臨職涯轉折、感情迷惘、或想深入認識今生天賦與靈魂藍圖者。"
      },
      {
        id: "crystal-pyramid",
        icon: "🔺",
        tag: "04｜氣場防護結界",
        image: "",
        title: "水晶金字塔能量防護與清理",
        shortDesc: "運用水晶金字塔幾何共振建立個人氣場過濾與防護結界，釋放外在環境雜訊干擾。",
        fullDesc:
          "針對高敏感體質、助人工作者或經常進出複雜人流場域者，透過水晶金字塔的神聖幾何能量場進行深層氣場過濾，切斷消耗性乙太連結，並教導日常 3 分鐘自我防護與校準練習。",
        duration: "75 分鐘",
        price: "NT$ 3,200",
        suitableFor: "高敏感族群、服務業／助人工作者、感覺氣場容易受環境影響者。"
      },
      {
        id: "soul-healing",
        icon: "🌌",
        tag: "05｜潛意識情緒釋放",
        image: "",
        title: "靈魂療癒與情緒印記釋放",
        shortDesc: "撫平內在失落、委屈與重複性卡關模式，在安全支持中找回內在穩定與自我價值感。",
        fullDesc:
          "許多無法單靠理性說服自己的情緒反覆，來自潛意識深層印記與未完成的悲傷。我們透過深層放鬆引導與能量轉化，溫柔接住被忽略的內在小孩，釋放不再服務於你的舊信念與自我懷疑。",
        duration: "90 分鐘",
        price: "NT$ 3,800",
        suitableFor: "長期陷入自我批判、情感反覆受挫、或渴望深度情緒和解者。"
      },
      {
        id: "holistic-integration",
        icon: "☯",
        tag: "06｜深度一對一陪伴",
        image: "",
        title: "全方位身心靈整合調理",
        shortDesc: "結合能量掃描、淨化防護、訊息指引與道醫呼吸調養的深度一對一整合陪伴方案。",
        fullDesc:
          "當你同時需要「身體能量放鬆」與「人生方向釐清」時，本方案整合全身靈氣 Scan、水晶金字塔淨化、阿卡西／觀元辰重點解讀，並附上客製化道家呼吸與日常養生建議，一次完成全方位校準。",
        duration: "120 分鐘",
        price: "NT$ 5,200",
        suitableFor: "處於重大生命轉換期、希望身心靈一次獲得完整梳理與支持者。"
      }
    ],
    pricingCategories: [
      { id: "oneonone", label: "一對一能量療癒" },
      { id: "workshop", label: "工作坊與團體共修" },
      { id: "lecture", label: "道醫養生與文化講座" }
    ],
    pricingPlans: [
      {
        id: "p1",
        category: "oneonone",
        name: "靈氣掃描（Scan）與能量傳送",
        price: "NT$ 2,600",
        duration: "60 分鐘｜現場／線上遠距",
        featured: false,
        badge: "",
        desc: "適合初次體驗能量療癒，快速釋放緊繃與疲勞，重啟氣脈流動。",
        features: [
          "全身氣場掃描（Scan）與淤塞狀態說明",
          "宇宙靈氣溫和灌注與脈輪平衡",
          "負面雜訊與消耗連結清理",
          "課後 7 日日常呼吸與靜心建議"
        ],
        notice: "建議穿著寬鬆舒適衣物；療癒前後請多補充溫開水。"
      },
      {
        id: "p2",
        category: "oneonone",
        name: "觀元辰 / 阿卡西訊息解讀",
        price: "NT$ 3,600",
        duration: "90 分鐘｜現場／線上同步",
        featured: true,
        badge: "深度指引",
        desc: "單選「觀元辰內在居所探訪」或「阿卡西紀錄解讀」，釐清方向與課題。",
        features: [
          "一對一深度對談與問題梳理",
          "觀元辰空間整理或阿卡西高維訊息轉譯",
          "不恐嚇、正念落地的行動建議",
          "個案重點文字摘要回饋"
        ],
        notice: "可預先準備 2～4 個最想釐清的生活、職涯或關係問題。"
      },
      {
        id: "p3",
        category: "oneonone",
        name: "全方位身心靈整合調理",
        price: "NT$ 5,200",
        duration: "120 分鐘｜一對一完整陪伴",
        featured: false,
        badge: "旗艦方案",
        desc: "整合全身掃描、水晶金字塔防護、訊息解讀與道醫調養建議。",
        features: [
          "靈氣 Scan 全身能量掃描與淨化",
          "阿卡西／觀元辰核心課題深度解讀",
          "水晶金字塔個人防護結界建立",
          "客製化道家呼吸與 14 日文字追蹤"
        ],
        notice: "預約完成後將提供行前靜心指引，請保留充裕安靜時段。"
      },
      {
        id: "p4",
        category: "workshop",
        name: "銅鑼浴音波療癒共修",
        price: "隨喜／NT$ 800",
        duration: "90 分鐘｜小班制靜心場次（含公益隨喜場）",
        featured: true,
        badge: "音波靜心",
        desc: "透過銅鑼宇宙最小音頻震動，帶領身體與潛意識進入深度放鬆與壓力釋放。",
        features: [
          "場前道家調息與身體伸展引導",
          "60 分鐘沉浸式銅鑼音波震動浴",
          "靜心回神茶敘與感受分享",
          "定期開放公益隨喜場次支持社群"
        ],
        notice: "請攜帶保暖薄毯、水壺；孕婦、裝有心律調節器或嚴重心血管／急性身心狀況者請事先告知評估。"
      },
      {
        id: "p5",
        category: "workshop",
        name: "水晶金字塔與超嗅覺感知練習班",
        price: "NT$ 2,200",
        duration: "2.5 小時｜實作感知工作坊",
        featured: false,
        badge: "",
        desc: "學習以水晶金字塔建立日常防護，並透過超嗅覺氣味雷達校準直覺力。",
        features: [
          "水晶金字塔結構與氣場過濾實作",
          "超嗅覺氣味雷達盲測感知訓練",
          "分辨「直覺」與「焦慮念頭」的心法",
          "附贈日常 3 分鐘校準練習講義"
        ],
        notice: "現場備有天然水晶金字塔與天然精油／植物嗅聞素材，無需自備器材。"
      },
      {
        id: "p6",
        category: "lecture",
        name: "道醫養生：呼吸、吐納與魂魄觀講座",
        price: "NT$ 1,200",
        duration: "2 小時｜文化與生活養生交流",
        featured: true,
        badge: "東方道韻",
        desc: "從道家生命哲學出發，理解呼吸節律、情緒耗損與日常自我調養之道。",
        features: [
          "道家「三魂七魄」與現代壓力反應對照",
          "四季順時起居與簡易吐納導引練習",
          "高敏感族群的日常能量節流心法",
          "現場問答與交流茶點"
        ],
        notice: "請著寬鬆不束縛腰腹的服裝，攜帶筆記本與保溫杯即可輕鬆參與。"
      },
      {
        id: "p7",
        category: "lecture",
        name: "道教文化與正念生活美學沙龍",
        price: "NT$ 900",
        duration: "90 分鐘｜主題式深度對談",
        featured: false,
        badge: "",
        desc: "以現代語言重新詮釋東方敬天法祖、淨心安神與生活儀式感。",
        features: [
          "認識東方祈福與內在心性修煉的關聯",
          "破除迷信焦慮：建立清明的靈性界線",
          "居家清淨氣場與靜心角落佈置建議"
        ],
        notice: "歡迎無任何宗教或冥想基礎的朋友參與，保持開放好奇的心即可。"
      }
    ],
    testimonials: [
      {
        id: "t1",
        name: "林小姐・品牌企劃",
        service: "靈氣能量傳送與全身 Scan",
        category: "靈氣與能量療癒",
        rating: 5,
        quote:
          "老師在做能量掃描時，完全沒有我事先透露就精準說出我右肩與胸口長期緊繃的狀態。能量傳送過程中像有一股溫熱平穩的電流慢慢化開壓力，結束後整個呼吸都變深了。"
      },
      {
        id: "t2",
        name: "陳先生・科技業主管",
        service: "水晶金字塔能量防護與清理",
        category: "靈氣與能量療癒",
        rating: 5,
        quote:
          "每天開會面對大量人際與決策壓力，下班常覺得腦袋嗡嗡作響。做完水晶金字塔清理並學會日常 3 分鐘防護練習後，面對高壓情境明顯比較穩，不會輕易被別人的焦慮牽著走。"
      },
      {
        id: "t3",
        name: "張小姐・自由接案設計師",
        service: "觀元辰 × 阿卡西訊息解讀",
        category: "觀元辰與訊息解讀",
        rating: 5,
        quote:
          "最喜歡心錡空間的地方是完全不製造恐懼！觀元辰和阿卡西解讀的訊息都非常理性、溫柔又有條理，幫我看見自己為什麼總在合作案報價時退縮，調整後心態踏實很多。"
      },
      {
        id: "t4",
        name: "吳小姐・心理助人工作者",
        service: "全方位身心靈整合調理",
        category: "觀元辰與訊息解讀",
        rating: 5,
        quote:
          "因為職業關係常承接個案情緒，這套 120 分鐘整合調理像是一次徹底的身心大掃除。最後老師給的道家呼吸與收心建議非常接地氣，讓我每天工作結束都能好好回到自己。"
      },
      {
        id: "t5",
        name: "許小姐・音樂教師",
        service: "銅鑼浴音波療癒共修",
        category: "銅鑼浴與練習班",
        rating: 5,
        quote:
          "第一次參加銅鑼浴，原本以為只是聽聲音，沒想到銅鑼低頻震動讓緊繃了好幾個月的腰背突然鬆開，中間甚至舒服到進入半夢半醒的深層靜心，醒來神清氣爽。"
      },
      {
        id: "t6",
        name: "黃先生・建築設計師",
        service: "水晶金字塔與超嗅覺感知練習班",
        category: "銅鑼浴與練習班",
        rating: 5,
        quote:
          "超嗅覺氣味雷達的練習超有趣！原本以為直覺是很玄的事，實際透過氣味與身體反應的盲測訓練，才發現每個人本來就有很敏銳的感知天線，只是平時太少停下來聽。"
      }
    ],
    articles: [
      {
        id: "a1",
        category: "日常感知練習",
        date: "2026-11-28",
        readTime: "4 分鐘閱讀",
        image: "./assets/images/akashic-sacred-light.jpg",
        title: "水晶金字塔＋超嗅覺氣味雷達：每天 3 分鐘校準潛意識直覺",
        excerpt:
          "直覺不是少數人的天賦，而是身體與潛意識最誠實的訊號。透過水晶金字塔聚氣與氣味盲測練習，找回清明敏銳的感知力。",
        content: [
          "在資訊爆炸的日常裡，我們習慣用大腦反覆分析利弊，卻往往忽略身體與直覺早就給出的微弱提醒。當頭腦雜訊太多時，水晶金字塔與嗅覺感知是最快幫助我們「收攝心神」的工具。",
          "第一步「金字塔靜心校準」：將水晶金字塔置於掌心或桌前，閉眼深呼吸三次，觀想一道柔和的香檳金光柱自頭頂向下包裹全身，把今天不屬於自己的焦慮與他人情緒溫柔過濾在外。",
          "第二步「超嗅覺氣味雷達」：準備兩種不同的天然植物香氣（例如沉香與甜橙），不先看標籤、憑當下鼻息與胸口反應感受哪一種讓呼吸自然變深、肩膀變鬆。這正是訓練身體分辨「滋養」與「消耗」的基礎練習。",
          "每天只需 3 分鐘，持續兩週後你會驚訝地發現，自己在面對人際界線與生活選擇時，變得更加篤定而從容。"
        ]
      },
      {
        id: "a2",
        category: "音波與靜心",
        date: "2026-11-18",
        readTime: "5 分鐘閱讀",
        image: "",
        title: "銅鑼浴：透過宇宙最小音頻震動，釋放潛意識壓力",
        excerpt:
          "不需要刻意放空或盤腿打坐，只要安靜躺下，讓銅鑼豐富的泛音與微細震動穿過身體水分，帶走深層緊繃。",
        content: [
          "許多初次嘗試靜心的人常有個困擾：「我一閉上眼睛腦袋就停不下來，根本無法冥想。」銅鑼浴（Gong Bath）正是為現代忙碌大腦設計的「非語言深層靜心」。",
          "銅鑼所產生的泛音列與極微細音頻震動，會隨著空氣共振穿透人體約 70% 的水分與筋膜組織，溫和地把腦波從緊繃思考的 Beta 波，帶往放鬆修復的 Alpha 與 Theta 波。",
          "在音場包覆中，有些人會感覺手腳微麻溫熱、有些人會想起被遺忘的畫面或自然落淚，也有人只是單純沉沉睡去——這都是神經系統卸下防備、自我清理的自然過程。",
          "提醒大家：參加銅鑼浴前請保持適度飲食（避免過飽或空腹），並於結束後多喝溫水；若您正值懷孕期間、裝有心律調節器或有特殊心血管／急性身心狀況，請務必事先告知引導師為您評估調整。"
        ]
      },
      {
        id: "a3",
        category: "道醫與生活養生",
        date: "2026-11-05",
        readTime: "5 分鐘閱讀",
        image: "",
        title: "從道家「呼吸、養生、魂魄」看現代人的身心自癒力",
        excerpt:
          "熬夜滑手機、思慮過度為何容易讓人覺得「神疲氣散」？從東方道醫生命觀出發，重新找回安神固氣的生活節律。",
        content: [
          "在東方道醫與道家養生觀中，人的健康不只是器官沒有生病，更講究「精、氣、神」的協調與「魂魄」的安居。當現代人長期處於追趕進度、睡眠破碎與情緒壓抑時，最先消耗的往往是安住心神的「氣」與「神」。",
          "古人說「真人之息以踵」，意思是真正深沉放鬆的呼吸能一路下沉到丹田與腳底。試著觀察自己忙碌時的呼吸：是不是經常停在胸口上方、又淺又急？",
          "每天睡前花 5 分鐘練習「道韻調息法」：鼻吸 4 秒讓腹部自然隆起，輕停 2 秒，再用嘴緩慢吐氣 6 秒，同時在心裡默念『氣沉丹田、萬緣放下』。短短幾分鐘就能啟動副交感神經，幫助魂歸於肝、神安於心。",
          "靈性修持從來不是高高在上的玄學，而是把每一次呼吸、每一頓飯與每一晚的睡眠，都過成滋養身心的道場。"
        ]
      }
    ],
    faqs: [
      {
        id: "f1",
        q: "完全沒有冥想經驗或特殊敏感體質，適合預約靈氣、銅鑼浴或觀元辰嗎？",
        a: "非常適合！來訪的個案中有超過七成都是第一次接觸能量療癒或銅鑼浴。你不需要具備任何宗教背景、冥想基礎或所謂「通靈體質」。療癒過程中，老師會用平實清楚的日常語言引導你呼吸與放鬆，你只需要帶著開放、好奇的心前來即可。"
      },
      {
        id: "f2",
        q: "遠距線上療癒與台北現場的「全身能量掃描（Scan）」效果會有差別嗎？",
        a: "能量與意識的共振不受空間距離限制，遠距線上同樣能進行精準的能量掃描（Scan）、靈氣傳送與阿卡西／觀元辰解讀，非常適合海外或外縣市朋友。台北現場空間則多了實體頌缽、水晶金字塔場域與一對一靜謐空間的包覆感，兩者各有優勢，可依您的便利性選擇。"
      },
      {
        id: "f3",
        q: "參加「銅鑼浴音波療癒」或一對一療癒前，有哪些準備與健康注意事項？",
        a: "為確保最佳的體驗與安全，請留意以下事項：\n1. 穿著寬鬆、不緊勒腰腹的舒適衣物，銅鑼浴建議自備一條保暖薄毯與水壺。\n2. 個案或活動前 1 小時避免飲酒、過量咖啡因或吃得過飽。\n3. 【重要健康提醒】若您目前處於懷孕期間、體內裝有心律調節器／金屬植入物、近期剛動過大型手術，或有嚴重心血管疾病、癲癇及急性精神科症狀，請務必於預約時提前告知，由療癒師評估是否適合或調整進行方式（例如改採溫和呼吸引導），安全永遠是第一順位。"
      },
      {
        id: "f4",
        q: "觀元辰或阿卡西紀錄解讀，會不會出現「嚇人的警告」或強迫購買開運物品？",
        a: "絕對不會！心錡空間的核心原則就是「正念引導、不製造恐懼、不強加依賴」。我們不會用任何危言聳聽的說法製造焦慮，也不會強迫推銷高價改運物品。所有訊息解讀都是為了幫助你看見盲點、找回對自己人生的主導權與行動力。"
      },
      {
        id: "f5",
        q: "預約完成後若臨時需要改期或取消，該怎麼處理？",
        a: "因採一對一預約制，每次時段前後皆會為您預留場域淨化與準備時間。若需改期，請於原訂時間前至少 24 小時透過官方 LINE 通知我們，可免費協助調整時段一次；當日臨時取消恕較難臨時釋出名額，敬請見諒。"
      },
      {
        id: "f6",
        q: "療癒服務可以取代正規醫療或心理諮商嗎？",
        a: "不能喔！靈氣能量、銅鑼浴、觀元辰與道醫生活養生皆屬於身心靈輔助保養與自我覺察工具，無法取代專業醫師診斷、藥物治療或臨床心理諮商。若您目前有明確的身心醫療需求，請務必持續配合專業醫療照護。"
      }
    ],
    ctaBanner: {
      kicker: "✦ BEGIN YOUR JOURNEY",
      title: "在宇宙光能與東方道韻中，為自己留一段清明的靜心時光",
      desc: "無論你想透過靈氣 Scan 釋放疲憊、預約觀元辰與阿卡西指引，或報名銅鑼浴與道醫養生共修，都歡迎透過下方預約流程與我們聯繫。",
      buttonText: "前往預約諮詢"
    },
    booking: {
      kicker: "✦ BOOK A SESSION",
      title: "預約一對一療癒與課程報名",
      subtitle: "填寫稱呼、聯絡方式與想預約的項目後，系統會自動產生格式化預約摘要，一鍵複製即可貼至官方 LINE 確認時段。",
      image: "./assets/images/healing-room.jpg",
      imageCaption: "台北大安區靜心空間（預約制） / 全球線上同步進行",
      notice: "※ 預約制提醒：送出 LINE 訊息後，將於 24 小時內回覆可預約時段與匯款資訊；若有懷孕或特殊健康狀況，請於備註欄主動說明。",
      formTitle: "✦ 填寫預約資訊",
      previewTitle: "✦ LINE 預約訊息預覽",
      previewDesc: "填寫左側表單後會即時生成，點選下方按鈕一鍵複製並貼上至官方 LINE：",
      labelName: "您的稱呼 *",
      placeholderName: "例如：林小姐 / Amy",
      labelContact: "聯絡方式（LINE 名稱 / 手機）*",
      placeholderContact: "方便我們核對訊息",
      labelService: "想預約的療癒服務 *",
      labelMode: "進行方式",
      modeOptions: [
        { id: "mode_online", label: "線上語音 / 視訊（LINE / Zoom）" },
        { id: "mode_inperson", label: "台北大安區實體光頻空間" },
        { id: "mode_remote", label: "遠距純能量傳送（免通話）" }
      ],
      labelTime: "希望預約時段",
      placeholderTime: "例如：平日晚上 19:30 後 / 週六下午",
      labelTopic: "目前想釐清的課題或備註",
      placeholderTopic: "可簡述目前在感情、事業、金錢或身心上的狀態（皆嚴格保密）",
      copyBtnText: "📋 一鍵複製預約訊息",
      lineBtnText: "開啟官方 LINE →"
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

  function migrateLegacyData(raw) {
    if (!raw || typeof raw !== "object") return raw;
    const migrated = deepClone(raw);
    if (migrated.homeHero && Array.isArray(migrated.homeHero.stats)) {
      const stats = migrated.homeHero.stats;
      for (let i = 0; i < 3; i++) {
        const s = stats[i];
        if (!s || typeof s !== "object") continue;
        const vKey = `stat${i + 1}Value`;
        const lKey = `stat${i + 1}Label`;
        if (migrated.homeHero[vKey] === undefined && s.value !== undefined) {
          migrated.homeHero[vKey] = String(s.value);
        }
        if (migrated.homeHero[lKey] === undefined && s.label !== undefined) {
          migrated.homeHero[lKey] = String(s.label);
        }
      }
      delete migrated.homeHero.stats;
    }
    if (migrated.booking && Array.isArray(migrated.booking.modeOptions)) {
      migrated.booking.modeOptions = migrated.booking.modeOptions.map((item, idx) => {
        if (typeof item === "string") {
          return { id: `mode_opt_${idx}_${item.length}`, label: item };
        }
        if (item && typeof item === "object") {
          return {
            id: item.id || `mode_opt_${idx}`,
            label: item.label != null ? String(item.label) : ""
          };
        }
        return { id: `mode_opt_${idx}`, label: String(item || "") };
      });
    }
    return migrated;
  }

  const SiteStore = {
    getDefaults() {
      return deepClone(DEFAULT_SITE_DATA);
    },
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return deepClone(DEFAULT_SITE_DATA);
        const parsed = migrateLegacyData(JSON.parse(raw));
        return deepMerge(DEFAULT_SITE_DATA, parsed);
      } catch (err) {
        console.warn("讀取自訂設定失敗，改用預設資料：", err);
        return deepClone(DEFAULT_SITE_DATA);
      }
    },
    save(data, options) {
      const normalized = deepMerge(DEFAULT_SITE_DATA, migrateLegacyData(data));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      global.dispatchEvent(
        new CustomEvent("siteDataUpdated", {
          detail: { data: normalized, source: (options && options.source) || "panel" }
        })
      );
      return normalized;
    },
    reset() {
      localStorage.removeItem(STORAGE_KEY);
      const fresh = deepClone(DEFAULT_SITE_DATA);
      global.dispatchEvent(new CustomEvent("siteDataUpdated", { detail: { data: fresh, source: "reset" } }));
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
