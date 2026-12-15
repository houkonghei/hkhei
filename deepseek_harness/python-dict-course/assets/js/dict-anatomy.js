/* Unit 01 interactive dictionary anatomy board. */
(() => {
  'use strict';

  const card = document.querySelector('[data-dict-anatomy]');
  if (!card) return;

  const buttons = Array.from(card.querySelectorAll('[data-part]'));
  const readout = card.querySelector('[data-dict-anatomy-readout]');

  const descriptions = {
    key: 'key（鍵）是查找資料的標籤：name、age、city。同一個字典中，key 不會重複；用 key 可以找到對應的值。',
    value: 'value（值）是 key 對應的資料：Alice、20、Taipei。值可以重複，也可以是任何型別，甚至另一個字典或串列。',
    position: '位置代表插入順序：name 是第 0 個、age 是第 1 個、city 是第 2 個。Python 3.7+ 會保留插入順序，但查表時用的是 key，不是位置。',
    lookup: '查表時，字典會用 key 直接找到值，不需要從第一列往下找。例如 student["age"] 會得到 20。',
  };

  function setPart(part) {
    card.dataset.active = part;
    buttons.forEach((button) => {
      const active = button.dataset.part === part;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (readout) readout.textContent = descriptions[part];
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      setPart(button.dataset.part);
      button.focus({ preventScroll: true });
    });
  });

  setPart('key');
})();
