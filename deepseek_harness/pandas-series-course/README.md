# Series Lab — Pandas Series 互動學習手冊

一套可直接用瀏覽器開啟的靜態電子教材，用互動實驗室、即時小測驗與可搜尋速查表，帶學生學會 pandas `Series` 的建立、選取、清理、運算、對齊與重排。

## 預覽

![Series Lab 首頁](preview-home.png)

![Series 工廠互動實驗](preview-builder.png)

## 快速開始

1. 解壓縮這個資料夾。
2. 用 Chrome、Edge 或 Firefox 開啟 `index.html`。
3. 不需要安裝 Node.js、Python 或任何套件；教材本身也不需要連網。

如果想放到網路上給學生使用，把整個資料夾上傳到任何靜態網站空間（GitHub Pages、Netlify、學校網站等）即可。

## 教材內容

| 單元 | 主題 | 重點 |
| --- | --- | --- |
| 01 | 認識 Series | index、values、name、dtype；標籤與位置的分別 |
| 02 | 建立 Series | list、dict、純量、自訂 index、name、dtype |
| 03 | 索引與選取 | `[]`、`.loc`、`.iloc`、切片、布林索引、鏈式賦值 |
| 04 | 檢視與整理 | `isna`、`sum`、`mean`、`value_counts`、`unique`、`fillna`、`dropna` |
| 05 | 運算與對齊 | 向量化、比較、索引聯集、`fill_value`、`map`、`apply` |
| 06 | 修改與重排 | `reindex`、`sort_values`、`sort_index`、`drop`、`rename`、`.loc` 更新 |
| 07 | 測驗與挑戰 | 10 題選擇題、3 個實作挑戰與參考答案 |
| 08 | 速查表與延伸 | 22 張可搜尋方法卡、除錯急救站、`.str`、`.dt`、DataFrame 轉換 |

## 互動功能

- **Series 小實驗**：首頁可切換索引、值、位置三種視角。
- **Series 解剖台**：點選 index、values、position、name、dtype，看各部位的意思。
- **Series 工廠**：用 list、dict 或純量即時建立 Series，修改資料、索引與名稱，程式碼與預覽會同步更新。
- **選取實驗室**：比較 `.loc`、`.iloc`、布林索引的結果與理由。
- **Series 健檢台**：切換 `isna`、統計、`value_counts`、`unique`、`fillna`、`dropna` 等方法。
- **對齊實驗室**：觀察索引聯集、缺少標籤，以及 `fill_value=0` 的影響。
- **轉換工作台**：試玩 `reindex`、排序、刪除與改名。
- **測驗與挑戰**：每題有即時解釋；完成 10 題後會自動記錄單元 07。挑戰區提供草稿保存與參考答案。
- **速查表**：按 `/` 聚焦搜尋框，按 `Esc` 清空搜尋。

## 進度與資料

- 學習進度、測驗狀態與挑戰草稿都儲存在瀏覽器的 `localStorage`，不會上傳到任何地方。
- 不同裝置、不同瀏覽器之間的進度不會同步。
- 首頁的「重設進度」會清除所有單元完成記錄，但不會刪除挑戰草稿。
- 互動實驗室以 JavaScript 即時計算與呈現例子；這不是真正的 Python 執行環境。頁面上的程式碼皆可複製到 Jupyter Notebook 或 Google Colab 實際執行。
- 教材中的程式碼與輸出以 pandas 2.x（實測版本 2.3.2）為準。不同版本在純量表示或個別輸出格式上可能有些微差異。

## 檔案結構

```text
pandas-series-course/
├─ index.html                 學習地圖
├─ 01-what-is-series.html
├─ 02-create-series.html
├─ 03-indexing.html
├─ 04-explore-series.html
├─ 05-operations.html
├─ 06-modify-series.html
├─ 07-quiz.html
├─ 08-cheatsheet.html
├─ README.md
├─ preview-home.png
├─ preview-builder.png
└─ assets/
   ├─ favicon.svg
   ├─ css/
   │  └─ style.css
   └─ js/
      ├─ app.js              共用導覽、進度、測驗、複製等功能
      ├─ home.js
      ├─ anatomy.js
      ├─ builder.js
      ├─ indexing.js
      ├─ explore.js
      ├─ align.js
      ├─ modify.js
      └─ cheatsheet.js
```

## 給老師的修改提示

- 課程目錄、單元名稱與連結在 `assets/js/app.js` 的 `COURSE` 陣列。
- 全站配色、字體與版面主要在 `assets/css/style.css` 最上方的 CSS 變數。
- 各單元的互動資料與解說，分別在其頁面專屬的 `assets/js/*.js` 檔案中。
- 新增單元時，記得同步更新 `COURSE`、側邊欄單元總數，以及該頁的 `data-complete` 按鈕。
- 若要印成紙本或 PDF，可直接用瀏覽器列印；速查表頁也提供「列印這頁」按鈕。
