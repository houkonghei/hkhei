/* Unit 05 iteration lab. */
(() => {
  'use strict';

  const root = document.querySelector('[data-dict-iterate]');
  if (!root) return;

  const data = [
    { key: 'Coco', value: 79 },
    { key: 'Anna', value: 88 },
    { key: 'Dan', value: 95 },
    { key: 'Ben', value: 92 },
  ];

  const methods = [
    {
      id: 'loop-keys',
      label: 'for k in scores',
      code: 'for name in scores:\n    print(name)',
      output: 'Coco\nAnna\nDan\nBen',
      note: '直接 for ... in dict 走訪的是鍵。迴圈變數 name 拿到的是 key，不是值；走訪順序是插入順序。',
      focus: 'key',
    },
    {
      id: 'keys-view',
      label: 'scores.keys()',
      code: 'print(scores.keys())',
      output: "dict_keys(['Coco', 'Anna', 'Dan', 'Ben'])",
      note: 'keys() 回傳的是 dict_keys 檢視（view），不是 list；它會反映字典之後的變更。想固定成 list，可以寫 list(scores.keys())。',
      focus: 'key',
    },
    {
      id: 'values-view',
      label: 'scores.values()',
      code: 'print(scores.values())',
      output: 'dict_values([79, 88, 95, 92])',
      note: 'values() 取得所有值，順序和插入順序一致。需要時可以用 sum(scores.values()) 計算總和。',
      focus: 'value',
    },
    {
      id: 'items-view',
      label: 'scores.items()',
      code: 'print(scores.items())',
      output: "dict_items([('Coco', 79), ('Anna', 88), ('Dan', 95), ('Ben', 92)])",
      note: 'items() 的每一項都是 (key, value) tuple；這是最常用來同時處理鍵和值的方式。',
      focus: 'both',
    },
    {
      id: 'items-loop',
      label: 'for k, v in items()',
      code: 'for name, score in scores.items():\n    print(name, score)',
      output: 'Coco 79\nAnna 88\nDan 95\nBen 92',
      note: 'scores.items() 產生 (key, value)，所以可以用 name, score 直接拆包。這樣不用再拿 key 去查一次值。',
      focus: 'both',
    },
    {
      id: 'sorted-keys',
      label: 'sorted(scores)',
      code: 'print(sorted(scores))',
      output: "['Anna', 'Ben', 'Coco', 'Dan']",
      note: 'sorted(scores) 只回傳排序後的 key list，不會改變原本的 scores，也不是字典。若要依 key 順序輸出，可搭配 sorted(scores.items())。',
      focus: 'none',
    },
    {
      id: 'sorted-values',
      label: 'sorted by value',
      code: 'print(sorted(\n    scores.items(),\n    key=lambda kv: kv[1],\n    reverse=True,\n))',
      output: "[('Dan', 95), ('Ben', 92), ('Anna', 88), ('Coco', 79)]",
      note: 'key=lambda kv: kv[1] 告訴 sorted 要用 tuple 的第二個元素（分數）排序；reverse=True 則由大到小。結果是一個 list。',
      focus: 'none',
    },
  ];

  const rowsElement = root.querySelector('[data-dict-iterate-rows]');
  const methodGroup = root.querySelector('[data-dict-iterate-methods]');
  const codeElement = root.querySelector('#dict-iterate-code');
  const outputElement = root.querySelector('[data-dict-iterate-output]');
  const noteElement = root.querySelector('[data-dict-iterate-note]');

  let activeId = 'loop-keys';

  data.forEach((item, position) => {
    if (!rowsElement) return;
    const row = document.createElement('tr');
    const positionCell = document.createElement('td');
    positionCell.className = 'cell-pos';
    positionCell.textContent = String(position);
    const keyCell = document.createElement('td');
    keyCell.className = 'cell-key';
    keyCell.textContent = item.key;
    const valueCell = document.createElement('td');
    valueCell.className = 'cell-val';
    valueCell.textContent = String(item.value);
    row.appendChild(positionCell);
    row.appendChild(keyCell);
    row.appendChild(valueCell);
    rowsElement.appendChild(row);
  });

  methods.forEach((method) => {
    if (!methodGroup) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'method-tab';
    button.dataset.dictIterateMethod = method.id;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = method.label;
    button.addEventListener('click', () => {
      activeId = method.id;
      render();
    });
    methodGroup.appendChild(button);
  });

  function render() {
    const method = methods.find((item) => item.id === activeId) || methods[0];
    root.dataset.focus = method.focus;

    if (methodGroup) {
      Array.from(methodGroup.querySelectorAll('[data-dict-iterate-method]')).forEach((button) => {
        const active = button.dataset.dictIterateMethod === method.id;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    if (codeElement) window.DictLab.setCode(codeElement, method.code);
    if (outputElement) outputElement.textContent = method.output;
    if (noteElement) noteElement.textContent = method.note;
  }

  render();
})();
