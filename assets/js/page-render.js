/* ==========================================================================
   各分頁區塊渲染與互動（Modal、價目切換、見證/專欄篩選、FAQ、LINE 預約複製）
   ========================================================================== */
(function (global) {
  const state = {
    pricingCategory: "oneonone",
    testimonialCategory: "全部",
    articleCategory: "全部",
    bookingDraft: null
  };

  function esc(str) {
    return global.SiteUtils
      ? global.SiteUtils.escapeHtml(str)
      : String(str == null ? "" : str);
  }

  function isEditMode() {
    return (
      document.body.classList.contains("le-open") &&
      !document.body.classList.contains("le-try-links")
    );
  }

  /* ------------------------------------------------------------------------
     Modal Helper
     ------------------------------------------------------------------------ */
  function ensureModal() {
    let backdrop = document.getElementById("global-modal");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "global-modal";
      backdrop.className = "modal-backdrop";
      backdrop.innerHTML = `
        <div class="modal-dialog" role="dialog" aria-modal="true">
          <button class="modal-close" type="button" aria-label="關閉視窗">✕</button>
          <div id="global-modal-content"></div>
        </div>
      `;
      document.body.appendChild(backdrop);

      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop || e.target.closest(".modal-close")) {
          backdrop.classList.remove("open");
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") backdrop.classList.remove("open");
      });
    }
    return backdrop;
  }

  function openModal(html) {
    const backdrop = ensureModal();
    const content = document.getElementById("global-modal-content");
    if (content) content.innerHTML = html;
    backdrop.classList.add("open");
  }

  function openServiceModal(service) {
    openModal(`
      <span class="service-tag" style="margin-bottom:0.85rem;">${esc(service.tag)}</span>
      <h2 class="section-title" style="font-size:1.85rem; margin-bottom:0.65rem;">
        ${esc(service.icon)} ${esc(service.title)}
      </h2>
      <div style="display:flex; flex-wrap:wrap; gap:1rem; margin-bottom:1.35rem; color:var(--accent-gold-soft); font-size:0.94rem;">
        <span>⏱ 時間：${esc(service.duration)}</span>
        <span>✦ 能量交換：${esc(service.price)}</span>
      </div>
      <div class="modal-body-content">
        <p>${esc(service.fullDesc || service.shortDesc)}</p>
        <div class="glass-card" style="padding:1.15rem; margin:1.2rem 0 1.5rem;">
          <strong style="color:var(--accent-gold-soft); display:block; margin-bottom:0.35rem;">✦ 特別適合這樣的你：</strong>
          <span style="color:var(--text-secondary); font-size:0.94rem;">${esc(service.suitableFor || "渴望找回內在平靜與方向者")}</span>
        </div>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:0.8rem;">
        <a class="btn btn-primary" href="booking.html?service=${encodeURIComponent(service.title)}">立即預約此項療癒</a>
        <a class="btn btn-ghost" href="pricing.html">查看完整價目方案</a>
      </div>
    `);
  }

  function openArticleModal(article) {
    const paragraphs = Array.isArray(article.content)
      ? article.content
      : String(article.content || article.excerpt).split("\n").filter(Boolean);
    openModal(`
      <div style="display:flex; gap:0.8rem; align-items:center; margin-bottom:0.85rem; font-size:0.84rem; color:var(--text-muted);">
        <span class="service-tag">${esc(article.category)}</span>
        <span>${esc(article.date)}</span>
        <span>${esc(article.readTime)}</span>
      </div>
      <h2 class="section-title" style="font-size:1.7rem; margin-bottom:1.2rem;">${esc(article.title)}</h2>
      <div class="modal-body-content">
        ${paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      </div>
      <div style="margin-top:1.6rem; padding-top:1.2rem; border-top:1px solid rgba(255,255,255,0.1); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.8rem;">
        <span style="font-size:0.88rem; color:var(--text-muted);">願這份光頻訊息帶給你平靜與祝福 ✦</span>
        <a class="btn btn-primary btn-sm" href="booking.html">預約專屬傳訊解讀</a>
      </div>
    `);
  }

  /* ------------------------------------------------------------------------
     Section Builders
     ------------------------------------------------------------------------ */
  function buildCtaSection(data) {
    const c = data.ctaBanner;
    return `
      <section class="page-section compact">
        <div class="container">
          <div class="glass-card cta-banner" data-edit-target="ctaBanner" data-edit-label="底部行動呼籲區塊">
            <span class="section-kicker" data-edit-field="kicker">${esc(c.kicker)}</span>
            <h2 class="section-title" data-edit-field="title">${esc(c.title)}</h2>
            <p class="section-desc" data-edit-field="desc" style="max-width:620px; margin:0 auto 1.8rem;">${esc(c.desc)}</p>
            <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:1rem;">
              <a class="btn btn-primary" data-edit-field="buttonText" href="booking.html">${esc(c.buttonText)}</a>
              <a class="btn btn-ghost" href="${esc(data.brand.lineUrl)}" target="_blank" rel="noopener">加入官方 LINE 詢問</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function buildMediaBlock(src, className, caption, showPlaceholder) {
    if (!src || !String(src).trim()) {
      return showPlaceholder
        ? `<div class="media-placeholder" data-edit-field="image">＋ 點擊置入圖片</div>`
        : "";
    }
    return `
      <div class="${className}" data-edit-field="image">
        <img src="${esc(src)}" alt="${esc(caption || "心錡靈性與道醫養生美學空間")}" loading="lazy" onerror="this.parentElement.style.display='none'" />
        ${caption ? `<span class="hero-media-caption">${esc(caption)}</span>` : ""}
      </div>
    `;
  }

  function buildServiceCard(service, index) {
    return `
      <article class="glass-card service-card" data-service-index="${index}" data-edit-target="services.${index}" data-edit-label="服務卡片：${esc(service.title)}">
        ${buildMediaBlock(service.image, "card-media", "", true)}
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem;">
          <div class="service-icon" data-edit-field="icon">${esc(service.icon)}</div>
          <span class="service-tag" data-edit-field="tag">${esc(service.tag)}</span>
        </div>
        <h3 class="card-title" data-edit-field="title">${esc(service.title)}</h3>
        <p class="card-desc" data-edit-field="shortDesc">${esc(service.shortDesc)}</p>
        <div class="card-meta-row">
          <span><span data-edit-field="duration">${esc(service.duration)}</span>・<span data-edit-field="price">${esc(service.price)}</span></span>
          <button class="btn btn-ghost btn-sm js-open-service" type="button" data-service-index="${index}">詳情 ✦</button>
        </div>
      </article>
    `;
  }

  function buildTestimonialCard(t, index) {
    const stars = "★".repeat(Math.max(1, Math.min(5, Number(t.rating) || 5)));
    return `
      <article class="glass-card" data-edit-target="testimonials.${index}" data-edit-label="客戶見證：${esc(t.name)}">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
          <div class="testimonial-stars" style="margin-bottom:0;">${stars}</div>
          <span class="service-tag" data-edit-field="category">${esc(t.category)}</span>
        </div>
        <p class="testimonial-quote" data-edit-field="quote">${esc(t.quote)}</p>
        <div class="testimonial-author">
          <span class="author-name" data-edit-field="name">${esc(t.name)}</span>
          <span class="author-service" data-edit-field="service">${esc(t.service)}</span>
        </div>
      </article>
    `;
  }

  function buildArticleCard(a, index) {
    return `
      <article class="glass-card article-card js-article-card" data-article-index="${index}" data-edit-target="articles.${index}" data-edit-label="專欄文章：${esc(a.title)}">
        ${buildMediaBlock(a.image, "card-media", "", true)}
        <div class="article-meta">
          <span class="service-tag" data-edit-field="category">${esc(a.category)}</span>
          <span><span data-edit-field="date">${esc(a.date)}</span> · <span data-edit-field="readTime">${esc(a.readTime)}</span></span>
        </div>
        <h3 class="card-title" data-edit-field="title">${esc(a.title)}</h3>
        <p class="card-desc" data-edit-field="excerpt">${esc(a.excerpt)}</p>
        <div class="card-meta-row">
          <span>道韻與靈性專欄</span>
          <button class="btn btn-ghost btn-sm js-open-article" type="button" data-article-index="${index}">閱讀完整傳訊 →</button>
        </div>
      </article>
    `;
  }

  const SECTION_RENDERERS = {
    // INDEX
    hero(data) {
      const h = data.homeHero;
      return `
        <section class="hero-section">
          <div class="hero-aura"></div>
          <div class="container" data-edit-target="homeHero" data-edit-label="首頁主視覺 Hero">
            <span class="section-kicker" data-edit-field="kicker">${esc(h.kicker)}</span>
            <h1 class="hero-title" data-edit-field="title">${esc(h.title)}</h1>
            <p class="hero-subtitle" data-edit-field="subtitle">${esc(h.subtitle)}</p>
            <div class="hero-actions">
              <a class="btn btn-primary" data-edit-field="primaryCta" href="articles.html">${esc(h.primaryCta)}</a>
              <a class="btn btn-ghost" data-edit-field="secondaryCta" href="services.html">${esc(h.secondaryCta)}</a>
            </div>
            <div class="hero-stats">
              <div class="stat-pill">
                <div class="stat-value" data-edit-field="stat1Value">${esc(h.stat1Value || "2,800+")}</div>
                <div class="stat-label" data-edit-field="stat1Label">${esc(h.stat1Label || "一對一能量與覺察陪伴")}</div>
              </div>
              <div class="stat-pill">
                <div class="stat-value" data-edit-field="stat2Value">${esc(h.stat2Value || "4 大領域")}</div>
                <div class="stat-label" data-edit-field="stat2Label">${esc(h.stat2Label || "宇宙光能 × 東方道醫整合")}</div>
              </div>
              <div class="stat-pill">
                <div class="stat-value" data-edit-field="stat3Value">${esc(h.stat3Value || "100% 預約制")}</div>
                <div class="stat-label" data-edit-field="stat3Label">${esc(h.stat3Label || "純淨安全結界與隱私守護")}</div>
              </div>
            </div>
            ${buildMediaBlock(h.image, "hero-media-frame", h.imageCaption, true)}
          </div>
        </section>
      `;
    },

    coreDomains(data) {
      const hs = (data.homeSections && data.homeSections.coreDomains) || {};
      return `
        <section class="page-section compact">
          <div class="container">
            <div class="section-header" data-edit-target="homeSections.coreDomains" data-edit-label="首頁區塊：四大核心領域">
              <span class="section-kicker" data-edit-field="kicker">${esc(hs.kicker || "✦ FOUR CORE DOMAINS")}</span>
              <h2 class="section-title" data-edit-field="title">${esc(hs.title || "四大核心療癒與養生領域")}</h2>
              <p class="section-desc" data-edit-field="desc">${esc(hs.desc || "")}</p>
            </div>
            <div class="grid-4">
              ${(data.coreDomains || [])
                .map((d, idx) => {
                  const tagText = String(d.tag || "").trim();
                  const showTag = tagText && !/^DOMAIN\s*0?\d+$/i.test(tagText);
                  return `
                  <article class="glass-card service-card" data-edit-target="coreDomains.${idx}" data-edit-label="核心領域：${esc(d.title)}">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem;">
                      <div class="service-icon" data-edit-field="icon">${esc(d.icon)}</div>
                      ${showTag ? `<span class="service-tag" data-edit-field="tag">${esc(tagText)}</span>` : ""}
                    </div>
                    <h3 class="card-title" data-edit-field="title">${esc(d.title)}</h3>
                    <p class="card-desc" data-edit-field="desc">${esc(d.desc)}</p>
                  </article>
                `;
                })
                .join("")}
            </div>
            ${
              hs.ctaText
                ? `<div style="text-align:center; margin-top:2rem;"><a class="btn btn-ghost" data-edit-target="homeSections.coreDomains" data-edit-label="首頁區塊：四大核心領域" data-edit-field="ctaText" href="services.html">${esc(hs.ctaText)}</a></div>`
                : ""
            }
          </div>
        </section>
      `;
    },

    featuredServices(data) {
      const hs = (data.homeSections && data.homeSections.featuredServices) || {};
      const list = (data.services || []).slice(0, 3);
      return `
        <section class="page-section">
          <div class="container">
            <div class="section-header" data-edit-target="homeSections.featuredServices" data-edit-label="首頁區塊：精選療癒服務">
              <span class="section-kicker" data-edit-field="kicker">${esc(hs.kicker || "✦ SACRED HEALING SERVICES")}</span>
              <h2 class="section-title" data-edit-field="title">${esc(hs.title || "精選靜心與身心靈體驗")}</h2>
              <p class="section-desc" data-edit-field="desc">${esc(hs.desc || "")}</p>
            </div>
            <div class="grid-3">
              ${list.map((s, idx) => buildServiceCard(s, idx)).join("")}
            </div>
            <div style="text-align:center; margin-top:2.4rem;">
              <a class="btn btn-ghost" data-edit-target="homeSections.featuredServices" data-edit-label="首頁區塊：精選療癒服務" data-edit-field="ctaText" href="services.html">${esc(hs.ctaText || "探索完整療癒服務與課程 →")}</a>
            </div>
          </div>
        </section>
      `;
    },

    philosophy(data) {
      const page = global.SiteUtils ? global.SiteUtils.getCurrentPage() : "index";
      const isAbout = page === "about";
      const targetPath = isAbout ? "aboutSections.values" : "homeSections.philosophy";
      const hs = (isAbout ? data.aboutSections?.values : data.homeSections?.philosophy) || {};
      return `
        <section class="page-section compact">
          <div class="container">
            <div class="section-header" data-edit-target="${targetPath}" data-edit-label="理念區塊標題">
              <span class="section-kicker" data-edit-field="kicker">${esc(hs.kicker || "✦ OUR PHILOSOPHY")}</span>
              <h2 class="section-title" data-edit-field="title">${esc(hs.title || "正念引導・不製造恐懼的靜心聖殿")}</h2>
              <p class="section-desc" data-edit-field="desc">${esc(hs.desc || "")}</p>
            </div>
            <div class="grid-3">
              ${(data.about.values || [])
                .map(
                  (v, idx) => `
                  <div class="glass-card" data-edit-target="about.values.${idx}" data-edit-label="核心理念：${esc(v.title)}">
                    <div class="service-icon" data-edit-field="icon" style="margin-bottom:1rem;">${esc(v.icon)}</div>
                    <h3 class="card-title" data-edit-field="title" style="margin-bottom:0.6rem;">${esc(v.title)}</h3>
                    <p class="card-desc" data-edit-field="desc">${esc(v.desc)}</p>
                  </div>
                `
                )
                .join("")}
            </div>
            ${
              hs.ctaText
                ? `<div style="text-align:center; margin-top:2.2rem;"><a class="btn btn-ghost" data-edit-target="${targetPath}" data-edit-label="理念區塊標題" data-edit-field="ctaText" href="about.html">${esc(hs.ctaText)}</a></div>`
                : ""
            }
          </div>
        </section>
      `;
    },

    featuredTestimonials(data) {
      const hs = (data.homeSections && data.homeSections.featuredTestimonials) || {};
      const list = (data.testimonials || []).slice(0, 3);
      return `
        <section class="page-section">
          <div class="container">
            <div class="section-header" data-edit-target="homeSections.featuredTestimonials" data-edit-label="首頁區塊：參與者的體驗分享">
              <span class="section-kicker" data-edit-field="kicker">${esc(hs.kicker || "✦ SOUL TESTIMONIALS")}</span>
              <h2 class="section-title" data-edit-field="title">${esc(hs.title || "參與者的體驗分享")}</h2>
              <p class="section-desc" data-edit-field="desc">${esc(hs.desc || "")}</p>
            </div>
            <div class="grid-3">
              ${list.map((t, idx) => buildTestimonialCard(t, idx)).join("")}
            </div>
            <div style="text-align:center; margin-top:2.2rem;">
              <a class="btn btn-ghost" data-edit-target="homeSections.featuredTestimonials" data-edit-label="首頁區塊：來自靈魂的真實見證" data-edit-field="ctaText" href="testimonials.html">${esc(hs.ctaText || "閱讀更多客戶反饋 →")}</a>
            </div>
          </div>
        </section>
      `;
    },

    featuredArticles(data) {
      const hs = (data.homeSections && data.homeSections.featuredArticles) || {};
      const list = (data.articles || []).slice(0, 2);
      return `
        <section class="page-section compact">
          <div class="container">
            <div class="section-header" data-edit-target="homeSections.featuredArticles" data-edit-label="首頁區塊：最新道韻與靈性專欄">
              <span class="section-kicker" data-edit-field="kicker">${esc(hs.kicker || "✦ TAOIST & SPIRITUAL JOURNAL")}</span>
              <h2 class="section-title" data-edit-field="title">${esc(hs.title || "最新道韻與靈性專欄")}</h2>
              <p class="section-desc" data-edit-field="desc">${esc(hs.desc || "")}</p>
            </div>
            <div class="grid-2">
              ${list.map((a, idx) => buildArticleCard(a, idx)).join("")}
            </div>
            <div style="text-align:center; margin-top:2.2rem;">
              <a class="btn btn-ghost" data-edit-target="homeSections.featuredArticles" data-edit-label="首頁區塊：最新道韻與靈性專欄" data-edit-field="ctaText" href="articles.html">${esc(hs.ctaText || "瀏覽全部傳訊與專欄 →")}</a>
            </div>
          </div>
        </section>
      `;
    },

    cta(data) {
      return buildCtaSection(data);
    },

    // ABOUT
    aboutHero(data) {
      const a = data.about;
      return `
        <section class="page-hero">
          <div class="container" data-edit-target="about" data-edit-label="關於我們主標題">
            <span class="section-kicker" data-edit-field="kicker">${esc(a.kicker)}</span>
            <h1 class="hero-title" data-edit-field="title" style="font-size:clamp(2rem,4vw,3.1rem);">${esc(a.title)}</h1>
            <p class="hero-subtitle" data-edit-field="subtitle" style="margin-bottom:0;">${esc(a.subtitle)}</p>
          </div>
        </section>
      `;
    },

    founder(data) {
      const a = data.about;
      return `
        <section class="page-section compact">
          <div class="container">
            <div class="about-grid">
              <div class="glass-card healer-portrait" data-edit-target="about" data-edit-label="療癒師資訊">
                <div class="portrait-sigil" data-edit-field="healerSymbol">${esc(a.healerSymbol || "☽")}</div>
                <h2 class="card-title" data-edit-field="healerName" style="font-size:1.5rem; margin-bottom:0.4rem;">${esc(a.healerName)}</h2>
                <p data-edit-field="healerTitle" style="font-size:0.88rem; color:var(--accent-gold-soft); max-width:340px;">${esc(a.healerTitle)}</p>
              </div>
              <div class="glass-card" data-edit-target="about" data-edit-label="療癒師介紹內文">
                <span class="section-kicker" style="margin-bottom:1rem;">✦ HEALER STORY</span>
                <p data-edit-field="bio1" style="color:var(--text-secondary); margin-bottom:1rem;">${esc(a.bio1)}</p>
                <p data-edit-field="bio2" style="color:var(--text-secondary);">${esc(a.bio2)}</p>
                <div class="credential-tags">
                  ${(a.credentials || []).map((c) => `<span class="credential-tag">✦ ${esc(c)}</span>`).join("")}
                </div>
              </div>
            </div>
            <div data-edit-target="about" data-edit-label="靜謐空間配圖">
              ${buildMediaBlock(a.image, "about-room-media", a.imageCaption, true)}
            </div>
          </div>
        </section>
      `;
    },

    timeline(data) {
      const ts = (data.aboutSections && data.aboutSections.timeline) || {};
      return `
        <section class="page-section compact">
          <div class="container">
            <div class="section-header" data-edit-target="aboutSections.timeline" data-edit-label="修持歷程區塊標題">
              <span class="section-kicker" data-edit-field="kicker">${esc(ts.kicker || "✦ PRACTICE & LINEAGE TIMELINE")}</span>
              <h2 class="section-title" data-edit-field="title">${esc(ts.title || "修持與學習歷程時間軸")}</h2>
              <p class="section-desc" data-edit-field="desc">${esc(ts.desc || "")}</p>
            </div>
            <div class="timeline-list">
              ${(data.about.timeline || [])
                .map(
                  (item, idx) => `
                  <article class="glass-card timeline-item" data-edit-target="about.timeline.${idx}" data-edit-label="修持歷程：${esc(item.title)}">
                    <div class="timeline-step" data-edit-field="step">${esc(item.step)}</div>
                    <h3 class="card-title" data-edit-field="title" style="margin-bottom:0.45rem;">${esc(item.title)}</h3>
                    <p class="card-desc" data-edit-field="desc">${esc(item.desc)}</p>
                  </article>
                `
                )
                .join("")}
            </div>
          </div>
        </section>
      `;
    },

    values(data) {
      return SECTION_RENDERERS.philosophy(data);
    },

    // SERVICES
    servicesHero(data) {
      const ph = (data.pageHeaders && data.pageHeaders.services) || {};
      return `
        <section class="page-hero">
          <div class="container" data-edit-target="pageHeaders.services" data-edit-label="療癒服務頁首">
            <span class="section-kicker" data-edit-field="kicker">${esc(ph.kicker || "✦ SIX CORE HEALING MODALITIES")}</span>
            <h1 class="hero-title" data-edit-field="title" style="font-size:clamp(2rem,4vw,3.1rem);">${esc(ph.title || "六大核心療癒服務")}</h1>
            <p class="hero-subtitle" data-edit-field="subtitle" style="margin-bottom:0;">${esc(ph.subtitle || "")}</p>
          </div>
        </section>
      `;
    },

    servicesGrid(data) {
      return `
        <section class="page-section compact">
          <div class="container">
            <div class="grid-3">
              ${(data.services || []).map((s, idx) => buildServiceCard(s, idx)).join("")}
            </div>
          </div>
        </section>
      `;
    },

    // PRICING
    pricingHero(data) {
      const ph = (data.pageHeaders && data.pageHeaders.pricing) || {};
      return `
        <section class="page-hero">
          <div class="container" data-edit-target="pageHeaders.pricing" data-edit-label="價目與課程頁首">
            <span class="section-kicker" data-edit-field="kicker">${esc(ph.kicker || "✦ ENERGY EXCHANGE & COURSES")}</span>
            <h1 class="hero-title" data-edit-field="title" style="font-size:clamp(2rem,4vw,3.1rem);">${esc(ph.title || "價目與課程")}</h1>
            <p class="hero-subtitle" data-edit-field="subtitle" style="margin-bottom:0;">${esc(ph.subtitle || "")}</p>
          </div>
        </section>
      `;
    },

    pricingPlans(data) {
      const cats = data.pricingCategories || [];
      const activeCat = cats.some((c) => c.id === state.pricingCategory)
        ? state.pricingCategory
        : (cats[0] && cats[0].id) || "single";
      state.pricingCategory = activeCat;

      const plans = (data.pricingPlans || [])
        .map((plan, index) => ({ plan, index }))
        .filter((item) => item.plan.category === activeCat);

      return `
        <section class="page-section compact">
          <div class="container">
            <div class="pricing-tabs">
              ${cats
                .map(
                  (c) => `
                  <button class="tab-btn js-pricing-tab${c.id === activeCat ? " active" : ""}" type="button" data-category="${esc(c.id)}">
                    ${esc(c.label)}
                  </button>
                `
                )
                .join("")}
            </div>
            <div class="grid-3">
              ${plans
                .map(({ plan, index }) => {
                  const featuredClass = plan.featured ? " featured" : "";
                  const badgeHtml = plan.badge ? `<span class="pricing-badge">${esc(plan.badge)}</span>` : "";
                  return `
                    <article class="glass-card pricing-card${featuredClass}" data-edit-target="pricingPlans.${index}" data-edit-label="價目方案：${esc(plan.name)}">
                      ${badgeHtml}
                      <div>
                        <h3 class="card-title" data-edit-field="name" style="margin-bottom:0.4rem;">${esc(plan.name)}</h3>
                        <p class="card-desc" data-edit-field="desc">${esc(plan.desc)}</p>
                      </div>
                      <div>
                        <div class="price-amount" data-edit-field="price">${esc(plan.price)}</div>
                        <div class="price-duration" data-edit-field="duration">${esc(plan.duration)}</div>
                      </div>
                      <ul class="feature-list">
                        ${(plan.features || []).map((f) => `<li>${esc(f)}</li>`).join("")}
                      </ul>
                      ${plan.notice ? `<div class="pricing-notice">✦ 注意事項：${esc(plan.notice)}</div>` : ""}
                      <a class="btn ${plan.featured ? "btn-primary" : "btn-ghost"}" href="booking.html?service=${encodeURIComponent(plan.name)}">預約此方案</a>
                    </article>
                  `;
                })
                .join("")}
            </div>
          </div>
        </section>
      `;
    },

    // TESTIMONIALS
    testimonialsHero(data) {
      const ph = (data.pageHeaders && data.pageHeaders.testimonials) || {};
      return `
        <section class="page-hero">
          <div class="container" data-edit-target="pageHeaders.testimonials" data-edit-label="療癒反饋頁首">
            <span class="section-kicker" data-edit-field="kicker">${esc(ph.kicker || "✦ CLIENT FEEDBACK")}</span>
            <h1 class="hero-title" data-edit-field="title" style="font-size:clamp(2rem,4vw,3.1rem);">${esc(ph.title || "療癒反饋")}</h1>
            <p class="hero-subtitle" data-edit-field="subtitle" style="margin-bottom:0;">${esc(ph.subtitle || "")}</p>
          </div>
        </section>
      `;
    },

    testimonialsGrid(data) {
      const list = data.testimonials || [];
      const categories = ["全部", ...Array.from(new Set(list.map((t) => t.category).filter(Boolean)))];
      if (!categories.includes(state.testimonialCategory)) state.testimonialCategory = "全部";

      const filtered = list
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => state.testimonialCategory === "全部" || item.category === state.testimonialCategory);

      return `
        <section class="page-section compact">
          <div class="container">
            <div class="filter-tabs">
              ${categories
                .map(
                  (cat) => `
                  <button class="tab-btn js-testimonial-filter${cat === state.testimonialCategory ? " active" : ""}" type="button" data-category="${esc(cat)}">
                    ${esc(cat)}
                  </button>
                `
                )
                .join("")}
            </div>
            <div class="grid-3">
              ${filtered.map(({ item, index }) => buildTestimonialCard(item, index)).join("")}
            </div>
          </div>
        </section>
      `;
    },

    // ARTICLES
    articlesHero(data) {
      const ph = (data.pageHeaders && data.pageHeaders.articles) || {};
      return `
        <section class="page-hero">
          <div class="container" data-edit-target="pageHeaders.articles" data-edit-label="道韻專欄頁首">
            <span class="section-kicker" data-edit-field="kicker">${esc(ph.kicker || "✦ TAOIST WELLNESS & SPIRITUAL JOURNAL")}</span>
            <h1 class="hero-title" data-edit-field="title" style="font-size:clamp(2rem,4vw,3.1rem);">${esc(ph.title || "道韻與靈性專欄")}</h1>
            <p class="hero-subtitle" data-edit-field="subtitle" style="margin-bottom:0;">${esc(ph.subtitle || "")}</p>
          </div>
        </section>
      `;
    },

    articlesGrid(data) {
      const list = data.articles || [];
      const categories = ["全部", ...Array.from(new Set(list.map((a) => a.category).filter(Boolean)))];
      if (!categories.includes(state.articleCategory)) state.articleCategory = "全部";

      const filtered = list
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => state.articleCategory === "全部" || item.category === state.articleCategory);

      return `
        <section class="page-section compact">
          <div class="container">
            <div class="filter-tabs">
              ${categories
                .map(
                  (cat) => `
                  <button class="tab-btn js-article-filter${cat === state.articleCategory ? " active" : ""}" type="button" data-category="${esc(cat)}">
                    ${esc(cat)}
                  </button>
                `
                )
                .join("")}
            </div>
            <div class="grid-2">
              ${filtered.map(({ item, index }) => buildArticleCard(item, index)).join("")}
            </div>
          </div>
        </section>
      `;
    },

    // FAQ
    faqHero(data) {
      const ph = (data.pageHeaders && data.pageHeaders.faq) || {};
      return `
        <section class="page-hero">
          <div class="container" data-edit-target="pageHeaders.faq" data-edit-label="常見 Q&A 頁首">
            <span class="section-kicker" data-edit-field="kicker">${esc(ph.kicker || "✦ FREQUENTLY ASKED QUESTIONS")}</span>
            <h1 class="hero-title" data-edit-field="title" style="font-size:clamp(2rem,4vw,3.1rem);">${esc(ph.title || "常見 Q&A")}</h1>
            <p class="hero-subtitle" data-edit-field="subtitle" style="margin-bottom:0;">${esc(ph.subtitle || "")}</p>
          </div>
        </section>
      `;
    },

    faqAccordion(data) {
      return `
        <section class="page-section compact">
          <div class="container">
            <div class="faq-list">
              ${(data.faqs || [])
                .map(
                  (f, idx) => `
                  <div class="faq-item${idx === 0 ? " open" : ""}" data-edit-target="faqs.${idx}" data-edit-label="常見問題 #${idx + 1}">
                    <button class="faq-question js-faq-toggle" type="button">
                      <span data-edit-field="q">${esc(f.q)}</span>
                      <span class="faq-icon">+</span>
                    </button>
                    <div class="faq-answer" style="${idx === 0 ? "max-height:none;" : ""}">
                      <div class="faq-answer-inner" data-edit-field="a">${esc(f.a)}</div>
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        </section>
      `;
    },

    // BOOKING
    bookingHero(data) {
      const b = data.booking;
      return `
        <section class="page-hero">
          <div class="container" data-edit-target="booking" data-edit-label="預約頁標題">
            <span class="section-kicker" data-edit-field="kicker">${esc(b.kicker)}</span>
            <h1 class="hero-title" data-edit-field="title" style="font-size:clamp(2rem,4vw,3.1rem);">${esc(b.title)}</h1>
            <p class="hero-subtitle" data-edit-field="subtitle" style="margin-bottom:0;">${esc(b.subtitle)}</p>
          </div>
        </section>
      `;
    },

    bookingForm(data) {
      const b = data.booking || {};
      const params = new URLSearchParams(location.search);
      const preselected = params.get("service") || "";
      const options = [
        "由療癒師為我推薦最適合項目",
        ...(data.services || []).map((s) => s.title),
        ...(data.pricingPlans || []).map((p) => p.name)
      ];
      const uniqueOptions = Array.from(new Set(options));
      const rawModes = Array.isArray(b.modeOptions) && b.modeOptions.length
        ? b.modeOptions
        : [
            { id: "mode_online", label: "線上語音 / 視訊（LINE / Zoom）" },
            { id: "mode_inperson", label: "台北大安區實體光頻空間" },
            { id: "mode_remote", label: "遠距純能量傳送（免通話）" }
          ];
      const modeOptions = rawModes.map((m, idx) =>
        m && typeof m === "object"
          ? { id: m.id || `mode_opt_${idx}`, label: m.label != null ? String(m.label) : "" }
          : { id: `mode_opt_${idx}`, label: String(m || "") }
      );

      return `
        <section class="page-section compact">
          <div class="container">
            <div class="booking-layout">
              <form class="glass-card" id="booking-form" novalidate data-edit-target="booking" data-edit-label="預約表單與預覽文案">
                <h2 class="card-title" data-edit-field="formTitle" style="margin-bottom:1.25rem;">${esc(b.formTitle || "✦ 填寫預約資訊")}</h2>
                <div class="form-error-banner" id="bk-form-error" role="alert"></div>
                <div class="form-grid">
                  <div class="form-group">
                    <label class="form-label" data-edit-field="labelName" for="bk-name">${esc(b.labelName || "您的稱呼 *")}</label>
                    <input class="form-control" id="bk-name" type="text" placeholder="${esc(b.placeholderName || "例如：林小姐 / Amy")}" required aria-describedby="err-bk-name" />
                    <span class="field-error" id="err-bk-name"></span>
                  </div>
                  <div class="form-group">
                    <label class="form-label" data-edit-field="labelContact" for="bk-contact">${esc(b.labelContact || "聯絡方式（LINE 名稱 / 手機）*")}</label>
                    <input class="form-control" id="bk-contact" type="text" placeholder="${esc(b.placeholderContact || "方便我們核對訊息")}" required aria-describedby="err-bk-contact" />
                    <span class="field-error" id="err-bk-contact"></span>
                  </div>
                  <div class="form-group full">
                    <label class="form-label" data-edit-field="labelService" for="bk-service">${esc(b.labelService || "想預約的療癒服務 *")}</label>
                    <select class="form-control" id="bk-service">
                      ${uniqueOptions
                        .map(
                          (opt) =>
                            `<option value="${esc(opt)}"${opt === preselected ? " selected" : ""}>${esc(opt)}</option>`
                        )
                        .join("")}
                    </select>
                  </div>
                  <div class="form-group">
                    <label class="form-label" data-edit-field="labelMode" for="bk-mode">${esc(b.labelMode || "進行方式")}</label>
                    <select class="form-control" id="bk-mode">
                      ${modeOptions.map((m) => `<option value="${esc(m.id)}">${esc(m.label)}</option>`).join("")}
                    </select>
                  </div>
                  <div class="form-group">
                    <label class="form-label" data-edit-field="labelTime" for="bk-time">${esc(b.labelTime || "希望預約時段")}</label>
                    <input class="form-control" id="bk-time" type="text" placeholder="${esc(b.placeholderTime || "例如：平日晚上 19:30 後 / 週六下午")}" />
                  </div>
                  <div class="form-group full">
                    <label class="form-label" data-edit-field="labelTopic" for="bk-topic">${esc(b.labelTopic || "目前想釐清的課題或備註")}</label>
                    <textarea class="form-control" id="bk-topic" rows="4" placeholder="${esc(b.placeholderTopic || "可簡述想了解的活動或希望討論的主題；不必填寫病史或其他敏感資料")}"></textarea>
                  </div>
                </div>
                <p data-edit-field="notice" style="font-size:0.84rem; color:var(--text-muted); margin-top:1rem;">${esc(b.notice)}</p>
              </form>

              <div class="glass-card" data-edit-target="booking" data-edit-label="預約表單與預覽文案">
                <h2 class="card-title" data-edit-field="previewTitle">${esc(b.previewTitle || "✦ LINE 預約訊息預覽")}</h2>
                <p data-edit-field="previewDesc" style="font-size:0.88rem; color:var(--text-secondary); margin-top:0.4rem;">
                  ${esc(b.previewDesc || "填寫預約表單後會即時生成。點選下方按鈕即可複製，再貼到官方 LINE：")}
                </p>
                <div class="line-preview-box" id="line-preview-box"></div>
                <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">
                  <button class="btn btn-primary" type="button" id="btn-copy-line" data-edit-field="copyBtnText">${esc(b.copyBtnText || "📋 一鍵複製預約訊息")}</button>
                  <a class="btn btn-ghost" data-edit-field="lineBtnText" href="${esc(data.brand.lineUrl)}" target="_blank" rel="noopener">${esc(b.lineBtnText || "開啟官方 LINE →")}</a>
                </div>
                <div class="copy-feedback" id="copy-feedback"></div>
                ${buildMediaBlock(b.image, "booking-room-media", b.imageCaption, true)}
              </div>
            </div>
          </div>
        </section>
      `;
    }
  };

  /* ------------------------------------------------------------------------
     Bind Page Interactions
     ------------------------------------------------------------------------ */
  function bindInteractions(data) {
    // Service detail modal
    document.querySelectorAll(".js-open-service").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (isEditMode()) return;
        e.stopPropagation();
        const idx = Number(btn.dataset.serviceIndex);
        if (data.services[idx]) openServiceModal(data.services[idx]);
      });
    });

    // Article reader modal (button + card click)
    document.querySelectorAll(".js-open-article").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (isEditMode()) return;
        e.stopPropagation();
        const idx = Number(btn.dataset.articleIndex);
        if (data.articles[idx]) openArticleModal(data.articles[idx]);
      });
    });

    document.querySelectorAll(".js-article-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (isEditMode()) return;
        if (e.target.closest(".js-open-article")) return;
        const idx = Number(card.dataset.articleIndex);
        if (data.articles[idx]) openArticleModal(data.articles[idx]);
      });
    });

    // Pricing tabs
    document.querySelectorAll(".js-pricing-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pricingCategory = btn.dataset.category;
        renderPage(data);
      });
    });

    // Testimonial filter
    document.querySelectorAll(".js-testimonial-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.testimonialCategory = btn.dataset.category;
        renderPage(data);
      });
    });

    // Article filter
    document.querySelectorAll(".js-article-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.articleCategory = btn.dataset.category;
        renderPage(data);
      });
    });

    // FAQ accordion (full dynamic height without 400px cap)
    document.querySelectorAll(".js-faq-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isEditMode()) return;
        const item = btn.closest(".faq-item");
        const answer = item && item.querySelector(".faq-answer");
        if (!item || !answer) return;
        const willOpen = !item.classList.contains("open");
        if (willOpen) {
          item.classList.add("open");
          answer.style.maxHeight = `${answer.scrollHeight + 24}px`;
          const onEnd = () => {
            if (item.classList.contains("open")) {
              answer.style.maxHeight = "none";
            }
            answer.removeEventListener("transitionend", onEnd);
          };
          answer.addEventListener("transitionend", onEnd);
        } else {
          answer.style.maxHeight = `${answer.scrollHeight}px`;
          void answer.offsetHeight;
          item.classList.remove("open");
          answer.style.maxHeight = "0px";
        }
      });
    });

    // Booking live preview, draft preservation & required validation
    const form = document.getElementById("booking-form");
    const preview = document.getElementById("line-preview-box");
    const copyBtn = document.getElementById("btn-copy-line");
    const feedback = document.getElementById("copy-feedback");

    if (form && preview) {
      const nameInput = document.getElementById("bk-name");
      const contactInput = document.getElementById("bk-contact");
      const serviceSelect = document.getElementById("bk-service");
      const modeSelect = document.getElementById("bk-mode");
      const timeInput = document.getElementById("bk-time");
      const topicInput = document.getElementById("bk-topic");
      const formErrorBanner = document.getElementById("bk-form-error");

      // Restore draft if re-rendered while editing
      if (state.bookingDraft) {
        if (nameInput && state.bookingDraft.name !== undefined) nameInput.value = state.bookingDraft.name;
        if (contactInput && state.bookingDraft.contact !== undefined) contactInput.value = state.bookingDraft.contact;
        if (serviceSelect && state.bookingDraft.service) serviceSelect.value = state.bookingDraft.service;
        if (modeSelect && state.bookingDraft.mode) {
          const hasOption = Array.from(modeSelect.options).some((opt) => opt.value === state.bookingDraft.mode);
          modeSelect.value = hasOption ? state.bookingDraft.mode : (modeSelect.options[0]?.value || "");
        }
        if (timeInput && state.bookingDraft.time !== undefined) timeInput.value = state.bookingDraft.time;
        if (topicInput && state.bookingDraft.topic !== undefined) topicInput.value = state.bookingDraft.topic;
      }

      const saveDraft = () => {
        state.bookingDraft = {
          name: nameInput ? nameInput.value : "",
          contact: contactInput ? contactInput.value : "",
          service: serviceSelect ? serviceSelect.value : "",
          mode: modeSelect ? modeSelect.value : "",
          time: timeInput ? timeInput.value : "",
          topic: topicInput ? topicInput.value : ""
        };
      };

      const clearFieldError = (input, errId) => {
        if (!input) return;
        input.classList.remove("is-invalid");
        input.removeAttribute("aria-invalid");
        const errEl = document.getElementById(errId);
        if (errEl) errEl.textContent = "";
      };

      const updateFormBanner = () => {
        if (!formErrorBanner) return;
        const stillInvalid = form.querySelector(".is-invalid");
        if (!stillInvalid) {
          formErrorBanner.classList.remove("show");
          formErrorBanner.textContent = "";
          if (feedback && feedback.classList.contains("is-error")) {
            feedback.textContent = "";
            feedback.classList.remove("is-error");
          }
        }
      };

      const updatePreview = () => {
        saveDraft();
        const name = (nameInput?.value || "").trim() || "（尚未填寫）";
        const contact = (contactInput?.value || "").trim() || "（尚未填寫）";
        const service = serviceSelect?.value || "";
        const mode =
          modeSelect && modeSelect.selectedIndex >= 0 && modeSelect.options[modeSelect.selectedIndex]
            ? modeSelect.options[modeSelect.selectedIndex].textContent
            : "";
        const time = (timeInput?.value || "").trim() || "皆可彈性安排";
        const topic = (topicInput?.value || "").trim() || "預約確認後於個案中詳談";

        preview.textContent = [
          `✦ 【${data.brand.name} 預約諮詢】`,
          `・稱呼：${name}`,
          `・聯絡方式：${contact}`,
          `・預約項目：${service}`,
          `・進行方式：${mode}`,
          `・希望時段：${time}`,
          `・想釐清的課題：${topic}`,
          `--------------------`,
          `您好，我想預約上述療癒時段，再請協助確認可預約時間，謝謝您 ✦`
        ].join("\n");
      };

      if (nameInput) {
        nameInput.addEventListener("input", () => {
          if (nameInput.value.trim()) {
            clearFieldError(nameInput, "err-bk-name");
            updateFormBanner();
          }
        });
      }
      if (contactInput) {
        contactInput.addEventListener("input", () => {
          if (contactInput.value.trim()) {
            clearFieldError(contactInput, "err-bk-contact");
            updateFormBanner();
          }
        });
      }

      form.addEventListener("input", updatePreview);
      form.addEventListener("change", updatePreview);
      updatePreview();

      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          const requiredFields = [
            { input: nameInput, errId: "err-bk-name", msg: "請填寫您的稱呼" },
            { input: contactInput, errId: "err-bk-contact", msg: "請填寫聯絡方式（LINE ID 或手機）" }
          ];
          const missing = [];
          requiredFields.forEach((item) => {
            if (!item.input || !item.input.value.trim()) {
              missing.push(item);
              if (item.input) {
                item.input.classList.add("is-invalid");
                item.input.setAttribute("aria-invalid", "true");
              }
              const errEl = document.getElementById(item.errId);
              if (errEl) errEl.textContent = item.msg;
            } else {
              clearFieldError(item.input, item.errId);
            }
          });

          if (missing.length > 0) {
            if (formErrorBanner) {
              formErrorBanner.textContent = "請先填寫必填欄位：「您的稱呼」與「聯絡方式（LINE ID 或手機）」後再進行複製。";
              formErrorBanner.classList.add("show");
            }
            if (feedback) {
              feedback.textContent = "⚠ 尚有必填欄位未填寫，已標記於表單中。";
              feedback.classList.add("is-error");
            }
            if (missing[0].input) missing[0].input.focus();
            return;
          }

          const text = preview.textContent;
          if (feedback) feedback.classList.remove("is-error");
          try {
            await navigator.clipboard.writeText(text);
            if (feedback) feedback.textContent = "✓ 已複製預約訊息！請點選「開啟官方 LINE」直接貼上傳送。";
          } catch {
            const ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
            if (feedback) feedback.textContent = "✓ 已複製預約訊息！請貼上至官方 LINE 傳送。";
          }
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     Main Render Entry
     ------------------------------------------------------------------------ */
  function renderPage(data) {
    const root = document.getElementById("page-root");
    if (!root) return;
    const page = global.SiteUtils ? global.SiteUtils.getCurrentPage() : "index";
    const sections = (data.pageSections && data.pageSections[page]) || [];

    root.innerHTML = sections
      .filter((sec) => sec.visible !== false)
      .map((sec) => {
        const renderer = SECTION_RENDERERS[sec.id];
        if (!renderer) return "";
        return `<div class="page-section-wrap" data-section-id="${esc(sec.id)}">${renderer(data)}</div>`;
      })
      .join("");

    bindInteractions(data);
    global.dispatchEvent(new CustomEvent("pageRendered", { detail: { page } }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderPage(global.SiteStore.load());
  });

  global.addEventListener("siteDataUpdated", (e) => {
    const detail = e.detail;
    if (detail && detail.source === "inline") return;
    const data = (detail && detail.data) || detail || global.SiteStore.load();
    renderPage(data);
  });

  global.PageRenderer = { renderPage };
})(window);
