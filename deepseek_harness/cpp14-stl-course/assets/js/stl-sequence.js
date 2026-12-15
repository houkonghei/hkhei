/* Unit 02 live vector workbench. */
(() => {
  'use strict';

  const root = document.querySelector('[data-stl-vector]');
  if (!root) return;

  const initial = [10, 20, 30];
  let values = initial.slice();

  const actions = [
    {
      id: 'push-back',
      label: 'push_back(40)',
      can: () => true,
      run() {
        values.push(40);
        return {
          code: 'v.push_back(40);\ncout << v.size() << \'\\n\';',
          note: 'push_back 會在尾端新增一個元素。vector 可以動態變長，這也是它最常用的操作。',
        };
      },
    },
    {
      id: 'insert',
      label: 'insert(begin()+1, 15)',
      can: () => values.length >= 1,
      run() {
        values.splice(1, 0, 15);
        return {
          code: 'v.insert(v.begin() + 1, 15);\ncout << v.size() << \'\\n\';',
          note: 'insert 會在指定位置插入元素；原本後面的元素往後移動。這個操作通常比 push_back 慢。',
        };
      },
    },
    {
      id: 'pop-back',
      label: 'pop_back()',
      can: () => values.length >= 1,
      run() {
        values.pop();
        return {
          code: 'v.pop_back();\ncout << v.size() << \'\\n\';',
          note: 'pop_back 會移除最後一個元素，回傳值是 void，所以要先讀取需要的值再移除。',
        };
      },
    },
    {
      id: 'erase',
      label: 'erase(begin()+1)',
      can: () => values.length >= 2,
      run() {
        values.splice(1, 1);
        return {
          code: 'v.erase(v.begin() + 1);\ncout << v.size() << \'\\n\';',
          note: 'erase 會刪除指定位置的元素；後面的元素往前補。vector 中間的刪除通常較慢。',
        };
      },
    },
    {
      id: 'clear',
      label: 'clear()',
      can: () => true,
      run() {
        values = [];
        return {
          code: 'v.clear();\ncout << v.size() << \'\\n\';',
          note: 'clear 會移除所有元素，size 變成 0。容量（capacity）的細節屬於進階主題。',
        };
      },
    },
  ];

  const rowsElement = root.querySelector('[data-stl-vector-rows]');
  const metaElement = root.querySelector('[data-stl-vector-meta]');
  const actionsElement = root.querySelector('[data-stl-vector-actions]');
  const resetButton = root.querySelector('[data-stl-vector-reset]');
  const codeElement = root.querySelector('#stl-vector-code');
  const outputElement = root.querySelector('[data-stl-vector-output]');
  const noteElement = root.querySelector('[data-stl-vector-note]');

  function updateMeta() {
    if (!metaElement) return;
    if (!values.length) {
      metaElement.textContent = 'size = 0 ｜ empty() 為 true';
    } else {
      metaElement.textContent = `size = ${values.length} ｜ front = ${values[0]} ｜ back = ${values[values.length - 1]}`;
    }
  }

  function renderRows() {
    if (!rowsElement) return;
    rowsElement.innerHTML = '';
    if (!values.length) {
      rowsElement.innerHTML = '<tr class="empty-row"><td colspan="2">（空的 vector）</td></tr>';
      return;
    }
    values.forEach((value, index) => {
      const row = document.createElement('tr');
      const indexCell = document.createElement('td');
      indexCell.className = 'cell-index';
      indexCell.textContent = String(index);
      const valueCell = document.createElement('td');
      valueCell.className = 'cell-val';
      valueCell.textContent = String(value);
      row.appendChild(indexCell);
      row.appendChild(valueCell);
      rowsElement.appendChild(row);
    });
  }

  function updateButtons() {
    if (!actionsElement) return;
    Array.from(actionsElement.querySelectorAll('[data-stl-vector-action]')).forEach((button) => {
      const action = actions.find((item) => item.id === button.dataset.stlVectorAction);
      const allowed = action ? action.can() : true;
      button.disabled = !allowed;
      button.classList.toggle('is-disabled', !allowed);
    });
  }

  function showResult(result) {
    if (codeElement) window.STLLab.setCode(codeElement, result.code);
    if (outputElement) outputElement.textContent = String(values.length);
    if (noteElement) noteElement.textContent = result.note;
  }

  actions.forEach((action) => {
    if (!actionsElement) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'method-tab';
    button.dataset.stlVectorAction = action.id;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = action.label;
    button.addEventListener('click', () => {
      if (!action.can()) return;
      const result = action.run();
      Array.from(actionsElement.querySelectorAll('[data-stl-vector-action]')).forEach((item) => {
        item.classList.toggle('is-active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      renderRows();
      updateButtons();
      updateMeta();
      showResult(result);
    });
    actionsElement.appendChild(button);
  });

  function showInitial() {
    if (actionsElement) {
      Array.from(actionsElement.querySelectorAll('[data-stl-vector-action]')).forEach((button) => {
        button.classList.remove('is-active');
        button.setAttribute('aria-pressed', 'false');
      });
    }
    renderRows();
    updateButtons();
    updateMeta();
    showResult({
      code: 'vector<int> v = {10, 20, 30};\ncout << v.size() << \'\\n\';',
      note: '這是初始的 vector。按上面的按鈕操作，觀察元素、size、front 與 back 的變化；想重新開始時按「重設 vector」。',
    });
  }

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      values = initial.slice();
      showInitial();
    });
  }

  showInitial();
})();
