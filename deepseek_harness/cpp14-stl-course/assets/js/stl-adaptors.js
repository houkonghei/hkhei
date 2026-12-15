/* Unit 06 stack/queue adaptor comparison. */
(() => {
  'use strict';

  const root = document.querySelector('[data-stl-adaptors]');
  if (!root) return;

  let stackItems = [];
  let queueItems = [];

  const actionsElement = root.querySelector('[data-stl-adaptor-actions]');
  const stackItemsElement = root.querySelector('[data-stl-stack-items]');
  const queueItemsElement = root.querySelector('[data-stl-queue-items]');
  const stackInfo = root.querySelector('[data-stl-stack-info]');
  const queueInfo = root.querySelector('[data-stl-queue-info]');
  const codeElement = root.querySelector('#stl-adaptor-code');
  const outputElement = root.querySelector('[data-stl-adaptor-output]');
  const noteElement = root.querySelector('[data-stl-adaptor-note]');

  function renderItems(container, items, mode) {
    if (!container) return;
    container.innerHTML = '';
    if (!items.length) {
      const empty = document.createElement('span');
      empty.className = 'adaptor-empty';
      empty.textContent = '（空的）';
      container.appendChild(empty);
      return;
    }
    items.forEach((value, index) => {
      const item = document.createElement('span');
      item.className = 'adaptor-item';
      if (mode === 'stack' && index === items.length - 1) item.classList.add('is-top');
      if (mode === 'queue' && index === 0) item.classList.add('is-front');
      item.textContent = String(value);
      container.appendChild(item);
    });
  }

  function updateInfo() {
    if (stackInfo) {
      stackInfo.textContent = stackItems.length
        ? `top = ${stackItems[stackItems.length - 1]} ｜ size = ${stackItems.length}`
        : '目前是空的';
    }
    if (queueInfo) {
      queueInfo.textContent = queueItems.length
        ? `front = ${queueItems[0]} ｜ back = ${queueItems[queueItems.length - 1]} ｜ size = ${queueItems.length}`
        : '目前是空的';
    }
  }

  function showResult(code, output, note) {
    if (codeElement) window.STLLab.setCode(codeElement, code);
    if (outputElement) outputElement.textContent = output;
    if (noteElement) noteElement.textContent = note;
  }

  function render() {
    renderItems(stackItemsElement, stackItems, 'stack');
    renderItems(queueItemsElement, queueItems, 'queue');
    updateInfo();
    const popButton = actionsElement ? actionsElement.querySelector('[data-stl-adaptor-pop]') : null;
    if (popButton) popButton.disabled = stackItems.length === 0;
  }

  function pushValue(value) {
    stackItems.push(value);
    queueItems.push(value);
    render();
    showResult(
      `st.push(${value});\nq.push(${value});\ncout << st.top() << ' ' << q.front() << '\\n';`,
      `${stackItems[stackItems.length - 1]} ${queueItems[0]}`,
      'push 會把元素放進兩邊。stack 的 top 是最後加入的；queue 的 front 是最早加入的。'
    );
  }

  function popBoth() {
    if (!stackItems.length) return;
    const stackOut = stackItems[stackItems.length - 1];
    const queueOut = queueItems[0];
    stackItems.pop();
    queueItems.shift();
    render();
    showResult(
      'cout << st.top() << \' \' << q.front() << \'\\n\';\nst.pop();\nq.pop();',
      `${stackOut} ${queueOut}`,
      '先讀取 top() 與 front()，再 pop()。stack 取出最後加入的元素；queue 取出最早加入的元素。'
    );
    if (!stackItems.length) {
      showResult(
        'cout << st.top() << \' \' << q.front() << \'\\n\';\nst.pop();\nq.pop();',
        `${stackOut} ${queueOut}`,
        '兩邊都空了。若要繼續，先按 push 再加入新的元素。'
      );
    }
  }

  function reset() {
    stackItems = [];
    queueItems = [];
    render();
    showResult(
      'stack<int> st;\nqueue<int> q;',
      '（空的）',
      '兩邊都已重設。先按 push 加入元素，再按 pop 觀察 stack 與 queue 取出的順序不同。'
    );
  }

  const pushValues = [10, 20, 30];
  pushValues.forEach((value) => {
    if (!actionsElement) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip-btn';
    button.dataset.stlAdaptorPush = String(value);
    button.textContent = `push(${value})`;
    button.addEventListener('click', () => pushValue(value));
    actionsElement.appendChild(button);
  });

  if (actionsElement) {
    const popButton = document.createElement('button');
    popButton.type = 'button';
    popButton.className = 'chip-btn';
    popButton.dataset.stlAdaptorPop = 'true';
    popButton.textContent = 'pop 兩邊各一次';
    popButton.addEventListener('click', popBoth);
    actionsElement.appendChild(popButton);

    const resetButton = document.createElement('button');
    resetButton.type = 'button';
    resetButton.className = 'chip-btn';
    resetButton.textContent = '重設';
    resetButton.addEventListener('click', reset);
    actionsElement.appendChild(resetButton);
  }

  render();
  showResult(
    'stack<int> st;\nqueue<int> q;',
    '（空的）',
    '先按 push 把元素放進兩邊，再按 pop 觀察 stack 與 queue 取出的順序不同。'
  );
})();
