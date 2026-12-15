/* Unit 02 interactive dictionary factory. */
(() => {
  'use strict';

  const root = document.querySelector('[data-dict-builder]');
  if (!root) return;

  const formatButtons = Array.from(root.querySelectorAll('[data-builder-format]'));
  const presetButtons = Array.from(root.querySelectorAll('[data-builder-preset]'));
  const pairsInput = root.querySelector('[data-dict-pairs]');
  const codeElement = root.querySelector('#dict-builder-code');
  const rowsElement = root.querySelector('[data-dict-builder-rows]');
  const countBadge = root.querySelector('[data-dict-builder-count]');
  const errorElement = root.querySelector('[data-dict-builder-error]');
  const duplicateNote = root.querySelector('[data-dict-builder-note]');

  const PRESETS = {
    student: 'name: Alice\nage: 20\ncity: Taipei',
    prices: 'apple: 12\nbanana: 8\norange: 15',
    duplicates: 'a: 1\nb: 2\na: 3',
  };

  let format = 'literal';

  function stripQuotes(text) {
    const trimmed = text.trim();
    if (trimmed.length >= 2) {
      const first = trimmed[0];
      const last = trimmed[trimmed.length - 1];
      if ((first === '"' && last === '"') || (first === "'" && last === "'")) {
        return trimmed.slice(1, -1);
      }
    }
    return trimmed;
  }

  function parseValue(raw) {
    const text = raw.trim();
    if (!text) {
      return { value: '', type: 'string', display: '' };
    }

    if (text.length >= 2) {
      const first = text[0];
      const last = text[text.length - 1];
      if ((first === '"' && last === '"') || (first === "'" && last === "'")) {
        const inner = text.slice(1, -1);
        return { value: inner, type: 'string', display: inner };
      }
    }

    const lower = text.toLowerCase();
    if (lower === 'true') return { value: true, type: 'bool', display: 'True' };
    if (lower === 'false') return { value: false, type: 'bool', display: 'False' };
    if (lower === 'none' || lower === 'null') return { value: null, type: 'none', display: 'None' };

    if (/^[+-]?\d+$/.test(text)) {
      const value = Number(text);
      return { value, type: 'int', display: String(value) };
    }

    if (/^[+-]?(?:\d+\.\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)) {
      const value = Number(text);
      return { value, type: 'float', display: text };
    }

    return { value: text, type: 'string', display: text };
  }

  function pythonLiteral(item) {
    if (item.type === 'string') return JSON.stringify(item.value);
    if (item.type === 'bool') return item.value ? 'True' : 'False';
    if (item.type === 'none') return 'None';
    if (item.type === 'int') return String(item.value);
    const number = Number(item.value);
    let literal = String(number);
    if (!/[.eE]/.test(literal)) literal += '.0';
    return literal;
  }

  function parsePairs(raw) {
    const lines = raw.split(/\r?\n/);
    const pairs = [];

    for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
      const original = lines[lineIndex];
      const line = original.trim();
      if (!line || line.startsWith('#')) continue;

      const colonIndex = line.indexOf(':');
      if (colonIndex === -1) {
        return { error: `第 ${lineIndex + 1} 行缺少冒號。每一行請寫成 key: value，例如 name: Alice。` };
      }

      const key = stripQuotes(line.slice(0, colonIndex));
      const rawValue = line.slice(colonIndex + 1).trim();
      if (!key) {
        return { error: `第 ${lineIndex + 1} 行的 key 是空的。` };
      }

      const parsed = parseValue(rawValue);
      pairs.push({ key, value: parsed.value, type: parsed.type });
    }

    if (!pairs.length) {
      return { error: '請至少輸入一組 key: value。' };
    }

    return { pairs };
  }

  function dedupe(pairs) {
    const map = new Map();
    const duplicates = [];
    pairs.forEach((pair) => {
      if (map.has(pair.key)) {
        duplicates.push(pair.key);
        map.set(pair.key, pair);
      } else {
        map.set(pair.key, pair);
      }
    });
    return { entries: Array.from(map.values()), duplicates: Array.from(new Set(duplicates)) };
  }

  function codeFor(pairs) {
    const lines = [];

    if (format === 'literal') {
      lines.push('data = {');
      pairs.forEach((pair) => {
        lines.push(`    ${JSON.stringify(pair.key)}: ${pythonLiteral(pair)},`);
      });
      lines.push('}');
      lines.push('data');
      return lines.join('\n');
    }

    if (format === 'dict') {
      lines.push('data = dict([');
      pairs.forEach((pair) => {
        lines.push(`    (${JSON.stringify(pair.key)}, ${pythonLiteral(pair)}),`);
      });
      lines.push('])');
      lines.push('data');
      return lines.join('\n');
    }

    lines.push('keys = [' + pairs.map((pair) => JSON.stringify(pair.key)).join(', ') + ']');
    lines.push('values = [' + pairs.map((pair) => pythonLiteral(pair)).join(', ') + ']');
    lines.push('data = dict(zip(keys, values))');
    lines.push('data');
    return lines.join('\n');
  }

  function renderError(message) {
    if (errorElement) {
      errorElement.hidden = false;
      errorElement.textContent = message;
    }
    if (duplicateNote) {
      duplicateNote.hidden = true;
      duplicateNote.textContent = '';
    }
    if (rowsElement) {
      rowsElement.innerHTML = '<tr class="empty-row"><td colspan="3">請先修正輸入</td></tr>';
    }
    if (countBadge) countBadge.textContent = '—';
    if (codeElement) window.DictLab.setCode(codeElement, '# 請先修正鍵值對的格式');
  }

  function render() {
    const parsed = parsePairs(pairsInput.value);
    if (parsed.error) {
      renderError(parsed.error);
      return;
    }

    if (errorElement) {
      errorElement.hidden = true;
      errorElement.textContent = '';
    }

    const { entries, duplicates } = dedupe(parsed.pairs);

    if (rowsElement) {
      rowsElement.innerHTML = '';
      entries.forEach((entry, position) => {
        const row = document.createElement('tr');
        const posCell = document.createElement('td');
        posCell.className = 'cell-pos';
        posCell.textContent = String(position);
        const keyCell = document.createElement('td');
        keyCell.className = 'cell-key';
        keyCell.textContent = entry.key;
        const valueCell = document.createElement('td');
        valueCell.className = 'cell-val';
        valueCell.textContent = entry.type === 'bool'
          ? (entry.value ? 'True' : 'False')
          : entry.type === 'none'
            ? 'None'
            : entry.type === 'float'
              ? (() => {
                  const number = Number(entry.value);
                  let display = String(number);
                  if (!/[.eE]/.test(display)) display += '.0';
                  return display;
                })()
              : String(entry.value);
        row.appendChild(posCell);
        row.appendChild(keyCell);
        row.appendChild(valueCell);
        rowsElement.appendChild(row);
      });
    }

    if (duplicateNote) {
      const hasDuplicates = duplicates.length > 0;
      duplicateNote.hidden = !hasDuplicates;
      duplicateNote.textContent = hasDuplicates
        ? `重複的 key：${duplicates.join('、')}。Python 會以最後一次出現的值為準，但 key 的位置會留在第一次出現的地方。`
        : '';
    }

    if (countBadge) countBadge.textContent = `${entries.length} 組`;
    if (codeElement) window.DictLab.setCode(codeElement, codeFor(parsed.pairs));
  }

  formatButtons.forEach((button) => {
    button.addEventListener('click', () => {
      format = button.dataset.builderFormat;
      formatButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      render();
    });
  });

  presetButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const preset = PRESETS[button.dataset.builderPreset];
      if (!preset) return;
      pairsInput.value = preset;
      render();
    });
  });

  pairsInput.addEventListener('input', render);

  render();
})();
