/* ==========================================================================
   視覺化編輯器：「點擊區塊/卡片即編輯」側邊面板、區塊排序/開關、JSON 匯出匯入
   ========================================================================== */
(function (global) {
  let editMode = false;
  let activeTab = "element"; // element | sections | brand | json
  let selectedPath = null;
  let selectedLabel = "";

  const FIELD_SCHEMAS = {
    homeHero: [
      { key: "kicker", label: "上方標籤", type: "text" },
      { key: "title", label: "主標題", type: "textarea" },
      { key: "subtitle", label: "副標題說明", type: "textarea" },
      { key: "primaryCta", label: "主按鈕文字", type: "text" },
      { key: "secondaryCta", label: "次按鈕文字", type: "text" }
    ],
    ctaBanner: [
      { key: "kicker", label: "上方標籤", type: "text" },
      { key: "title", label: "區塊標題", type: "text" },
      { key: "desc", label: "說明文字", type: "textarea" },
      { key: "buttonText", label: "按鈕文字", type: "text" }
    ],
    booking: [
      { key: "kicker", label: "上方標籤", type: "text" },
      { key: "title", label: "頁面標題", type: "text" },
      { key: "subtitle", label: "副標題", type: "textarea" },
      { key: "notice", label: "預約注意事項", type: "textarea" }
    ],
    about: [
      { key: "title", label: "關於我們標題", type: "text" },
      { key: "subtitle", label: "副標題", type: "textarea" },
      { key: "healerName", label: "療癒師名稱", type: "text" },
      { key: "healerTitle", label: "療癒師頭銜", type: "text" },
      { key: "healerSymbol", label: "象徵符號 / Emoji", type: "text" },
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
      { key: "location", label: "空間地點", type: "text" }
    ],
    serviceItem: [
      { key: "icon", label: "圖示 / Emoji", type: "text" },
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
      { key: "features", label: "包含項目（每行一項）", type: "lines" }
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
    ]
  };

  function esc(str) {
    return global.SiteUtils ? global.SiteUtils.escapeHtml(str) : String(str == null ? "" : str);
  }

  function showToast(msg) {
    let toast = document.getElementById("ve-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "ve-toast";
      toast.className = "ve-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function getSchemaForPath(path) {
    if (!path) return null;
    if (FIELD_SCHEMAS[path]) return FIELD_SCHEMAS[path];
    if (path.startsWith("services.")) return FIELD_SCHEMAS.serviceItem;
    if (path.startsWith("pricingPlans.")) return FIELD_SCHEMAS.pricingItem;
    if (path.startsWith("testimonials.")) return FIELD_SCHEMAS.testimonialItem;
    if (path.startsWith("articles.")) return FIELD_SCHEMAS.articleItem;
    if (path.startsWith("faqs.")) return FIELD_SCHEMAS.faqItem;
    if (path.startsWith("about.values.")) return FIELD_SCHEMAS.valueItem;
    return null;
  }

  function getCollectionInfo(path) {
    if (!path) return null;
    const match = path.match(/^(services|pricingPlans|testimonials|articles|faqs)\.(\d+)$/);
    if (!match) return null;
    return { collection: match[1], index: Number(match[2]) };
  }

  function createEditorUI() {
    if (document.getElementById("ve-fab")) return;

    const fab = document.createElement("button");
    fab.id = "ve-fab";
    fab.className = "ve-fab";
    fab.type = "button";
    fab.innerHTML = "✎ 視覺編輯";
    document.body.appendChild(fab);

    const drawer = document.createElement("aside");
    drawer.id = "ve-drawer";
    drawer.className = "ve-drawer";
    drawer.innerHTML = `
      <div class="ve-drawer-header">
        <div class="ve-drawer-title">✦ 視覺化編輯面板</div>
        <button class="ve-mini-btn" id="ve-close-btn" type="button">完成並關閉</button>
      </div>
      <div class="ve-tabs">
        <button class="ve-tab active" data-tab="element" type="button">選取編輯</button>
        <button class="ve-tab" data-tab="sections" type="button">區塊排序</button>
        <button class="ve-tab" data-tab="brand" type="button">品牌外觀</button>
        <button class="ve-tab" data-tab="json" type="button">匯入匯出</button>
      </div>
      <div class="ve-drawer-body" id="ve-drawer-body"></div>
      <div class="ve-drawer-footer">
        <button class="ve-mini-btn" id="ve-reset-btn" type="button">↺ 還原預設值</button>
        <span style="font-size:0.75rem; color:var(--text-muted); margin-left:auto;">變更即時儲存於瀏覽器</span>
      </div>
    `;
    document.body.appendChild(drawer);

    fab.addEventListener("click", () => toggleEditMode(!editMode));
    document.getElementById("ve-close-btn").addEventListener("click", () => toggleEditMode(false));

    drawer.querySelectorAll(".ve-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        drawer.querySelectorAll(".ve-tab").forEach((t) => t.classList.toggle("active", t === btn));
        renderDrawerBody();
      });
    });

    document.getElementById("ve-reset-btn").addEventListener("click", () => {
      if (confirm("確定要清除所有自訂修改並還原為出廠預設文案嗎？")) {
        global.SiteStore.reset();
        selectedPath = null;
        renderDrawerBody();
        showToast("已還原全站預設資料 ✦");
      }
    });

    // Click-to-edit capture listener
    document.addEventListener(
      "click",
      (e) => {
        if (!editMode) return;
        if (e.target.closest("#ve-drawer") || e.target.closest("#ve-fab")) return;

        const target = e.target.closest("[data-edit-target]");
        if (!target) return;

        e.preventDefault();
        e.stopPropagation();

        document.querySelectorAll(".ve-selected").forEach((el) => el.classList.remove("ve-selected"));
        target.classList.add("ve-selected");

        selectedPath = target.dataset.editTarget;
        selectedLabel = target.dataset.editLabel || selectedPath;
        activeTab = "element";
        drawer.querySelectorAll(".ve-tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === "element"));
        renderDrawerBody();
      },
      true
    );
  }

  function toggleEditMode(nextState) {
    editMode = nextState;
    document.body.classList.toggle("ve-edit-mode", editMode);
    const drawer = document.getElementById("ve-drawer");
    const fab = document.getElementById("ve-fab");
    if (drawer) drawer.classList.toggle("open", editMode);
    if (fab) fab.innerHTML = editMode ? "✓ 編輯模式中" : "✎ 視覺編輯";

    if (editMode) {
      renderDrawerBody();
      showToast("已進入編輯模式：直接點擊頁面上的虛線區塊或卡片即可修改 ✦");
    } else {
      document.querySelectorAll(".ve-selected").forEach((el) => el.classList.remove("ve-selected"));
    }
  }

  function renderElementTab(body, data) {
    if (!selectedPath) {
      body.innerHTML = `
        <div class="glass-card" style="padding:1.15rem; font-size:0.88rem; color:var(--text-secondary);">
          <strong style="color:var(--accent-gold-soft); display:block; margin-bottom:0.4rem;">👆 點擊任一虛線區塊或卡片</strong>
          在左側頁面中直接點擊標有金色虛線外框的標題、服務卡片、價目方案、見證或 Q&A，即可在此即時修改文字內容。
        </div>
      `;
      return;
    }

    const obj = global.SiteStore.getByPath(data, selectedPath);
    const schema = getSchemaForPath(selectedPath);
    if (!obj || !schema) {
      body.innerHTML = `<p style="font-size:0.88rem; color:var(--text-muted);">找不到可編輯的資料節點：${esc(selectedPath)}</p>`;
      return;
    }

    const colInfo = getCollectionInfo(selectedPath);
    const colButtons = colInfo
      ? `
        <div style="display:flex; gap:0.5rem; margin-top:0.5rem;">
          <button class="ve-mini-btn" id="ve-dup-item" type="button">＋ 複製新增一筆</button>
          <button class="ve-mini-btn" id="ve-del-item" type="button" style="color:#fca5a5;">✕ 刪除此卡片</button>
        </div>
      `
      : "";

    body.innerHTML = `
      <div style="padding-bottom:0.6rem; border-bottom:1px solid rgba(255,255,255,0.08);">
        <div style="font-size:0.76rem; color:var(--text-muted);">目前選取區塊</div>
        <div style="font-size:0.96rem; color:var(--accent-gold-soft); font-weight:600;">${esc(selectedLabel)}</div>
        ${colButtons}
      </div>
      ${schema
        .map((field) => {
          const val = obj[field.key];
          if (field.type === "lines") {
            const textVal = Array.isArray(val) ? val.join("\n") : String(val || "");
            return `
              <div class="ve-field">
                <label>${esc(field.label)}</label>
                <textarea data-field-key="${esc(field.key)}" data-field-type="lines">${esc(textVal)}</textarea>
              </div>
            `;
          }
          if (field.type === "textarea") {
            return `
              <div class="ve-field">
                <label>${esc(field.label)}</label>
                <textarea data-field-key="${esc(field.key)}">${esc(val || "")}</textarea>
              </div>
            `;
          }
          return `
            <div class="ve-field">
              <label>${esc(field.label)}</label>
              <input type="${field.type === "number" ? "number" : "text"}" data-field-key="${esc(field.key)}" value="${esc(val == null ? "" : val)}" />
            </div>
          `;
        })
        .join("")}
    `;

    body.querySelectorAll("[data-field-key]").forEach((input) => {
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
      });
    });

    if (colInfo) {
      const dupBtn = document.getElementById("ve-dup-item");
      const delBtn = document.getElementById("ve-del-item");
      if (dupBtn) {
        dupBtn.addEventListener("click", () => {
          const fresh = global.SiteStore.load();
          const list = fresh[colInfo.collection];
          if (!Array.isArray(list)) return;
          const copy = JSON.parse(JSON.stringify(list[colInfo.index]));
          copy.id = `${colInfo.collection}_${Date.now()}`;
          if (copy.title) copy.title += "（複本）";
          if (copy.name) copy.name += "（複本）";
          list.splice(colInfo.index + 1, 0, copy);
          global.SiteStore.save(fresh);
          selectedPath = `${colInfo.collection}.${colInfo.index + 1}`;
          renderDrawerBody();
          showToast("已新增一筆卡片 ✦");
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
          if (!confirm("確定要刪除這張卡片嗎？")) return;
          list.splice(colInfo.index, 1);
          global.SiteStore.save(fresh);
          selectedPath = null;
          renderDrawerBody();
          showToast("已刪除卡片");
        });
      }
    }
  }

  function renderSectionsTab(body, data) {
    const page = global.SiteUtils ? global.SiteUtils.getCurrentPage() : "index";
    const sections = (data.pageSections && data.pageSections[page]) || [];

    body.innerHTML = `
      <div style="font-size:0.84rem; color:var(--text-secondary);">
        調整目前頁面（<strong>${esc(page)}.html</strong>）的區塊上下順序與顯示開關：
      </div>
      ${sections
        .map(
          (sec, idx) => `
          <div class="ve-section-row">
            <span style="${sec.visible === false ? "opacity:0.45; text-decoration:line-through;" : ""}">${esc(sec.label)}</span>
            <div class="ve-section-actions">
              <button class="ve-mini-btn js-sec-up" data-idx="${idx}" type="button" title="上移">↑</button>
              <button class="ve-mini-btn js-sec-down" data-idx="${idx}" type="button" title="下移">↓</button>
              <button class="ve-mini-btn js-sec-toggle" data-idx="${idx}" type="button">${sec.visible === false ? "顯示" : "隱藏"}</button>
            </div>
          </div>
        `
        )
        .join("")}
    `;

    body.querySelectorAll(".js-sec-up").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        if (idx <= 0) return;
        const fresh = global.SiteStore.load();
        const arr = fresh.pageSections[page];
        [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
        global.SiteStore.save(fresh);
        renderDrawerBody();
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
        renderDrawerBody();
      });
    });

    body.querySelectorAll(".js-sec-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const fresh = global.SiteStore.load();
        const item = fresh.pageSections[page][idx];
        item.visible = item.visible === false;
        global.SiteStore.save(fresh);
        renderDrawerBody();
      });
    });
  }

  function renderBrandTab(body, data) {
    const b = data.brand;
    const t = data.theme;
    body.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:0.6rem;">
        <div class="ve-field">
          <label>深空背景色</label>
          <input type="color" id="ve-color-bg" value="${esc(t.bgDeep || "#070614")}" style="height:38px; padding:2px;" />
        </div>
        <div class="ve-field">
          <label>聖金強調色</label>
          <input type="color" id="ve-color-gold" value="${esc(t.accentGold || "#ebc886")}" style="height:38px; padding:2px;" />
        </div>
        <div class="ve-field">
          <label>星紫點綴色</label>
          <input type="color" id="ve-color-violet" value="${esc(t.accentViolet || "#a78bfa")}" style="height:38px; padding:2px;" />
        </div>
      </div>
      ${FIELD_SCHEMAS.brand
        .map(
          (f) => `
          <div class="ve-field">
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
    bindColor("ve-color-bg", "bgDeep");
    bindColor("ve-color-gold", "accentGold");
    bindColor("ve-color-violet", "accentViolet");

    body.querySelectorAll("[data-brand-key]").forEach((el) => {
      el.addEventListener("input", () => {
        const fresh = global.SiteStore.load();
        fresh.brand[el.dataset.brandKey] = el.value;
        global.SiteStore.save(fresh);
      });
    });
  }

  function renderJsonTab(body, data) {
    const jsonText = JSON.stringify(data, null, 2);
    body.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:0.55rem;">
        <button class="btn btn-primary btn-sm" id="ve-export-json" type="button">⬇ 下載 JSON 設定檔</button>
        <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
          ⬆ 匯入 JSON 檔案
          <input id="ve-import-file" type="file" accept="application/json,.json" style="display:none;" />
        </label>
      </div>
      <div class="ve-field">
        <label>即時設定 JSON（可直接貼上後套用）</label>
        <textarea id="ve-json-textarea" style="min-height:260px; font-family:monospace; font-size:0.78rem;">${esc(jsonText)}</textarea>
      </div>
      <button class="btn btn-ghost btn-sm" id="ve-apply-json" type="button">✓ 套用上方 JSON 內容</button>
    `;

    document.getElementById("ve-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(global.SiteStore.load(), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "universe-light-soul-config.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("已匯出全站 JSON 設定檔 ✦");
    });

    document.getElementById("ve-import-file").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          global.SiteStore.save(parsed);
          renderDrawerBody();
          showToast("已成功匯入 JSON 設定 ✦");
        } catch {
          showToast("JSON 格式錯誤，請確認檔案內容");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("ve-apply-json").addEventListener("click", () => {
      const raw = document.getElementById("ve-json-textarea").value;
      try {
        const parsed = JSON.parse(raw);
        global.SiteStore.save(parsed);
        showToast("已套用自訂 JSON 設定 ✦");
      } catch {
        showToast("JSON 語法有誤，請檢查括號與引號");
      }
    });
  }

  function renderDrawerBody() {
    const body = document.getElementById("ve-drawer-body");
    if (!body) return;
    const data = global.SiteStore.load();

    if (activeTab === "element") renderElementTab(body, data);
    else if (activeTab === "sections") renderSectionsTab(body, data);
    else if (activeTab === "brand") renderBrandTab(body, data);
    else if (activeTab === "json") renderJsonTab(body, data);
  }

  document.addEventListener("DOMContentLoaded", () => {
    createEditorUI();
  });
})(window);
