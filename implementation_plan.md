# 實作計畫書 (Implementation Plan) — 天際航空圖鑑館 (Skyward Aviation)

本計畫書依據已定稿之 `PRD.md` 擬定，作為進入正式前端切版與原生互動開發前的施工藍圖。本階段**不包含任何 HTML、CSS 或 JavaScript 原始碼**，僅確立目錄架構、樣式變數、區塊階層、互動模組、視覺素材規格與待確認事項。

---

## 1. 專案多頁檔案目錄結構樹

本專案採扁平化多頁架構，根目錄僅包含 4 個 HTML 分頁、1 份共用樣式表、1 份共用腳本、1 個圖片素材資料夾（以及專案規格文件 `PRD.md`）。**絕不包含** `package.json`、`node_modules`、`vite.config.*`、`next.config.*`、`tsconfig.json` 或任何前端框架／打包工具設定檔。

```text
skyward-aviation/
├── PRD.md
├── index.html          # 分頁 1：首頁（Hero、館藏亮點統計、精選三大時代機型、參觀導覽 CTA）
├── fleet.html          # 分頁 2：經典機隊（機型分類篩選列、機隊圖鑑網格卡片）
├── tech.html           # 分頁 3：航空科技與體驗（三大航空科技模組、三大展館互動體驗設施）
├── contact.html        # 分頁 4：參觀資訊與預約（開館/票價資訊、線上導覽預約表單、FAQ 手風琴）
├── style.css           # 全站唯一外部共用樣式表（:root 變數、Flexbox/Grid 佈局、RWD 斷點）
├── script.js           # 全站唯一外部共用腳本（手機版選單開合、機隊篩選、FAQ 摺疊、表單回饋）
└── img/                # 全站本機圖片素材資料夾（以同層級相對路徑 img/xxx.jpg 或 img/xxx.png 引用）