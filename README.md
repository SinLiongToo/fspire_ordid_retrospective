# 🧭 ORID 焦點討論與決策羅盤 (ORID Mindset & Decision Compass)

一個將「**自我覺察 (Mindfulness)**」、「感性反思 (ORID)」、「邏輯論證 (Pyramid/MECE)」、「敏捷執行 (PDCA)」與「目標設定 (SMART)」無縫整合的單檔案 Web 工具，支援**中英雙語（繁體中文 / English）**切換，旨在協助使用者在日常生活中進行多維度的平衡管理與嚴謹的決策推演。

---

## 🗺️ 羅盤思考與行動決策流程 (Workflow)

以下是本工具的完整運作流程。在進入反思前，鼓勵先透過刻意的定心覺察重設神經系統，再進入 ORID 焦點反思、邏輯架構與目標檢核：

```mermaid
flowchart TD
    Start([開始思考]) --> Step0[0. 靜心覺察 Mindful Grounding<br>4-4-4-4 箱式呼吸 / STOP 四步法]
    Step0 --> Step1[1. 選擇模式與分析面向]
    
    Step1 --> |🌟 生活平衡模式 F-SPIRE| DomainLife[選擇生活維度<br>財務、身體、人際...]
    Step1 --> |🧠 思維決策模式 Decision| DomainDec[選擇決策模板<br>問題解決、專案復盤...]
    
    DomainLife & DomainDec --> Step2{2. ORID 焦點反思}
    
    subgraph ORID_Reflection [ORID 焦點討論法]
        Step2 --> O[O - 客觀事實 Objective<br>發生了什麼數據/事實]
        O --> R[R - 反應感受 Reflective<br>直覺與情绪體驗]
        R --> I[I - 詮釋意義 Interpretive<br>有何啟發與原因剖析]
        I --> D[D - 決定行動 Decisional<br>下一步的具體作為]
    end
    
    D --> ModeSplit{模式分流}
    
    ModeSplit --> |生活平衡| Step3Life[3. 今日生活自評<br>1 - 5 分 based on FSPIRE domain]
    ModeSplit --> |思維決策| Step3Dec[3. 邏輯、計畫與目標整合]
    
    subgraph Decision_Synthesis [決策收斂與計畫]
        Step3Dec --> MECE[金字塔原理 & MECE<br>結論先行與論點自我檢視]
        Step3Dec --> PDCA[PDCA 執行計畫<br>Plan -> Do -> Check -> Act]
        Step3Dec --> SMART[SMART 目標設定<br>Specific, Measurable, Achievable...]
    end
    
    Step3Life --> Step4Life[4. 總覽儀表板 & 雷達圖<br>動態追蹤六大面向]
    
    MECE & PDCA & SMART --> Step4Dec[4. 決策品質自評<br>清晰度、證據力、洞察度、行動力]
    
    Step4Life & Step4Dec --> Step5[5. 儲存與匯出報告]
    Step5 --> Export[匯出精美 Markdown / JSON 備份]
    
    %% Styling
    classDef default fill:#16273D,stroke:#2C4666,color:#F8F4ED;
    classDef highlight fill:#F5A623,stroke:#F5A623,color:#0F1B2D;
    classDef branch fill:#1E3A5F,stroke:#F5A623,color:#F8F4ED;
    
    class Start,Step0,Step1,Step2,Step5 highlight;
    class DomainLife,DomainDec,Step3Life,Step3Dec,Step4Life,Step4Dec branch;
```

---

## 🚀 核心功能特色 (Key Features)

### 1. 🧘 自我覺察與定心練習 (Mindful Grounding)
在做出關鍵決策或反思前，大腦若處於焦慮或匆忙狀態，容易受杏仁核主導而產生直覺衝動或偏誤。本工具提供：
- **🌬️ 箱式呼吸法 (Box Breathing 4-4-4-4)**：透過動態光圈動畫與倒數引導「吸氣 4s ➔ 屏息 4s ➔ 吐氣 4s ➔ 靜止 4s」，物理性降低心率、啟動副交感神經。
- **🧭 STOP 正念覺察四步法**：**S** (Stop/停步) ➔ **T** (Take a breath/呼吸) ➔ **O** (Observe/覺察身心感受與念頭) ➔ **P** (Proceed/帶著覺知啟程進入羅盤)。

