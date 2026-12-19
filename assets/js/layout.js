/* ==========================================================================
   共用 Header / Footer / 星塵粒子 / 導覽高亮 / 主題變數套用
   ========================================================================== */
(function (global) {
  const NAV_ITEMS = [
    { page: "index", href: "index.html", label: "首頁" },
    { page: "about", href: "about.html", label: "關於與理念" },
    { page: "services", href: "services.html", label: "療癒服務" },
    { page: "pricing", href: "pricing.html", label: "價目與課程" },
    { page: "testimonials", href: "testimonials.html", label: "療癒反饋" },
    { page: "articles", href: "articles.html", label: "道韻專欄" },
    { page: "faq", href: "faq.html", label: "常見 Q&A" },
    { page: "booking", href: "booking.html", label: "預約諮詢", isCta: true }
  ];

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCurrentPage() {
    if (document.body && document.body.dataset.page) {
      return document.body.dataset.page;
    }
    const file = (location.pathname.split("/").pop() || "index.html").replace(".html", "");
    return file || "index";
  }

  function applyTheme(data) {
    if (!data || !data.theme) return;
    const root = document.documentElement;
    if (data.theme.bgDeep) {
      root.style.setProperty("--bg-page", data.theme.bgDeep);
      root.style.setProperty("--bg-deep", data.theme.bgDeep);
    }
    if (data.theme.accentGold) root.style.setProperty("--accent-gold", data.theme.accentGold);
    if (data.theme.accentViolet) root.style.setProperty("--accent-violet", data.theme.accentViolet);
  }

  function renderHeader(data) {
    const headerEl = document.getElementById("site-header");
    if (!headerEl) return;
    const currentPage = getCurrentPage();
    const b = data.brand;

    const navItems = (data.navigation && data.navigation.items) || NAV_ITEMS;
    const navLinksHtml = navItems.map((item) => {
      const activeClass = item.page === currentPage ? " active" : "";
      const ctaClass = item.isCta ? " nav-cta" : "";
      return `<a class="nav-link${activeClass}${ctaClass}" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`;
    }).join("");

    headerEl.className = "site-header";
    headerEl.innerHTML = `
      <div class="container header-inner">
        <a class="brand-link" href="index.html" data-edit-target="brand" data-edit-label="品牌識別設定">
          <span class="brand-orb">${escapeHtml(b.symbol || "✦")}</span>
          <span class="brand-text">
            <span class="brand-title">${escapeHtml(b.name)}</span>
            <span class="brand-subtitle">${escapeHtml(b.englishName)}</span>
          </span>
        </a>
        <nav class="main-nav" id="main-nav" aria-label="主導覽選單">
          ${navLinksHtml}
        </nav>
        <button class="mobile-menu-btn" id="mobile-menu-btn" type="button" aria-label="開啟選單" aria-controls="main-nav" aria-expanded="false">☰</button>
      </div>
    `;

    const menuBtn = document.getElementById("mobile-menu-btn");
    const navEl = document.getElementById("main-nav");
    if (menuBtn && navEl) {
      const setMenu = (open) => {
        navEl.classList.toggle("open", open);
        menuBtn.textContent = open ? "✕" : "☰";
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
        if (!open) navEl.scrollTop = 0;
      };
      menuBtn.addEventListener("click", () => setMenu(!navEl.classList.contains("open")));
      headerEl.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navEl.classList.contains("open") && menuBtn.getClientRects().length) {
          setMenu(false);
          menuBtn.focus();
        }
      });
    }
  }

  function renderFooter(data) {
    const footerEl = document.getElementById("site-footer");
    if (!footerEl) return;
    const b = data.brand;

    const nav = data.navigation || {};
    const col1Links = nav.footerCol1Links || [
      { label: "首頁", href: "index.html" },
      { label: "關於與理念", href: "about.html" },
      { label: "療癒服務", href: "services.html" },
      { label: "價目與課程", href: "pricing.html" }
    ];
    const col2Links = nav.footerCol2Links || [
      { label: "療癒反饋", href: "testimonials.html" },
      { label: "道韻與靈性專欄", href: "articles.html" },
      { label: "常見 Q&A", href: "faq.html" },
      { label: "預約諮詢", href: "booking.html" }
    ];

    footerEl.className = "site-footer";
    footerEl.innerHTML = `
      <div class="container">
        <p style="padding:1rem; margin-bottom:1.5rem; border:1px solid #c9bad6; border-radius:12px; background:#f6f1f9; color:#493a59;">網站預覽版本：服務介紹、價格、見證、地址與聯絡方式沿用示意資料，正式使用前請與老師確認。</p>
        <div class="footer-grid">
          <div data-edit-target="brand" data-edit-label="品牌資訊">
            <div class="brand-link" style="margin-bottom: 0.9rem;">
              <span class="brand-orb">${escapeHtml(b.symbol || "✦")}</span>
              <span class="brand-text">
                <span class="brand-title">${escapeHtml(b.name)}</span>
                <span class="brand-subtitle">${escapeHtml(b.englishName)}</span>
              </span>
            </div>
            <p style="font-size:0.9rem; color: var(--text-secondary);">${escapeHtml(b.description)}</p>
          </div>
          <div data-edit-target="navigation" data-edit-label="導覽與頁尾連結設定">
            <h4 class="footer-heading" data-edit-field="footerCol1Title">${escapeHtml(nav.footerCol1Title || "空間導覽")}</h4>
            <ul class="footer-links">
              ${col1Links.map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`).join("")}
            </ul>
          </div>
          <div data-edit-target="navigation" data-edit-label="導覽與頁尾連結設定">
            <h4 class="footer-heading" data-edit-field="footerCol2Title">${escapeHtml(nav.footerCol2Title || "道韻資源")}</h4>
            <ul class="footer-links">
              ${col2Links.map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`).join("")}
            </ul>
          </div>
          <div data-edit-target="brand" data-edit-label="聯絡資訊">
            <h4 class="footer-heading">預約與聯絡</h4>
            <ul class="footer-links">
              <li>官方 LINE：${escapeHtml(b.lineId)}</li>
              <li>Instagram：${escapeHtml(b.instagram)}</li>
              <li>信箱：${escapeHtml(b.email)}</li>
              <li>時間：${escapeHtml(b.hours)}</li>
              <li>空間：${escapeHtml(b.location)}</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span data-edit-target="brand" data-edit-label="版權文字" data-edit-field="copyright">${escapeHtml(b.copyright)}</span>
          <span>✦ 支援左下角「左窗編輯」分割視窗雙向連動修改文案與版面</span>
        </div>
      </div>
    `;
  }

  function initStardust() {
    let canvas = document.getElementById("stardust-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "stardust-canvas";
      document.body.prepend(canvas);
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(48, Math.floor((width * height) / 26000));
    const palette = ["rgba(182, 137, 59, ", "rgba(109, 89, 152, "];

    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.5 + 0.5,
      speedY: Math.random() * 0.14 + 0.04,
      speedX: (Math.random() - 0.5) * 0.07,
      alpha: Math.random() * 0.14 + 0.06,
      pulse: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)]
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.y -= s.speedY;
        s.x += s.speedX;
        s.pulse += 0.018;
        if (s.y < -5) {
          s.y = height + 5;
          s.x = Math.random() * width;
        }
        if (s.x < -5) s.x = width + 5;
        if (s.x > width + 5) s.x = -5;

        const currentAlpha = Math.max(0.05, Math.min(0.28, s.alpha + Math.sin(s.pulse) * 0.08));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `${s.color}${currentAlpha.toFixed(2)})`;
        ctx.fill();
      }
      requestAnimationFrame(animate);
    }

    animate();
  }

  function initScrollHeader() {
    const onScroll = () => {
      const header = document.getElementById("site-header");
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  const SPLIT_STATE_KEY = "universe_light_soul_split_open";

  const SplitView = {
    isOpen() {
      return document.body.classList.contains("le-open");
    },
    setOpen(next) {
      const open = Boolean(next);
      document.body.classList.toggle("le-open", open);
      sessionStorage.setItem(SPLIT_STATE_KEY, open ? "1" : "0");
      global.dispatchEvent(new CustomEvent("splitViewChanged", { detail: { open } }));
      return open;
    },
    toggle() {
      return this.setOpen(!this.isOpen());
    },
    restore() {
      if (sessionStorage.getItem(SPLIT_STATE_KEY) === "1") {
        this.setOpen(true);
      }
    }
  };

  // Start only on a visitor gesture; do not preload audio or persist playback across pages.
  function installSiteMusic() {
    const main = document.getElementById("page-root");
    if (!main || document.getElementById("site-music")) return;
    const section = document.createElement("section");
    section.id = "site-music";
    section.setAttribute("aria-labelledby", "site-music-title");
    section.style.cssText = "width:min(100%, 72rem);margin:0 auto;padding:.75rem 1rem;box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.4rem 1rem;";
    const title = document.createElement("span");
    title.id = "site-music-title";
    title.textContent = "沉靜配樂 · 夜燈靜心｜古琴獨奏";
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.loop = true;
    audio.setAttribute("aria-label", title.textContent);
    audio.style.cssText = "display:block;width:min(100%, 320px);height:42px;";
    audio.src = new URL("assets/audio/site-music.mp3", document.baseURI).href;
    section.append(title, audio);
    main.before(section);
  }

  function renderLayout(data) {
    applyTheme(data);
    renderHeader(data);
    renderFooter(data);
  }

  document.addEventListener("DOMContentLoaded", () => {
    installSiteMusic();
    const data = global.SiteStore.load();
    renderLayout(data);
    initStardust();
    initScrollHeader();
    SplitView.restore();
  });

  global.addEventListener("siteDataUpdated", (e) => {
    const detail = e.detail;
    if (detail && detail.source === "inline") return;
    const data = (detail && detail.data) || detail || global.SiteStore.load();
    renderLayout(data);
  });

  global.SiteUtils = {
    escapeHtml,
    getCurrentPage
  };
  global.SplitView = SplitView;
})(window);
