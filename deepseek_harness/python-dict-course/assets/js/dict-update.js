/* Unit 04 live dictionary update workbench. */
(() => {
  'use strict';

  const root = document.querySelector('[data-dict-update]');
  if (!root) return;

  const BASE_ENTRIES = [
    ['name', 'Alice'],
    ['age', 20],
    ['city', 'Taipei'],
  ];

  let state = new Map(BASE_ENTRIES);

  const actions = [
    {
      id: 'update-age',
      label: '更新 age',
      run() {
        state.set('age', 21);
        return {
          code: 'student["age"] = 21\nprint(student)',
          output: dictRepr(),
          note: '用 key 指派新值。age 原本就存在，所以只更新值，位置不變；如果 key 不存在，指派會新增在最後。',
        };
      },
    },
    {
      id: 'add-email',
      label: '新增 email',
      run() {
        state.set('email', 'alice@example.com');
        return {
          code: 'student["email"] = "alice@example.com"\nprint(student)',
          output: dictRepr(),
          note: '指派一個不存在的 key，會在最後新增一組鍵值對。',
        };
      },
    },
    {
      id: 'update-multi',
      label: 'update(...)',
      run() {
        state.set('city', 'Hong Kong');
        state.set('grade', 'A');
        return {
          code: 'student.update({\n    "city": "Hong Kong",\n    "grade": "A",\n})\nprint(student)',
          output: dictRepr(),
          note: 'update() 可以一次更新多個 key。city 已存在所以更新、位置不變；grade 是新的 key，會被加到最後。update() 本身回傳 None。',
        };
      },
    },
    {
      id: 'del-city',
      label: 'del city',
      run() {
        if (!state.has('city')) {
          return {
            code: 'del student["city"]\nprint(student)',
            output: "KeyError: 'city'",
            note: 'city 已經不在字典裡了，del 不存在的 key 會拋出 KeyError。',
            error: true,
          };
        }
        state.delete('city');
        return {
          code: 'del student["city"]\nprint(student)',
          output: dictRepr(),
          note: 'del 會直接刪除指定的 key 和它的值。若要「刪除並取得被刪掉的值」，可以使用 pop()。',
        };
      },
    },
    {
      id: 'pop-email',
      label: 'pop("email")',
      run() {
        const removed = state.get('email');
        state.delete('email');
        const resultText = removed === undefined ? 'N/A' : String(removed);
        return {
          code: 'removed = student.pop("email", "N/A")\nprint(removed)\nprint(student)',
          output: resultText + '\n' + dictRepr(),
          note: 'pop() 會移除指定的 key，並回傳它的值；如果 key 不存在，就回傳你給的預設值 "N/A"，不會報錯。',
        };
      },
    },
    {
      id: 'popitem',
      label: 'popitem()',
      run() {
        if (state.size === 0) {
          return {
            code: 'item = student.popitem()\nprint(item)\nprint(student)',
            output: "KeyError: 'popitem(): dictionary is empty'",
            note: '字典已經空了，popitem() 找不到可以移除的鍵值對，因此會拋出 KeyError。',
            error: true,
          };
        }
        const entries = Array.from(state.entries());
        const [lastKey, lastValue] = entries[entries.length - 1];
        state.delete(lastKey);
        const itemRepr = '(' + pyRepr(lastKey) + ', ' + pyRepr(lastValue) + ')';
        return {
          code: 'item = student.popitem()\nprint(item)\nprint(student)',
          output: itemRepr + '\n' + dictRepr(),
          note: 'popitem() 會移除並回傳「最後加入」的那一組鍵值對（Python 3.7+ 的順序）。',
        };
      },
    },
    {
      id: 'clear',
      label: 'clear()',
      run() {
        state.clear();
        return {
          code: 'student.clear()\nprint(student)',
          output: '{}',
          note: 'clear() 會清空整個字典，但字典物件仍然存在；之後仍然可以繼續新增 key。',
        };
      },
    },
  ];

  const rowsElement = root.querySelector('[data-dict-update-rows]');
  const actionsElement = root.querySelector('[data-dict-update-actions]');
  const resetButton = root.querySelector('[data-dict-update-reset]');
  const codeElement = root.querySelector('#dict-update-code');
  const outputElement = root.querySelector('[data-dict-update-output]');
  const outputCard = root.querySelector('[data-dict-update-output-card]');
  const noteElement = root.querySelector('[data-dict-update-note]');

  function pyRepr(value) {
    if (typeof value === 'string') {
      return "'" + value.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
    }
    if (typeof value === 'boolean') return value ? 'True' : 'False';
    if (value === null) return 'None';
    return String(value);
  }

  function dictRepr() {
    const parts = [];
    state.forEach((value, key) => {
      parts.push(pyRepr(key) + ': ' + pyRepr(value));
    });
    return '{' + parts.join(', ') + '}';
  }

  function renderRows() {
    if (!rowsElement) return;
    rowsElement.innerHTML = '';

    if (state.size === 0) {
      rowsElement.innerHTML = '<tr class="empty-row"><td colspan="3">（空字典）</td></tr>';
      return;
    }

    let position = 0;
    state.forEach((value, key) => {
      const row = document.createElement('tr');
      const posCell = document.createElement('td');
      posCell.className = 'cell-pos';
      posCell.textContent = String(position);
      const keyCell = document.createElement('td');
      keyCell.className = 'cell-key';
      keyCell.textContent = key;
      const valueCell = document.createElement('td');
      valueCell.className = 'cell-val';
      valueCell.textContent = pyRepr(value);
      row.appendChild(posCell);
      row.appendChild(keyCell);
      row.appendChild(valueCell);
      rowsElement.appendChild(row);
      position += 1;
    });
  }

  function setResult(result) {
    if (codeElement) window.DictLab.setCode(codeElement, result.code);
    if (outputElement) outputElement.textContent = result.output;
    if (noteElement) noteElement.textContent = result.note;
    if (outputCard) outputCard.classList.toggle('output-card--error', Boolean(result.error));
  }

  actions.forEach((action) => {
    if (!actionsElement) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'method-tab';
    button.dataset.dictUpdateAction = action.id;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = action.label;
    button.addEventListener('click', () => {
      const result = action.run();
      Array.from(actionsElement.querySelectorAll('[data-dict-update-action]')).forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderRows();
      setResult(result);
    });
    actionsElement.appendChild(button);
  });

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      state = new Map(BASE_ENTRIES);
      if (actionsElement) {
        Array.from(actionsElement.querySelectorAll('[data-dict-update-action]')).forEach((button) => {
          button.classList.remove('is-active');
          button.setAttribute('aria-pressed', 'false');
        });
      }
      renderRows();
      setResult({
        code: 'student = {\n    "name": "Alice",\n    "age": 20,\n    "city": "Taipei",\n}\nstudent',
        output: dictRepr(),
        note: '已還原成原始字典。接著試試看：更新 age、新增 email，或刪除 city。',
      });
    });
  }

  function showInitial() {
    renderRows();
    setResult({
      code: 'student = {\n    "name": "Alice",\n    "age": 20,\n    "city": "Taipei",\n}\nstudent',
      output: dictRepr(),
      note: '這是原始字典。按上面的按鈕操作，觀察字典如何直接改變；想重新開始時按「還原 student」。',
    });
  }

  showInitial();
})();
