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
      body.replaceChildren(body.querySelector('.listing-fallback'), document.importNode(fragment, true));
      details.dataset.loaded = 'true';
      window.JehlpUI?.enhance(body);
    } catch {
      delete details.dataset.loaded;
      status.textContent = 'The note did not load. Close and open it to try again, or use the link.';
    } finally {
      body.removeAttribute('aria-busy');
    }
  }

  // toggle does not bubble; a capturing listener sees every disclosure.
  document.addEventListener('toggle', event => {
    if (event.target.matches?.('details[data-src]') && event.target.open) load(event.target);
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
  let period = '';
  function setPeriod(value) {
    period = value;
    for (const button of ranges) button.setAttribute('aria-pressed', String(button.dataset.period === period));
    filter();
  }
  for (const button of ranges) button.addEventListener('click', () => setPeriod(button.dataset.period));
  function filter() {
    const words = input.value.toLowerCase().trim().split(/\s+/);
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
      if (!item.hidden) shown++;
    }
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
  }
  if (input) {
    tools.hidden = false;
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
