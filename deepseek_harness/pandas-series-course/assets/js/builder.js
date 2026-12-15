/* Unit 02 interactive Series factory. */
(() => {
  'use strict';

  const root = document.querySelector('[data-builder]');
  if (!root) return;

  const modeButtons = Array.from(root.querySelectorAll('[data-builder-mode]'));
  const presetButtons = Array.from(root.querySelectorAll('[data-builder-preset]'));
  const valuesInput = root.querySelector('[data-builder-values]');
  const indexInput = root.querySelector('[data-builder-index]');
  const nameInput = root.querySelector('[data-builder-name]');
  const valuesLabel = root.querySelector('[data-builder-values-label]');
  const indexLabel = root.querySelector('[data-builder-index-label]');
  const codeElement = root.querySelector('#builder-code');
  const rowsElement = root.querySelector('[data-builder-rows]');
  const valueHead = root.querySelector('[data-builder-value-head]');
  const dtypeBadge = root.querySelector('[data-builder-dtype]');
  const lenBadge = root.querySelector('[data-builder-len]');
  const errorElement = root.querySelector('[data-builder-error]');
  const hintElement = root.querySelector('[data-builder-hint]');

  const NUMBER_RE = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
  const INT_RE = /^[+-]?\d+$/;

  const DEFAULTS = {
    list: {
      values: '88, 92, 79, 95',
      index: 'Anna, Ben, Coco, Dan',
      name: '期中成績',
    },
    dict: {
      values: '12, 8, 15',
      index: '蘋果, 香蕉, 橙',
      name: '存貨量',
    },
    scalar: {
      values: '1',
      index: 'Mon, Tue, Wed, Thu, Fri',
      name: '出席',
    },
  };

  const MODE_COPY = {
    list: {
      valuesLabel: '值（以逗號分隔）',
      indexLabel: '索引標籤（可留空）',
      indexPlaceholder: '例如 Anna, Ben, Coco',
      hint: '沒有填 index 時，pandas 會自動建立 0、1、2... 的 RangeIndex；有填 index 時，標籤數量要跟值的數量相同。',
    },
    dict: {
      valuesLabel: '值（以逗號分隔）',
      indexLabel: '鍵（以逗號分隔，會成為 index）',
      indexPlaceholder: '例如 Anna, Ben, Coco',
      hint: 'dict 的鍵會成為 index，值會依鍵的順序排列（Python 3.7+ 保留插入順序）。重複的鍵只會保留最後一次的值。',
    },
    scalar: {
      valuesLabel: '要重複的值',
      indexLabel: '索引標籤（必填，以逗號分隔）',
      indexPlaceholder: '例如 Mon, Tue, Wed',
      hint: '同一個值會重複填滿整個 index；index 一定要填，資料的長度由 index 決定。',
    },
  };

  const PRESETS = {
    grades: {
      mode: 'list',
      values: '88, 92, 79, 95',
      index: 'Anna, Ben, Coco, Dan',
      name: '期中成績',
    },
    stock: {
      mode: 'dict',
      values: '12, 8, 15',
      index: '蘋果, 香蕉, 橙',
      name: '存貨量',
    },
    attendance: {
      mode: 'scalar',
      values: '1',
      index: 'Mon, Tue, Wed, Thu, Fri',
      name: '出席',
    },
  };

  const modeDrafts = {
    list: { ...DEFAULTS.list },
    dict: { ...DEFAULTS.dict },
    scalar: { ...DEFAULTS.scalar },
  };

  let mode = 'list';

  function splitTokens(raw) {
    return String(raw)
      .split(/[,，\n]/)
      .map((token) => token.trim())
      .filter(Boolean);
  }

  function parseNumbers(raw) {
    const tokens = splitTokens(raw);
    if (!tokens.length) {
      return { error: '請至少輸入一個數值。' };
    }
    const items = [];
    for (const token of tokens) {
      if (!NUMBER_RE.test(token)) {
        return { error: `「${token}」不是可用的數字。請用逗號分隔數字，例如 88, 92, 79。` };
      }
      items.push({
        token,
        value: Number(token),
        isFloat: !INT_RE.test(token),
      });
    }
    return { items };
  }

  function pyString(value) {
    return JSON.stringify(String(value));
  }

  function pyNumber(item) {
    if (item.isFloat) {
      const number = Number(item.token);
      let literal = String(number);
      if (!/[.eE]/.test(literal)) literal += '.0';
      return literal;
    }
    let token = item.token.replace(/^\+/, '');
    let sign = '';
    if (token.startsWith('-')) {
      sign = '-';
      token = token.slice(1);
    }
    token = token.replace(/^0+(?=\d)/, '');
    return sign + (token || '0');
  }

  function displayNumber(item, dtype) {
    if (dtype === 'float64') {
      if (Number.isInteger(item.value)) return item.value.toFixed(1);
      return String(item.value);
    }
    return String(item.value);
  }

  function seriesCall(args) {
    const singleLine = 's = pd.Series(' + args.join(', ') + ')';
    if (singleLine.length <= 78) return singleLine;
    return 's = pd.Series(\n' + args.map((argument) => '    ' + argument + ',').join('\n') + '\n)';
  }

  function formatCode(args) {
    return 'import pandas as pd\n\n' + seriesCall(args) + '\ns';
  }

  function captureCurrent() {
    modeDrafts[mode] = {
      values: valuesInput.value,
      index: indexInput.value,
      name: nameInput.value,
    };
  }

  function writeDraft(draft) {
    valuesInput.value = draft.values;
    indexInput.value = draft.index;
    nameInput.value = draft.name;
  }

  function updateModeUI() {
    const copy = MODE_COPY[mode];
    modeButtons.forEach((button) => {
      const active = button.dataset.builderMode === mode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    valuesLabel.textContent = copy.valuesLabel;
    indexLabel.textContent = copy.indexLabel;
    indexInput.placeholder = copy.indexPlaceholder;
    if (hintElement) hintElement.textContent = copy.hint;
  }

  function clearPreview(message) {
    if (errorElement) {
      errorElement.hidden = !message;
      errorElement.textContent = message || '';
    }
    if (rowsElement) {
      rowsElement.innerHTML = '';
      const row = document.createElement('tr');
      const cell = document.createElement('td');
      cell.colSpan = 2;
      cell.textContent = '請先修正輸入';
      row.appendChild(cell);
      rowsElement.appendChild(row);
    }
    if (valueHead) valueHead.textContent = 'values';
    if (dtypeBadge) dtypeBadge.textContent = '—';
    if (lenBadge) lenBadge.textContent = '—';
    if (codeElement) {
      window.SeriesLab.setCode(codeElement, '# 請先輸入有效的數值與索引');
    }
  }

  function render() {
    const copy = MODE_COPY[mode];
    const numberResult = parseNumbers(valuesInput.value);
    if (numberResult.error) {
      clearPreview(numberResult.error);
      return;
    }

    const valueItems = numberResult.items;
    const dtype = valueItems.some((item) => item.isFloat) ? 'float64' : 'int64';
    let entries = [];
    let indexLabels = [];
    let code;

    if (mode === 'list') {
      const labels = splitTokens(indexInput.value);
      if (labels.length && labels.length !== valueItems.length) {
        clearPreview(`索引有 ${labels.length} 個標籤，但值有 ${valueItems.length} 個。兩者長度必須相同。`);
        return;
      }
      indexLabels = labels.length ? labels : valueItems.map((_, index) => String(index));
      entries = valueItems.map((item, index) => ({ index: indexLabels[index], item }));
      const args = ['[' + valueItems.map(pyNumber).join(', ') + ']'];
      if (labels.length) args.push('index=[' + labels.map(pyString).join(', ') + ']');
      if (nameInput.value.trim()) args.push('name=' + pyString(nameInput.value.trim()));
      code = formatCode(args);
    } else if (mode === 'dict') {
      const keys = splitTokens(indexInput.value);
      if (!keys.length) {
        clearPreview('dict 模式需要鍵。請在「鍵」欄位輸入名稱，並用逗號分隔。');
        return;
      }
      if (keys.length !== valueItems.length) {
        clearPreview(`鍵有 ${keys.length} 個，但值有 ${valueItems.length} 個。兩者數量必須相同。`);
        return;
      }

      const pairs = [];
      keys.forEach((key, index) => {
        const existing = pairs.find((pair) => pair.key === key);
        if (existing) {
          existing.item = valueItems[index];
        } else {
          pairs.push({ key, item: valueItems[index] });
        }
      });
      entries = pairs.map((pair) => ({ index: pair.key, item: pair.item }));
      const dictLiteral = '{' + pairs.map((pair) => pyString(pair.key) + ': ' + pyNumber(pair.item)).join(', ') + '}';
      const args = [dictLiteral];
      if (nameInput.value.trim()) args.push('name=' + pyString(nameInput.value.trim()));
      code = formatCode(args);
    } else {
      if (valueItems.length !== 1) {
        clearPreview('純量模式只能輸入一個值。');
        return;
      }
      const labels = splitTokens(indexInput.value);
      if (!labels.length) {
        clearPreview('純量模式需要 index。請在「索引標籤」欄位輸入至少一個標籤。');
        return;
      }
      indexLabels = labels;
      entries = labels.map((label) => ({ index: label, item: valueItems[0] }));
      const args = [pyNumber(valueItems[0]), 'index=[' + labels.map(pyString).join(', ') + ']'];
      if (nameInput.value.trim()) args.push('name=' + pyString(nameInput.value.trim()));
      code = formatCode(args);
    }

    if (errorElement) {
      errorElement.hidden = true;
      errorElement.textContent = '';
    }

    if (rowsElement) {
      rowsElement.innerHTML = '';
      entries.forEach((entry) => {
        const row = document.createElement('tr');
        const indexCell = document.createElement('td');
        indexCell.className = 'cell-index';
        indexCell.textContent = entry.index;
        const valueCell = document.createElement('td');
        valueCell.className = 'cell-val';
        valueCell.textContent = displayNumber(entry.item, dtype);
        row.appendChild(indexCell);
        row.appendChild(valueCell);
        rowsElement.appendChild(row);
      });
    }

    if (valueHead) valueHead.textContent = nameInput.value.trim() || 'values';
    if (dtypeBadge) dtypeBadge.textContent = dtype;
    if (lenBadge) lenBadge.textContent = `${entries.length} 筆`;
    if (codeElement) window.SeriesLab.setCode(codeElement, code);
  }

  modeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const nextMode = button.dataset.builderMode;
      if (nextMode === mode) return;
      captureCurrent();
      mode = nextMode;
      writeDraft(modeDrafts[mode]);
      updateModeUI();
      render();
    });
  });

  presetButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const preset = PRESETS[button.dataset.builderPreset];
      if (!preset) return;
      captureCurrent();
      mode = preset.mode;
      writeDraft({
        values: preset.values,
        index: preset.index,
        name: preset.name,
      });
      modeDrafts[mode] = {
        values: preset.values,
        index: preset.index,
        name: preset.name,
      };
      updateModeUI();
      render();
    });
  });

  [valuesInput, indexInput, nameInput].forEach((input) => {
    input.addEventListener('input', () => {
      captureCurrent();
      render();
    });
  });

  updateModeUI();
  render();
})();