### 2. 雙模式自由切換
- **生活平衡模式 (🌟 Life)**: 基於 **F-SPIRE** 框架（財務 Financial、靈性 Spiritual、身體 Physical、智識 Intellectual、關係 Relational、情緒 Emotional），幫助您檢視生活各面向的平衡狀態，結合 **4M / 4F / 6P** 跨模型提示。
- **思維決策模式 (🧠 Decision)**: 提供多種思維模板（問題解決、專案復盤、職涯決策、讀書學習、斯多葛反思、每週回顧），著重於邏輯推演、深度剖析與行動轉化。

### 3. 中英雙語即時切換 (🌐 Bilingual Interface)
- 支援一鍵無縫切換 **繁體中文 (Traditional Chinese)** 與 **英文 (English)**。
- 涵蓋所有引導問題、金字塔/MECE/PDCA/SMART 表單提示、決策指標、說明指南、互動流程圖與 Markdown 匯出報告。

### 4. ORID 焦點討論引導
內建階梯式引導，幫助您從客觀事實出發，經過情緒反思與因果詮釋，最後落實到具體決策（Objective ➔ Reflective ➔ Interpretive ➔ Decisional），避免思考失焦或流於發洩。

### 5. 金字塔原理與 MECE 論證
在決策模式下，提供結構化收斂工具：
- **結論先行**: 提煉核心決策/結論建議（Key Message）。
- **MECE 結構**: 拆解支持論點，確保「相互獨立，完全窮盡」（Mutually Exclusive and Collectively Exhaustive）。
- **邏輯檢視**: 提供雙重檢視清單，確保推論嚴謹。

### 6. PDCA 執行計畫與 D 連結
將 ORID 的 **D（決定行動）** 進一步細化為 Plan (計畫) ➔ Do (執行) ➔ Check (度量查核) ➔ Act (改善調整) 的專案循環，確保決策不止停留在紙上，更能敏捷落地並持續改進。

### 7. SMART 原則目標設定
提供 **SMART 目標檢核工具**（Specific 明確、Measurable 可衡量、Achievable 可達成、Relevant 相關、Time-bound 時限），將行動計畫與 PDCA 目標具體化，確保目標易於追蹤與驗收。

### 8. 決策品質 (DQ) 評估與雷達圖看板
- **自評機制**: 從「清晰度、事實證據、洞察深度、可執行性」四維度評分，生成決策品質指數。
- **多維看板**: 自動統計各面向數據，以精美的 SVG 多維雷達圖直觀呈現生活平衡狀態與決策品質。

### 9. 本地保存與 Markdown 匯出
- 數據完全保存在您的瀏覽器本地（LocalStorage），安全隱密。
- 支持備份 JSON 數據，或一鍵匯出排版精美的結構化 Markdown 決策與反思報告，方便無縫導入至 Obsidian、Notion 或 Logseq 等個人知識管理庫。

---

## 🌐 GitHub Pages 線上部署與使用 (Live Demo)

本專案已完全相容 **GitHub Pages**，無需任何伺服器或建置步驟：

- **🔗 線上即用網址 (Live Demo)**：
  👉 **https://sinliongtoo.github.io/fspire_ordid_retrospective/**

### 啟用步驟說明 (How to Enable)
1. 進入該儲存庫的 **Settings (設定)** ➔ 左側選單點擊 **Pages**。
2. 在 **Build and deployment** 下的 **Branch** 選擇 `master` 分支與 `/(root)` 目錄。
3. 點擊 **Save (儲存)**。
4. 約 30 秒至 1 分鐘後即可在全球直接透過上方網址在線使用！

---

## 📱 安裝成手機 App (PWA) 與自動朗讀

本專案是可安裝的 Web App（PWA）：

- **安裝**：iPhone Safari →「分享」→「加入主畫面」；Android Chrome → ⋮ →「安裝應用程式／加到主畫面」。安裝後全螢幕開啟，圖示為 🧭 羅盤，長按圖示可直接開「正念金句」。
- **離線使用**：`sw.js` 採「網路優先、離線用快取」：有網路時永遠拿最新版，沒網路時用上次看過的版本（含 1000 句金句資料）。
- **LINE 內開啟**：會自動轉到手機真正的瀏覽器（`?openExternalBrowser=1`），因為 LINE 內建瀏覽器常無法朗讀。

