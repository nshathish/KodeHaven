export function initFeed() {
  const search = document.querySelector('#search');
  const tabs = [...document.querySelectorAll('.tab[data-category]')];
  const chips = [...document.querySelectorAll('.chip[data-tag]')];
  const originTabs = [...document.querySelectorAll('.tab[data-origin]')];
  const cards = [...document.querySelectorAll('.card')];
  const empty = document.querySelector('#empty');

  if (!cards.length) return;

  const state = {
    category: 'all',
    origin: 'all',
    tags: new Set(),
    query: '',
  };

  function apply() {
    const query = state.query.trim().toLowerCase();
    let visible = 0;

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

      card.classList.toggle('is-hidden', !show);
      if (show) visible += 1;
    }

    empty?.classList.toggle('is-visible', visible === 0);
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
      apply();
    });
  });

  originTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const origin = tab.dataset.origin || 'all';
      // Clicking the active origin pill again clears the origin filter.
      state.origin = origin !== 'all' && state.origin === origin ? 'all' : origin;
      setActive(originTabs, 'data-origin', state.origin);
      apply();
    });
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const tag = chip.dataset.tag;
      if (!tag) return;
      if (state.tags.has(tag)) state.tags.delete(tag);
      else state.tags.add(tag);
      setActive(chips, 'data-tag', null, true);
      apply();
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
    apply();
  });
  tagFilter?.addEventListener('input', () => {
    const q = (tagFilter.value || '').trim().toLowerCase();
    for (const chip of chips) {
      const li = chip.closest('li') || chip;
      li.hidden = !!q && !(chip.dataset.tag || '').toLowerCase().includes(q);
    }
  });

  search?.addEventListener('input', () => {
    state.query = search.value || '';
    apply();
  });

  apply();
}
