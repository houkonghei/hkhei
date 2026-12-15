/* Unit 06 nested-dictionary explorer and dictionary-comprehension lab. */
(() => {
  'use strict';

  const nestedRoot = document.querySelector('[data-dict-nested]');
  if (nestedRoot) {
    const methods = [
      {
        id: 'name',
        label: '["name"]',
        code: 'student["name"]',
        output: "'Alice'",
        note: '最外層的 key 是 name，對應的值是字串 Alice。',
      },
      {
        id: 'email',
        label: '["contact"]["email"]',
        code: 'student["contact"]["email"]',
        output: "'alice@example.com'",
        note: '先取出 contact 這一層字典，再從它裡面取出 email。',
      },
      {
        id: 'skills',
        label: '["skills"][0]',
        code: 'student["skills"][0]',
        output: "'Python'",
        note: 'skills 的值是一個 list；取得 list 之後，再用 [0] 取出第一個元素。',
      },
      {
        id: 'missing',
        label: '["contact"]["address"]',
        code: 'student["contact"]["address"]',
        output: "KeyError: 'address'",
        note: 'contact 存在，但裡面的 address 不存在，所以第二層的 [] 會拋出 KeyError。',
        error: true,
      },
      {
        id: 'safe-get',
        label: 'get("address")',
        code: 'print(student.get("contact", {}).get("address"))',
        output: 'None',
        note: '先確保 contact 存在（不存在時用空字典代替），再用 get 取 address；找不到時回傳 None，不會報錯。',
      },
      {
        id: 'safe-default',
        label: 'get("address", "N/A")',
        code: 'print(student.get("contact", {}).get("address", "N/A"))',
        output: 'N/A',
        note: '最後一層的 get 提供 "N/A" 作預設值。這種寫法常用於讀取可能不完整的 API 或 JSON 資料。',
      },
    ];

    const methodGroup = nestedRoot.querySelector('[data-dict-nested-methods]');
    const resultBox = nestedRoot.querySelector('[data-dict-nested-result]');
    const codeElement = nestedRoot.querySelector('[data-dict-nested-code]');
    const outputElement = nestedRoot.querySelector('[data-dict-nested-output]');
    const noteElement = nestedRoot.querySelector('[data-dict-nested-note]');
    let activeId = 'email';

    methods.forEach((method) => {
      if (!methodGroup) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'method-tab';
      button.dataset.dictNestedMethod = method.id;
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

      if (methodGroup) {
        Array.from(methodGroup.querySelectorAll('[data-dict-nested-method]')).forEach((button) => {
          const active = button.dataset.dictNestedMethod === method.id;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-pressed', String(active));
        });
      }

      if (resultBox) resultBox.classList.toggle('is-error', Boolean(method.error));
      if (codeElement) window.DictLab.setCode(codeElement, method.code);
      if (outputElement) outputElement.textContent = method.output;
      if (noteElement) noteElement.textContent = method.note;
    }

    render();
  }

  const compRoot = document.querySelector('[data-dict-comp]');
  if (compRoot) {
    const operations = [
      {
        id: 'plus5',
        label: '加 5 分',
        code: '{name: score + 5 for name, score in scores.items()}',
        output: "{'Anna': 93, 'Ben': 97, 'Coco': 84, 'Dan': 100}",
        note: '先走訪 scores.items()，每一項拆成 name 和 score，再產生 name: score + 5 的鍵值對。',
      },
      {
        id: 'filter',
        label: '只留 ≥ 90',
        code: '{\n    name: score\n    for name, score in scores.items()\n    if score >= 90\n}',
        output: "{'Ben': 92, 'Dan': 95}",
        note: 'if 放在推導式最後，只有條件成立的分數才會放進新字典。原本的 scores 不變。',
      },
      {
        id: 'invert',
        label: '反轉成績',
        code: '{score: name for name, score in scores.items()}',
        output: "{88: 'Anna', 92: 'Ben', 79: 'Coco', 95: 'Dan'}",
        note: '把 score 放到 key 的位置、name 放到 value 的位置。若兩個 name 有相同分數，後面的會覆蓋前面的。',
      },
      {
        id: 'lengths',
        label: '名字長度',
        code: '{name: len(name) for name in scores}',
        output: "{'Anna': 4, 'Ben': 3, 'Coco': 4, 'Dan': 3}",
        note: '直接走訪字典會得到 key，所以只需要 name；len(name) 則變成對應的值。',
      },
    ];

    const opGroup = compRoot.querySelector('[data-dict-comp-ops]');
    const codeElement = compRoot.querySelector('#dict-comp-code');
    const outputElement = compRoot.querySelector('[data-dict-comp-output]');
    const noteElement = compRoot.querySelector('[data-dict-comp-note]');
    let activeId = 'plus5';

    operations.forEach((operation) => {
      if (!opGroup) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip-btn';
      button.dataset.dictCompOp = operation.id;
      button.setAttribute('aria-pressed', 'false');
      button.textContent = operation.label;
      button.addEventListener('click', () => {
        activeId = operation.id;
        render();
      });
      opGroup.appendChild(button);
    });

    function render() {
      const operation = operations.find((item) => item.id === activeId) || operations[0];

      if (opGroup) {
        Array.from(opGroup.querySelectorAll('[data-dict-comp-op]')).forEach((button) => {
          const active = button.dataset.dictCompOp === operation.id;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-pressed', String(active));
        });
      }

      if (codeElement) window.DictLab.setCode(codeElement, operation.code);
      if (outputElement) outputElement.textContent = operation.output;
      if (noteElement) noteElement.textContent = operation.note;
    }

    render();
  }
})();
