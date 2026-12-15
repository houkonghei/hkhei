/* Unit 03 interactive indexing lab. */
(() => {
  'use strict';

  const root = document.querySelector('[data-indexing]');
  if (!root) return;

  const data = [
    { index: 'Anna', value: 88 },
    { index: 'Ben', value: 92 },
    { index: 'Coco', value: 79 },
    { index: 'Dan', value: 95 },
    { index: 'Eva', value: 84 },
  ];

  const operations = [
    {
      id: 'label-single',
      code: 'scores["Coco"]',
      kind: '單一標籤',
      positions: [2],
      output: '79',
      note: '用單一標籤取值，得到純量 79。若標籤不存在，.loc 或 [] 會報 KeyError；.iloc 則看位置。',
    },
    {
      id: 'loc-slice',
      code: 'scores.loc["Ben":"Dan"]',
      kind: '標籤切片（含終點）',
      positions: [1, 2, 3],
      output: 'Ben     92\nCoco    79\nDan     95\nName: 小測分數, dtype: int64',
      note: '.loc 的切片依標籤，而且包含終點 Dan；所以 Ben、Coco、Dan 都會被選中。',
    },
    {
      id: 'iloc-slice',
      code: 'scores.iloc[1:4]',
      kind: '位置切片（不含終點）',
      positions: [1, 2, 3],
      output: 'Ben     92\nCoco    79\nDan     95\nName: 小測分數, dtype: int64',
      note: '.iloc 的切片依位置，而且不包含終點位置 4；所以只取位置 1、2、3。它和上一個 .loc 的結果剛好相同，但理由不同。',
    },
    {
      id: 'loc-list',
      code: 'scores.loc[["Anna", "Eva"]]',
      kind: '標籤清單',
      positions: [0, 4],
      output: 'Anna    88\nEva     84\nName: 小測分數, dtype: int64',
      note: '傳入標籤清單，一次取多筆；結果仍然是一個 Series，而且保留清單裡的順序。',
    },
    {
      id: 'boolean',
      code: 'scores[scores > 85]',
      kind: '布林索引',
      positions: [0, 1, 3],
      output: 'Anna    88\nBen     92\nDan     95\nName: 小測分數, dtype: int64',
      note: 'scores > 85 會先產生布林 Series：True、True、False、True、False。放進 scores[...] 後，只留下 True 的位置。',
    },
    {
      id: 'iloc-neg',
      code: 'scores.iloc[-1]',
      kind: '負數位置',
      positions: [4],
      output: '84',
      note: '負數位置從尾端數：-1 是最後一列、-2 是倒數第二列。位置 4 的值是 84。',
    },
  ];

  const rowsElement = root.querySelector('[data-indexing-rows]');
  const opsElement = root.querySelector('[data-indexing-ops]');
  const codeElement = root.querySelector('[data-indexing-code]');
  const outputElement = root.querySelector('[data-indexing-output]');
  const noteElement = root.querySelector('[data-indexing-note]');

  let activeId = operations[0].id;

  data.forEach((item, position) => {
    if (!rowsElement) return;
    const row = document.createElement('tr');
    row.dataset.position = String(position);

    const positionCell = document.createElement('td');
    positionCell.className = 'cell-pos';
    positionCell.textContent = String(position);

    const indexCell = document.createElement('td');
    indexCell.className = 'cell-index';
    indexCell.textContent = item.index;

    const valueCell = document.createElement('td');
    valueCell.className = 'cell-val';
    valueCell.textContent = String(item.value);

    row.appendChild(positionCell);
    row.appendChild(indexCell);
    row.appendChild(valueCell);
    rowsElement.appendChild(row);
  });

  operations.forEach((operation) => {
    if (!opsElement) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'op-btn';
    button.dataset.op = operation.id;
    button.setAttribute('aria-pressed', 'false');

    const code = document.createElement('code');
    code.textContent = operation.code;
    const kind = document.createElement('small');
    kind.textContent = operation.kind;

    button.appendChild(code);
    button.appendChild(kind);
    button.addEventListener('click', () => {
      activeId = operation.id;
      selectOperation();
    });
    opsElement.appendChild(button);
  });

  function selectOperation() {
    const operation = operations.find((item) => item.id === activeId) || operations[0];

    if (opsElement) {
      Array.from(opsElement.querySelectorAll('[data-op]')).forEach((button) => {
        const active = button.dataset.op === operation.id;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    if (rowsElement) {
      Array.from(rowsElement.querySelectorAll('tr')).forEach((row) => {
        const active = operation.positions.includes(Number(row.dataset.position));
        row.classList.toggle('is-selected', active);
      });
    }

    if (codeElement) codeElement.textContent = operation.code;
    if (outputElement) outputElement.textContent = operation.output;
    if (noteElement) noteElement.textContent = operation.note;
  }

  selectOperation();
})();
