/* ==========================================================================
   全站預設資料（心錡靈性與道醫養生美學空間：品牌、各頁區塊、六大服務、三大價目分類、反饋、專欄、Q&A）
   ========================================================================== */
(function (global) {
  const STORAGE_KEY = "xinqi_sacred_light_v1";

  const DEFAULT_SITE_DATA = {
    brand: {
      name: "心錡靈性與道醫養生美學空間",
      englishName: "Xinqi Spiritual Sanctuary",
      symbol: "✦",
      tagline: "宇宙光能 × 東方道韻養生：沉靜、正念、身心合一的療癒聖殿",
      description:
        "融合宇宙高維光能（靈氣、阿卡西、水晶金字塔）與東方道家生命觀（道醫養生、觀元辰、銅鑼音波療癒），摒除浮誇與恐懼行銷，陪伴每位旅人回到清明、踏實的自我覺察。",
      lineId: "@heart-light",
      lineUrl: "https://line.me/R/ti/p/@heart-light",
      instagram: "@xinqi.sanctuary",
      email: "hello@xinqisanctuary.com",
      location: "台北市大安區靜心療癒空間（一對一預約制 / 全球線上同步）",
      hours: "週二至週日 10:30 – 20:30（週一公休）",
      copyright: "© 2026 心錡靈性與道醫養生美學空間 Xinqi Spiritual Sanctuary. All Rights Reserved."
    },
    theme: {
      bgDeep: "#FAF9F5",
      accentGold: "#987A56",
      accentViolet: "#786398"
    },
    homeHero: {
      kicker: "✦ COSMIC LIGHT × EASTERN TAOIST WELLNESS",
      title: "在神聖光裡，回到內在的寧靜",
      subtitle:
        "在這裡，你可以體驗靈氣、阿卡西解讀、觀元辰與道家呼吸練習。我們提供放鬆與自我覺察的體驗，尊重每個人的感受與步調。",
      primaryCta: "閱讀文章與學習",
      secondaryCta: "探索服務與活動",
      image: "./assets/images/sanctuary-hero.jpg",
      imageCaption: "✦ 聖殿頌缽、天然水晶與靜心養生空間",
      stat1Value: "靜心閱讀",
      stat1Label: "從一篇文章開始",
      stat2Value: "探索活動",
      stat2Label: "課程、共修與公益",
      stat3Value: "溫柔連結",
      stat3Label: "透過 LINE 與我們聯繫"
    },
    homeSections: {
      coreDomains: {
        kicker: "✦ FOUR CORE DOMAINS",
        title: "四大核心療癒與養生領域",
        desc: "結合靈性探索與東方道家文化，提供靜心、對話與日常練習。",
        ctaText: ""
      },
      featuredServices: {
        kicker: "✦ SACRED HEALING SERVICES",
        title: "精選靜心與身心靈體驗",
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
        title: "參與者的體驗分享",
        desc: "從參與者的分享，看看不同活動的進行方式與交流氛圍。",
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
        subtitle: "依服務類別瀏覽參與者分享，了解活動流程與個人感受。"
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
        desc: "介紹靈氣傳送與氣場觀察（Scan）的流程，提供放鬆與自我覺察的體驗。"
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
        desc: "以水晶金字塔為靜心道具，搭配氣味觀察，記錄自己的感受。"
      },
      {
        id: "d4",
        icon: "🥁",
        tag: "",
        title: "銅鑼音波與道醫養生",
        desc: "以銅鑼聆聽、道家呼吸練習與文化分享，陪你留一段安靜的時間。"
      }
    ],
    pageSections: {
      index: [
        { id: "hero", label: "首頁主視覺 Hero", visible: true },
        { id: "featuredArticles", label: "最新道韻與靈性專欄", visible: true },
        { id: "coreDomains", label: "四大核心領域概覽", visible: true },
        { id: "featuredServices", label: "精選服務與課程卡片", visible: true },
        { id: "philosophy", label: "OUR PHILOSOPHY 理念區塊", visible: true },
        { id: "featuredTestimonials", label: "精選個案反饋", visible: false },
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
        "我們重視呼吸、覺察與日常練習，以清楚的說明陪伴每個人探索自己感興趣的主題。",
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
          desc: "從靈氣傳送的概念與手勢開始，認識引導方式並練習觀察當下感受。"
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
          desc: "透過水晶金字塔的象徵、氣味觀察及銅鑼聆聽，介紹幾種不同的靜心練習。"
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
          desc: "把靜坐、聆聽與道家呼吸練習融入日常，依自己的興趣與步調選擇。"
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
        id: "qimen", icon: "✧", tag: "道家文化", image: "",
        title: "奇門遁甲燈陣與道家小法",
        shortDesc: "認識東方道家文化與相關活動，詳細內容歡迎聯繫詢問。",
        fullDesc: "關於奇門遁甲燈陣、收驚與道家小法的服務方式及安排，請先透過 LINE 聯繫確認。",
        duration: "請洽詢", price: "請洽詢", suitableFor: "對道家文化與相關活動有興趣的朋友。"
      },
      {
        id: "animal", icon: "✦", tag: "生命連結", image: "",
        title: "寵物溝通與公益活動",
        shortDesc: "透過陪伴與交流，探索人與動物的連結，也關注公益活動。",
        fullDesc: "寵物溝通與公益活動的進行方式、時間及費用，請先透過 LINE 聯繫確認。",
        duration: "請洽詢", price: "請洽詢", suitableFor: "希望了解寵物溝通或參與公益活動的朋友。"
      },
      {
        id: "reiki-scan",
        icon: "✨",
        tag: "01｜能量掃描與傳送",
        image: "",
        title: "靈氣能量傳送與全身能量掃描（Scan）",
        shortDesc: "透過靜心與靈氣引導，提供放鬆與自我覺察的體驗。",
        fullDesc:
          "體驗包含流程說明、靜心引導與靈氣傳送。引導者會邀請你留意當下的個人感受，再依你的意願交流；過程不作身體狀況判讀。",
        duration: "60 分鐘",
        price: "NT$ 2,600",
        suitableFor: "對靈氣、靜心或自我覺察練習有興趣的人。"
      },
      {
        id: "yuanchen",
        icon: "🏮",
        tag: "02｜東方心靈空間",
        image: "",
        title: "觀元辰（心靈內在居所探訪）",
        shortDesc: "透過象徵性的內在居所探訪，交流近期在意的生活主題。",
        fullDesc:
          "透過觀想或敘事引導，將元辰居所視為象徵，聊聊近期在意的生活主題。你可以保留自己的詮釋，不需要接受特定結論。",
        duration: "90 分鐘",
        price: "NT$ 3,800",
        suitableFor: "對觀元辰有興趣，或想透過象徵與對話整理生活想法的人。"
      },
      {
        id: "akashic",
        icon: "📜",
        tag: "03｜靈魂資料庫",
        image: "./assets/images/akashic-sacred-light.jpg",
        title: "阿卡西紀錄與高維訊息解讀",
        shortDesc: "透過文字和象徵解讀，談談你在意的職涯、關係或生活選擇。",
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
        shortDesc: "以水晶金字塔為靜心道具，透過觀想與簡單練習探索個人感受。",
        fullDesc:
          "活動會介紹水晶金字塔的象徵與擺放方式，搭配短時間的靜坐和觀想，並示範可自行選用的三分鐘練習。",
        duration: "75 分鐘",
        price: "NT$ 3,200",
        suitableFor: "對水晶、觀想或日常靜心練習有興趣的人。"
      },
      {
        id: "soul-healing",
        icon: "🌌",
        tag: "05｜靜心與感受對話",
        image: "",
        title: "靈魂療癒與情緒印記釋放",
        shortDesc: "透過靜心、對話與感受記錄，留一段時間整理自己在意的事。",
        fullDesc:
          "引導者會帶領一段簡短靜心，再邀請你用自己的方式描述當下的感受或想法。不需要分享不想說的經歷，也沒有預設結果。",
        duration: "90 分鐘",
        price: "NT$ 3,800",
        suitableFor: "想體驗靜心引導和感受對話的人。"
      },
      {
        id: "holistic-integration",
        icon: "☯",
        tag: "06｜深度一對一陪伴",
        image: "",
        title: "全方位身心靈整合調理",
        shortDesc: "結合靈氣體驗、水晶靜心、象徵解讀與道家呼吸練習的一對一方案。",
        fullDesc:
          "方案包含靈氣體驗、水晶靜心、阿卡西或觀元辰的象徵解讀，以及道家呼吸練習。內容以體驗和交流為主，可依興趣選擇想談的主題。",
        duration: "120 分鐘",
        price: "NT$ 5,200",
        suitableFor: "想在同一場活動中認識幾種靜心或象徵解讀方式的人。"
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
        desc: "由引導者介紹靈氣傳送的流程，安排一段靜心與交流時間，適合初次體驗。",
        features: [
          "靈氣引導與靜心流程說明",
          "宇宙靈氣溫和灌注與脈輪平衡",
          "體驗後的感受分享",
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
        desc: "以銅鑼的音色、節奏與留白，安排一段可以安靜聆聽的靜心時光。",
        features: [
          "場前道家調息與身體伸展引導",
          "60 分鐘銅鑼聆聽體驗",
          "靜心回神茶敘與感受分享",
          "定期開放公益隨喜場次支持社群"
        ],
        notice: "可自備薄毯與水壺；若有個人健康顧慮，請先向熟悉你狀況的醫療專業人員諮詢。"
      },
      {
        id: "p5",
        category: "workshop",
        name: "水晶金字塔與超嗅覺感知練習班",
        price: "NT$ 2,200",
        duration: "2.5 小時｜實作感知工作坊",
        featured: false,
        badge: "",
        desc: "以水晶金字塔為道具，搭配氣味觀察與短時間靜心練習。",
        features: [
          "水晶金字塔結構與氣場過濾實作",
          "超嗅覺氣味雷達盲測感知訓練",
          "分辨「直覺」與「焦慮念頭」的心法",
          "提供日常三分鐘靜心練習講義"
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
        desc: "從道家生命哲學出發，認識呼吸節律與日常養生的文化觀點。",
        features: [
          "道家「三魂七魄」的文化觀點",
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
        id: "t3",
        name: "張小姐・自由接案設計師",
        service: "觀元辰 × 阿卡西訊息解讀",
        category: "觀元辰與訊息解讀",
        rating: 5,
        quote:
          "最喜歡心錡空間的地方是完全不製造恐懼！觀元辰和阿卡西解讀的訊息都非常理性、溫柔又有條理，幫我看見自己為什麼總在合作案報價時退縮，調整後心態踏實很多。"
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
        title: "水晶金字塔與氣味觀察：三分鐘靜心練習",
        excerpt:
          "用水晶金字塔當作注視的焦點，再用兩種不同的氣味，練習描述當下感受。",
        content: [
          "當日常行程排得很滿，不妨給自己三分鐘，安靜觀察身邊看得見、聞得到的事物。",
          "第一步：把水晶金字塔放在桌前或握在手裡，按照舒服的步調呼吸，留意光線、顏色與觸感。",
          "第二步：選兩種自己能接受的氣味，例如沉香與甜橙，不看標籤，試著用自己的詞描述它們。若不喜歡其中的味道，可以直接跳過。",
          "最後，可以寫下一句當下的感受。不必每天做，也不需要和別人比較。"
        ]
      },
      {
        id: "a2",
        category: "音波與靜心",
        date: "2026-11-18",
        readTime: "5 分鐘閱讀",
        image: "",
        title: "第一次銅鑼浴：一段安靜聆聽的時間",
        excerpt:
          "不用刻意放空，也不用盤腿打坐。找個舒服的姿勢，聽銅鑼聲從響起到慢慢淡去。",
        content: [
          "銅鑼浴（Gong Bath）是一種以銅鑼為主的聆聽活動。第一次參加，可以先了解場地、流程和聲音大小。",
          "每一次敲擊都有不同的音色與長短。你可以聽聽泛音怎麼疊在一起，也可以只留意聲音和沉默交替的節奏。",
          "每個人對聲音的感受不同。不需要追求特定感受；若聲音讓你不舒服，可以暫停或離開。",
          "可穿舒適衣物、自備薄毯。如有健康顧慮，請先向熟悉你狀況的醫療專業人員諮詢。"
        ]
      },
      {
        id: "a3",
        category: "道醫與生活養生",
        date: "2026-11-05",
        readTime: "5 分鐘閱讀",
        image: "",
        title: "從道家「呼吸、養生、魂魄」談日常靜心",
        excerpt:
          "從東方道家的生活觀出發，聊聊呼吸、靜坐和給自己留白的習慣。",
        content: [
          "在道家文化中，「精、氣、神」和「魂魄」是談生活與修習時常用的概念。這裡以文化觀點介紹，不用它們判斷身體或心理狀況。",
          "道家典籍以「真人之息以踵」描寫呼吸。在日常靜坐中，可以先觀察自己的呼吸，不必刻意求深。",
          "找個可以安靜坐一下的地方，採舒服的姿勢，留意幾次自然呼吸。不必憋氣或追求特定節拍；不舒服就停下。",
          "靈性修持從來不是高高在上的玄學，而是把每一次呼吸、每一頓飯與每一晚的睡眠，都過成滋養身心的道場。"
        ]
      }
    ],
    faqs: [
      {
        id: "f1",
        q: "完全沒有冥想經驗或特殊敏感體質，適合預約靈氣、銅鑼浴或觀元辰嗎？",
        a: "不必有冥想經驗或宗教背景。活動開始前會說明流程，你可以先了解各項內容，再依自己的興趣選擇。"
      },
      {
        id: "f2",
        q: "線上與台北現場的體驗方式有什麼不同？",
        a: "線上以語音或視訊說明流程和引導；台北現場則能體驗實體空間與現場器具。可以依活動內容和交通便利性選擇。"
      },
      {
        id: "f3",
        q: "參加「銅鑼浴音波療癒」或一對一療癒前，有哪些準備與健康注意事項？",
        a: "建議穿舒適衣物，參加銅鑼聆聽可自備薄毯與水壺。若對活動有健康方面的疑慮，請先諮詢熟悉你狀況的醫療專業人員，不必在預約訊息提供病史。"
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
        q: "這些活動屬於醫療或心理諮商嗎？",
        a: "本站活動屬於文化、靜心與自我覺察體驗，不提供醫療診斷、治療或心理諮商，也不能取代專業照護。"
      }
    ],
    ctaBanner: {
      kicker: "✦ BEGIN YOUR JOURNEY",
      title: "在宇宙光能與東方道韻中，為自己留一段清明的靜心時光",
      desc: "無論是想體驗靈氣、了解觀元辰或阿卡西解讀，或參加銅鑼聆聽與道家養生共修，都可以先聯繫我們了解流程。",
      buttonText: "前往預約諮詢"
    },
    booking: {
      kicker: "✦ BOOK A SESSION",
      title: "預約一對一療癒與課程報名",
      subtitle: "填寫稱呼、聯絡方式與想預約的項目後，系統會自動產生格式化預約摘要，一鍵複製即可貼至官方 LINE 確認時段。",
      image: "./assets/images/healing-room.jpg",
      imageCaption: "台北大安區靜心空間（預約制） / 全球線上同步進行",
      notice: "※ 採預約制。請將摘要貼到官方 LINE 並送出，由老師回覆確認可預約時段。首次聯絡不必提供病史或其他敏感資料。",
      formTitle: "✦ 填寫預約資訊",
      previewTitle: "✦ LINE 預約訊息預覽",
      previewDesc: "填寫預約表單後會即時生成。點選下方按鈕即可複製，再貼到官方 LINE：",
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
      placeholderTopic: "可簡述想了解的活動或希望討論的主題；不必填寫病史或其他敏感資料",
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
    if (migrated.brand) {
      if (migrated.brand.lineId === "@xinqi.sanctuary") migrated.brand.lineId = "@heart-light";
      if (migrated.brand.lineUrl === "https://line.me/R/ti/p/@xinqi.sanctuary") migrated.brand.lineUrl = "https://line.me/R/ti/p/@heart-light";
    }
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
    if (migrated.booking?.previewDesc === "填寫左側表單後會即時生成，點選下方按鈕一鍵複製並貼上至官方 LINE：") {
      migrated.booking.previewDesc = DEFAULT_SITE_DATA.booking.previewDesc;
    }
    return refreshDefaultCopy(migrated);
  }

  // Refresh exact legacy default copy without overwriting custom edits or writing on page load.
  const PREVIOUS_COPY = {
    "67:fe8fea83": "在這裡，你可以體驗靈氣、阿卡西解讀、觀元辰與道家呼吸練習。我們提供放鬆與自我覺察的體驗，尊重每個人的感受與步調。",
    "35:f776431f": "結合靈性探索與東方道家文化，提供靜心、對話與日常練習。",
    "10:dc533777": "精選靜心與身心靈體驗",
    "9:f331d080": "參與者的體驗分享",
    "24:c20ee10a": "從參與者的分享，看看不同活動的進行方式與交流氛圍。",
    "34:79842544": "依服務類別瀏覽參與者分享，了解活動流程與個人感受。",
    "40:f6a924cf": "介紹靈氣傳送與氣場觀察（Scan）的流程，提供放鬆與自我覺察的體驗。",
    "37:70384fb2": "以水晶金字塔為靜心道具，搭配氣味觀察，記錄自己的感受。",
    "38:f213b2d3": "以銅鑼聆聽、道家呼吸練習與文化分享，陪你留一段安靜的時間。",
    "54:e1e3e293": "我們重視呼吸、覺察與日常練習，以清楚的說明陪伴每個人探索自己感興趣的主題。",
    "47:e298c335": "從靈氣傳送的概念與手勢開始，認識引導方式並練習觀察當下感受。",
    "50:1133a2b4": "透過水晶金字塔的象徵、氣味觀察及銅鑼聆聽，介紹幾種不同的靜心練習。",
    "45:e957e019": "把靜坐、聆聽與道家呼吸練習融入日常，依自己的興趣與步調選擇。",
    "39:6ec264fc": "透過靜心與靈氣引導，提供放鬆與自我覺察的體驗。",
    "89:b207402": "體驗包含流程說明、靜心引導與靈氣傳送。引導者會邀請你留意當下的個人感受，再依你的意願交流；過程不作身體狀況判讀。",
    "26:66657f86": "對靈氣、靜心或自我覺察練習有興趣的人。",
    "39:21ca8caf": "透過象徵性的內在居所探訪，交流近期在意的生活主題。",
    "92:b27049c3": "透過觀想或敘事引導，將元辰居所視為象徵，聊聊近期在意的生活主題。你可以保留自己的詮釋，不需要接受特定結論。",
    "31:942d3a36": "對觀元辰有興趣，或想透過象徵與對話整理生活想法的人。",
    "38:bd628eac": "透過文字和象徵解讀，談談你在意的職涯、關係或生活選擇。",
    "36:ae2d87c4": "以水晶金字塔為靜心道具，透過觀想與簡單練習探索個人感受。",
    "80:5baeb91b": "活動會介紹水晶金字塔的象徵與擺放方式，搭配短時間的靜坐和觀想，並示範可自行選用的三分鐘練習。",
    "29:d23e7a4c": "對水晶、觀想或日常靜心練習有興趣的人。",
    "10:f9a6f6ae": "05｜靜心與感受對話",
    "37:5441fdfe": "透過靜心、對話與感受記錄，留一段時間整理自己在意的事。",
    "82:28830e5f": "引導者會帶領一段簡短靜心，再邀請你用自己的方式描述當下的感受或想法。不需要分享不想說的經歷，也沒有預設結果。",
    "27:675f328b": "想體驗靜心引導和感受對話的人。",
    "36:cb89c974": "結合靈氣體驗、水晶靜心、象徵解讀與道家呼吸練習的一對一方案。",
    "88:1a62e3a6": "方案包含靈氣體驗、水晶靜心、阿卡西或觀元辰的象徵解讀，以及道家呼吸練習。內容以體驗和交流為主，可依興趣選擇想談的主題。",
    "28:94f72df6": "想在同一場活動中認識幾種靜心或象徵解讀方式的人。",
    "28:ad9d080b": "由引導者介紹靈氣傳送的流程，安排一段靜心與交流時間，適合初次體驗。",
    "19:b53770dd": "靈氣引導與靜心流程說明",
    "11:8bed51d3": "體驗後的感受分享",
    "33:db6905e4": "以銅鑼的音色、節奏與留白，安排一段可以安靜聆聽的靜心時光。",
    "15:26f87f9d": "60 分鐘銅鑼聆聽體驗",
    "43:f6309f91": "可自備薄毯與水壺；若有個人健康顧慮，請先向熟悉你狀況的醫療專業人員諮詢。",
    "31:f534807": "以水晶金字塔為道具，搭配氣味觀察與短時間靜心練習。",
    "15:817b4a80": "提供日常三分鐘靜心練習講義",
    "31:29387aa2": "從道家生命哲學出發，認識呼吸節律與日常養生的文化觀點。",
    "17:f47f7ce7": "道家「三魂七魄」的文化觀點",
    "28:6d853bf5": "水晶金字塔與氣味觀察：三分鐘靜心練習",
    "54:af7adc7c": "用水晶金字塔當作注視的焦點，再用兩種不同的氣味，練習描述當下感受。",
    "80:233bf88a": "當日常行程排得很滿，不妨給自己三分鐘，安靜觀察身邊看得見、聞得到的事物。",
    "80:7811a801": "第一步：把水晶金字塔放在桌前或握在手裡，按照舒服的步調呼吸，留意光線、顏色與觸感。",
    "94:697c0048": "第二步：選兩種自己能接受的氣味，例如沉香與甜橙，不看標籤，試著用自己的詞描述它們。若不喜歡其中的味道，可以直接跳過。",
    "49:7934be46": "最後，可以寫下一句當下的感受。不必每天做，也不需要和別人比較。",
    "22:7054a43f": "第一次銅鑼浴：一段安靜聆聽的時間",
    "47:825e95a1": "不用刻意放空，也不用盤腿打坐。找個舒服的姿勢，聽銅鑼聲從響起到慢慢淡去。",
    "75:7fe435c6": "銅鑼浴（Gong Bath）是一種以銅鑼為主的聆聽活動。第一次參加，可以先了解場地、流程和聲音大小。",
    "88:3efdea79": "每一次敲擊都有不同的音色與長短。你可以聽聽泛音怎麼疊在一起，也可以只留意聲音和沉默交替的節奏。",
    "73:f7472f75": "每個人對聲音的感受不同。不需要追求特定感受；若聲音讓你不舒服，可以暫停或離開。",
    "86:55a231a": "可穿舒適衣物、自備薄毯。如有健康顧慮，請先向熟悉你狀況的醫療專業人員諮詢。",
    "23:abdf5d93": "從道家「呼吸、養生、魂魄」談日常靜心",
    "50:76cc03a9": "從東方道家的生活觀出發，聊聊呼吸、靜坐和給自己留白的習慣。",
    "94:d2fdde19": "在道家文化中，「精、氣、神」和「魂魄」是談生活與修習時常用的概念。這裡以文化觀點介紹，不用它們判斷身體或心理狀況。",
    "66:e88faa9f": "道家典籍以「真人之息以踵」描寫呼吸。在日常靜坐中，可以先觀察自己的呼吸，不必刻意求深。",
    "99:6c0e888e": "找個可以安靜坐一下的地方，採舒服的姿勢，留意幾次自然呼吸。不必憋氣或追求特定節拍；不舒服就停下。",
    "105:2f4639dc": "不必有冥想經驗或宗教背景。活動開始前會說明流程，你可以先了解各項內容，再依自己的興趣選擇。",
    "34:dfc2a834": "線上與台北現場的體驗方式有什麼不同？",
    "119:3c7520e4": "線上以語音或視訊說明流程和引導；台北現場則能體驗實體空間與現場器具。可以依活動內容和交通便利性選擇。",
    "210:6bafdf41": "建議穿舒適衣物，參加銅鑼聆聽可自備薄毯與水壺。若對活動有健康方面的疑慮，請先諮詢熟悉你狀況的醫療專業人員，不必在預約訊息提供病史。",
    "19:892e1e35": "這些活動屬於醫療或心理諮商嗎？",
    "93:452e41bb": "本站活動屬於文化、靜心與自我覺察體驗，不提供醫療診斷、治療或心理諮商，也不能取代專業照護。",
    "62:6386ddf7": "無論是想體驗靈氣、了解觀元辰或阿卡西解讀，或參加銅鑼聆聽與道家養生共修，都可以先聯繫我們了解流程。",
    "64:2f0b4232": "※ 採預約制。請將摘要貼到官方 LINE 並送出，由老師回覆確認可預約時段。首次聯絡不必提供病史或其他敏感資料。",
    "28:e215747a": "可簡述想了解的活動或希望討論的主題；不必填寫病史或其他敏感資料"
  };
  const WITHDRAWN_QUOTES = new Set(["75:57d3c647","79:ebdcc251","78:213c436","70:64ebb550"]);
  function copyKey(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) hash = Math.imul(hash ^ value.charCodeAt(i), 16777619);
    return value.length + ":" + (hash >>> 0).toString(16);
  }
  function refreshDefaultCopy(data) {
    if (Array.isArray(data.testimonials)) {
      data.testimonials = data.testimonials.filter((item) =>
        typeof item?.quote !== "string" || !WITHDRAWN_QUOTES.has(copyKey(item.quote)));
    }
    function refresh(value) {
      if (typeof value === "string") return PREVIOUS_COPY[copyKey(value)] ?? value;
      if (Array.isArray(value)) return value.map(refresh);
      if (value && typeof value === "object") {
        for (const name of Object.keys(value)) value[name] = refresh(value[name]);
      }
      return value;
    }
    return refresh(data);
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
