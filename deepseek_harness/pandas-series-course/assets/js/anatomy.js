/* Unit 01 interactive anatomy board. */
(() => {
  'use strict';

  const card = document.querySelector('[data-anatomy]');
  if (!card) return;

  const buttons = Array.from(card.querySelectorAll('[data-part]'));
  const pills = Array.from(card.querySelectorAll('[data-anatomy-pill]'));
  const readout = card.querySelector('[data-anatomy-readout]');

  const descriptions = {
    index: 'index（索引）是每一列的標籤。這裡是 Anna、Ben、Coco、Dan；我們可以用名字找到對應的值，而不是只能靠位置。',
    values: 'values（值）是真正儲存的資料：88、92、79、95。同一個 Series 通常使用同一種 dtype，這裡都是整數。',
    position: '位置從 0 開始，代表排列順序。位置 1 是 Ben，位置 3 是 Dan；之後用 .iloc 時，看的就是這種位置。',
    name: 'name 是整個 Series 的名稱，這裡是「期中成績」。把它變成 DataFrame 時，這個名稱會成為欄位標題。',
    dtype: 'dtype 是資料型別。88、92、79、95 都是整數，所以這個 Series 的 dtype 是 int64。',
  };

  function setPart(part) {
    card.dataset.active = part;
    buttons.forEach((button) => {
      const active = button.dataset.part === part;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    pills.forEach((pill) => {
      const active = pill.dataset.anatomyPill === part;
      pill.classList.toggle('is-focus', active);
    });
    if (readout) readout.textContent = descriptions[part];
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      setPart(button.dataset.part);
      button.focus({ preventScroll: true });
    });
  });

  setPart('index');
})();
