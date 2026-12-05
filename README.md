# 宇宙之光心靈療癒網站（Universe Light Soul）

一個無需後端、純靜態即可直接部署於 **GitHub Pages** 的身心靈療癒品牌官方網站，內建**玻璃擬態宇宙星空視覺**、**星塵粒子動畫**與**「點擊區塊／卡片即編輯」視覺化編輯器**。

## 專案結構

```text
universe-light-soul-multi-page/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Pages 自動部署設定
├── index.html                      # 首頁
├── about.html                      # 關於我們
├── services.html                   # 八大靈性服務
├── pricing.html                    # 服務價目表
├── testimonials.html               # 客戶見證
├── articles.html                   # 廟宇傳訊與專欄
├── faq.html                        # 療癒 Q&A
├── booking.html                    # 預約諮詢
├── assets/
│   ├── css/
│   │   └── style.css               # 主題樣式、星塵/光暈效果、分割視窗佈局、選取框線樣式
│   ├── images/
│   │   ├── sanctuary-hero.jpg      # 聖殿頌缽與天然水晶空間照
│   │   ├── healing-room.jpg        # 靜心冥想與能量療癒室空間照
│   │   └── akashic-sacred-light.jpg # 阿卡西紀錄與金色神聖幾何意象圖
│   ├── js/
│   │   ├── site-data.js            # 預設資料（品牌、各頁區塊、八大服務、價目、見證、專欄、Q&A）
│   │   ├── layout.js               # 共用 Header / Footer / 跨頁導覽 / 分割視窗容器控制
│   │   ├── page-render.js          # 各分頁內容渲染、詳情 Modal、FAQ 手風琴、LINE 預約摘要複製
│   │   └── split-editor.js         # 左側視覺化編輯面板（選取編輯、區塊排序、品牌外觀、匯入匯出、還原預設值）
│   └── data/
│       └── default-config.json     # 預設設定 JSON 備份檔
└── README.md                       # 專案說明與 GitHub 上線步驟
```

## 核心功能亮點

- **八大靈性療癒服務**：支援點擊卡片展開詳細彈窗，並可直接帶著服務項目跳轉至預約表單。
- **價目切換與篩選**：價目表支援「單次深度療癒／靈魂蛻變套組／遠距空間專案」切換；見證與專欄支援分類篩選與全文閱讀彈窗。
- **LINE 預約訊息一鍵複製**：填寫預約表單後即時預覽格式化訊息，一鍵複製並跳轉官方 LINE。
- **「左功能操作窗 × 右對應預覽位置」雙向連動編輯器（左下角「✎ 開啟左窗編輯」）**：
  - **左窗右預覽雙欄**：展開後左側固定為功能操作窗、右側為即時網頁預覽，支援跨分頁保持開啟狀態。
  - **雙向定位連動**：懸停或點選左窗清單項目，右側預覽自動平滑捲動並高亮脈衝框線；直接點擊右側任一區塊／卡片，左窗亦同步切換至該項表單。
  - **增刪改與排序**：即時修改文案、複製新增或刪除卡片、調整區塊上下順序與隱藏開關。
  - **品牌配色與 JSON 備份**：即時調整深空／聖金／星紫主題配色與聯絡資訊，並支援 JSON 匯出／匯入與一鍵還原預設。

## 本機預覽

直接用瀏覽器開啟 `index.html`，或透過任一靜態伺服器啟動：

```bash
npx serve .
# 或 Python
python -m http.server 8080
```

## GitHub Pages 上線步驟

1. 在 GitHub 建立新的 Repository（例如 `universe-light-soul-site`）。
2. 將本資料夾內容推送到 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Universe Light Soul site"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/universe-light-soul-site.git
   git push -u origin main
   ```
3. 前往 GitHub Repository 的 **Settings → Pages**。
4. 在 **Build and deployment → Source** 選擇 **GitHub Actions**。
5. 推送後 `.github/workflows/deploy.yml` 會自動部署網站，約 1～2 分鐘即可透過 `https://<你的帳號>.github.io/universe-light-soul-site/` 存取。
