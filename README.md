# 心錡靈性與道醫養生美學空間（Xinqi Spiritual Sanctuary）

一個無需後端、純靜態即可直接部署於 **GitHub Pages** 的多頁式官方網站，融合「宇宙高維光能（靈氣掃描、阿卡西、水晶金字塔）」與「東方道家生命觀（道醫養生、觀元辰、銅鑼音波療癒）」，並內建**「左分割視覺化編輯視窗 × 右對應預覽區」**。

## 專案結構

```text
xinqi-spiritual-sanctuary/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # GitHub Pages 自動部署工作流程
├── index.html                          # 首頁
├── about.html                          # 關於與理念（含修持歷程時間軸）
├── services.html                       # 療癒服務（六大核心服務）
├── pricing.html                        # 價目與課程（三大分類切換）
├── testimonials.html                   # 療癒反饋
├── articles.html                       # 道韻與靈性專欄
├── faq.html                            # 常見 Q&A
├── booking.html                        # 預約諮詢（必填驗證與 LINE 摘要一鍵複製）
├── assets/
│   ├── css/
│   │   └── style.css                   # 主題變數、星空道韻樣式、分割視窗佈局、選取框線樣式
│   ├── images/
│   │   ├── sanctuary-hero.jpg          # 聖殿頌缽與水晶主視覺圖
│   │   ├── healing-room.jpg            # 靜心冥想與能量療癒室空間圖
│   │   └── akashic-sacred-light.jpg    # 神聖幾何與靈魂書卷意象圖
│   ├── js/
│   │   ├── site-data.js                # 全站預設資料（品牌、各頁區塊、六大服務、三大課程分類、專欄、Q&A）
│   │   ├── layout.js                   # 共用 Header / Footer / 跨頁導覽 / 分割視窗容器控制
│   │   ├── page-render.js              # 各分頁內容渲染、表單草稿保留、必填驗證、FAQ 動態高度展開
│   │   └── split-editor.js             # 左側視覺化編輯面板（選取編輯、試用連結切換、區塊排序、品牌外觀、匯入匯出）
│   └── data/
│       └── default-config.json         # 預設設定 JSON 備份檔
└── README.md                           # 專案說明、圖片替換與 GitHub Pages 上線指南
```

## 核心功能與品質保護

- **左分割視覺化編輯視窗（左下角「✎ 視覺化編輯」）**：
  - **選取編輯**：點擊左側清單或右側虛線卡片雙向定位連動，支援 `image` 配圖路徑編輯、複製新增與刪除卡片。
  - **試用連結切換開關**：預設關閉（點擊優先選取編輯），開啟後可直接點擊右側連結與按鈕測試跳轉與互動。
  - **區塊排序與品牌外觀**：調整各頁區塊顯示開關與上下順序，即時調整品牌資訊與主題色調。
  - **匯入匯出與還原**：支援 JSON 設定檔匯出／匯入，以及一鍵還原出廠預設值。
- **表單防呆與草稿保留**：預約表單支援「稱呼」與「聯絡方式」必填驗證，並在編輯文案重繪時完整保留已輸入草稿。
- **無障礙與完整展開**：FAQ 手風琴依實際內容高度展開不被截斷；專欄文章閱讀入口採用 `<button type="button">` 支援鍵盤 `Tab` 聚焦。

## 本機預覽

```bash
npx serve .
# 或 Python
python -m http.server 8080
```

## GitHub Pages 上線步驟

1. 前往 GitHub Repository 的 **Settings → Pages**。
2. 在 **Build and deployment → Source** 選擇 **GitHub Actions**。
3. 推送至 `main` 分支後，`.github/workflows/deploy.yml` 會自動完成部署。
