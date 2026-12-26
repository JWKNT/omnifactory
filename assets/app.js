// Load each note's static page into the index on its first open.
// Without this script, every closed panel still links to the note.
(() => {
  async function load(details) {
    if (details.dataset.loaded) return;
    details.dataset.loaded = 'loading';
    const body = details.querySelector('.listing-body');
    const status = document.createElement('p');
    status.className = 'listing-status';
    status.setAttribute('role', 'status');
    status.textContent = 'Loading…';
    body.prepend(status);
    body.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch(details.dataset.src);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const fragment = new DOMParser().parseFromString(await response.text(), 'text/html').querySelector('[data-fragment]');
      if (!fragment) throw new Error('No note in the response');
      // Keep the original direct link available after the inline preview loads.
      const aside = document.createElement('div');
      aside.className = 'note-links';
      aside.append(body.querySelector('.listing-fallback'));
      body.replaceChildren(aside, document.importNode(fragment, true));
      details.dataset.loaded = 'true';
      updateNeighbors(details);
      window.JehlpUI?.enhance(body);
    } catch {
      delete details.dataset.loaded;
      status.textContent = 'The note did not load. Close and open it to try again, or use the link.';
    } finally {
      body.removeAttribute('aria-busy');
    }
  }

  // Use only the visible index. The linked notes still load on demand.
  function updateNeighbors(details) {
    const aside = details.querySelector('.note-links');
    if (!aside) return;
    aside.querySelector('nav')?.remove();
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Adjacent notes');
    for (const [property, label] of [['previousElementSibling', 'Previous result'], ['nextElementSibling', 'Next result']]) {
      let item = details.parentElement[property];
      while (item?.hidden) item = item[property];
      const target = item?.querySelector('details[data-src]');
      if (!target) continue;
      const link = document.createElement('a');
      link.href = '#' + encodeURIComponent(target.id);
      // A manually closed note may still be the current fragment.
      link.addEventListener('click', event => {
        if (location.hash === link.hash && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
          target.open = true;
        }
      });
      const meta = document.createElement('span');
      meta.textContent = label + ' · ' + target.querySelector('.listing-meta').textContent;
      const name = document.createElement('span');
      name.textContent = target.querySelector('.listing-name').textContent;
      link.append(meta, name);
      const summary = target.querySelector('.listing-summary');
      if (summary) {
        const text = document.createElement('span');
        text.textContent = summary.textContent;
        link.append(text);
      }
      nav.append(link);
    }
    if (nav.childElementCount) aside.append(nav);
  }

  // toggle does not bubble; a capturing listener sees every disclosure.
  document.addEventListener('toggle', event => {
    if (event.target.matches?.('details[data-src]') && event.target.open) {
      if (event.target.dataset.loaded === 'true') updateNeighbors(event.target);
      else load(event.target);
    }
  }, true);

  // Only index visible summaries. Opening or filtering a note never fetches other notes.
  const tools = document.querySelector('.note-filter');
  const input = tools?.querySelector('input');
  const status = tools?.querySelector('[role="status"]');
  const entries = [...document.querySelectorAll('.listings > li')].map(item => ({
    item,
    text: [...item.querySelector('summary').children].map(field => field.textContent).join(' ').toLowerCase()
  }));
  const ranges = [...document.querySelectorAll('.time-filter button')];
  const labels = ranges.map(button => button.getAttribute('aria-label') || button.textContent);
  const counts = ranges.map(button => {
    const count = document.createElement('span');
    count.className = 'period-count';
    count.setAttribute('aria-hidden', 'true');
    button.append(count);
    return count;
  });
  // Keep the original summaries intact, including when highlighting isn't supported.
  const hits = window.CSS?.highlights && window.Highlight && window.StaticRange ? new Highlight() : null;
  if (hits) CSS.highlights.set('note-search', hits);
  function highlight(item, words) {
    for (const field of item.querySelectorAll('.listing > summary :is(.listing-name, .played, .listing-summary)')) {
      const node = field.firstChild;
      if (node?.nodeType !== Node.TEXT_NODE) continue;
      const text = node.data.toLowerCase();
      if (text.length !== node.length) continue;
      for (const word of words) {
        for (let i = text.indexOf(word); i !== -1; i = text.indexOf(word, i + word.length)) {
          hits.add(new StaticRange({ startContainer: node, startOffset: i, endContainer: node, endOffset: i + word.length }));
        }
      }
    }
  }

  let period = '';
  function setPeriod(value) {
    period = value;
    for (const button of ranges) button.setAttribute('aria-pressed', String(button.dataset.period === period));
    filter();
  }
  for (const button of ranges) button.addEventListener('click', () => setPeriod(button.dataset.period));
  function filter() {
    const words = input.value.toLowerCase().trim().split(/\s+/);
    const returnToStart = tools.getBoundingClientRect().top <= 0 && getComputedStyle(tools).position === 'sticky';
    hits?.clear();
    let shown = 0;
    const matches = new Map();
    for (const { item, text } of entries) {
      const hour = item.dataset.period;
      const found = words.every(word => text.includes(word));
      if (found) {
        matches.set(hour, (matches.get(hour) || 0) + 1);
        matches.set('', (matches.get('') || 0) + 1);
      }
      item.hidden = !found || Boolean(period && hour !== period);
      if (!item.hidden) {
        shown++;
        if (hits && words[0]) highlight(item, words);
      }
    }
    document.querySelectorAll('.listings > li:not([hidden]) > details[open]').forEach(updateNeighbors);
    ranges.forEach((button, index) => {
      const total = matches.get(button.dataset.period) || 0;
      const display = total.toLocaleString('en-US');
      counts[index].textContent = display;
      const label = `${labels[index]}, ${display} ${total === 1 ? 'note' : 'notes'}`;
      button.setAttribute('aria-label', label);
      button.title = label;
    });
    status.textContent = !period && !words[0] ? '' : !shown ? 'No matching notes' :
      `${shown.toLocaleString('en-US')} ${shown === 1 ? 'match' : 'matches'}`;
    if (returnToStart) document.querySelector('.listings').scrollIntoView({ block: 'start' });
  }
  if (input) {
    tools.hidden = false;
    if (window.ResizeObserver) {
      const sizeFilter = () => {
        const height = tools.offsetHeight;
        const pin = height < window.innerHeight / 3;
        tools.toggleAttribute('data-pinned', pin);
        document.documentElement.style.setProperty('--filter-size', (pin ? height : 0) + 'px');
      };
      new ResizeObserver(sizeFilter).observe(tools);
      window.addEventListener('resize', sizeFilter);
      sizeFilter();
    }
    input.addEventListener('input', filter);
    input.addEventListener('keydown', event => {
      if (event.key === 'Escape' && input.value) {
        event.preventDefault();
        input.value = '';
        filter();
      }
    });
    filter();
  }

  // A link to #note opens that note's panel.
  function openFromHash() {
    const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    if (!target?.matches('details[data-src]')) return;
    if (input && target.closest('li').hidden) {
      input.value = '';
      setPeriod('');
    }
    target.open = true;
    target.scrollIntoView({ block: 'start' });
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
