/* Unit 06 interactive Series transformation workbench. */
(() => {
  'use strict';

  const root = document.querySelector('[data-modify]');
  if (!root) return;

  const original = [
    { index: 'Coco', value: 79 },
    { index: 'Anna', value: 88 },
    { index: 'Dan', value: 95 },
    { index: 'Ben', value: 92 },
  ];

  const operations = [
    {
      id: 'reindex',
      label: 'reindex',
      code: 'scores.reindex(["Dan", "Ben", "Eva"])',
      output: 'Dan    95.0\nBen    92.0\nEva     NaN\nName: 分數, dtype: float64',
      note: '依指定順序重排；Eva 不在原本索引，所以補 NaN。原本沒被點名的 Coco、Anna 不會出現在結果中，dtype 也變成 float64。',
    },
    {
      id: 'reindex-fill',
      label: 'reindex + fill 0',
      code: 'scores.reindex(["Dan", "Ben", "Eva"], fill_value=0)',
      output: 'Dan    95\nBen    92\nEva     0\nName: 分數, dtype: int64',
      note: '指定 fill_value=0，Eva 以 0 補上，dtype 維持 int64。記得：reindex 只保留你列出的標籤，其他標籤不會自動保留。',
    },
    {
      id: 'sort-values',
      label: 'sort_values()',
      code: 'scores.sort_values()',
      output: 'Coco    79\nAnna    88\nBen     92\nDan     95\nName: 分數, dtype: int64',
      note: '依值由小到大排序，索引標籤會跟著值移動。原本的 scores 不變，回傳的是新的 Series。',
    },
    {
      id: 'sort-values-desc',
      label: 'sort_values(desc)',
      code: 'scores.sort_values(ascending=False)',
      output: 'Dan     95\nBen     92\nAnna    88\nCoco    79\nName: 分數, dtype: int64',
      note: '加上 ascending=False 就變成由大到小。排序不會就地修改原本的 Series，除非你明確重新指派。',
    },
    {
      id: 'sort-index',
      label: 'sort_index()',
      code: 'scores.sort_index()',
      output: 'Anna    88\nBen     92\nCoco    79\nDan     95\nName: 分數, dtype: int64',
      note: '依索引標籤排序（這裡是字母順序），值會跟著標籤移動。原始索引是 Coco、Anna、Dan、Ben，排序後才變成 Anna、Ben、Coco、Dan。',
    },
    {
      id: 'drop',
      label: 'drop("Ben")',
      code: 'scores.drop("Ben")',
      output: 'Coco    79\nAnna    88\nDan     95\nName: 分數, dtype: int64',
      note: '刪除指定標籤的列，回傳新的 Series；原本的 scores 仍然有 Ben。',
    },
    {
      id: 'rename',
      label: 'rename(...)',
      code: 'scores.rename({"Coco": "Chloe"})',
      output: 'Chloe    79\nAnna     88\nDan      95\nBen      92\nName: 分數, dtype: int64',
      note: '用字典把索引標籤 Coco 改成 Chloe；值 79 不變，列的順序也不變。',
    },
  ];

  const rowsElement = root.querySelector('[data-modify-rows]');
  const methodsElement = root.querySelector('[data-modify-methods]');
  const codeElement = root.querySelector('#modify-code');
  const outputElement = root.querySelector('[data-modify-output]');
  const noteElement = root.querySelector('[data-modify-note]');

  let activeId = 'reindex';

  original.forEach((item) => {
    if (!rowsElement) return;
    const row = document.createElement('tr');
    const indexCell = document.createElement('td');
    indexCell.className = 'cell-index';
    indexCell.textContent = item.index;
    const valueCell = document.createElement('td');
    valueCell.className = 'cell-val';
    valueCell.textContent = String(item.value);
    row.appendChild(indexCell);
    row.appendChild(valueCell);
    rowsElement.appendChild(row);
  });

  operations.forEach((operation) => {
    if (!methodsElement) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'method-tab';
    button.dataset.modifyOp = operation.id;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = operation.label;
    button.addEventListener('click', () => {
      activeId = operation.id;
      showOperation();
    });
    methodsElement.appendChild(button);
  });

  function showOperation() {
    const operation = operations.find((item) => item.id === activeId) || operations[0];

    if (methodsElement) {
      Array.from(methodsElement.querySelectorAll('[data-modify-op]')).forEach((button) => {
        const active = button.dataset.modifyOp === operation.id;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    if (codeElement) window.SeriesLab.setCode(codeElement, operation.code);
    if (outputElement) outputElement.textContent = operation.output;
    if (noteElement) noteElement.textContent = operation.note;
  }

  showOperation();
})();
