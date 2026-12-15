/* Home-page mini lab: compare vector, set and map. */
(() => {
  'use strict';

  const root = document.querySelector('[data-stl-hero]');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll('[data-stl-container]'));
  const rowsElement = root.querySelector('[data-stl-rows]');
  const typeElement = root.querySelector('[data-stl-type]');
  const badgeElement = root.querySelector('[data-stl-badge]');
  const readout = root.querySelector('[data-stl-readout]');
  const codeElement = root.querySelector('#hero-code');

  const demos = {
    vector: {
      type: 'vector<int>',
      badge: '保留順序與重複',
      rows: [
        { key: 'v[0]', value: '10' },
        { key: 'v[1]', value: '20' },
        { key: 'v[2]', value: '30' },
      ],
      readout: 'vector 用索引存取，會保留插入順序，也可以有重複元素。這份資料有 3 個元素，v[1] 是 20。',
      code: 'vector<int> v = {10, 20, 30};\ncout << v[1] << \'\\n\';   // 20',
    },
    set: {
      type: 'set<int>',
      badge: '自動排序、不重複',
      rows: [
        { key: '第 1 個', value: '10' },
        { key: '第 2 個', value: '20' },
        { key: '第 3 個', value: '30' },
      ],
      readout: 'set 會移除重複元素，並按 key 由小到大排序。原本的 20 重複了兩次，最後只剩 3 個元素。',
      code: 'set<int> s = {30, 10, 20, 10};\ncout << s.size() << \'\\n\';   // 3',
    },
    map: {
      type: 'map<string, int>',
      badge: '用 key 找 value',
      rows: [
        { key: 'Anna', value: '88' },
        { key: 'Ben', value: '92' },
        { key: 'Coco', value: '79' },
      ],
      readout: 'map 用 key 找 value，並按 key 排序。m["Anna"] 會得到 88。',
      code: 'map<string, int> m = {{"Anna", 88}, {"Ben", 92}, {"Coco", 79}};\ncout << m["Anna"] << \'\\n\';   // 88',
    },
  };

  let active = 'vector';

  function render() {
    const demo = demos[active];
    tabs.forEach((tab) => {
      const isActive = tab.dataset.stlContainer === active;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-pressed', String(isActive));
    });
    if (typeElement) typeElement.textContent = demo.type;
    if (badgeElement) badgeElement.textContent = demo.badge;
    if (readout) readout.textContent = demo.readout;

    if (rowsElement) {
      rowsElement.innerHTML = '';
      demo.rows.forEach((row) => {
        const rowElement = document.createElement('div');
        rowElement.className = 'stl-demo-row';
        const keyElement = document.createElement('span');
        keyElement.className = 'stl-demo-key';
        keyElement.textContent = row.key;
        const valueElement = document.createElement('span');
        valueElement.className = 'stl-demo-val';
        valueElement.textContent = row.value;
        rowElement.appendChild(keyElement);
        rowElement.appendChild(valueElement);
        rowsElement.appendChild(rowElement);
      });
    }

    if (codeElement) window.STLLab.setCode(codeElement, demo.code);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      active = tab.dataset.stlContainer;
      render();
    });
  });

  render();
})();
