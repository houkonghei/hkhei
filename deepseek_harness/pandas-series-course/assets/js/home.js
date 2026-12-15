/* Home-page mini lab: click a row or switch the view. */
(() => {
  'use strict';

  const lab = document.querySelector('[data-hero-lab]');
  if (!lab) return;

  const viewButtons = Array.from(lab.querySelectorAll('[data-view]'));
  const rows = Array.from(lab.querySelectorAll('.hero-row'));
  const readout = lab.querySelector('[data-hero-readout]');
  let currentView = 'label';
  let selectedRow = lab.querySelector('.hero-row.is-selected') || rows[0];

  const descriptions = {
    label: (row) => `${row.dataset.label} 是這一列的索引標籤；值為 ${row.dataset.value}，位置是 ${row.dataset.position}。用標籤找資料，比記住位置更不容易出錯。`,
    value: (row) => `這一列的值是 ${row.dataset.value}。Series 的值可以是數字、文字或布林值，但同一個 Series 通常使用同一種 dtype。`,
    position: (row) => `這一列的位置是 ${row.dataset.position}（從 0 開始）。位置只代表排列順序；之後用 .iloc 時，看的就是位置。`,
  };

  function updateReadout() {
    if (!readout) return;
    if (!selectedRow) {
      readout.textContent = '點一列，觀察同一個資料的三種身分。';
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

  setView('label');
})();
