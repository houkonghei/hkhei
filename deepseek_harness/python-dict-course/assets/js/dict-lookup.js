/* Unit 03 safe lookup lab. */
(() => {
  'use strict';

  const root = document.querySelector('[data-dict-lookup]');
  if (!root) return;

  const data = [
    { key: 'name', value: 'Alice' },
    { key: 'age', value: 20 },
    { key: 'city', value: 'Taipei' },
  ];

  const keys = [
    { key: 'name' },
    { key: 'age' },
    { key: 'city' },
    { key: 'email', missing: true },
    { key: 'Alice', missing: true, isValue: true },
  ];

  const methods = [
    { id: 'bracket', label: 'd[k]' },
    { id: 'get', label: 'd.get(k)' },
    { id: 'get-default', label: 'd.get(k, "N/A")' },
    { id: 'membership', label: 'k in d' },
  ];

  const rowsElement = root.querySelector('[data-dict-lookup-rows]');
  const keyGroup = root.querySelector('[data-dict-lookup-keys]');
  const methodGroup = root.querySelector('[data-dict-lookup-methods]');
  const resultBox = root.querySelector('[data-dict-lookup-result]');
  const codeElement = root.querySelector('[data-dict-lookup-code]');
  const outputElement = root.querySelector('[data-dict-lookup-output]');
  const noteElement = root.querySelector('[data-dict-lookup-note]');

  let activeKey = 'age';
  let activeMethod = 'bracket';

  function pyRepr(value) {
    if (typeof value === 'string') {
      return "'" + value.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
    }
    if (typeof value === 'boolean') return value ? 'True' : 'False';
    if (value === null) return 'None';
    return String(value);
  }

  function printValue(value) {
    if (typeof value === 'boolean') return value ? 'True' : 'False';
    if (value === null) return 'None';
    return String(value);
  }

  data.forEach((item, position) => {
    if (!rowsElement) return;
    const row = document.createElement('tr');
    row.dataset.key = item.key;

    const positionCell = document.createElement('td');
    positionCell.className = 'cell-pos';
    positionCell.textContent = String(position);

    const keyCell = document.createElement('td');
    keyCell.className = 'cell-key';
    keyCell.textContent = item.key;

    const valueCell = document.createElement('td');
    valueCell.className = 'cell-val';
    valueCell.textContent = pyRepr(item.value);

    row.appendChild(positionCell);
    row.appendChild(keyCell);
    row.appendChild(valueCell);
    rowsElement.appendChild(row);
  });

  keys.forEach((keyInfo) => {
    if (!keyGroup) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip-btn';
    button.dataset.dictKey = keyInfo.key;
    button.dataset.missing = String(Boolean(keyInfo.missing));
    button.setAttribute('aria-pressed', 'false');
    button.textContent = keyInfo.key;
    if (keyInfo.missing) {
      button.title = keyInfo.isValue ? 'Alice 是值，不是 key' : '這個 key 不存在';
    }
    button.addEventListener('click', () => {
      activeKey = keyInfo.key;
      render();
    });
    keyGroup.appendChild(button);
  });

  methods.forEach((method) => {
    if (!methodGroup) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'method-tab';
    button.dataset.dictMethod = method.id;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = method.label;
    button.addEventListener('click', () => {
      activeMethod = method.id;
      render();
    });
    methodGroup.appendChild(button);
  });

  function lookup(key) {
    return data.find((item) => item.key === key);
  }

  function render() {
    const keyInfo = keys.find((item) => item.key === activeKey) || keys[0];
    const method = methods.find((item) => item.id === activeMethod) || methods[0];
    const entry = lookup(activeKey);
    const exists = Boolean(entry);
    const keyLabel = JSON.stringify(activeKey);
    const defaultLabel = '"N/A"';

    if (keyGroup) {
      Array.from(keyGroup.querySelectorAll('[data-dict-key]')).forEach((button) => {
        const active = button.dataset.dictKey === activeKey;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    if (methodGroup) {
      Array.from(methodGroup.querySelectorAll('[data-dict-method]')).forEach((button) => {
        const active = button.dataset.dictMethod === activeMethod;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    if (rowsElement) {
      Array.from(rowsElement.querySelectorAll('tr')).forEach((row) => {
        row.classList.toggle('is-selected', row.dataset.key === activeKey);
      });
    }

    let code = '';
    let output = '';
    let note = '';
    let isError = false;

    if (activeMethod === 'bracket') {
      code = `student[${keyLabel}]`;
      if (exists) {
        output = pyRepr(entry.value);
        note = `key ${keyLabel} 存在，直接回傳對應的值。這種寫法很快，但如果 key 不存在，會拋出 KeyError。`;
      } else {
        output = `KeyError: ${pyRepr(activeKey)}`;
        isError = true;
        note = `字典中沒有 key ${keyLabel}，所以用 [] 取值會拋出 KeyError。若這個 key 可能不存在，改用 get() 會更安全。`;
      }
    } else if (activeMethod === 'get') {
      code = `print(student.get(${keyLabel}))`;
      if (exists) {
        output = printValue(entry.value);
        note = 'key 存在，get() 會回傳對應的值。第二個參數（預設值）只有在找不到 key 時才會用到。';
      } else {
        output = 'None';
        note = 'key 不存在時，get() 不會拋出錯誤，而是回傳 None。若需要區分「找不到」和「值真的就是 None」，可以搭配 in 或設定不同的預設值。';
      }
    } else if (activeMethod === 'get-default') {
      code = `print(student.get(${keyLabel}, ${defaultLabel}))`;
      if (exists) {
        output = printValue(entry.value);
        note = `key 存在，所以回傳原來的值 ${printValue(entry.value)}；預設值 "N/A" 不會被使用。`;
      } else {
        output = 'N/A';
        note = `key ${keyLabel} 不存在，所以回傳你提供的預設值 "N/A"。這就是 get() 最常用的安全取值方式。`;
      }
    } else {
      code = `print(${keyLabel} in student)`;
      output = exists ? 'True' : 'False';
      if (keyInfo.isValue) {
        note = 'in 只檢查 key，不會檢查 value。Alice 是字典裡的值，不是 key，所以結果是 False。';
      } else if (exists) {
        note = `key ${keyLabel} 存在，所以 in 的結果是 True。`;
      } else {
        note = `key ${keyLabel} 不存在，所以 in 的結果是 False。`;
      }
    }

    if (resultBox) resultBox.classList.toggle('is-error', isError);
    if (codeElement) window.DictLab.setCode(codeElement, code);
    if (outputElement) outputElement.textContent = output;
    if (noteElement) noteElement.textContent = note;
  }

  render();
})();
