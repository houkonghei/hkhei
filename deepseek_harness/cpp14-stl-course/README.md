# STL Lab — C++14 STL 互動學習手冊

給中學生與 C++ 入門者的靜態互動教材。目標不是把所有 STL 細節講完，而是用一個概況和幾個親手操作的實驗室，建立「容器、迭代器、演算法、配接器」這套工具箱的整體理解。

課程範圍限定在 **C++14 以內**：使用 C++11 與 C++14 已支援的 STL 與語法，不使用 C++17 之後才加入的結構化綁定、`std::string_view`、`std::optional`、`std::filesystem`、`std::map::try_emplace` 等功能。

![STL Lab 首頁預覽](preview-home.png)

![vector 操作台預覽](preview-lab.png)

## 使用方式

1. 解壓縮這個資料夾。
2. 直接雙擊 `index.html`，用 Chrome、Edge、Firefox 或 Safari 開啟。
3. 不需要安裝 Python、編譯器或任何套件；沒有網路也能使用。

教材本身是純 HTML、CSS 與 JavaScript。互動實驗室用 JavaScript 即時計算結果，幫助觀察容器行為；不依賴後端伺服器。

## 教材內容

| 單元 | 主題 | 重點 |
| --- | --- | --- |
| 01 | 認識 STL | 容器、迭代器、演算法、配接器、函式物件的全貌；標頭檔與 C++14 邊界 |
| 02 | 序列容器 | `vector`、`array`、`deque`、`list` 的操作與選擇 |
| 03 | 關聯容器 | `set`、`map`、`unordered_map` 的查找、排序與 `operator[]` 陷阱 |
| 04 | 迭代器與範圍 for | `begin` / `end`、`*it`、`++it`、`auto`、map 的 pair 迭代 |
| 05 | 演算法 | `sort`、`find`、`count`、`accumulate`、`min_element`、`max_element`、lambda |
| 06 | 配接器與工具 | `stack`、`queue`、`priority_queue`、`pair`、`string` |
| 07 | 測驗與挑戰 | 10 題選擇題與 3 個實作挑戰 |
| 08 | 速查表與延伸 | 22 張可搜尋卡片、除錯急救站、下一步學習方向 |

## 特色

### 七個互動實驗室

- 首頁的 **STL 小實驗**：在 `vector`、`set`、`map` 之間切換，看同樣的資料進入不同容器後的樣子。
- **STL 零件箱**：點選容器、迭代器、演算法、配接器與函式物件，認識各自的角色。
- **vector 操作台**：用 `push_back`、`insert`、`pop_back`、`erase`、`clear` 操作一個真正的動態序列，觀察索引、size、front、back。
- **關聯容器實驗室**：比較 set 去重、map 排序走訪、`operator[]` 自動插入、`find` 與 `unordered_map` 查找。
- **迭代器步行器**：按 `++it` 從 `begin()` 走到 `end()`，看到指標、`*it` 與 end 的關係。
- **演算法實驗室**：在同一組 vector 上切換排序、尋找、計數、加總、極值與反轉。
- **stack 與 queue 對照**：把相同的數字放進 stack 與 queue，再各 pop 一次，直接看到 LIFO 與 FIFO 的差別。

### 測驗與挑戰

- 第 07 單元有 10 題選擇題；每題有一個最佳答案，作答後會立刻顯示解釋。
- 3 個實作挑戰附有可展開的參考答案與檢查點。
- 挑戰草稿會自動存在瀏覽器，離開頁面後再回來仍可繼續。

### 速查表

- 第 08 單元有 22 張卡片，依「基礎、序列容器、關聯容器、走訪、演算法、配接器與工具」分組。
- 可以搜尋中文或英文，例如「容器」「排序」、`vector`、`map`、`stack`。
- 按 `/` 直接聚焦搜尋框，按 `Esc` 清空或離開搜尋框。
- 附有常見編譯錯誤與修正方式。

### 學習進度

- 完成單元後按「標記本單元已完成」，首頁與側邊欄會更新進度。
- 第 07 單元的 10 題全部作答後，會自動標記為完成。
- 所有進度與挑戰草稿只存在目前瀏覽器的 `localStorage`，不會上傳到任何地方。

使用的儲存鍵：

- 進度：`cpp14-stl-lab-progress-v1`
- 挑戰草稿：`cpp14-stl-lab-draft-` 加上挑戰編號，例如 `cpp14-stl-lab-draft-c1`

## C++ 範例與測試

- 完整的 C++ 程式與挑戰解答皆以 **g++ 16.1.0** 搭配 `-std=c++14 -Wall -Wextra -pedantic` 編譯並執行核對輸出；實驗室的重點片段也以相同的實際程式邏輯核對結果。
- 範例如需自己編譯，可使用：

```bash
g++ -std=c++14 -Wall -Wextra main.cpp -o main
```

- 本課程使用 C++11/14 的 `auto`、範圍 for、lambda、`array`、`unordered_map` 等；不使用 C++17 之後才加入的 STL 功能。
- 內文對 `capacity()` 等實作相依數值不作硬性承諾；互動實驗室也不模擬特定實作細節。

## 檔案結構

```text
cpp14-stl-course/
├── index.html
├── 01-what-is-stl.html
├── 02-sequence-containers.html
├── 03-associative-containers.html
├── 04-iterators.html
├── 05-algorithms.html
├── 06-adaptors-utilities.html
├── 07-quiz.html
├── 08-cheatsheet.html
├── preview-home.png
├── preview-lab.png
├── README.md
└── assets/
    ├── favicon.svg
    ├── css/
    │   └── style.css
    └── js/
        ├── app.js
        ├── cheatsheet.js
        ├── home.js
        ├── stl-adaptors.js
        ├── stl-algorithms.js
        ├── stl-associative.js
        ├── stl-iterator.js
        ├── stl-overview.js
        └── stl-sequence.js
```

## 老師與教材維護者

- 教材文字與程式碼範例都直接寫在各個 HTML 檔中；要調整難度、改題目或加入新範例，修改對應的 HTML 即可。
- 每個單元頁的結尾都有 `data-complete="..."` 按鈕；側邊欄與首頁單元卡則由 `app.js` 的 `COURSE` 陣列與進度狀態產生。若新增或移除單元，請同步更新 `COURSE` 與各頁的 `data-page`。
- 實驗室的資料在對應的 `stl-*.js` 中，例如 `stl-associative.js` 的 `methods` 陣列、`stl-algorithms.js` 的 `methods` 陣列。
- 測驗的正確選項以 `data-correct="true"` 標記；每題只能有一個正確選項。
- 速查卡片以 `data-cheat-card` 標記，`data-keywords` 可以放入額外的中英文搜尋關鍵字。
- 若要將教材改成其他版本範圍，請同步檢查首頁、第 01 單元與第 08 單元的版本邊界說明，以及所有程式碼是否仍能在目標標準下編譯。

## 已完成的檢查

- 所有 JavaScript 檔案通過 `node --check`。
- C++ 範例與挑戰解答以 `g++ -std=c++14` 編譯並核對輸出。
- 桌面上執行 93 項互動檢查：容器實驗室、迭代器步行器、測驗、挑戰草稿、搜尋、複製與列印。
- 在 1440、1101、768、390、320 像素寬度檢查版面，無水平溢出。
- 驗證手機側邊欄開啟與關閉。
- 驗證直接以 `file://` 開啟時，首頁實驗室與單元實驗室仍可運作。
