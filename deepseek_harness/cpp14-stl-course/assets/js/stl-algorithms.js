/* Unit 05 algorithm lab. */
(() => {
  'use strict';

  const root = document.querySelector('[data-stl-algorithms]');
  if (!root) return;

  const methods = [
    {
      id: 'sort-asc',
      label: 'sort 由小到大',
      code: 'sort(v.begin(), v.end());\nfor (int x : v) cout << x << \'\\n\';',
      output: '10\n20\n30\n40',
      note: 'sort 預設使用 < 比較，將範圍內的元素由小到大排列。它會直接修改 v。',
    },
    {
      id: 'sort-desc',
      label: 'sort 由大到小',
      code: 'sort(v.begin(), v.end(), [](int a, int b) {\n    return a > b;\n});\nfor (int x : v) cout << x << \'\\n\';',
      output: '40\n30\n20\n10',
      note: '第三個參數是比較規則的 lambda：return a > b 表示前面的元素應該排在後面，所以變成由大到小。',
    },
    {
      id: 'find',
      label: 'find',
      code: 'auto it = find(v.begin(), v.end(), 30);\nif (it != v.end()) cout << *it << \'\\n\';\nelse cout << "not found\\n";',
      output: '30',
      note: 'find 找到時回傳指向該元素的迭代器；找不到時回傳 end()。所以使用 *it 之前要先檢查 it != v.end()。',
    },
    {
      id: 'count',
      label: 'count',
      code: 'cout << count(v.begin(), v.end(), 20) << \'\\n\';',
      output: '1',
      note: 'count 回傳範圍內等於指定值的元素個數；這裡的 20 只出現一次。',
    },
    {
      id: 'accumulate',
      label: 'accumulate',
      code: 'cout << accumulate(v.begin(), v.end(), 0) << \'\\n\';',
      output: '100',
      note: 'accumulate 把範圍內的元素加總；第三個參數 0 是起始值。它定義在 <numeric> 標頭檔。',
    },
    {
      id: 'minmax',
      label: 'min / max element',
      code: 'auto mn = min_element(v.begin(), v.end());\nauto mx = max_element(v.begin(), v.end());\ncout << *mn << \' \' << *mx << \'\\n\';',
      output: '10 40',
      note: 'min_element 與 max_element 回傳的是迭代器，所以要用 *mn、*mx 取值。',
    },
    {
      id: 'reverse',
      label: 'reverse',
      code: 'reverse(v.begin(), v.end());\nfor (int x : v) cout << x << \'\\n\';',
      output: '20\n40\n10\n30',
      note: 'reverse 會把範圍內的元素反轉，不需要自己寫交換迴圈。',
    },
  ];

  const tabsElement = root.querySelector('[data-stl-algorithms-methods]');
  const codeElement = root.querySelector('#stl-algorithm-code');
  const outputElement = root.querySelector('[data-stl-algorithm-output]');
  const noteElement = root.querySelector('[data-stl-algorithm-note]');

  let activeId = methods[0].id;

  methods.forEach((method) => {
    if (!tabsElement) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'method-tab';
    button.dataset.stlAlgorithmMethod = method.id;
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
      Array.from(tabsElement.querySelectorAll('[data-stl-algorithm-method]')).forEach((button) => {
        const active = button.dataset.stlAlgorithmMethod === method.id;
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
