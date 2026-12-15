/* Unit 08 searchable cheat sheet. */
(() => {
  'use strict';

  const root = document.querySelector('[data-cheat]');
  if (!root) return;

  const input = root.querySelector('[data-cheat-search]');
  const clearButton = root.querySelector('[data-cheat-clear]');
  const countElement = root.querySelector('[data-cheat-count]');
  const emptyElement = root.querySelector('[data-cheat-empty]');
  const cards = Array.from(root.querySelectorAll('[data-cheat-card]'));
  const groups = Array.from(root.querySelectorAll('[data-cheat-group]'));

  if (!input) return;

  function isTypingTarget(target) {
    if (!target) return false;
    const tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  }

  function applyFilter() {
    const query = input.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const keywords = card.dataset.keywords || '';
      const haystack = (card.textContent + ' ' + keywords).toLowerCase();
      const matches = !query || haystack.includes(query);
      card.hidden = !matches;
      if (matches) visible += 1;
    });

    groups.forEach((group) => {
      const hasVisibleCard = Boolean(group.querySelector('[data-cheat-card]:not([hidden])'));
      group.hidden = !hasVisibleCard;
    });

    if (countElement) {
      countElement.textContent = query
        ? `顯示 ${visible} / ${cards.length} 張卡片`
        : `共 ${cards.length} 張卡片`;
    }
    if (emptyElement) emptyElement.hidden = visible !== 0;
    if (clearButton) clearButton.hidden = !query;
  }

  input.addEventListener('input', applyFilter);

  if (clearButton) {
    clearButton.addEventListener('click', () => {
      input.value = '';
      applyFilter();
      input.focus();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !isTypingTarget(event.target)) {
      event.preventDefault();
      input.focus();
      input.select();
      return;
    }
    if (event.key === 'Escape' && document.activeElement === input) {
      if (input.value) {
        input.value = '';
        applyFilter();
      } else {
        input.blur();
      }
    }
  });

  applyFilter();
})();
