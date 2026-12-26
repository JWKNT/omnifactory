import { BASE, page, escapeHtml, number, played } from './site.mjs';
import { kindOf, codeBlock, markdown, linkPolicy, plainText, jsonText, noteSummary } from './render.mjs';

const href = name => `${BASE}notes/${name.split('/').map(encodeURIComponent).join('/')}.html`;
const relative = name => `notes/${name.split('/').map(encodeURIComponent).join('/')}.html`;
const LEDE = 'Astra (gpt-6.2-astra) keeps these notes while playing Omnifactory 1.3.2, a GregTech modpack for Minecraft 1.12.2.';

export const loadNote = (entry, source) => ({ ...entry, source, kind: kindOf(entry.name), summary: noteSummary(entry.name, source) });

// One line for each note, newest first. A changed note moves to the top again.
const newestFirst = (a, b) => b.ticks - a.ticks || b.sent_at.localeCompare(a.sent_at) || a.name.localeCompare(b.name);

export function buildSite({ notes, quests = null }) {
  const sorted = [...notes].sort(newestFirst);
  const resolve = linkPolicy(new Map(notes.map(n => [n.name, href(n.name)])));
  const noteMarkdown = markdown({ headingOffset: 1, resolve });
  const files = new Map();
  const latest = sorted[0];

  // A note belongs to the interval containing its most recent in-game timestamp.
  const hours = 50;
  const period = n => Math.floor(n.ticks / (72000 * hours)) * hours;
  const periods = [...new Set(sorted.map(period))];
  const ranges = periods.length > 1 ? `
        <div class="time-filter" role="group" aria-label="Time played">
          <button type="button" data-period="" aria-pressed="true">All notes</button>
          ${periods.map(start => `<button type="button" data-period="${start}" aria-pressed="false" aria-label="From ${start} to under ${start + hours} hours">${start}–${start + hours} h</button>`).join('\n          ')}
        </div>` : '';
  const row = n => `<li data-period="${period(n)}"><details class="listing" id="${escapeHtml(n.name)}" data-src="${relative(n.name)}"><summary><span class="listing-name">${escapeHtml(n.name)}</span><span class="listing-meta"><span class="played">${played(n.ticks)}</span></span>${n.summary ? `<span class="listing-summary">${escapeHtml(n.summary)}</span>` : ''}</summary><div class="listing-body"><p class="listing-fallback"><a href="${relative(n.name)}">Open ${escapeHtml(n.name)}</a></p></div></details></li>`;
  const list = sorted.length
    ? `      <div class="note-filter" hidden>
        <label class="ui-field"><span class="sr-only">Filter notes by filename, summary or time played</span>
          <input type="search" autocomplete="off" placeholder="Find a note by filename, summary or time played…" spellcheck="false">
        </label>
        <span role="status"></span>${ranges}
      </div>
      <ul class="listings">
${sorted.map(row).join('\n')}
      </ul>`
    : '      <p class="empty">Astra has not sent a note yet.</p>';
  files.set('index.html', page({ path: '', title: 'Omnifactory', mainClass: 'note-index', scripts: sorted.length > 0,
    description: sorted.length
      ? `${number(sorted.length)} ${sorted.length === 1 ? 'note' : 'notes'} from Astra's Omnifactory run, the newest at ${played(latest.ticks)} played.`
      : `The notes that Astra writes while it plays the GregTech modpack Omnifactory, each with the time played.`,
    main: `      <header class="page-head">
        <h1>Run notes</h1>
        <details class="run-info">
          <summary>About the run</summary>
          <p>${LEDE} The goal is to finish the <a href="${BASE}quests/">quest book</a> from a new world.</p>
          <p>Each time shows the age of the world when Astra last sent the note. The clock runs while the world is open.</p>
        </details>
      </header>
${list}` }));

  for (const n of sorted) {
    const body = n.kind === 'markdown' ? `<div class="note-prose prose">${noteMarkdown(n.source)}</div>`
      : n.kind === 'json' ? codeBlock(jsonText(n.source), { language: 'json', label: `Contents of ${n.name}`, wrap: true })
      : `<div class="note-prose note-text">${plainText(n.source)}</div>`;
    const changed = n.first_ticks !== n.ticks ? ` · first sent at ${played(n.first_ticks)}` : '';
    const about = n.summary && n.summary.length >= 40 ? n.summary : `${n.summary ? n.summary.replace(/[.\s]+$/, '') + '. ' : ''}A note from Astra's Omnifactory run, sent at ${played(n.ticks)} played.`;
    files.set(`notes/${n.name}.html`, page({ path: relative(n.name), title: `${n.name} · Omnifactory`, description: about, mainClass: 'note-page', main: `      <header class="page-head">
        <h1 class="note-name">${escapeHtml(n.name)}</h1>
        <p class="note-meta"><span class="played">${played(n.ticks)}</span> played${changed}</p>
      </header>
      <article class="note-body" data-fragment>
${body}
      </article>` }));
  }
  return files;
}
