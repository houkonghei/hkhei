// ============================================================================
// 地球科學知識競賽｜獨立題庫資料檔 (questions.js)
// ----------------------------------------------------------------------------
// 自由修改與擴充說明：
// 1. 新增題目：在對應章節的 "questions": [ ... ] 中按照格式增加物件即可，
//    首頁總題數與「每 50 題分組按鈕」會自動重新計算。
// 2. 新增章節：在 "chapters": [ ... ] 複製一個章節區塊，修改唯一的 "id"（英文代號，
//    例如 "mineral_07"）與 "title"，首頁大廳會自動多出一張章節卡片。
// 3. 欄位說明：
//    - num : 題號（同一章節內請保持唯一數字）
//    - q   : 題幹文字
//    - opts: 4 個選項陣列，依序對應 A、B、C、D
//    - ans : 正確答案（"A" / "B" / "C" / "D"，支援多選如 "A/B"，未定題可用 "?"）
//    - tag : 選填標籤（如 ""、"參考選項"、"待核對"、"題目勘誤"）
//    - exp : 題目解析說明
// ============================================================================

window.QUIZ_DATA = {
  "siteTitle": "地球科學知識競賽題庫",
  "theme": {
    "primary": "#2563eb",
    "primaryDark": "#1d4ed8",
    "primaryLight": "#dbeafe"
  },
  "chapters": [
    {
      "id": "insect_01",
      "title": "第一章：昆蟲 第1級（完整題庫）",
      "source": "昆蟲_第1級.pdf",
      "theme": {
        "primary": "#d97706",
        "primaryDark": "#b45309",
        "primaryLight": "#fef3c7"
      },
      "questions": [
        {
          "num": 1,
          "q": "蝴蝶喜欢什么样的天气出来活动？",
          "opts": ["晴朗暖和", "下大雪", "下大雨", "刮大风"],
          "ans": "A",
          "tag": "",
          "exp": "晴暖時蝴蝶較易維持飛行所需的體溫。"
        },
        {
          "num": 2,
          "q": "想观察萤火虫，最好选什么时候？",
          "opts": ["清晨", "晴朗的夜晚", "中午", "下雨的中午"],
          "ans": "B",
          "tag": "",
          "exp": "許多螢火蟲在夜間發光，無雨時也較便於觀察。"
        }
        // 可將原 01_昆蟲第1級題庫.html 中 var QUESTIONS = [...] 的全部 196 題貼於此處
      ]
    },
    {
      "id": "insect_02",
      "title": "第二章：昆蟲 第2級（完整題庫）",
      "source": "昆蟲_第2級.pdf",
      "theme": {
        "primary": "#ea580c",
        "primaryDark": "#c2410c",
        "primaryLight": "#ffedd5"
      },
      "questions": [
        // 貼入原 02_昆蟲第2級題庫.html 的全部 196 題
      ]
    },
    {
      "id": "insect_03",
      "title": "第三章：昆蟲 第3級（完整題庫）",
      "source": "昆蟲_第3級.pdf",
      "theme": {
        "primary": "#dc2626",
        "primaryDark": "#b91c1c",
        "primaryLight": "#fee2e2"
      },
      "questions": [
        // 貼入原 03_昆蟲第3級題庫.html 的全部 198 題
      ]
    },
    {
      "id": "plant_04",
      "title": "第四章：植物 第1級（完整題庫）",
      "source": "植物_第1級.pdf",
      "theme": {
        "primary": "#16a34a",
        "primaryDark": "#15803d",
        "primaryLight": "#dcfce7"
      },
      "questions": [
        // 貼入原 04_植物第1級題庫.html 的全部 193 題
      ]
    },
    {
      "id": "plant_05",
      "title": "第五章：植物 第2級（完整題庫）",
      "source": "植物_第2級.pdf",
      "theme": {
        "primary": "#0d9488",
        "primaryDark": "#0f766e",
        "primaryLight": "#ccfbf1"
      },
      "questions": [
        // 貼入原 05_植物第2級題庫.html 的全部 197 題
      ]
    },
    {
      "id": "plant_06",
      "title": "第六章：植物 第3級（完整題庫）",
      "source": "植物_第3級.pdf",
      "theme": {
        "primary": "#2563eb",
        "primaryDark": "#1d4ed8",
        "primaryLight": "#dbeafe"
      },
      "questions": [
        // 貼入原 06_植物第3級題庫.html 的全部 198 題
      ]
    }
  ]
};