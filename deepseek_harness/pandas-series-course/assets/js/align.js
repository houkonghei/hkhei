/* Unit 05 interactive index-alignment lab. */
(() => {
  'use strict';

  const root = document.querySelector('[data-align-lab]');
  if (!root) return;

  const left = {
    name: 'math',
    seriesName: '數學',
    data: [
      { index: 'Anna', value: 88 },
      { index: 'Ben', value: 92 },
      { index: 'Coco', value: 79 },
    ],
  };

  const right = {
    name: 'english',
    seriesName: '英文',
    data: [
      { index: 'Anna', value: 85 },
      { index: 'Coco', value: 90 },
      { index: 'Dan', value: 95 },
    ],
  };

  const OPERATIONS = {
    add: {
      symbol: '+',
      method: 'add',
      code: 'math + english',
      fillCode: 'math.add(english, fill_value=0)',
      apply: (a, b) => a + b,
    },
    sub: {
      symbol: '-',
      method: 'sub',
      code: 'math - english',
      fillCode: 'math.sub(english, fill_value=0)',
      apply: (a, b) => a - b,
    },
    mul: {
      symbol: '*',
      method: 'mul',
      code: 'math * english',
      fillCode: 'math.mul(english, fill_value=0)',
      apply: (a, b) => a * b,
    },
  };

  const OUTPUTS = {
    'add-false': 'Anna    173.0\nBen       NaN\nCoco    169.0\nDan       NaN\ndtype: float64',
    'add-true': 'Anna    173.0\nBen      92.0\nCoco    169.0\nDan      95.0\ndtype: float64',
    'sub-false': 'Anna     3.0\nBen      NaN\nCoco   -11.0\nDan      NaN\ndtype: float64',
    'sub-true': 'Anna     3.0\nBen     92.0\nCoco   -11.0\nDan    -95.0\ndtype: float64',
    'mul-false': 'Anna    7480.0\nBen        NaN\nCoco    7110.0\nDan        NaN\ndtype: float64',
    'mul-true': 'Anna    7480.0\nBen        0.0\nCoco    7110.0\nDan        0.0\ndtype: float64',
  };

  const opButtons = Array.from(root.querySelectorAll('[data-align-op]'));
  const fillInput = root.querySelector('[data-align-fill]');
  const leftBody = root.querySelector('[data-align-left-rows]');
  const rightBody = root.querySelector('[data-align-right-rows]');
  const resultBody = root.querySelector('[data-align-rows]');
  const codeElement = root.querySelector('#align-code');
  const outputElement = root.querySelector('[data-align-output]');
  const noteElement = root.querySelector('[data-align-note]');
  const resultCard = root.querySelector('[data-align-result]');

  let currentOp = 'add';
  let fillMissing = false;

  const leftMap = new Map(left.data.map((item) => [item.index, item.value]));
  const rightMap = new Map(right.data.map((item) => [item.index, item.value]));
  const unionLabels = left.data.map((item) => item.index).concat(
    right.data.filter((item) => !leftMap.has(item.index)).map((item) => item.index)
  );

  function renderInputTable(body, series) {
    if (!body) return;
    body.innerHTML = '';
    series.data.forEach((item) => {
      const row = document.createElement('tr');
      const indexCell = document.createElement('td');
      indexCell.className = 'cell-index';
      indexCell.textContent = item.index;
      const valueCell = document.createElement('td');
      valueCell.className = 'cell-val';
      valueCell.textContent = String(item.value);
      row.appendChild(indexCell);
      row.appendChild(valueCell);
      body.appendChild(row);
    });
  }

  function makeCell(text, className) {
    const cell = document.createElement('td');
    if (className) cell.className = className;
    cell.textContent = text;
    return cell;
  }

  function fillDisplay() {
    return fillMissing ? '0*' : '—';
  }

  function formatResult(value) {
    if (value === null) return 'NaN';
    if (Number.isInteger(value)) return value.toFixed(1);
    return String(value);
  }

  function updateNote(operation, label) {
    if (!noteElement) return;
    if (fillMissing) {
      if (currentOp === 'add') {
        noteElement.textContent = '開啟 fill_value=0 後，缺少的一邊以 0 代入：Ben 的 92 + 0 = 92.0，Dan 的 0 + 95 = 95.0。它在運算前也會把其中一邊的 NaN 以 0 代入；若同一個標籤兩邊都是 NaN，結果仍然是 NaN。';
      } else if (currentOp === 'sub') {
        noteElement.textContent = '開啟 fill_value=0 後：Ben 缺少 english，所以 92 - 0 = 92.0；Dan 缺少 math，所以 0 - 95 = -95.0。fill_value 也會補上其中一邊的 NaN；若兩邊都是 NaN，結果仍是 NaN。';
      } else {
        noteElement.textContent = '開啟 fill_value=0 後，Ben 與 Dan 都有一邊以 0 代入，所以乘積都是 0.0。fill_value 也會補上其中一邊的 NaN；若兩邊都是 NaN，結果仍是 NaN。';
      }
      return;
    }

    if (currentOp === 'add') {
      noteElement.textContent = 'Ben 只在 math 出現，Dan 只在 english 出現。對齊後，缺少的一邊是 NaN，所以運算結果也是 NaN。';
    } else if (currentOp === 'sub') {
      noteElement.textContent = 'Ben 與 Dan 都只有一邊有資料；缺少的那一邊是 NaN，所以結果是 NaN。';
    } else {
      noteElement.textContent = 'Ben 與 Dan 的其中一邊是 NaN；NaN 參與運算後，結果仍然是 NaN。';
    }

    if (label) {
      // Keep the function deterministic; label is intentionally unused.
    }
  }

  function renderResult() {
    const operation = OPERATIONS[currentOp];

    if (!resultBody) return;
    resultBody.innerHTML = '';

    unionLabels.forEach((label) => {
      const hasLeft = leftMap.has(label);
      const hasRight = rightMap.has(label);
      const leftValue = hasLeft ? leftMap.get(label) : null;
      const rightValue = hasRight ? rightMap.get(label) : null;

      let result = null;
      if (hasLeft && hasRight) {
        result = operation.apply(leftValue, rightValue);
      } else if (fillMissing && hasLeft) {
        result = operation.apply(leftValue, 0);
      } else if (fillMissing && hasRight) {
        result = operation.apply(0, rightValue);
      }

      const row = document.createElement('tr');
      if (hasLeft && hasRight) row.className = 'row-shared';
      else if (hasLeft) row.className = 'row-left-only';
      else row.className = 'row-right-only';

      row.appendChild(makeCell(label, 'cell-index'));

      if (hasLeft) {
        row.appendChild(makeCell(String(leftValue), 'cell-val'));
      } else {
        row.appendChild(makeCell(fillDisplay(), fillMissing ? 'cell-fill' : 'cell-missing'));
      }

      if (hasRight) {
        row.appendChild(makeCell(String(rightValue), 'cell-val'));
      } else {
        row.appendChild(makeCell(fillDisplay(), fillMissing ? 'cell-fill' : 'cell-missing'));
      }

      const resultText = formatResult(result);
      row.appendChild(makeCell(resultText, 'cell-result' + (result === null ? ' is-nan' : '')));
      resultBody.appendChild(row);
    });
  }

  function render() {
    const operation = OPERATIONS[currentOp];
    opButtons.forEach((button) => {
      const active = button.dataset.alignOp === currentOp;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (fillInput) fillInput.checked = fillMissing;
    if (resultCard) resultCard.dataset.fill = String(fillMissing);

    renderResult();

    if (codeElement) {
      window.SeriesLab.setCode(codeElement, fillMissing ? operation.fillCode : operation.code);
    }
    if (outputElement) {
      const key = `${currentOp}-${fillMissing ? 'true' : 'false'}`;
      outputElement.textContent = OUTPUTS[key];
    }
    updateNote(operation, '');
  }

  opButtons.forEach((button) => {
    button.addEventListener('click', () => {
      currentOp = button.dataset.alignOp;
      render();
    });
  });

  if (fillInput) {
    fillInput.addEventListener('change', () => {
      fillMissing = fillInput.checked;
      render();
    });
  }

  renderInputTable(leftBody, left);
  renderInputTable(rightBody, right);
  render();
})();
