/* Unit 01 interactive STL component toolbox. */
(() => {
  'use strict';

  const root = document.querySelector('[data-stl-overview]');
  if (!root) return;

  const components = [
    {
      id: 'containers',
      label: '容器',
      title: '容器 Containers',
      desc: '容器是用來存放與管理一群元素的物件。不同的容器在順序、是否能重複、查找速度和記憶體配置上各有取捨。',
      header: '<vector>、<set>、<map> 等',
      note: '容器負責存資料；選對容器，後面的程式會簡單很多。',
      code: '#include <vector>\n\nvector<int> v = {10, 20, 30};',
    },
    {
      id: 'iterators',
      label: '迭代器',
      title: '迭代器 Iterators',
      desc: '迭代器像一個可以移動的指標，讓我們依序走訪容器中的元素。它也是容器和演算法之間的橋樑。',
      header: '<iterator>',
      note: 'begin() 指向第一個元素，end() 指向最後一個元素的下一格。++it 讓迭代器往前一步。',
      code: 'auto it = v.begin();\ncout << *it << \'\\n\';   // 10',
    },
    {
      id: 'algorithms',
      label: '演算法',
      title: '演算法 Algorithms',
      desc: '演算法是現成的函式，通常接收一對迭代器，對範圍 [first, last) 內的元素做事，例如排序、尋找、計數。',
      header: '<algorithm>、<numeric>',
      note: '同一個演算法可以套用在不同的容器上，因為它只依賴迭代器。',
      code: 'sort(v.begin(), v.end());\nfind(v.begin(), v.end(), 20);',
    },
    {
      id: 'adaptors',
      label: '配接器',
      title: '配接器 Adaptors',
      desc: '配接器包裝在其他容器外面，提供特定的使用介面，例如 stack 的後進先出、queue 的先進先出。',
      header: '<stack>、<queue>、<priority_queue>',
      note: '配接器不一定提供迭代器；使用前先看它提供甚麼操作。',
      code: 'stack<int> st;\nst.push(10);\ncout << st.top() << \'\\n\';   // 10',
    },
    {
      id: 'function-objects',
      label: '函式物件 / λ',
      title: '函式物件與 Lambda',
      desc: '有些演算法可以接受自訂的比較規則或操作。函式物件和 lambda 就是用來描述這些規則的工具。',
      header: '<functional>',
      note: '例如用 lambda 告訴 sort 要由大到小排序。這是 C++11 起支援的寫法。',
      code: 'sort(v.begin(), v.end(), [](int a, int b) {\n    return a > b;\n});',
    },
  ];

  const tabsElement = root.querySelector('[data-stl-overview-tabs]');
  const titleElement = root.querySelector('[data-stl-overview-title]');
  const descElement = root.querySelector('[data-stl-overview-desc]');
  const headerElement = root.querySelector('[data-stl-overview-header]');
  const noteElement = root.querySelector('[data-stl-overview-note]');
  const codeElement = root.querySelector('#stl-overview-code');

  let activeId = 'containers';

  components.forEach((component) => {
    if (!tabsElement) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'method-tab';
    button.dataset.stlOverviewTab = component.id;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = component.label;
    button.addEventListener('click', () => {
      activeId = component.id;
      render();
    });
    tabsElement.appendChild(button);
  });

  function render() {
    const component = components.find((item) => item.id === activeId) || components[0];

    if (tabsElement) {
      Array.from(tabsElement.querySelectorAll('[data-stl-overview-tab]')).forEach((button) => {
        const active = button.dataset.stlOverviewTab === component.id;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    if (titleElement) titleElement.textContent = component.title;
    if (descElement) descElement.textContent = component.desc;
    if (headerElement) headerElement.textContent = component.header;
    if (noteElement) noteElement.textContent = component.note;
    if (codeElement) window.STLLab.setCode(codeElement, component.code);
  }

  render();
})();
