/* Unit 04 interactive Series health check. */
(() => {
  'use strict';

  const root = document.querySelector('[data-explore]');
  if (!root) return;

  const rows = [
    { index: 'Anna', value: '88.0' },
    { index: 'Ben', value: '92.0' },
    { index: 'Coco', value: '88.0' },
    { index: 'Dan', value: null },
    { index: 'Eva', value: '88.0' },
    { index: 'Frank', value: '92.0' },
  ];

  const methods = [
    {
      id: 'info',
      label: '結構資訊',
      code: 'print(scores.index)\nprint(scores.dtype)\nprint(scores.shape)\nprint(scores.size)\nprint(scores.name)',
      output: "Index(['Anna', 'Ben', 'Coco', 'Dan', 'Eva', 'Frank'], dtype='object')\nfloat64\n(6,)\n6\n小測分數",
      note: 'index 是標籤、dtype 是型別、shape 是形狀、size 是元素個數、name 是名稱。原本的整數因為有 None，被轉成 float64 來容納 NaN。',
    },
    {
      id: 'isna',
      label: 'scores.isna()',
      code: 'scores.isna()',
      output: 'Anna     False\nBen      False\nCoco     False\nDan       True\nEva      False\nFrank    False\nName: 小測分數, dtype: bool',
      note: 'isna() 逐列回傳布林值；True 代表該位置是缺失值。Dan 的值是 NaN，所以對應到 True。',
    },
    {
      id: 'missing-count',
      label: 'isna().sum()',
      code: 'print(scores.isna().sum())',
      output: '1',
      note: 'True 當作 1、False 當作 0；加總後就是缺失值的數量：1。',
    },
    {
      id: 'stats',
      label: 'sum / mean / count',
      code: 'print(scores.sum())\nprint(scores.mean())\nprint(scores.count())',
      output: '448.0\n89.6\n5',
      note: 'sum 與 mean 預設略過缺失值（skipna=True）；count 只計算非缺失的筆數，所以是 5，而 len(scores) 或 size 是 6。',
    },
    {
      id: 'value-counts',
      label: 'value_counts()',
      code: 'scores.value_counts()',
      output: '小測分數\n88.0    3\n92.0    2\nName: count, dtype: int64',
      note: '預設依出現次數由多到少排序，而且不計 NaN。加上 dropna=False 會多出一列 NaN：1。輸出第一行的「小測分數」是索引名稱。',
    },
    {
      id: 'unique',
      label: 'unique()',
      code: 'scores.unique()',
      output: 'array([88., 92., nan])',
      note: 'unique() 回傳出現過的所有值，包含 NaN。nunique() 則預設只計算不重複的非缺失值，這裡會得到 2。',
    },
    {
      id: 'fillna',
      label: 'fillna(mean)',
      code: 'scores.fillna(scores.mean())',
      output: 'Anna     88.0\nBen      92.0\nCoco     88.0\nDan      89.6\nEva      88.0\nFrank    92.0\nName: 小測分數, dtype: float64',
      note: '用平均值 89.6 填補 Dan 的缺失值。fillna 會回傳新的 Series，原本的 scores 不變。',
    },
    {
      id: 'dropna',
      label: 'dropna()',
      code: 'scores.dropna()',
      output: 'Anna     88.0\nBen      92.0\nCoco     88.0\nEva      88.0\nFrank    92.0\nName: 小測分數, dtype: float64',
      note: 'dropna() 會移除含有缺失值的列，回傳新的 Series；原本的 scores 不變。這裡移除 Dan 之後剩下 5 筆。',
    },
  ];

  const rowsElement = root.querySelector('[data-explore-rows]');
  const methodButtons = root.querySelector('[data-explore-methods]');
  const codeElement = root.querySelector('#explore-code');
  const outputElement = root.querySelector('[data-explore-output]');
  const noteElement = root.querySelector('[data-explore-note]');

  let activeId = 'isna';

  rows.forEach((item) => {
    if (!rowsElement) return;
    const row = document.createElement('tr');
    const indexCell = document.createElement('td');
    indexCell.className = 'cell-index';
    indexCell.textContent = item.index;
    const valueCell = document.createElement('td');
    if (item.value === null) {
      valueCell.className = 'cell-nan';
      valueCell.textContent = 'NaN';
    } else {
      valueCell.className = 'cell-val';
      valueCell.textContent = item.value;
    }
    row.appendChild(indexCell);
    row.appendChild(valueCell);
    rowsElement.appendChild(row);
  });

  methods.forEach((method) => {
    if (!methodButtons) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'method-tab';
    button.dataset.method = method.id;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = method.label;
    button.addEventListener('click', () => {
      activeId = method.id;
      showMethod();
    });
    methodButtons.appendChild(button);
  });

  function showMethod() {
    const method = methods.find((item) => item.id === activeId) || methods[0];

    if (methodButtons) {
      Array.from(methodButtons.querySelectorAll('[data-method]')).forEach((button) => {
        const active = button.dataset.method === method.id;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    if (codeElement) window.SeriesLab.setCode(codeElement, method.code);
    if (outputElement) outputElement.textContent = method.output;
    if (noteElement) noteElement.textContent = method.note;
  }

  showMethod();
})();