### 正念金句：手機上的自動播放

語音使用瀏覽器內建的 Web Speech API（`speechSynthesis`），受手機系統限制：

| 情況 | iPhone（Safari／主畫面 App） | Android（Chrome／App） |
|---|---|---|
| 螢幕開著、頁面在前景 | ✅ 正常自動播放 | ✅ 正常自動播放 |
| 螢幕鎖定或關閉 | ❌ 立刻停止 | ❌ 可能多念一兩句後停止 |
| 切到其他 App | ❌ 停止 | ❌ 停止 |

因此：

- **自動播放時螢幕保持開啟**：按「🎧 自動語音朗讀」後，頁面透過 Screen Wake Lock API 要求螢幕不要自動變暗、鎖定，播放列顯示「🔆 螢幕保持開啟」。按停止、或「⏲ 定時停止」時間到即解除，恢復手機原本的鎖定設定。支援 Android Chrome 與 iOS 16.4 以上；不支援的瀏覽器會顯示 ⚠️ 提示。省電模式下系統可能拒絕。
- **手動鎖定或切到其他 App**：朗讀會停在當前這一句（不會無聲地一直跳句）；回到頁面會自動續播，或按「▶️ 繼續朗讀」。
- **朗讀語言／語速**：🔈 英文、中文（優先 zh-TW 語音）或英+中；語速 0.7×–1.2×，設定會記住。
- **聽不到聲音**：頁面會顯示提示卡（關閉 iPhone 靜音鍵、調高媒體音量、改用 Chrome／Safari 等）。
- 若要真正在螢幕關閉時播放，需改成預先錄製的音檔（`<audio>` + Media Session），目前未採用。

---

## 🛠️ 本機離線使用方式 (Offline Usage)

若不想部署至網路，亦可直接於本機離線開啟：

1. 定位到專案目錄中的 [index.html](file:///c:/Users/tu-hs/OneDrive/文件/2022_0308_MASA/2022-0708/Projects_antigravity/ORID_discuss/index.html) 或 [orid_life_compass.html](file:///c:/Users/tu-hs/OneDrive/文件/2022_0308_MASA/2022-0708/Projects_antigravity/ORID_discuss/orid_life_compass.html)。
2. 在您的電腦上**按兩下開啟**該 HTML 檔案（使用 Chrome、Edge、Safari 或 Firefox 等任何現代瀏覽器）。
3. 即可在瀏覽器中開始使用所有功能！

---

## 📂 專案檔案清單 (Files)

- [index.html](file:///c:/Users/tu-hs/OneDrive/文件/2022_0308_MASA/2022-0708/Projects_antigravity/ORID_discuss/index.html): **GitHub Pages 根目錄入口檔案**（完整支援自我覺察定心、雙模式、雙語系、雷達圖、PDCA、SMART 目標設定、金字塔 MECE、歷史紀錄、及互動流程說明分頁）。
- [orid_life_compass.html](file:///c:/Users/tu-hs/OneDrive/文件/2022_0308_MASA/2022-0708/Projects_antigravity/ORID_discuss/orid_life_compass.html): 本地應用程式主檔案（與 `index.html` 保持同步）。
- [orid_pyraidm.html](file:///c:/Users/tu-hs/OneDrive/文件/2022_0308_MASA/2022-0708/Projects_antigravity/ORID_discuss/orid_pyraidm.html): 簡化版的思維決策工作區（早期版本）。
- [fspire-life-manager (1).html](file:///c:/Users/tu-hs/OneDrive/文件/2022_0308_MASA/2022-0708/Projects_antigravity/ORID_discuss/fspire-life-manager%20(1).html): 生活管理與日記備份工具（早期版本）。
- [mindful_quotes.html](mindful_quotes.html) + [mindful_quotes_data.js](mindful_quotes_data.js): 正念平靜 1000 金句與自動語音朗讀（資料只放在 `mindful_quotes_data.js` 一處）。
- [manifest.webmanifest](manifest.webmanifest)、[sw.js](sw.js)、[pwa.js](pwa.js)、[assets/icons/](assets/icons/): PWA 安裝、離線快取與 LINE 轉開瀏覽器。
