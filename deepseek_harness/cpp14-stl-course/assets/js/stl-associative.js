/* Unit 03 associative-container lab. */
(() => {
  'use strict';

  const root = document.querySelector('[data-stl-assoc]');
  if (!root) return;

  const methods = [
    {
      id: 'set-dedupe',
      label: 'set 去重與排序',
      code: 'set<int> s = {30, 10, 20, 10};\ncout << s.size() << \'\\n\';\nfor (int x : s) cout << x << \'\\n\';',
      output: '3\n10\n20\n30',
      note: 'set 的 key 不能重複，而且預設會由小到大排序。原本的 10 重複出現兩次，但最後只剩一個 10。',
    },
    {
      id: 'set-count',
      label: 'set.count',
      code: 'set<int> s = {10, 20, 30};\ncout << s.count(20) << \'\\n\';\ncout << s.count(99) << \'\\n\';',
      output: '1\n0',
      note: 'count 回傳這個 key 出現的次數。對 set 來說，結果只會是 0（不存在）或 1（存在）。',
    },
    {
      id: 'map-order',
      label: 'map 走訪',
      code: 'map<string, int> scores = {{"Coco", 79}, {"Anna", 88}, {"Ben", 92}};\nfor (auto& p : scores) {\n    cout << p.first << ": " << p.second << \'\\n\';\n}',
      output: 'Anna: 88\nBen: 92\nCoco: 79',
      note: 'map 會依 key 排序；即使插入順序是 Coco、Anna、Ben，走訪時仍然按字母順序輸出。',
    },
    {
      id: 'map-operator',
      label: 'map["Dora"]',
      code: 'map<string, int> scores = {{"Anna", 88}, {"Ben", 92}};\ncout << scores["Dora"] << \'\\n\';\ncout << scores.size() << \'\\n\';',
      output: '0\n3',
      note: '用 operator[] 讀取不存在的 key，會自動插入這個 key，值使用型別的預設值（int 是 0）。若只想查詢，請先用 find() 或 count()。',
    },
    {
      id: 'map-find',
      label: 'map.find',
      code: 'map<string, int> scores = {{"Anna", 88}, {"Ben", 92}};\nauto it = scores.find("Ben");\nif (it != scores.end()) cout << it->second << \'\\n\';',
      output: '92',
      note: 'find 回傳指向該鍵值對的迭代器；找不到時回傳 end()。使用 it 之前一定要先檢查。',
    },
    {
      id: 'unordered-lookup',
      label: 'unordered_map',
      code: 'unordered_map<string, int> scores = {{"Anna", 88}, {"Ben", 92}};\ncout << scores.count("Anna") << \'\\n\';\ncout << scores.count("Dora") << \'\\n\';',
      output: '1\n0',
      note: 'unordered_map 用雜湊表查找，平均而言很快；但走訪順序不保證，所以這裡只示範查找，不示範輸出順序。',
    },
  ];

  const tabsElement = root.querySelector('[data-stl-assoc-methods]');
  const codeElement = root.querySelector('#stl-assoc-code');
  const outputElement = root.querySelector('[data-stl-assoc-output]');
  const noteElement = root.querySelector('[data-stl-assoc-note]');

  let activeId = methods[0].id;

  methods.forEach((method) => {
    if (!tabsElement) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'method-tab';
    button.dataset.stlAssocMethod = method.id;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = method.label;
    button.addEventListener('click', () => {
      activeId = method.id;
      render();
    });
    tabsElement.appendChild(button);
  });

  function render() {
    const method = methods.find((item) => item.id === activeId) || methods[0];

    if (tabsElement) {
      Array.from(tabsElement.querySelectorAll('[data-stl-assoc-method]')).forEach((button) => {
        const active = button.dataset.stlAssocMethod === method.id;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    if (codeElement) window.STLLab.setCode(codeElement, method.code);
    if (outputElement) outputElement.textContent = method.output;
    if (noteElement) noteElement.textContent = method.note;
  }

  render();
})();
