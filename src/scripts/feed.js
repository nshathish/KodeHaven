function pageFromUrl() {
  const value = new URLSearchParams(window.location.search).get('page') || '';
  if (!/^[1-9]\d*$/.test(value)) return 1;
  const page = Number(value);
  return Number.isSafeInteger(page) ? page : 1;
}

export function initFeed() {
  const search = document.querySelector('#search');
  const tabs = [...document.querySelectorAll('.tab[data-category]')];
  const chips = [...document.querySelectorAll('.chip[data-tag]')];
  const originTabs = [...document.querySelectorAll('.tab[data-origin]')];
  const cards = [...document.querySelectorAll('.card')];
  const empty = document.querySelector('#empty');
  const feed = document.querySelector('#feed');

  // Shuffle once per full page load; filtering and paging reuse this order.
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  if (feed) feed.append(...cards);
  const pagination = document.querySelector('#pagination');
  const previous = document.querySelector('#pagination-prev');
  const next = document.querySelector('#pagination-next');
  const pageNumbers = document.querySelector('#pagination-pages');
  const PAGE_SIZE = 18;


  const state = {
    category: 'all',
    origin: 'all',
    tags: new Set(),
    query: '',
    page: pageFromUrl(),
  };

  function writePageToUrl(push = false) {
    const url = new URL(window.location.href);
    if (state.page > 1) url.searchParams.set('page', String(state.page));
    else url.searchParams.delete('page');
    if (url.href === window.location.href) return;
    if (push) window.history.pushState(null, '', url);
    else window.history.replaceState(window.history.state, '', url);
  }

  function renderPagination(totalPages) {
    if (!pagination || !previous || !next || !pageNumbers) return;
    pagination.hidden = totalPages <= 1;
    pageNumbers.replaceChildren();
    if (totalPages <= 1) return;

    previous.disabled = state.page === 1;
    next.disabled = state.page === totalPages;

    const numbers = [...new Set([1, totalPages, state.page - 1, state.page, state.page + 1])]
      .filter((page) => page >= 1 && page <= totalPages)
      .sort((a, b) => a - b);

    let last = 0;
    for (const page of numbers) {
      if (page - last === 2) addPage(last + 1);
      else if (page - last > 2) {
        const gap = document.createElement('span');
        gap.className = 'pagination__gap';
        gap.textContent = '…';
        gap.setAttribute('aria-hidden', 'true');
        pageNumbers.append(gap);
      }
      addPage(page);
      last = page;
    }
  }

  function addPage(page) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pagination__button';
    button.dataset.page = String(page);
    button.textContent = String(page);
    button.setAttribute('aria-label', 'Page ' + page);
    if (page === state.page) {
      button.classList.add('is-active');
      button.setAttribute('aria-current', 'page');
    }
    button.addEventListener('click', () => goToPage(page));
    pageNumbers?.append(button);
  }

  function apply() {
    const query = state.query.trim().toLowerCase();
    const matching = [];

    for (const card of cards) {
      const category = card.dataset.category || '';
      const origin = card.dataset.origin || '';
      const tags = (card.dataset.tags || '')
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);
      const haystack = card.dataset.search || '';

      const categoryOk = state.category === 'all' || category === state.category;
      const originOk = state.origin === 'all' || origin === state.origin;
      const tagsOk =
        state.tags.size === 0 || [...state.tags].every((tag) => tags.includes(tag));
      const searchOk = !query || haystack.includes(query);
      const show = categoryOk && originOk && tagsOk && searchOk;

      card.classList.add('is-hidden');
      if (show) matching.push(card);
    }

    const totalPages = Math.max(1, Math.ceil(matching.length / PAGE_SIZE));
    state.page = Math.min(Math.max(1, state.page), totalPages);
    const start = (state.page - 1) * PAGE_SIZE;
    for (const card of matching.slice(start, start + PAGE_SIZE)) {
      card.classList.remove('is-hidden');
    }

    empty?.classList.toggle('is-visible', matching.length === 0);
    renderPagination(totalPages);
  }

  function scrollToFeed() {
    const header = document.querySelector('.site-header');
    if (feed && header) feed.style.scrollMarginTop = (header.getBoundingClientRect().height + 16) + 'px';
    feed?.focus({ preventScroll: true });
    feed?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function goToPage(page) {
    if (page === state.page) return;
    state.page = page;
    apply();
    writePageToUrl(true);
    scrollToFeed();
  }

  function applyFilters() {
    state.page = 1;
    apply();
    writePageToUrl();
  }

  function setActive(elements, attr, value, multi = false) {
    for (const el of elements) {
      const on = multi ? state.tags.has(el.getAttribute(attr)) : el.getAttribute(attr) === value;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.category = tab.dataset.category || 'all';
      setActive(tabs, 'data-category', state.category);
      applyFilters();
    });
  });

  originTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const origin = tab.dataset.origin || 'all';
      // Clicking the active origin pill again clears the origin filter.
      state.origin = origin !== 'all' && state.origin === origin ? 'all' : origin;
      setActive(originTabs, 'data-origin', state.origin);
      applyFilters();
    });
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const tag = chip.dataset.tag;
      if (!tag) return;
      if (state.tags.has(tag)) state.tags.delete(tag);
      else state.tags.add(tag);
      setActive(chips, 'data-tag', null, true);
      applyFilters();
    });
  });

  const tagFilter = document.querySelector('#tag-filter');
  const clearTags = document.querySelector('#clear-tags');
  function syncClear() { if (clearTags) clearTags.hidden = state.tags.size === 0; }
  chips.forEach((chip) => chip.addEventListener('click', syncClear));
  clearTags?.addEventListener('click', () => {
    state.tags.clear();
    setActive(chips, 'data-tag', null, true);
    syncClear();
    applyFilters();
  });
  const tagEmpty = document.querySelector('#tag-empty');
  function renderTags() {
    const q = (tagFilter?.value || '').trim().toLowerCase().replace(/^#/, '');
    let matches = 0;
    for (const chip of chips) {
      const tag = chip.dataset.tag || '';
      const selected = state.tags.has(tag);
      const match = q ? tag.toLowerCase().includes(q) : chip.dataset.popular === 'true';
      if (match) matches += 1;
      const li = chip.closest('li') || chip;
      li.hidden = !(match || selected);
    }
    if (tagEmpty) tagEmpty.hidden = !q || matches > 0;
  }
  tagFilter?.addEventListener('input', renderTags);
  chips.forEach((chip) => chip.addEventListener('click', renderTags));
  clearTags?.addEventListener('click', renderTags);
  renderTags();

  search?.addEventListener('input', () => {
    state.query = search.value || '';
    applyFilters();
  });

  previous?.addEventListener('click', () => {
    if (state.page > 1) goToPage(state.page - 1);
  });
  next?.addEventListener('click', () => goToPage(state.page + 1));

  window.addEventListener('popstate', () => {
    state.page = pageFromUrl();
    apply();
    writePageToUrl();
    scrollToFeed();
  });

  apply();
  writePageToUrl();
  clearTimeout(window.khFeedTimeout);
  document.documentElement.classList.remove('feed-loading');
}
