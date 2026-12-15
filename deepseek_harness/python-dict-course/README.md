# Dict Lab — Python 字典互動學習手冊

一套可直接用瀏覽器開啟的靜態電子教材，用互動實驗室、即時小測驗與可搜尋速查表，帶學生學會 Python `dict` 的建立、取值、更新、走訪、巢狀字典與字典推導式。

## 預覽

![Dict Lab 首頁](preview-home.png)

![字典工廠互動實驗](preview-builder.png)

## 快速開始

1. 解壓縮這個資料夾。
2. 用 Chrome、Edge 或 Firefox 開啟 `index.html`。
3. 不需要安裝 Node.js、Python 或任何套件；教材本身也不需要連網。

如果想放到網路上給學生使用，把整個資料夾上傳到任何靜態網站空間（GitHub Pages、Netlify、學校網站等）即可。

## 教材內容

| 單元 | 主題 | 重點 |
| --- | --- | --- |
| 01 | 認識字典 | key、value、查表方向、唯一性、可雜湊性、插入順序 |
| 02 | 建立字典 | 字面值、`dict()`、`zip()`、`fromkeys()`、重複 key |
| 03 | 取值與安全存取 | `d[key]`、`get()`、預設值、`in`、KeyError |
| 04 | 新增、修改與刪除 | 指派、`update()`、`|` / `|=`、`del`、`pop()`、`popitem()`、`clear()` |
| 05 | 走訪與排序 | 直接走訪、`keys()`、`values()`、`items()`、拆包、`sorted()` |
| 06 | 巢狀字典與推導式 | 多層取值、安全導航、淺層複製、字典推導式 |
| 07 | 測驗與挑戰 | 10 題選擇題、3 個實作挑戰與參考答案 |
| 08 | 速查表與延伸 | 22 張可搜尋方法卡、除錯急救站、`Counter`、`defaultdict`、JSON |

## 互動功能

- **字典小實驗**：首頁可切換 key、value、lookup 三種視角。
- **字典解剖台**：點選 key、value、position、lookup，看查表時到底用了哪個部分。
- **字典工廠**：編輯 key: value 文字框，切換字面值、`dict()`、`zip()` 三種寫法，即時產生程式碼與預覽。
- **安全取值實驗室**：切換不同 key 與 `d[key]`、`get()`、`get(default)`、`in`，觀察何時回傳值、None、預設值或 KeyError。
- **字典修改台**：在 live 字典上實際更新、新增、合併、刪除、pop、popitem、clear，觀察插入順序的變化。
- **走訪實驗室**：切換 keys、values、items、拆包與排序，表格會用底色標示目前的重點。
- **巢狀字典導航器**：比較直接取值、KeyError 與 `get()` 安全導航。
- **字典推導式實驗室**：加值、篩選、反轉、長度映射，觀察 key 與 value 的位置。
- **測驗與挑戰**：每題有即時解釋；完成 10 題後會自動記錄單元 07。挑戰區提供草稿保存與參考答案。
- **速查表**：按 `/` 聚焦搜尋框，按 `Esc` 清空搜尋。

## 進度與資料

- 學習進度、測驗狀態與挑戰草稿都儲存在瀏覽器的 `localStorage`，不會上傳到任何地方。
- 不同裝置、不同瀏覽器之間的進度不會同步。
- 首頁的「重設進度」會清除所有單元完成記錄，但不會刪除挑戰草稿。
- 互動實驗室以 JavaScript 即時計算與呈現例子；這不是真正的 Python 執行環境。頁面上的程式碼皆可複製到 Jupyter Notebook 或 Google Colab 實際執行。
- 教材中的程式碼與輸出以 Python 3.10 測試。字典合併運算子 `|` 與 `|=` 需要 Python 3.9 或以上。

## 檔案結構

```text
python-dict-course/
├─ index.html                 學習地圖
├─ 01-what-is-dict.html
├─ 02-create-dict.html
├─ 03-access-dict.html
├─ 04-update-dict.html
├─ 05-iterate-dict.html
├─ 06-nested-comprehension.html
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
      ├─ dict-anatomy.js
      ├─ dict-builder.js
      ├─ dict-lookup.js
      ├─ dict-update.js
      ├─ dict-iterate.js
      ├─ dict-nested.js
      └─ cheatsheet.js
```

## 給老師的修改提示

- 課程目錄、單元名稱與連結在 `assets/js/app.js` 的 `COURSE` 陣列。
- 全站配色、字體與版面主要在 `assets/css/style.css` 最上方的 CSS 變數。
- 各單元的互動資料與解說，分別在其頁面專屬的 `assets/js/*.js` 檔案中。
- 新增單元時，記得同步更新 `COURSE`、側邊欄單元總數，以及該頁的 `data-complete` 按鈕。
- 若要印成紙本或 PDF，可直接用瀏覽器列印；速查表頁也提供「列印這頁」按鈕。
