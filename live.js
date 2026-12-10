/* Live news via the GDELT DOC 2.0 API (free, no key, CORS open).
   Adds recent English-language headlines to "Related events" and to Sources.
   Never throws: on any failure the report still renders with a clear note. */

const LIVE_CACHE_KEY = 'mun-live-cache-v1';
const LIVE_TTL = 6 * 3600 * 1000;
const GDELT = 'https://api.gdeltproject.org/api/v2/doc/doc';
const STOP = new Set(('the and for with from that this into over under about their within across after before between among toward towards its our will shall must should could would have has been being are was were what which when where how why not any all can per')
  .split(' '));
let lastGdeltCall = 0;

function liveEsc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* Build a short keyword query from the agenda topic. */
function liveQueryFor(input) {
  const words = (input.topic || '').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/)
    .filter(w => w.length > 3 && !STOP.has(w));
  const terms = [...new Set(words)].slice(0, 2);
  return terms.length ? terms.join(' ') + ' sourcelang:english' : null;
}

function cacheRead(q) {
  try {
    const c = JSON.parse(localStorage.getItem(LIVE_CACHE_KEY) || '{}');
    const e = c[q];
    if (e && Date.now() - e.t < LIVE_TTL) return e;
  } catch (e) {}
  return null;
}
function cacheWrite(q, items) {
  try {
    const c = JSON.parse(localStorage.getItem(LIVE_CACHE_KEY) || '{}');
    c[q] = { t: Date.now(), d: items };
    localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(c));
  } catch (e) {}
}

/* GDELT dates look like 20261208T120000Z */
function gdeltDate(s) {
  const m = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})/.exec(s || '');
  if (!m) return '';
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]));
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; } }

async function fetchLiveNews(input) {
  const q = liveQueryFor(input);
  if (!q) return { status: 'skipped' };

  const hit = cacheRead(q);
  if (hit) return { status: 'ok', items: hit.d, query: q, at: new Date(hit.t), cached: true };

  const url = GDELT + '?query=' + encodeURIComponent(q) +
    '&mode=ArtList&format=json&maxrecords=8&sort=DateDesc&timespan=6months';

  for (let attempt = 0; attempt < 2; attempt++) {
    // GDELT asks for at most one request every 5 seconds.
    const wait = Math.max(0, 5500 - (Date.now() - lastGdeltCall));
    if (wait) await new Promise(r => setTimeout(r, wait));
    lastGdeltCall = Date.now();

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      const text = await res.text();
      if (res.status === 429 && attempt === 0) continue; // back off, then retry once
      if (!res.ok) return { status: 'error', code: res.status, query: q };
      let data;
      try { data = JSON.parse(text); } catch (e) { return { status: 'error', code: 'bad response', query: q }; }
      const items = (data.articles || []).filter(a => a.url && a.title).slice(0, 5).map(a => ({
        title: a.title, url: a.url, domain: a.domain || hostOf(a.url), date: gdeltDate(a.seendate)
      }));
      if (!items.length) return { status: 'empty', query: q };
      cacheWrite(q, items);
      return { status: 'ok', items, query: q, at: new Date(), cached: false };
    } catch (e) {
      return { status: 'error', code: e.name === 'AbortError' ? 'timed out' : 'network error', query: q };
    } finally {
      clearTimeout(timer);
    }
  }
  return { status: 'error', code: 429, query: q };
}

/* Attach live headlines to the report: events section plus numbered Sources entries. */
function attachLive(report, live) {
  report.meta.live = live;
  const events = report.sections[1];
  const refsSection = report.sections[6];
  events.live = live;
  if (live.status === 'ok') {
    let n = Math.max(0, ...refsSection.refs.map(r => r.n));
    live.items.forEach(it => {
      it.n = ++n;
      refsSection.refs.push({ n: it.n, publisher: it.domain + ' (GDELT news index)', title: it.title, url: it.url, date: it.date });
    });
  }
}

function liveDateStamp(live) {
  return live.at ? live.at.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '';
}

/* HTML block for the Related events section (screen and Word). */
function renderLive(live) {
  if (!live || live.status === 'skipped') return '';
  if (live.status === 'ok') {
    return `<div class="live">
      <p><b>Live headlines</b> from the GDELT news index, retrieved ${liveEsc(liveDateStamp(live))}${live.cached ? ' (cached)' : ''}. Query: <i>${liveEsc(live.query.replace(' sourcelang:english', ''))}</i>.</p>
      <ol>${live.items.map(it => `<li><a href="${liveEsc(it.url)}" target="_blank" rel="noopener noreferrer">${liveEsc(it.title)}</a> <span style="color:#5b6675">(${liveEsc(it.domain)}${it.date ? ', ' + liveEsc(it.date) : ''})</span> [${it.n}]</li>`).join('')}</ol>
      <div class="flag"><b>Verify:</b> headlines are matched by keyword, not checked for relevance. Open each one and confirm it bears on your agenda before citing it.</div>
    </div>`;
  }
  const msg = live.status === 'empty'
    ? `No recent English-language articles matched "${live.query.replace(' sourcelang:english', '')}". Try broader terms in the agenda topic, or search news manually.`
    : `Live headlines could not be loaded (${liveEsc(live.code)}). GDELT limits requests, so try again in a minute. The static events above still apply.`;
  return `<div class="flag"><b>Live news unavailable:</b> ${msg}</div>`;
}

/* Plain-text version for copy and PDF-by-print. */
function liveText(live) {
  if (!live || live.status !== 'ok') return '';
  return 'Live headlines (GDELT, retrieved ' + liveDateStamp(live) + '):\n' +
    live.items.map(it => `- ${it.title} (${it.domain}${it.date ? ', ' + it.date : ''}) [${it.n}] ${it.url}`).join('\n') +
    '\nVerify each headline for relevance before citing.';
}
