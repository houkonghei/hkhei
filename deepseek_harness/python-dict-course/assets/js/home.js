/* Home-page mini lab: click a row or switch between key, value and lookup views. */
(() => {
  'use strict';

  const lab = document.querySelector('[data-hero-lab]');
  if (!lab) return;

  const viewButtons = Array.from(lab.querySelectorAll('[data-view]'));
  const rows = Array.from(lab.querySelectorAll('.hero-row'));
  const readout = lab.querySelector('[data-hero-readout]');
  let currentView = 'key';
  let selectedRow = lab.querySelector('.hero-row.is-selected') || rows[0];

  const descriptions = {
    key: (row) => `${row.dataset.key} 是這個字典的鍵（key）。字典用鍵來查找，而不是用位置；同一個字典中的鍵不會重複。`,
    value: (row) => `值（value）是鍵 ${row.dataset.key} 對應到的資料：${row.dataset.displayValue}。值可以是字串、數字、串列，甚至是另一個字典。`,
    lookup: (row) => `用鍵查值：student[${JSON.stringify(row.dataset.key)}] 會得到 ${row.dataset.pythonValue}。這個查找不需要從第一列開始數。`,
  };

  function updateReadout() {
    if (!readout) return;
    if (!selectedRow) {
      readout.textContent = '點一列，觀察鍵、值與查表之間的關係。';
      return;
    }
    readout.textContent = descriptions[currentView](selectedRow);
  }

  function setView(view) {
    currentView = view;
    lab.dataset.view = view;
    viewButtons.forEach((button) => {
      const active = button.dataset.view === view;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    updateReadout();
  }

  viewButtons.forEach((button) => {
    button.addEventListener('click', () => {
      setView(button.dataset.view);
      button.focus({ preventScroll: true });
    });
  });

  rows.forEach((row) => {
    row.addEventListener('click', () => {
      rows.forEach((item) => {
        const selected = item === row;
        item.classList.toggle('is-selected', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      selectedRow = row;
      updateReadout();
    });
    row.setAttribute('aria-pressed', String(row === selectedRow));
  });

  setView('key');
})();
