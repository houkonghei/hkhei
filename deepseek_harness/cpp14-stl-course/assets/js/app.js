/* =========================================================
   STL Lab — shared interactions
   Navigation, progress, C++ syntax highlighting, copy, quizzes,
   code challenges, sidebar behaviour and small utilities.
   ========================================================= */

(() => {
  'use strict';

  const STORAGE_KEY = 'cpp14-stl-lab-progress-v1';
  const DRAFT_PREFIX = 'cpp14-stl-lab-draft-';

  const COURSE = [
    { id: 'home', href: 'index.html', kicker: '首頁', title: '學習地圖', group: 'start' },
    { id: '01', href: '01-what-is-stl.html', kicker: '單元 01', title: '認識 STL', group: 'core' },
    { id: '02', href: '02-sequence-containers.html', kicker: '單元 02', title: '序列容器', group: 'core' },
    { id: '03', href: '03-associative-containers.html', kicker: '單元 03', title: '關聯容器', group: 'core' },
    { id: '04', href: '04-iterators.html', kicker: '單元 04', title: '迭代器與範圍 for', group: 'core' },
    { id: '05', href: '05-algorithms.html', kicker: '單元 05', title: '演算法', group: 'core' },
    { id: '06', href: '06-adaptors-utilities.html', kicker: '單元 06', title: '配接器與工具', group: 'core' },
    { id: '07', href: '07-quiz.html', kicker: '單元 07', title: '測驗與挑戰', group: 'practice' },
    { id: '08', href: '08-cheatsheet.html', kicker: '單元 08', title: '速查表', group: 'practice' },
  ];

  const UNIT_IDS = COURSE.filter((item) => item.id !== 'home').map((item) => item.id);
  const TOTAL = UNIT_IDS.length;
  const GROUP_LABELS = {
    start: '開始',
    core: '核心單元',
    practice: '練習與工具',
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  let completed = readCompleted();
  let toastTimer = null;

  /* ---------- Progress state ---------- */

  function readCompleted() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.completed)) return [];
      return Array.from(new Set(parsed.completed.filter((id) => UNIT_IDS.includes(id))));
    } catch (error) {
      return [];
    }
  }

  function saveCompleted() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ completed }));
    } catch (error) {
      // localStorage can be unavailable in private windows or unusual file:// setups.
    }
  }

  function isComplete(id) {
    return completed.includes(id);
  }

  function markComplete(id) {
    if (!UNIT_IDS.includes(id) || isComplete(id)) return false;
    completed = completed.concat(id);
    saveCompleted();
    renderProgress();
    showToast('已記錄學習進度');
    return true;
  }

  function renderProgress() {
    renderSidebar();

    const count = completed.length;
    const percent = TOTAL ? Math.round((count / TOTAL) * 100) : 0;

    $$('[data-progress-count]').forEach((element) => {
      element.textContent = String(count);
    });
    $$('[data-progress-total]').forEach((element) => {
      element.textContent = String(TOTAL);
    });
    $$('[data-progress-bar]').forEach((element) => {
      element.style.width = `${percent}%`;
    });
    $$('[data-progress-track]').forEach((element) => {
      element.setAttribute('aria-valuemin', '0');
      element.setAttribute('aria-valuemax', String(TOTAL));
      element.setAttribute('aria-valuenow', String(count));
    });

    $$('.unit-card[data-unit-id]').forEach((card) => {
      const done = isComplete(card.dataset.unitId);
      card.classList.toggle('is-complete', done);
      const status = $('.unit-status', card);
      if (status) {
        status.textContent = done ? '已完成 ✓' : (status.dataset.default || '開始學習');
      }
    });

    $$('[data-complete]').forEach((button) => {
      if (!button.dataset.label) {
        button.dataset.label = button.textContent.trim();
      }
      const done = isComplete(button.dataset.complete);
      button.disabled = done;
      button.classList.toggle('is-complete', done);
      button.textContent = done ? '✓ 已完成本單元' : button.dataset.label;
    });

    const firstIncomplete = UNIT_IDS.find((id) => !isComplete(id));
    const continueLink = document.getElementById('continue-link');
    if (continueLink) {
      const label = $('[data-continue-label]', continueLink) || continueLink;
      if (firstIncomplete) {
        const unit = COURSE.find((item) => item.id === firstIncomplete);
        continueLink.setAttribute('href', unit.href);
        label.textContent = count === 0 ? '開始第一課' : `繼續：單元 ${firstIncomplete}`;
      } else {
        continueLink.setAttribute('href', '07-quiz.html');
        label.textContent = '全部完成，重溫測驗';
      }
    }

    $$('[data-progress-message]').forEach((element) => {
      if (count === 0) {
        element.textContent = '從第一課開始；完成單元後，進度會自動保存在這台裝置。';
      } else if (!firstIncomplete) {
        element.textContent = '太棒了，8 個單元全部完成！可以隨時回來重溫或挑戰測驗。';
      } else {
        const next = COURSE.find((item) => item.id === firstIncomplete);
        element.textContent = `已完成 ${count} / ${TOTAL} 個單元，下一步是「${next.title}」。`;
      }
    });
  }

  /* ---------- Sidebar ---------- */

  function renderSidebar() {
    const root = document.getElementById('sidebar-nav');
    if (!root) return;

    const currentPage = document.body.dataset.page || '';
    const count = completed.length;
    const percent = TOTAL ? Math.round((count / TOTAL) * 100) : 0;
    const groupIds = ['start', 'core', 'practice'];
    let html = '';

    html += '<div class="sidebar-head">';
    html += '<p class="side-kicker">你的學習路線</p>';
    html += '<button type="button" class="sidebar-close" data-sidebar-close aria-label="關閉課程目錄">關閉</button>';
    html += '</div>';

    html += '<div class="side-progress">';
    html += '<div class="side-progress-row"><span>學習進度</span><strong><span data-progress-count>' + count + '</span> / <span data-progress-total>' + TOTAL + '</span></strong></div>';
    html += '<div class="progress-track" data-progress-track role="progressbar" aria-label="學習進度" aria-valuemin="0" aria-valuemax="' + TOTAL + '" aria-valuenow="' + count + '"><span class="progress-fill" data-progress-bar style="width:' + percent + '%"></span></div>';
    html += '</div>';

    html += '<nav class="side-nav" aria-label="課程單元">';
    groupIds.forEach((groupId) => {
      const items = COURSE.filter((item) => item.group === groupId);
      if (!items.length) return;

      html += '<div class="side-group">';
      html += '<p class="side-group-label">' + (GROUP_LABELS[groupId] || groupId) + '</p>';

      items.forEach((item) => {
        const active = currentPage === item.id;
        const done = item.id !== 'home' && isComplete(item.id);
        const classes = ['side-link'];
        if (active) classes.push('is-active');
        if (done) classes.push('is-complete');

        let check = '<span class="nav-check" aria-hidden="true">' + (done ? '✓' : '') + '</span>';
        if (item.id === 'home') {
          check = '<span class="nav-check nav-check--home" aria-hidden="true">⌂</span>';
        }

        html += '<a class="' + classes.join(' ') + '" href="' + item.href + '"' + (active ? ' aria-current="page"' : '') + '>';
        html += check;
        html += '<span class="side-link-text"><span class="side-link-kicker">' + item.kicker + '</span><span class="side-link-title">' + item.title + '</span></span>';
        if (done) html += '<span class="visually-hidden">（已完成）</span>';
        html += '</a>';
      });

      html += '</div>';
    });
    html += '</nav>';
    html += '<p class="sidebar-tip">先想清楚要解決甚麼問題，再選容器；答錯時，回頭看一次解釋。</p>';

    root.innerHTML = html;
  }

  function setSidebarOpen(open) {
    const body = document.body;
    const toggle = $('.nav-toggle');
    const backdrop = $('.sidebar-backdrop');

    body.classList.toggle('nav-open', open);
    if (toggle) toggle.setAttribute('aria-expanded', String(open));
    if (backdrop) backdrop.hidden = !open;

    if (open) {
      window.setTimeout(() => {
        const closeButton = $('.sidebar-close');
        if (closeButton) closeButton.focus({ preventScroll: true });
      }, 30);
    } else if (toggle) {
      toggle.focus({ preventScroll: true });
    }
  }

  function initSidebar() {
    const toggle = $('.nav-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
      setSidebarOpen(!document.body.classList.contains('nav-open'));
    });

    document.addEventListener('click', (event) => {
      if (event.target.closest('[data-sidebar-close]')) {
        setSidebarOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
        setSidebarOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1100 && document.body.classList.contains('nav-open')) {
        setSidebarOpen(false);
      }
    });
  }

  /* ---------- Toast ---------- */

  function showToast(message) {
    let toast = $('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  /* ---------- C++ syntax highlighting ---------- */

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      switch (character) {
        case '&': return '&amp;';
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '"': return '&quot;';
        case "'": return '&#39;';
        default: return character;
      }
    });
  }

  function highlightCpp(source) {
    const text = String(source);
    const pattern = /(\/\*[\s\S]*?\*\/|\/\/.*$)|("(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*')|(\b(?:0[xX][0-9a-fA-F]+|\d+(?:\.\d+)?)\b)|(^\s*#\s*(?:include|define|ifndef|ifdef|endif|pragma|if|else|elif|undef)\b[^\n]*)|(\b(?:using|namespace|return|if|else|for|while|do|switch|case|default|break|continue|class|struct|public|private|protected|template|typename|const|static|void|int|double|float|char|bool|long|short|unsigned|signed|auto|nullptr|true|false|new|delete|sizeof|try|catch|throw|operator|this|virtual|override|friend)\b)|(\b(?:std|vector|deque|list|array|set|multiset|map|multimap|unordered_map|unordered_set|stack|queue|priority_queue|pair|make_pair|string|sort|find|count|accumulate|reverse|min_element|max_element|begin|end|size|empty|push_back|pop_back|push_front|pop_front|insert|erase|clear|front|back|push|pop|top|first|second|cout|cin|endl|greater|boolalpha|make_unique|shared_ptr|unique_ptr|weak_ptr)\b)/gm;
    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = pattern.exec(text)) !== null) {
      result += escapeHTML(text.slice(lastIndex, match.index));
      const token = match[0];
      if (match[1]) {
        result += '<span class="tok-comment">' + escapeHTML(token) + '</span>';
      } else if (match[2]) {
        result += '<span class="tok-string">' + escapeHTML(token) + '</span>';
      } else if (match[3]) {
        result += '<span class="tok-number">' + escapeHTML(token) + '</span>';
      } else if (match[4]) {
        result += '<span class="tok-keyword">' + escapeHTML(token) + '</span>';
      } else if (match[5]) {
        result += '<span class="tok-keyword">' + escapeHTML(token) + '</span>';
      } else if (match[6]) {
        result += '<span class="tok-builtin">' + escapeHTML(token) + '</span>';
      } else {
        result += escapeHTML(token);
      }
      lastIndex = pattern.lastIndex;
    }

    result += escapeHTML(text.slice(lastIndex));
    return result;
  }

  function setCode(target, source) {
    const element = typeof target === 'string' ? document.getElementById(target) : target;
    if (!element) return;
    element.innerHTML = highlightCpp(source);
  }

  function highlightAllCode() {
    $$('pre code.language-cpp').forEach((element) => {
      if (element.dataset.highlighted === 'true') return;
      const source = element.textContent;
      element.innerHTML = highlightCpp(source);
      element.dataset.highlighted = 'true';
    });
  }

  /* ---------- Copy buttons ---------- */

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-1000px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    let success = false;
    try {
      success = document.execCommand('copy');
    } catch (error) {
      success = false;
    }
    textarea.remove();
    return success;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        // Fall through to the older copy path.
      }
    }
    return fallbackCopy(text);
  }

  function initCopyButtons() {
    document.addEventListener('click', async (event) => {
      const button = event.target.closest('[data-copy]');
      if (!button) return;

      const codeElement = document.getElementById(button.dataset.copy);
      if (!codeElement) return;

      const text = codeElement.textContent;
      if (!text) return;

      const success = await copyText(text);
      if (!button.dataset.label) button.dataset.label = button.textContent.trim();
      button.textContent = success ? '已複製 ✓' : '複製失敗';
      button.classList.toggle('is-copied', success);
      window.clearTimeout(button._copyTimer);
      button._copyTimer = window.setTimeout(() => {
        button.textContent = button.dataset.label;
        button.classList.remove('is-copied');
      }, 1600);
    });
  }

  /* ---------- Quizzes ---------- */

  function initQuizzes() {
    $$('.quiz').forEach((quiz) => {
      const questions = $$('.quiz-question', quiz);
      if (!questions.length) return;

      const quizId = quiz.dataset.quizId || '';
      const footer = $('.quiz-footer', quiz);
      const scoreElement = $('.quiz-score', quiz);
      const resetButton = $('.quiz-reset', quiz);
      const total = questions.length;
      let answeredCount = 0;
      let score = 0;

      const updateSummary = () => {
        if (!footer) return;
        if (answeredCount === 0) {
          footer.hidden = true;
          return;
        }
        footer.hidden = false;
        if (scoreElement) {
          if (answeredCount === total) {
            scoreElement.textContent = `完成！第一次作答答對 ${score} / ${total} 題`;
          } else {
            scoreElement.textContent = `已答 ${answeredCount} / ${total} 題，第一次作答答對 ${score} 題`;
          }
        }
      };

      questions.forEach((question) => {
        const options = $$('.quiz-option', question);
        const feedback = $('.quiz-feedback', question);
        const result = $('.quiz-result', question);

        options.forEach((option, optionIndex) => {
          option.addEventListener('click', () => {
            if (question.dataset.answered === '1') return;

            question.dataset.answered = '1';
            const correctIndex = options.findIndex((item) => item.dataset.correct === 'true');
            const isCorrect = option.dataset.correct === 'true';

            options.forEach((item) => {
              item.disabled = true;
              item.setAttribute('aria-disabled', 'true');
            });

            if (isCorrect) {
              option.classList.add('is-correct');
              score += 1;
            } else {
              option.classList.add('is-wrong');
              if (correctIndex >= 0) options[correctIndex].classList.add('is-correct');
            }

            answeredCount += 1;

            if (feedback) {
              feedback.hidden = false;
              feedback.classList.toggle('is-correct', isCorrect);
              feedback.classList.toggle('is-wrong', !isCorrect);
              feedback.setAttribute('tabindex', '-1');
              if (result) {
                const letter = correctIndex >= 0 ? String.fromCharCode(65 + correctIndex) : '';
                result.textContent = isCorrect ? '答對了！' : `答錯了，正確答案是 ${letter}。`;
              }
              feedback.focus({ preventScroll: true });
            }

            updateSummary();

            if (quizId === 'final' && answeredCount === total) {
              markComplete('07');
            }
          });
        });
      });

      if (resetButton) {
        resetButton.addEventListener('click', () => {
          answeredCount = 0;
          score = 0;

          questions.forEach((question) => {
            delete question.dataset.answered;
            const feedback = $('.quiz-feedback', question);
            if (feedback) {
              feedback.hidden = true;
              feedback.classList.remove('is-correct', 'is-wrong');
            }
            const result = $('.quiz-result', question);
            if (result) result.textContent = '';
            $$('.quiz-option', question).forEach((option) => {
              option.disabled = false;
              option.classList.remove('is-correct', 'is-wrong');
              option.removeAttribute('aria-disabled');
            });
          });

          if (footer) footer.hidden = true;
          if (scoreElement) scoreElement.textContent = '';
          const firstOption = $('.quiz-option', questions[0]);
          if (firstOption) firstOption.focus({ preventScroll: true });
        });
      }
    });
  }

  /* ---------- Code challenges ---------- */

  function initChallenges() {
    $$('.challenge').forEach((card) => {
      const id = card.dataset.challenge;
      if (!id) return;

      const textarea = $('.challenge-input', card);
      const toggleButton = $('.challenge-toggle', card);
      const solution = $('.challenge-solution', card);
      const savedIndicator = $('.challenge-saved', card);
      const draftKey = DRAFT_PREFIX + id;
      let saveTimer = null;
      let indicatorTimer = null;

      if (textarea) {
        try {
          const draft = window.localStorage.getItem(draftKey);
          if (draft) textarea.value = draft;
        } catch (error) {
          // Drafts are an enhancement, not a requirement.
        }

        textarea.addEventListener('input', () => {
          window.clearTimeout(saveTimer);
          saveTimer = window.setTimeout(() => {
            try {
              if (textarea.value) {
                window.localStorage.setItem(draftKey, textarea.value);
              } else {
                window.localStorage.removeItem(draftKey);
              }
              if (savedIndicator) {
                savedIndicator.textContent = '草稿已儲存';
                savedIndicator.classList.add('is-visible');
                window.clearTimeout(indicatorTimer);
                indicatorTimer = window.setTimeout(() => {
                  savedIndicator.classList.remove('is-visible');
                }, 1800);
              }
            } catch (error) {
              // Ignore storage failures.
            }
          }, 450);
        });
      }

      if (toggleButton && solution) {
        toggleButton.setAttribute('aria-expanded', 'false');
        toggleButton.addEventListener('click', () => {
          const willShow = solution.hidden;
          solution.hidden = !willShow;
          toggleButton.setAttribute('aria-expanded', String(willShow));
          toggleButton.textContent = willShow ? '收合參考答案' : '查看參考答案';
        });
      }
    });
  }

  /* ---------- Other page interactions ---------- */

  function initMisc() {
    document.addEventListener('click', (event) => {
      const completeButton = event.target.closest('[data-complete]');
      if (completeButton) {
        if (!completeButton.disabled) markComplete(completeButton.dataset.complete);
        return;
      }

      const resetButton = event.target.closest('[data-progress-reset]');
      if (resetButton) {
        const confirmed = window.confirm('要清除所有單元的完成記錄嗎？挑戰草稿不會被刪除。');
        if (!confirmed) return;
        completed = [];
        saveCompleted();
        renderProgress();
        showToast('已重設學習進度');
        return;
      }

      const printButton = event.target.closest('[data-print]');
      if (printButton) {
        window.print();
      }
    });
  }

  /* ---------- Init ---------- */

  function init() {
    highlightAllCode();
    initSidebar();
    initCopyButtons();
    initQuizzes();
    initChallenges();
    initMisc();
    renderProgress();
  }

  window.STLLab = {
    highlightCpp,
    highlightAllCode,
    setCode,
    escapeHTML,
    showToast,
    markComplete,
    isComplete,
    getCompleted: () => completed.slice(),
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
