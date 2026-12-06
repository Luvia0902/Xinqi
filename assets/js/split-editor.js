/* ==========================================================================
   左側視覺化編輯面板（選取編輯、區塊排序、品牌外觀、匯入匯出、還原預設值）
   搭配 layout.js 的 SplitView 分割視窗容器控制，實現左窗右預覽雙向連動
   ========================================================================== */
(function (global) {
  let activeTab = "content"; // content | sections | brand | json
  let selectedPath = null;
  let selectedLabel = "";
  let tryLinks = false;

  const PAGES = [
    { id: "index", href: "index.html", label: "首頁 (index)" },
    { id: "about", href: "about.html", label: "關於我們 (about)" },
    { id: "services", href: "services.html", label: "八大服務 (services)" },
    { id: "pricing", href: "pricing.html", label: "服務價目 (pricing)" },
    { id: "testimonials", href: "testimonials.html", label: "客戶見證 (testimonials)" },
    { id: "articles", href: "articles.html", label: "廟宇傳訊 (articles)" },
    { id: "faq", href: "faq.html", label: "常見 Q&A (faq)" },
    { id: "booking", href: "booking.html", label: "預約表單 (booking)" }
  ];

  const FIELD_SCHEMAS = {
    homeHero: [
      { key: "kicker", label: "上方標籤", type: "text" },
      { key: "title", label: "主標題", type: "textarea" },
      { key: "subtitle", label: "副標題說明", type: "textarea" },
      { key: "primaryCta", label: "主按鈕文字", type: "text" },
      { key: "secondaryCta", label: "次按鈕文字", type: "text" },
      { key: "stat1Value", label: "統計數字 1", type: "text" },
      { key: "stat1Label", label: "統計說明 1", type: "text" },
      { key: "stat2Value", label: "統計數字 2", type: "text" },
      { key: "stat2Label", label: "統計說明 2", type: "text" },
      { key: "stat3Value", label: "統計數字 3", type: "text" },
      { key: "stat3Label", label: "統計說明 3", type: "text" },
      { key: "image", label: "主視覺配圖 (image)", type: "image" },
      { key: "imageCaption", label: "配圖說明文字", type: "text" }
    ],
    sectionHeader: [
      { key: "kicker", label: "英文小標", type: "text" },
      { key: "title", label: "區塊標題", type: "text" },
      { key: "desc", label: "區塊說明", type: "textarea" },
      { key: "ctaText", label: "「查看更多」按鈕文字（可留空）", type: "text" }
    ],
    aboutSectionHeader: [
      { key: "kicker", label: "英文小標", type: "text" },
      { key: "title", label: "區塊標題", type: "text" },
      { key: "desc", label: "區塊說明", type: "textarea" }
    ],
    pageHeader: [
      { key: "kicker", label: "頁首英文小標", type: "text" },
      { key: "title", label: "頁首主標", type: "text" },
      { key: "subtitle", label: "頁首簡介說明", type: "textarea" }
    ],
    ctaBanner: [
      { key: "kicker", label: "上方標籤", type: "text" },
      { key: "title", label: "區塊標題", type: "text" },
      { key: "desc", label: "說明文字", type: "textarea" },
      { key: "buttonText", label: "按鈕文字", type: "text" }
    ],
    booking: [
      { key: "kicker", label: "頁首英文小標", type: "text" },
      { key: "title", label: "頁首標題", type: "text" },
      { key: "subtitle", label: "頁首副標題", type: "textarea" },
      { key: "formTitle", label: "表單區塊標題", type: "text" },
      { key: "labelName", label: "稱呼欄位名稱", type: "text" },
      { key: "placeholderName", label: "稱呼輸入提示 (placeholder)", type: "text" },
      { key: "labelContact", label: "聯絡方式欄位名稱", type: "text" },
      { key: "placeholderContact", label: "聯絡方式輸入提示", type: "text" },
      { key: "labelService", label: "預約項目欄位名稱", type: "text" },
      { key: "labelMode", label: "進行方式欄位名稱", type: "text" },
      { key: "modeOptions", label: "進行方式選項（支援調換順序與增刪）", type: "modeList" },
      { key: "labelTime", label: "希望時段欄位名稱", type: "text" },
      { key: "placeholderTime", label: "希望時段輸入提示", type: "text" },
      { key: "labelTopic", label: "課題備註欄位名稱", type: "text" },
      { key: "placeholderTopic", label: "課題備註輸入提示", type: "textarea" },
      { key: "notice", label: "預約注意事項", type: "textarea" },
      { key: "previewTitle", label: "LINE 預覽區塊標題", type: "text" },
      { key: "previewDesc", label: "LINE 預覽說明文字", type: "textarea" },
      { key: "copyBtnText", label: "複製預約訊息按鈕文字", type: "text" },
      { key: "lineBtnText", label: "開啟 LINE 按鈕文字", type: "text" },
      { key: "image", label: "療癒室配圖 (image)", type: "image" },
      { key: "imageCaption", label: "配圖說明文字", type: "text" }
    ],
    about: [
      { key: "kicker", label: "頁首英文小標", type: "text" },
      { key: "title", label: "關於我們標題", type: "text" },
      { key: "subtitle", label: "副標題", type: "textarea" },
      { key: "healerName", label: "療癒師名稱", type: "text" },
      { key: "healerTitle", label: "療癒師頭銜", type: "text" },
      { key: "healerSymbol", label: "象徵符號 / Emoji", type: "text" },
      { key: "image", label: "空間配圖 (image)", type: "image" },
      { key: "imageCaption", label: "空間配圖說明", type: "text" },
      { key: "bio1", label: "介紹段落 1", type: "textarea" },
      { key: "bio2", label: "介紹段落 2", type: "textarea" }
    ],
    brand: [
      { key: "name", label: "品牌中文名稱", type: "text" },
      { key: "englishName", label: "品牌英文名稱", type: "text" },
      { key: "symbol", label: "品牌符號", type: "text" },
      { key: "description", label: "品牌簡介（頁尾）", type: "textarea" },
      { key: "lineId", label: "官方 LINE ID", type: "text" },
      { key: "lineUrl", label: "官方 LINE 連結", type: "text" },
      { key: "instagram", label: "Instagram 帳號", type: "text" },
      { key: "email", label: "聯絡信箱", type: "text" },
      { key: "hours", label: "服務時間", type: "text" },
      { key: "location", label: "空間地點", type: "text" },
      { key: "copyright", label: "頁尾版權文字", type: "text" }
    ],
    navigation: [
      { key: "footerCol1Title", label: "頁尾第 1 欄標題", type: "text" },
      { key: "footerCol2Title", label: "頁尾第 2 欄標題", type: "text" }
    ],
    serviceItem: [
      { key: "icon", label: "圖示 / Emoji", type: "text" },
      { key: "image", label: "卡片配圖 (image，可留空)", type: "image" },
      { key: "tag", label: "分類標籤", type: "text" },
      { key: "title", label: "服務名稱", type: "text" },
      { key: "shortDesc", label: "卡片摘要", type: "textarea" },
      { key: "fullDesc", label: "彈窗詳細介紹", type: "textarea" },
      { key: "duration", label: "療癒時間", type: "text" },
      { key: "price", label: "能量交換價格", type: "text" },
      { key: "suitableFor", label: "適合對象", type: "textarea" }
    ],
    pricingItem: [
      { key: "name", label: "方案名稱", type: "text" },
      { key: "price", label: "價格顯示", type: "text" },
      { key: "duration", label: "時長與形式", type: "text" },
      { key: "badge", label: "推薦徽章（可留空）", type: "text" },
      { key: "desc", label: "方案簡介", type: "textarea" },
      { key: "features", label: "包含項目（每行一項）", type: "lines" },
      { key: "notice", label: "攜帶物品與健康注意事項", type: "textarea" }
    ],
    testimonialItem: [
      { key: "name", label: "個案稱呼", type: "text" },
      { key: "service", label: "體驗項目", type: "text" },
      { key: "category", label: "分類標籤", type: "text" },
      { key: "rating", label: "星級 (1-5)", type: "number" },
      { key: "quote", label: "見證內容", type: "textarea" }
    ],
    articleItem: [
      { key: "category", label: "專欄分類", type: "text" },
      { key: "image", label: "文章配圖 (image，可留空)", type: "image" },
      { key: "date", label: "發佈日期", type: "text" },
      { key: "readTime", label: "閱讀時間", type: "text" },
      { key: "title", label: "文章標題", type: "text" },
      { key: "excerpt", label: "列表摘要", type: "textarea" },
      { key: "content", label: "完整內文（每行一段）", type: "lines" }
    ],
    faqItem: [
      { key: "q", label: "問題標題", type: "text" },
      { key: "a", label: "解答內容", type: "textarea" }
    ],
    valueItem: [
      { key: "icon", label: "圖示符號", type: "text" },
      { key: "title", label: "理念標題", type: "text" },
      { key: "desc", label: "理念說明", type: "textarea" }
    ],
    domainItem: [
      { key: "icon", label: "圖示 / Emoji", type: "text" },
      { key: "tag", label: "領域編號", type: "text" },
      { key: "title", label: "領域名稱", type: "text" },
      { key: "desc", label: "領域說明", type: "textarea" }
    ],
    timelineItem: [
      { key: "step", label: "階段標記", type: "text" },
      { key: "title", label: "歷程標題", type: "text" },
      { key: "desc", label: "歷程說明", type: "textarea" }
    ]
  };

  function esc(str) {
    return global.SiteUtils ? global.SiteUtils.escapeHtml(str) : String(str == null ? "" : str);
  }

  function isSplitOpen() {
    return global.SplitView ? global.SplitView.isOpen() : document.body.classList.contains("le-open");
  }

  function showToast(msg) {
    let toast = document.getElementById("le-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "le-toast";
      toast.className = "le-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2500);
  }

  function getSchemaForPath(path) {
    if (!path) return null;
    if (FIELD_SCHEMAS[path]) return FIELD_SCHEMAS[path];
    if (path.startsWith("homeSections.")) return FIELD_SCHEMAS.sectionHeader;
    if (path.startsWith("aboutSections.")) return FIELD_SCHEMAS.aboutSectionHeader;
    if (path.startsWith("pageHeaders.")) return FIELD_SCHEMAS.pageHeader;
    if (path.startsWith("services.")) return FIELD_SCHEMAS.serviceItem;
    if (path.startsWith("pricingPlans.")) return FIELD_SCHEMAS.pricingItem;
    if (path.startsWith("testimonials.")) return FIELD_SCHEMAS.testimonialItem;
    if (path.startsWith("articles.")) return FIELD_SCHEMAS.articleItem;
    if (path.startsWith("faqs.")) return FIELD_SCHEMAS.faqItem;
    if (path.startsWith("about.values.")) return FIELD_SCHEMAS.valueItem;
    if (path.startsWith("about.timeline.")) return FIELD_SCHEMAS.timelineItem;
    if (path.startsWith("coreDomains.")) return FIELD_SCHEMAS.domainItem;
    return null;
  }

  function getCollectionInfo(path) {
    if (!path) return null;
    const match = path.match(/^(services|pricingPlans|testimonials|articles|faqs)\.(\d+)$/);
    if (!match) return null;
    return { collection: match[1], index: Number(match[2]) };
  }

  /* ------------------------------------------------------------------------
     Bidirectional Sync Helpers (左窗 ↔ 右預覽)
     ------------------------------------------------------------------------ */
  function collectPageEditableNodes() {
    const seen = new Set();
    const list = [];
    document.querySelectorAll("[data-edit-target]").forEach((el) => {
      const path = el.dataset.editTarget;
      if (!path || seen.has(path)) return;
      seen.add(path);
      list.push({
        path,
        label: el.dataset.editLabel || path
      });
    });
    return list;
  }

  function clearHoverSync() {
    document.querySelectorAll(".le-hover-sync").forEach((el) => el.classList.remove("le-hover-sync"));
  }

  function highlightPreviewByPath(path, shouldScroll) {
    document.querySelectorAll(".le-selected").forEach((el) => el.classList.remove("le-selected"));
    if (!path) return;
    const targets = document.querySelectorAll(`[data-edit-target="${CSS.escape(path)}"]`);
    if (!targets.length) return;
    targets.forEach((el) => {
      el.classList.add("le-selected");
      el.classList.remove("le-pulse");
      void el.offsetWidth;
      el.classList.add("le-pulse");
    });
    if (shouldScroll) {
      targets[0].scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function scrollPreviewToSection(sectionId) {
    const wrap = document.querySelector(`[data-section-id="${CSS.escape(sectionId)}"]`);
    if (!wrap) return;
    wrap.scrollIntoView({ behavior: "smooth", block: "start" });
    const firstTarget = wrap.querySelector("[data-edit-target]");
    if (firstTarget) {
      firstTarget.classList.remove("le-pulse");
      void firstTarget.offsetWidth;
      firstTarget.classList.add("le-pulse");
    }
  }

  const PRESET_IMAGES = [
    { label: "聖殿頌缽", path: "./assets/images/sanctuary-hero.jpg" },
    { label: "靜心療癒室", path: "./assets/images/healing-room.jpg" },
    { label: "神聖幾何", path: "./assets/images/akashic-sacred-light.jpg" }
  ];

  function detectClickedField(el) {
    const explicit = el.closest("[data-edit-field]");
    if (explicit) return explicit.dataset.editField;
    if (el.closest("img, .hero-media-frame, .card-media, .about-room-media, .booking-room-media")) return "image";
    if (el.closest("h1, h2, h3")) return "title";
    if (el.closest("p")) return "shortDesc";
    return null;
  }

  function focusFieldInPanel(fieldKey, skipFocus) {
    if (!fieldKey) return;
    const input = document.querySelector(`#le-body [data-field-key="${CSS.escape(fieldKey)}"]`);
    if (!input) return;
    document.querySelectorAll(".le-field-highlight").forEach((el) => el.classList.remove("le-field-highlight"));
    const fieldWrap = input.closest(".le-field");
    if (fieldWrap) {
      fieldWrap.classList.add("le-field-highlight");
      fieldWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    if (!skipFocus) {
      input.focus();
    }
  }

  function selectTarget(path, label, scrollPreview, focusField, skipPanelFocus) {
    selectedPath = path;
    selectedLabel = label || path;
    activeTab = "content";
    const panel = document.getElementById("le-panel");
    if (panel) {
      panel.querySelectorAll(".le-tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === "content"));
    }
    renderPanelBody();
    highlightPreviewByPath(path, scrollPreview);
    if (focusField) {
      requestAnimationFrame(() => focusFieldInPanel(focusField, skipPanelFocus));
    }
  }

  /* ------------------------------------------------------------------------
     Create Split Editor Panel UI
     ------------------------------------------------------------------------ */
  function createUI() {
    if (document.getElementById("le-panel")) return;

    const fab = document.createElement("button");
    fab.id = "le-fab";
    fab.className = "le-fab";
    fab.type = "button";
    fab.innerHTML = "✎ 視覺化編輯";
    document.body.appendChild(fab);

    const currentPage = global.SiteUtils ? global.SiteUtils.getCurrentPage() : "index";

    const panel = document.createElement("aside");
    panel.id = "le-panel";
    panel.className = "le-panel";
    panel.innerHTML = `
      <div class="le-header">
        <div class="le-title">✦ 視覺化編輯面板</div>
        <button class="le-mini-btn" id="le-close-btn" type="button">完成並關閉</button>
      </div>
      <div class="le-page-bar">
        <div style="display:flex; align-items:center; gap:0.4rem;">
          <span>分頁：</span>
          <select class="le-page-select" id="le-page-select" aria-label="切換分頁">
            ${PAGES.map(
              (p) => `<option value="${p.href}"${p.id === currentPage ? " selected" : ""}>${esc(p.label)}</option>`
            ).join("")}
          </select>
        </div>
        <label class="le-try-links-label" id="le-try-links-wrap" title="開啟後可直接點擊右側連結與按鈕測試跳轉">
          <input type="checkbox" id="le-try-links" />
          <span>試用連結</span>
        </label>
      </div>
      <div class="le-tabs">
        <button class="le-tab active" data-tab="content" type="button">選取編輯</button>
        <button class="le-tab" data-tab="sections" type="button">區塊排序</button>
        <button class="le-tab" data-tab="brand" type="button">品牌外觀</button>
        <button class="le-tab" data-tab="json" type="button">匯入匯出</button>
      </div>
      <div class="le-body" id="le-body"></div>
      <div class="le-footer">
        <button class="le-mini-btn" id="le-reset-btn" type="button">↺ 還原預設值</button>
        <span style="font-size:0.74rem; color:var(--text-muted); margin-left:auto;">變更即時儲存於瀏覽器</span>
      </div>
    `;
    document.body.appendChild(panel);

    fab.addEventListener("click", () => {
      if (global.SplitView) global.SplitView.setOpen(true);
    });
    document.getElementById("le-close-btn").addEventListener("click", () => {
      if (global.SplitView) global.SplitView.setOpen(false);
    });

    document.getElementById("le-page-select").addEventListener("change", (e) => {
      if (global.SplitView) global.SplitView.setOpen(true);
      location.href = e.target.value;
    });

    panel.querySelectorAll(".le-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        panel.querySelectorAll(".le-tab").forEach((t) => t.classList.toggle("active", t === btn));
        renderPanelBody();
      });
    });

    document.getElementById("le-reset-btn").addEventListener("click", () => {
      if (confirm("確定要清除所有自訂修改並還原為出廠預設文案嗎？")) {
        global.SiteStore.reset();
        selectedPath = null;
        renderPanelBody();
        showToast("已還原全站預設資料 ✦");
      }
    });

    const tryLinksCheckbox = document.getElementById("le-try-links");
    const tryLinksWrap = document.getElementById("le-try-links-wrap");
    if (tryLinksCheckbox && tryLinksWrap) {
      tryLinksCheckbox.addEventListener("change", () => {
        tryLinks = tryLinksCheckbox.checked;
        document.body.classList.toggle("le-try-links", tryLinks);
        tryLinksWrap.classList.toggle("active", tryLinks);
        showToast(
          tryLinks
            ? "已開啟「試用連結」：可直接點擊右側連結與按鈕測試互動 ✦"
            : "已關閉「試用連結」：恢復點擊區塊／按鈕選取編輯 ✦"
        );
      });
    }

  function openInlineImageModal(path, fieldKey) {
    let backdrop = document.getElementById("le-img-modal");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "le-img-modal";
      backdrop.className = "modal-backdrop";
      document.body.appendChild(backdrop);
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop || e.target.closest(".js-le-img-close")) {
          backdrop.classList.remove("open");
        }
      });
    }

    const data = global.SiteStore.load();
    const obj = global.SiteStore.getByPath(data, path);
    if (!obj) return;
    const currentVal = String(obj[fieldKey] || "");

    backdrop.innerHTML = `
      <div class="modal-dialog" style="width:min(520px, 100%);" role="dialog" aria-modal="true">
        <button class="modal-close js-le-img-close" type="button" aria-label="關閉">✕</button>
        <h3 class="card-title" style="margin-bottom:0.75rem;">✦ 直接置入／更換圖片</h3>
        <div class="le-img-box">
          ${
            currentVal
              ? `<img class="le-img-thumb" id="le-modal-thumb" src="${esc(currentVal)}" alt="圖片預覽" onerror="this.style.display='none'" />`
              : `<img class="le-img-thumb" id="le-modal-thumb" style="display:none;" alt="圖片預覽" />`
          }
          <label style="font-size:0.8rem; font-weight:600;">圖片路徑或網址</label>
          <input type="text" id="le-modal-img-input" class="form-control" value="${esc(currentVal)}" placeholder="./assets/images/sanctuary-hero.jpg" />
          <div class="le-img-presets" style="margin-top:0.25rem;">
            ${PRESET_IMAGES.map(
              (p) =>
                `<button class="le-mini-btn js-modal-preset" type="button" data-img-path="${esc(p.path)}">${esc(p.label)}</button>`
            ).join("")}
            <label class="le-mini-btn" style="cursor:pointer;">
              ⬆ 本機上傳圖片
              <input id="le-modal-file" type="file" accept="image/*" style="display:none;" />
            </label>
            <button class="le-mini-btn" id="le-modal-clear" type="button">✕ 清除／隱藏圖片</button>
            <button class="le-mini-btn" id="le-modal-reset" type="button">↺ 還原預設配圖</button>
          </div>
          <div class="le-img-hint">※ 上傳本機圖片會轉為 Data URL 即時預覽；正式發佈至 GitHub Pages 建議將圖片放進 assets/images/ 並填寫相對路徑。</div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:0.6rem; margin-top:1rem;">
          <button class="btn btn-primary btn-sm js-le-img-close" type="button">完成</button>
        </div>
      </div>
    `;
    backdrop.classList.add("open");

    const applyModalImage = (nextVal) => {
      const fresh = global.SiteStore.load();
      const targetObj = global.SiteStore.getByPath(fresh, path);
      if (!targetObj) return;
      targetObj[fieldKey] = nextVal;
      global.SiteStore.save(fresh);
      renderPanelBody();
      highlightPreviewByPath(path, false);
      const thumb = document.getElementById("le-modal-thumb");
      const textInput = document.getElementById("le-modal-img-input");
      if (textInput && textInput.value !== nextVal) textInput.value = nextVal;
      if (thumb) {
        if (nextVal) {
          thumb.src = nextVal;
          thumb.style.display = "block";
        } else {
          thumb.style.display = "none";
        }
      }
    };

    document.getElementById("le-modal-img-input").addEventListener("input", (e) => {
      applyModalImage(e.target.value);
    });
    backdrop.querySelectorAll(".js-modal-preset").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyModalImage(btn.dataset.imgPath);
        showToast("已套用專案配圖 ✦");
      });
    });
    document.getElementById("le-modal-file").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        applyModalImage(String(reader.result || ""));
        showToast("已置入本機圖片（Data URL 即時預覽）✦");
      };
      reader.readAsDataURL(file);
    });
    document.getElementById("le-modal-clear").addEventListener("click", () => {
      applyModalImage("");
      showToast("已清除／隱藏圖片");
    });
    document.getElementById("le-modal-reset").addEventListener("click", () => {
      const defaults = global.SiteStore.getDefaults();
      const defObj = global.SiteStore.getByPath(defaults, path);
      applyModalImage(defObj ? defObj[fieldKey] || "" : "");
      showToast("已還原預設配圖 ✦");
    });
  }

  const SINGLE_LINE_FIELDS = new Set([
    "kicker", "title", "tag", "price", "duration", "name", "buttonText",
    "primaryCta", "secondaryCta", "ctaText", "step", "icon", "healerSymbol",
    "healerName", "date", "readTime", "category", "stat1Value", "stat1Label",
    "stat2Value", "stat2Label", "stat3Value", "stat3Label", "formTitle",
    "previewTitle", "labelName", "labelContact", "labelService", "labelMode",
    "labelTime", "labelTopic", "copyBtnText", "lineBtnText", "copyright",
    "footerCol1Title", "footerCol2Title"
  ]);

  function startInlineTextEdit(el, path, fieldKey) {
    if (!el || !path || !fieldKey) return;
    if (el.getAttribute("contenteditable") === "true") return;

    const fresh = global.SiteStore.load();
    const obj = global.SiteStore.getByPath(fresh, path);
    if (!obj || typeof obj[fieldKey] !== "string") return;

    let isComposing = false;

    const syncValue = () => {
      const val = el.textContent;
      const cur = global.SiteStore.load();
      const targetObj = global.SiteStore.getByPath(cur, path);
      if (!targetObj) return;
      targetObj[fieldKey] = val;
      global.SiteStore.save(cur, { source: "inline" });

      const leftInput = document.querySelector(`#le-body [data-field-key="${CSS.escape(fieldKey)}"]`);
      if (leftInput && leftInput.value !== val) {
        leftInput.value = val;
      }
    };

    const onCompositionStart = () => {
      isComposing = true;
    };

    const onCompositionEnd = () => {
      isComposing = false;
      syncValue();
    };

    const onInput = () => {
      if (isComposing) return;
      syncValue();
    };

    const onBlur = () => {
      isComposing = false;
      syncValue();
      el.removeAttribute("contenteditable");
      el.classList.remove("le-inline-editing");
      el.removeEventListener("compositionstart", onCompositionStart);
      el.removeEventListener("compositionend", onCompositionEnd);
      el.removeEventListener("input", onInput);
      el.removeEventListener("blur", onBlur);
      el.removeEventListener("keydown", onKeydown);
      showToast("已儲存原地修改 ✦");
    };

    const onKeydown = (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        el.blur();
      } else if (ev.key === "Enter" && !isComposing && SINGLE_LINE_FIELDS.has(fieldKey)) {
        ev.preventDefault();
        el.blur();
      }
    };

    el.setAttribute("contenteditable", "true");
    el.classList.add("le-inline-editing");
    el.addEventListener("compositionstart", onCompositionStart);
    el.addEventListener("compositionend", onCompositionEnd);
    el.addEventListener("input", onInput);
    el.addEventListener("blur", onBlur);
    el.addEventListener("keydown", onKeydown);
    el.focus();
  }

  // Right Preview → Left Panel Sync & Inline Editing
    document.addEventListener(
      "click",
      (e) => {
        if (!isSplitOpen()) return;
        if (e.target.closest("#le-panel") || e.target.closest("#le-fab") || e.target.closest("#le-img-modal")) return;
        if (e.target.closest('[contenteditable="true"]')) return;
        if (tryLinks && e.target.closest("a, button, input, select, textarea, label")) return;

        const target = e.target.closest("[data-edit-target]");
        if (!target) return;

        e.preventDefault();
        e.stopPropagation();

        const path = target.dataset.editTarget;
        const label = target.dataset.editLabel || path;
        const clickedField = detectClickedField(e.target);
        const textEl = e.target.closest("[data-edit-field]");
        const willInlineText = Boolean(
          textEl && textEl.dataset.editField && textEl.dataset.editField !== "image"
        );

        selectTarget(path, label, false, clickedField, willInlineText);
        const activeBtn = document.querySelector(`.le-node-item[data-node-path="${CSS.escape(path)}"]`);
        if (activeBtn) activeBtn.scrollIntoView({ behavior: "smooth", block: "nearest" });

        // 1. Direct Image Placement / Replacement
        if (clickedField === "image") {
          openInlineImageModal(path, "image");
          return;
        }

        // 2. Direct Inline Text Editing on the Right
        if (willInlineText) {
          startInlineTextEdit(textEl, path, textEl.dataset.editField);
        }
      },
      true
    );
  }

  function onSplitStateChange(open) {
    if (open) {
      const nodes = collectPageEditableNodes();
      if (!selectedPath && nodes.length) {
        selectedPath = nodes[0].path;
        selectedLabel = nodes[0].label;
      }
      renderPanelBody();
      if (selectedPath) highlightPreviewByPath(selectedPath, false);
      showToast("已開啟左窗編輯：左右點擊皆可雙向定位連動 ✦");
    } else {
      tryLinks = false;
      document.body.classList.remove("le-try-links");
      const tryLinksCheckbox = document.getElementById("le-try-links");
      const tryLinksWrap = document.getElementById("le-try-links-wrap");
      if (tryLinksCheckbox) tryLinksCheckbox.checked = false;
      if (tryLinksWrap) tryLinksWrap.classList.remove("active");
      document.querySelectorAll(".le-selected, .le-hover-sync").forEach((el) => {
        el.classList.remove("le-selected", "le-hover-sync");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Tab 1: Content Editor (選取編輯 + 雙向定位 + 增刪改)
     ------------------------------------------------------------------------ */
  function renderContentTab(body, data) {
    const nodes = collectPageEditableNodes();
    if (!selectedPath && nodes.length) {
      selectedPath = nodes[0].path;
      selectedLabel = nodes[0].label;
    }

    const nodeListHtml = nodes
      .map(
        (n) => `
        <button class="le-node-item${n.path === selectedPath ? " active" : ""}" type="button" data-node-path="${esc(n.path)}" data-node-label="${esc(n.label)}">
          <span>${esc(n.label)}</span>
          <span style="font-size:0.72rem; opacity:0.7;">定位 →</span>
        </button>
      `
      )
      .join("");

    let formHtml = `<p style="font-size:0.86rem; color:var(--text-muted);">請從上方清單或右側預覽點選任一區塊開始編輯。</p>`;
    const obj = selectedPath ? global.SiteStore.getByPath(data, selectedPath) : null;
    const schema = getSchemaForPath(selectedPath);

    if (obj && schema) {
      const colInfo = getCollectionInfo(selectedPath);
      const colActions = colInfo
        ? `
          <div style="display:flex; gap:0.45rem; margin-top:0.45rem;">
            <button class="le-mini-btn" id="le-add-item" type="button">+ 複製新增一筆</button>
            <button class="le-mini-btn" id="le-del-item" type="button" style="color:#B91C1C;">× 刪除此卡片</button>
          </div>
        `
        : "";

      formHtml = `
        <div style="padding:0.7rem 0.85rem; border-radius:10px; background:rgba(182,137,59,0.14); border:1px solid rgba(182,137,59,0.42);">
          <div style="font-size:0.74rem; color:var(--text-muted);">✦ 右側對應預覽正在編輯</div>
          <div style="font-size:0.94rem; color:var(--text-primary); font-weight:700; margin-top:0.15rem;">${esc(selectedLabel)}</div>
          ${colActions}
        </div>
        ${schema
          .map((field) => {
            const val = obj[field.key];
            if (field.type === "image") {
              const imgVal = String(val || "");
              return `
                <div class="le-field">
                  <label>${esc(field.label)}</label>
                  <div class="le-img-box">
                    ${
                      imgVal
                        ? `<img class="le-img-thumb" src="${esc(imgVal)}" alt="配圖預覽" onerror="this.style.display='none'" />`
                        : ""
                    }
                    <input type="text" data-field-key="${esc(field.key)}" value="${esc(imgVal)}" placeholder="輸入相對路徑（如 ./assets/images/sanctuary-hero.jpg）" />
                    <div class="le-img-presets">
                      ${PRESET_IMAGES.map(
                        (p) =>
                          `<button class="le-mini-btn js-img-preset" type="button" data-img-key="${esc(field.key)}" data-img-path="${esc(p.path)}">${esc(p.label)}</button>`
                      ).join("")}
                      <label class="le-mini-btn" style="cursor:pointer;">
                        ⬆ 上傳本機圖片
                        <input class="js-img-upload" type="file" accept="image/*" data-img-key="${esc(field.key)}" style="display:none;" />
                      </label>
                      <button class="le-mini-btn js-img-clear" type="button" data-img-key="${esc(field.key)}">✕ 清除圖片</button>
                      <button class="le-mini-btn js-img-reset" type="button" data-img-key="${esc(field.key)}">↺ 還原預設配圖</button>
                    </div>
                    <div class="le-img-hint">※ 建議將圖片放進 assets/images/ 並填寫相對路徑以利 GitHub Pages 公開發佈；本機上傳會轉為 Data URL 供即時預覽。</div>
                  </div>
                </div>
              `;
            }
            if (field.type === "modeList") {
              const items = Array.isArray(val) ? val : [];
              return `
                <div class="le-field">
                  <label>${esc(field.label)}</label>
                  <div style="display:flex; flex-direction:column; gap:0.45rem;">
                    ${items
                      .map(
                        (item, idx) => `
                        <div style="display:flex; align-items:center; gap:0.32rem;">
                          <input type="text" class="js-mode-label" data-mode-key="${esc(field.key)}" data-mode-idx="${idx}" value="${esc(item && typeof item === "object" ? item.label : item)}" />
                          <button class="le-mini-btn js-mode-up" data-mode-key="${esc(field.key)}" data-mode-idx="${idx}" type="button" title="上移">↑</button>
                          <button class="le-mini-btn js-mode-down" data-mode-key="${esc(field.key)}" data-mode-idx="${idx}" type="button" title="下移">↓</button>
                          <button class="le-mini-btn js-mode-dup" data-mode-key="${esc(field.key)}" data-mode-idx="${idx}" type="button" title="複製新增">＋</button>
                          <button class="le-mini-btn js-mode-del" data-mode-key="${esc(field.key)}" data-mode-idx="${idx}" type="button" title="刪除" style="color:#B91C1C;">×</button>
                        </div>
                      `
                      )
                      .join("")}
                  </div>
                </div>
              `;
            }
            if (field.type === "lines") {
              const textVal = Array.isArray(val) ? val.join("\n") : String(val || "");
              return `
                <div class="le-field">
                  <label>${esc(field.label)}</label>
                  <textarea data-field-key="${esc(field.key)}" data-field-type="lines">${esc(textVal)}</textarea>
                </div>
              `;
            }
            if (field.type === "textarea") {
              return `
                <div class="le-field">
                  <label>${esc(field.label)}</label>
                  <textarea data-field-key="${esc(field.key)}">${esc(val || "")}</textarea>
                </div>
              `;
            }
            return `
              <div class="le-field">
                <label>${esc(field.label)}</label>
                <input type="${field.type === "number" ? "number" : "text"}" data-field-key="${esc(field.key)}" value="${esc(val == null ? "" : val)}" />
              </div>
            `;
          })
          .join("")}
      `;
    }

    body.innerHTML = `
      <div>
        <div style="font-size:0.76rem; color:var(--text-muted); margin-bottom:0.45rem;">本頁可編輯區塊（懸停預覽高亮，點擊自動捲動定位）：</div>
        <div class="le-node-list">${nodeListHtml}</div>
      </div>
      <div style="border-top:1px solid rgba(255,255,255,0.08); padding-top:0.9rem; display:flex; flex-direction:column; gap:0.85rem;">
        ${formHtml}
      </div>
    `;

    body.querySelectorAll(".le-node-item").forEach((btn) => {
      const path = btn.dataset.nodePath;
      const label = btn.dataset.nodeLabel;
      btn.addEventListener("mouseenter", () => {
        clearHoverSync();
        document.querySelectorAll(`[data-edit-target="${CSS.escape(path)}"]`).forEach((el) => {
          el.classList.add("le-hover-sync");
        });
      });
      btn.addEventListener("mouseleave", clearHoverSync);
      btn.addEventListener("click", () => {
        selectTarget(path, label, true);
      });
    });

    body.querySelectorAll(".js-mode-label").forEach((input) => {
      input.addEventListener("input", () => {
        const fresh = global.SiteStore.load();
        const targetObj = global.SiteStore.getByPath(fresh, selectedPath);
        if (!targetObj || !Array.isArray(targetObj[input.dataset.modeKey])) return;
        const idx = Number(input.dataset.modeIdx);
        const item = targetObj[input.dataset.modeKey][idx];
        if (item && typeof item === "object") {
          item.label = input.value;
        }
        global.SiteStore.save(fresh);
      });
    });

    body.querySelectorAll(".js-mode-up").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.modeIdx);
        if (idx <= 0) return;
        const fresh = global.SiteStore.load();
        const arr = global.SiteStore.getByPath(fresh, selectedPath)?.[btn.dataset.modeKey];
        if (!Array.isArray(arr)) return;
        [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
        global.SiteStore.save(fresh);
        renderPanelBody();
      });
    });

    body.querySelectorAll(".js-mode-down").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.modeIdx);
        const fresh = global.SiteStore.load();
        const arr = global.SiteStore.getByPath(fresh, selectedPath)?.[btn.dataset.modeKey];
        if (!Array.isArray(arr) || idx >= arr.length - 1) return;
        [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
        global.SiteStore.save(fresh);
        renderPanelBody();
      });
    });

    body.querySelectorAll(".js-mode-dup").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.modeIdx);
        const fresh = global.SiteStore.load();
        const arr = global.SiteStore.getByPath(fresh, selectedPath)?.[btn.dataset.modeKey];
        if (!Array.isArray(arr) || !arr[idx]) return;
        const src = arr[idx];
        const newId = `mode_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        arr.splice(idx + 1, 0, {
          id: newId,
          label: `${src.label || ""}（新選項）`
        });
        global.SiteStore.save(fresh);
        renderPanelBody();
      });
    });

    body.querySelectorAll(".js-mode-del").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.modeIdx);
        const fresh = global.SiteStore.load();
        const arr = global.SiteStore.getByPath(fresh, selectedPath)?.[btn.dataset.modeKey];
        if (!Array.isArray(arr) || arr.length <= 1) {
          showToast("至少需保留一個進行方式選項");
          return;
        }
        arr.splice(idx, 1);
        global.SiteStore.save(fresh);
        renderPanelBody();
      });
    });

    body.querySelectorAll(".js-img-preset").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fresh = global.SiteStore.load();
        const targetObj = global.SiteStore.getByPath(fresh, selectedPath);
        if (!targetObj) return;
        targetObj[btn.dataset.imgKey] = btn.dataset.imgPath;
        global.SiteStore.save(fresh);
        renderPanelBody();
        showToast("已套用專案配圖 ✦");
      });
    });

    body.querySelectorAll(".js-img-upload").forEach((fileInput) => {
      fileInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const fresh = global.SiteStore.load();
          const targetObj = global.SiteStore.getByPath(fresh, selectedPath);
          if (!targetObj) return;
          targetObj[fileInput.dataset.imgKey] = String(reader.result || "");
          global.SiteStore.save(fresh);
          renderPanelBody();
          showToast("已置入本機圖片（Data URL 即時預覽）✦");
        };
        reader.readAsDataURL(file);
      });
    });

    body.querySelectorAll(".js-img-clear").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fresh = global.SiteStore.load();
        const targetObj = global.SiteStore.getByPath(fresh, selectedPath);
        if (!targetObj) return;
        targetObj[btn.dataset.imgKey] = "";
        global.SiteStore.save(fresh);
        renderPanelBody();
        showToast("已清除／隱藏圖片");
      });
    });

    body.querySelectorAll(".js-img-reset").forEach((btn) => {
      btn.addEventListener("click", () => {
        const defaults = global.SiteStore.getDefaults();
        const defObj = global.SiteStore.getByPath(defaults, selectedPath);
        const fresh = global.SiteStore.load();
        const targetObj = global.SiteStore.getByPath(fresh, selectedPath);
        if (!targetObj) return;
        targetObj[btn.dataset.imgKey] = defObj ? defObj[btn.dataset.imgKey] || "" : "";
        global.SiteStore.save(fresh);
        renderPanelBody();
        showToast("已還原預設配圖 ✦");
      });
    });

    body.querySelectorAll("[data-field-key]").forEach((input) => {
      input.addEventListener("focus", () => {
        if (selectedPath) highlightPreviewByPath(selectedPath, false);
      });
      input.addEventListener("input", () => {
        const fresh = global.SiteStore.load();
        const targetObj = global.SiteStore.getByPath(fresh, selectedPath);
        if (!targetObj) return;
        const key = input.dataset.fieldKey;
        if (input.dataset.fieldType === "lines") {
          targetObj[key] = input.value.split("\n").map((s) => s.trim()).filter(Boolean);
        } else if (input.type === "number") {
          targetObj[key] = Number(input.value) || 5;
        } else {
          targetObj[key] = input.value;
        }
        global.SiteStore.save(fresh);
        requestAnimationFrame(() => highlightPreviewByPath(selectedPath, false));
      });
    });

    const colInfo = getCollectionInfo(selectedPath);
    if (colInfo) {
      const addBtn = document.getElementById("le-add-item");
      const delBtn = document.getElementById("le-del-item");
      if (addBtn) {
        addBtn.addEventListener("click", () => {
          const fresh = global.SiteStore.load();
          const list = fresh[colInfo.collection];
          if (!Array.isArray(list)) return;
          const copy = JSON.parse(JSON.stringify(list[colInfo.index]));
          copy.id = `${colInfo.collection}_${Date.now()}`;
          if (copy.title) copy.title += "（新項目）";
          if (copy.name) copy.name += "（新項目）";
          list.splice(colInfo.index + 1, 0, copy);
          global.SiteStore.save(fresh);
          const nextPath = `${colInfo.collection}.${colInfo.index + 1}`;
          selectTarget(nextPath, copy.title || copy.name || nextPath, true);
          showToast("已新增一筆卡片並定位至右側預覽 ✦");
        });
      }
      if (delBtn) {
        delBtn.addEventListener("click", () => {
          const fresh = global.SiteStore.load();
          const list = fresh[colInfo.collection];
          if (!Array.isArray(list) || list.length <= 1) {
            showToast("至少需保留一筆項目");
            return;
          }
          if (!confirm("確定要刪除此卡片嗎？")) return;
          list.splice(colInfo.index, 1);
          global.SiteStore.save(fresh);
          selectedPath = null;
          renderPanelBody();
          showToast("已刪除卡片");
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     Tab 2: Section Reorder & Visibility
     ------------------------------------------------------------------------ */
  function renderSectionsTab(body, data) {
    const page = global.SiteUtils ? global.SiteUtils.getCurrentPage() : "index";
    const sections = (data.pageSections && data.pageSections[page]) || [];

    body.innerHTML = `
      <div style="font-size:0.82rem; color:var(--text-secondary);">
        點擊區塊名稱可自動捲動至右側對應位置；使用箭頭調整上下順序或隱藏顯示：
      </div>
      ${sections
        .map(
          (sec, idx) => `
          <div class="le-section-row" data-jump-sec="${esc(sec.id)}">
            <span style="${sec.visible === false ? "opacity:0.45; text-decoration:line-through;" : ""}">${esc(sec.label)}</span>
            <div class="le-section-actions">
              <button class="le-mini-btn js-sec-up" data-idx="${idx}" type="button" title="上移">↑</button>
              <button class="le-mini-btn js-sec-down" data-idx="${idx}" type="button" title="下移">↓</button>
              <button class="le-mini-btn js-sec-toggle" data-idx="${idx}" type="button">${sec.visible === false ? "顯示" : "隱藏"}</button>
            </div>
          </div>
        `
        )
        .join("")}
    `;

    body.querySelectorAll(".le-section-row").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        scrollPreviewToSection(row.dataset.jumpSec);
      });
    });

    body.querySelectorAll(".js-sec-up").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        if (idx <= 0) return;
        const fresh = global.SiteStore.load();
        const arr = fresh.pageSections[page];
        [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
        global.SiteStore.save(fresh);
        renderPanelBody();
        scrollPreviewToSection(arr[idx - 1].id);
      });
    });

    body.querySelectorAll(".js-sec-down").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const fresh = global.SiteStore.load();
        const arr = fresh.pageSections[page];
        if (idx >= arr.length - 1) return;
        [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
        global.SiteStore.save(fresh);
        renderPanelBody();
        scrollPreviewToSection(arr[idx + 1].id);
      });
    });

    body.querySelectorAll(".js-sec-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const fresh = global.SiteStore.load();
        const item = fresh.pageSections[page][idx];
        item.visible = item.visible === false;
        global.SiteStore.save(fresh);
        renderPanelBody();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Tab 3: Brand & Theme
     ------------------------------------------------------------------------ */
  function renderBrandTab(body, data) {
    const b = data.brand;
    const t = data.theme;
    body.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:0.55rem;">
        <div class="le-field">
          <label>宣紙暖米背景</label>
          <input type="color" id="le-color-bg" value="${esc(t.bgDeep || "#F5EFE4")}" style="height:36px; padding:2px;" />
        </div>
        <div class="le-field">
          <label>暖金強調色</label>
          <input type="color" id="le-color-gold" value="${esc(t.accentGold || "#B6893B")}" style="height:36px; padding:2px;" />
        </div>
        <div class="le-field">
          <label>道韻紫輔色</label>
          <input type="color" id="le-color-violet" value="${esc(t.accentViolet || "#6D5998")}" style="height:36px; padding:2px;" />
        </div>
      </div>
      ${FIELD_SCHEMAS.brand
        .map(
          (f) => `
          <div class="le-field">
            <label>${esc(f.label)}</label>
            ${
              f.type === "textarea"
                ? `<textarea data-brand-key="${esc(f.key)}">${esc(b[f.key] || "")}</textarea>`
                : `<input type="text" data-brand-key="${esc(f.key)}" value="${esc(b[f.key] || "")}" />`
            }
          </div>
        `
        )
        .join("")}
      <div style="border-top:1px solid var(--border-soft); padding-top:0.85rem; margin-top:0.25rem; display:flex; flex-direction:column; gap:0.7rem;">
        <div style="font-size:0.84rem; font-weight:700; color:var(--text-primary);">✦ 頂部導覽與頁尾連結</div>
        <div class="le-field">
          <label>頂部導覽項目（每行：名稱 | 連結）</label>
          <textarea id="le-nav-items" style="min-height:110px;">${esc(((data.navigation && data.navigation.items) || []).map((i) => `${i.label} | ${i.href}`).join("\n"))}</textarea>
        </div>
        <div class="le-field">
          <label>頁尾第 1 欄標題</label>
          <input type="text" data-nav-key="footerCol1Title" value="${esc((data.navigation && data.navigation.footerCol1Title) || "空間導覽")}" />
        </div>
        <div class="le-field">
          <label>頁尾第 1 欄連結（每行：名稱 | 連結）</label>
          <textarea id="le-footer-col1" style="min-height:86px;">${esc(((data.navigation && data.navigation.footerCol1Links) || []).map((i) => `${i.label} | ${i.href}`).join("\n"))}</textarea>
        </div>
        <div class="le-field">
          <label>頁尾第 2 欄標題</label>
          <input type="text" data-nav-key="footerCol2Title" value="${esc((data.navigation && data.navigation.footerCol2Title) || "道韻資源")}" />
        </div>
        <div class="le-field">
          <label>頁尾第 2 欄連結（每行：名稱 | 連結）</label>
          <textarea id="le-footer-col2" style="min-height:86px;">${esc(((data.navigation && data.navigation.footerCol2Links) || []).map((i) => `${i.label} | ${i.href}`).join("\n"))}</textarea>
        </div>
      </div>
    `;

    const bindColor = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", () => {
        const fresh = global.SiteStore.load();
        fresh.theme[key] = el.value;
        global.SiteStore.save(fresh);
      });
    };
    bindColor("le-color-bg", "bgDeep");
    bindColor("le-color-gold", "accentGold");
    bindColor("le-color-violet", "accentViolet");

    body.querySelectorAll("[data-brand-key]").forEach((el) => {
      el.addEventListener("input", () => {
        const fresh = global.SiteStore.load();
        fresh.brand[el.dataset.brandKey] = el.value;
        global.SiteStore.save(fresh);
      });
    });

    body.querySelectorAll("[data-nav-key]").forEach((el) => {
      el.addEventListener("input", () => {
        const fresh = global.SiteStore.load();
        if (!fresh.navigation) fresh.navigation = {};
        fresh.navigation[el.dataset.navKey] = el.value;
        global.SiteStore.save(fresh);
      });
    });

    const parseNavLines = (raw, existing) =>
      raw
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line, idx) => {
          const [labelPart, hrefPart] = line.split("|").map((s) => s.trim());
          const prev = (existing && existing[idx]) || {};
          const href = hrefPart || prev.href || "index.html";
          const page = prev.page || href.replace(".html", "") || "index";
          return {
            page,
            href,
            label: labelPart || prev.label || "連結",
            isCta: Boolean(prev.isCta)
          };
        });

    const navItemsEl = document.getElementById("le-nav-items");
    if (navItemsEl) {
      navItemsEl.addEventListener("input", () => {
        const fresh = global.SiteStore.load();
        if (!fresh.navigation) fresh.navigation = {};
        fresh.navigation.items = parseNavLines(navItemsEl.value, fresh.navigation.items);
        global.SiteStore.save(fresh);
      });
    }

    const col1El = document.getElementById("le-footer-col1");
    if (col1El) {
      col1El.addEventListener("input", () => {
        const fresh = global.SiteStore.load();
        if (!fresh.navigation) fresh.navigation = {};
        fresh.navigation.footerCol1Links = parseNavLines(col1El.value, fresh.navigation.footerCol1Links);
        global.SiteStore.save(fresh);
      });
    }

    const col2El = document.getElementById("le-footer-col2");
    if (col2El) {
      col2El.addEventListener("input", () => {
        const fresh = global.SiteStore.load();
        if (!fresh.navigation) fresh.navigation = {};
        fresh.navigation.footerCol2Links = parseNavLines(col2El.value, fresh.navigation.footerCol2Links);
        global.SiteStore.save(fresh);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Tab 4: JSON Export / Import
     ------------------------------------------------------------------------ */
  function renderJsonTab(body, data) {
    const jsonText = JSON.stringify(data, null, 2);
    body.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
        <button class="btn btn-primary btn-sm" id="le-export-json" type="button">⬇ 下載 JSON 設定檔</button>
        <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
          ⬆ 匯入 JSON 檔案
          <input id="le-import-file" type="file" accept="application/json,.json" style="display:none;" />
        </label>
      </div>
      <div class="le-field">
        <label>即時設定 JSON（可直接貼上後套用）</label>
        <textarea id="le-json-textarea" style="min-height:260px; font-family:monospace; font-size:0.78rem;">${esc(jsonText)}</textarea>
      </div>
      <button class="btn btn-ghost btn-sm" id="le-apply-json" type="button">✓ 套用上方 JSON 內容</button>
    `;

    document.getElementById("le-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(global.SiteStore.load(), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "universe-light-soul-config.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("已匯出全站 JSON 設定檔 ✦");
    });

    document.getElementById("le-import-file").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          global.SiteStore.save(parsed);
          renderPanelBody();
          showToast("已成功匯入 JSON 設定 ✦");
        } catch {
          showToast("JSON 格式錯誤，請確認檔案內容");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("le-apply-json").addEventListener("click", () => {
      const raw = document.getElementById("le-json-textarea").value;
      try {
        const parsed = JSON.parse(raw);
        global.SiteStore.save(parsed);
        showToast("已套用自訂 JSON 設定 ✦");
      } catch {
        showToast("JSON 語法有誤，請檢查括號與引號");
      }
    });
  }

  function renderPanelBody() {
    const body = document.getElementById("le-body");
    if (!body) return;
    const data = global.SiteStore.load();

    if (activeTab === "content") renderContentTab(body, data);
    else if (activeTab === "sections") renderSectionsTab(body, data);
    else if (activeTab === "brand") renderBrandTab(body, data);
    else if (activeTab === "json") renderJsonTab(body, data);
  }

  document.addEventListener("DOMContentLoaded", () => {
    createUI();
    if (isSplitOpen()) onSplitStateChange(true);
  });

  global.addEventListener("splitViewChanged", (e) => {
    onSplitStateChange(Boolean(e.detail && e.detail.open));
  });

  // Sync left panel list & selection when pricing category tabs or filters re-render the page
  global.addEventListener("pageRendered", () => {
    if (!isSplitOpen()) return;
    const nodes = collectPageEditableNodes();
    const stillExists = selectedPath && nodes.some((n) => n.path === selectedPath);
    if (!stillExists) {
      const firstPlan = nodes.find((n) => n.path.startsWith("pricingPlans.")) || nodes[0];
      selectedPath = firstPlan ? firstPlan.path : null;
      selectedLabel = firstPlan ? firstPlan.label : "";
    }
    renderPanelBody();
    if (selectedPath) highlightPreviewByPath(selectedPath, false);
  });
})(window);
