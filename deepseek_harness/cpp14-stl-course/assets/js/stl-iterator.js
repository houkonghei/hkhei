/* Unit 04 interactive iterator walker. */
(() => {
  'use strict';

  const root = document.querySelector('[data-stl-iterator]');
  if (!root) return;

  const data = [10, 20, 30, 40];
  let index = 0;

  const cellsElement = root.querySelector('[data-stl-iterator-cells]');
  const statusElement = root.querySelector('[data-stl-iterator-status]');
  const codeElement = root.querySelector('#stl-iterator-code');
  const outputElement = root.querySelector('[data-stl-iterator-output]');
  const resetButton = root.querySelector('[data-stl-iterator-reset]');
  const nextButton = root.querySelector('[data-stl-iterator-next]');

  function renderCells() {
    if (!cellsElement) return;
    cellsElement.innerHTML = '';

    data.forEach((value, position) => {
      const cell = document.createElement('div');
      cell.className = 'iterator-cell' + (position === index ? ' is-current' : '');

      const pointer = document.createElement('span');
      pointer.className = 'iterator-pointer';
      pointer.setAttribute('aria-hidden', 'true');
      pointer.textContent = 'it';

      const valueElement = document.createElement('span');
      valueElement.className = 'iterator-value';
      valueElement.textContent = String(value);

      const indexElement = document.createElement('span');
      indexElement.className = 'iterator-index';
      indexElement.textContent = `v[${position}]`;

      cell.appendChild(pointer);
      cell.appendChild(valueElement);
      cell.appendChild(indexElement);
      cellsElement.appendChild(cell);
    });

    const endCell = document.createElement('div');
    endCell.className = 'iterator-cell is-end' + (index === data.length ? ' is-current' : '');

    const endPointer = document.createElement('span');
    endPointer.className = 'iterator-pointer';
    endPointer.setAttribute('aria-hidden', 'true');
    endPointer.textContent = 'it';

    const endValue = document.createElement('span');
    endValue.className = 'iterator-value';
    endValue.textContent = 'end()';

    const endIndex = document.createElement('span');
    endIndex.className = 'iterator-index';
    endIndex.textContent = '最後的下一格';

    endCell.appendChild(endPointer);
    endCell.appendChild(endValue);
    endCell.appendChild(endIndex);
    cellsElement.appendChild(endCell);
  }

  function buildCode() {
    let code = 'auto it = v.begin();\n';
    for (let step = 0; step < index; step += 1) {
      code += '++it;\n';
    }

    if (index < data.length) {
      code += `cout << *it << '\\n';   // ${data[index]}`;
    } else {
      code += 'if (it == v.end()) {\n    cout << "end\\n";\n}';
    }
    return code;
  }

  function render() {
    renderCells();

    if (statusElement) {
      statusElement.textContent = index < data.length
        ? `it 指向 v[${index}]，*it 的值是 ${data[index]}。`
        : 'it == v.end()：已經走到最後一個元素的下一格，不能解參考。';
    }
    if (codeElement) window.STLLab.setCode(codeElement, buildCode());
    if (outputElement) outputElement.textContent = index < data.length ? String(data[index]) : 'end';
    if (nextButton) nextButton.disabled = index >= data.length;
  }

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      index = 0;
      render();
    });
  }

  if (nextButton) {
    nextButton.addEventListener('click', () => {
      if (index < data.length) {
        index += 1;
        render();
      }
    });
  }

  render();
})();
