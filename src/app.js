'use strict';
const { runs, snapshots, portfolios } = RiskData;
const A = Analysis,
  rules = A.rules,
  app = document.querySelector('#app'),
  dialog = document.querySelector('#dialog');
const icons = {
  pulse: 'M2 13h5l3-8 4 15 3-9 2 2h3',
  explore: 'm4 20 5-13 12-4-5 13z M9 15l6-6',
  monitors: 'M3 5h18v13H3z M8 22h8 M12 18v4 M5 12h4l2-4 3 7 2-4h3',
  findings: 'M5 3h10l4 4v14H5z M14 3v5h5 M8 12h8 M8 16h6',
  db: 'M4 6c0-4 16-4 16 0s-16 4-16 0z M4 6v12c0 4 16 4 16 0V6 M4 12c0 4 16 4 16 0',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  chev: 'm9 6 6 6-6 6',
  down: 'm6 9 6 6 6-6',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 6v6l4 2',
  layers: 'm3 7 9-5 9 5-9 5z M3 12l9 5 9-5 M3 17l9 5 9-5',
  swap: 'M3 8h17l-4-4 M21 16H4l4 4',
  check: 'm4 12 5 5L20 6',
  trend: 'm3 17 7-7 4 4 7-9 M15 5h6v6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  left: 'M20 12H5m6-6-6 6 6 6',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M15 15l6 6',
  filter: 'M3 6h18 M6 12h12 M9 18h6',
  scale: 'M3 18l6-6 4 2 8-10 M16 4h5v5',
  population: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
  coverage: 'M4 6c0-4 16-4 16 0s-16 4-16 0z M4 6v12c0 4 16 4 16 0V6 M4 12c0 4 16 4 16 0',
  direction: 'M3 8h16l-5-5 M21 16H5l5 5',
  residual: 'M3 16h4V9h4v7h4V5h5',
  flag: 'M5 21V3c5-4 9 4 15 0v10c-6 4-10-4-15 0',
  plus: 'M12 4v16 M4 12h16',
  close: 'M5 5l14 14 M19 5 5 19',
  copy: 'M8 8h12v13H8z M5 17H3V3h13v2',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2a8 8 0 0 1 16 0v2',
  wave: 'M2 17l6-12 3 14 5-14 3 12 3-6',
  calendar: 'M3 5h18v16H3z M3 10h18 M8 2v6 M16 2v6',
  dot: 'M12 12h.01',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 11v6 M12 7v.3',
  link: 'm9 15 6-6 M6 13l-2 2a4 4 0 0 0 5 5l4-4 M11 8l4-4a4 4 0 0 1 5 5l-2 2',
  bars: 'M4 20V9h3v11z M11 20V4h3v16z M18 20v-8h3v8z',
  list: 'M8 5h13 M8 12h13 M8 19h13 M3 5h.2 M3 12h.2 M3 19h.2',
};
function icon(k, s = 17) {
  return (
    '<svg class="icon" width="' +
    s +
    '" height="' +
    s +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
    (icons[k] || icons.layers) +
    '"/></svg>'
  );
}
const esc = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const fmt = (v) => Number(v).toLocaleString('en-US'),
  pct = (v) => (v == null ? '—' : v.toFixed(1) + '%'),
  usd = (v) =>
    v == null
      ? '—'
      : (v < 0 ? '−' : '') +
        '$' +
        (Math.abs(v) >= 1e6
          ? (Math.abs(v) / 1e6).toFixed(2) + 'm'
          : Math.abs(v) >= 1e3
            ? (Math.abs(v) / 1e3).toFixed(1) + 'k'
            : Math.abs(v).toFixed(0)),
  exact = (v) => (v == null ? '—' : v.toLocaleString('en-US', { style: 'currency', currency: 'USD' })),
  signed = (v) => (v > 0 ? '+' : '') + fmt(v),
  uniq = (rows, k) => new Set(rows.map((r) => r[k])).size;
const attrs = (p) =>
  Object.entries(p)
    .map(([k, v]) => 'data-' + k + '="' + esc(v) + '"')
    .join(' ');
const btn = (label, action, params = {}, cls = 'btn') =>
  '<button type="button" class="' +
  cls +
  '" data-do="' +
  action +
  '" ' +
  attrs(params) +
  '>' +
  label +
  '</button>';
const pill = (s, t = 'neutral') => '<span class="pill ' + t + '">' + esc(s) + '</span>';
const views = { pulse: 'Pulse', explore: 'Explore', monitors: 'Monitors', findings: 'Findings' };
const initial = {
  page: 'pulse',
  run: 5,
  base: 4,
  engine: 'All',
  filters: {},
  lens: 'Reconciliation',
  grain: 'Group',
  metric: 'Alignment',
  detail: null,
  listPage: 0,
};
let state = { ...initial },
  modal = null;
try {
  Object.assign(state, JSON.parse(decodeURIComponent(location.hash.slice(1) || '%7B%7D')));
} catch {}
const read = (k, f) => {
  try {
    return JSON.parse(localStorage.getItem('meridian.v1.' + k)) ?? f;
  } catch {
    return f;
  }
};
let monitors = read('monitors', [
  {
    id: 'M-001',
    name: 'CDX exposure direction',
    question: 'Do matched CDX exposures have opposing signs?',
    filter: { engine: 'DES', product: 'CDX' },
    metric: 'Inverted signs',
    target: 0,
    mode: 'Threshold',
    base: 4,
  },
  {
    id: 'M-002',
    name: 'Counterparty coverage',
    question: 'How complete are counterparty identifiers in Aladdin?',
    filter: { engine: 'CES' },
    metric: 'ID coverage',
    target: 100,
    mode: 'Threshold',
    base: 4,
  },
  {
    id: 'M-003',
    name: 'FX hedge continuity',
    question: 'Which expected hedge portfolios are present in Aladdin?',
    filter: { engine: 'DES', product: 'FXF' },
    metric: 'Missing portfolios',
    target: 0,
    mode: 'Threshold',
    base: 4,
  },
]);
let findings = read('findings', [
  {
    id: 'F-001',
    name: 'CDX exposure direction mismatch',
    observed: 'Matched CDX positions have equal magnitude and opposite signs across the two sources.',
    expected: 'Matched positions should carry consistent signed exposure.',
    hypothesis: 'The target mapping may reverse the trade direction.',
    ref: 'RISK-418',
    status: 'Fixed',
    filter: { engine: 'DES', product: 'CDX' },
    condition: 'sign',
    run: 4,
    monitor: 'M-001',
  },
]);
function save() {
  try {
    localStorage.setItem('meridian.v1.monitors', JSON.stringify(monitors));
    localStorage.setItem('meridian.v1.findings', JSON.stringify(findings));
  } catch {
    notify('Browser storage unavailable. Changes apply to this session.');
  }
}
function go(p, replace = false) {
  state = { ...state, ...p, depth: (state.depth || 0) + (replace ? 0 : 1) };
  history[replace ? 'replaceState' : 'pushState'](state, '', '#' + encodeURIComponent(JSON.stringify(state)));
  render();
  if (!replace) window.scrollTo(0, 0);
}
window.onpopstate = () => {
  closeDialog();
  state = { ...initial };
  try {
    Object.assign(state, JSON.parse(decodeURIComponent(location.hash.slice(1) || '%7B%7D')));
  } catch {}
  render();
};
const run = () => runs[state.run],
  base = () => runs[state.base],
  scope = (t = state.run) => A.scope(t, state.engine),
  filter = () => ({ ...state.filters, ...(state.engine !== 'All' ? { engine: state.engine } : {}) }),
  investigation = () => A.filtered(state.run, filter(), state.base);
const runtext = (i) => runs[i].date + ' · ' + runs[i].id;
function notify(s) {
  const t = document.querySelector('#toast');
  t.textContent = s;
  t.classList.add('shown');
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => t.classList.remove('shown'), 2600);
}
const section = (title, aside = '') => '<div class="section-head"><h2>' + title + '</h2>' + aside + '</div>';
const empty = (s) => '<div class="empty">' + s + '</div>';
function spark(values, tone = 'violet') {
  const min = Math.min(...values),
    max = Math.max(...values);
  const pts = values.map((v, i) => [
    2 + (i * 54) / Math.max(1, values.length - 1),
    21 - ((v - min) / (max - min || 1)) * 16,
  ]);
  return (
    '<svg class="spark ' +
    tone +
    '" width="58" height="25" viewBox="0 0 58 25" aria-hidden="true"><polyline points="' +
    pts.map((p) => p.join(',')).join(' ') +
    '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="' +
    pts.at(-1)[0] +
    '" cy="' +
    pts.at(-1)[1] +
    '" r="2" fill="currentColor"/></svg>'
  );
}
function shell() {
  const current = views[state.page] || views.pulse;
  return (
    '<aside class="side"><div class="brand"><span class="brand-mark">' +
    icon('wave', 26) +
    '</span><div>Meridian<small>Risk validation</small></div></div><div class="nav-section">Workspace</div><nav>' +
    Object.entries(views)
      .map(([k, v]) =>
        btn(
          icon(k) +
            v +
            (k === 'monitors'
              ? '<span class="nav-count">' + monitors.length + '</span>'
              : k === 'findings'
                ? '<span class="nav-count">' + findings.length + '</span>'
                : ''),
          'nav',
          { page: k },
          'nav-item ' + (state.page === k ? 'active' : ''),
        ),
      )
      .join('') +
    '</nav><div class="nav-section engines">Engine scope</div>' +
    ['All', 'DES', 'CES']
      .map((v, i) =>
        btn(
          i ? '<i class="engine-dot e' + i + '"></i>' + v : icon('layers', 15) + 'All engines',
          'engine',
          { engine: v },
          'engine-item ' + (state.engine === v ? 'selected' : ''),
        ),
      )
      .join('') +
    '<div class="side-foot"><div class="local"><i></i> Local workspace</div><div class="profile"><span class="avatar">RA</span><div>Risk analyst<small>UAT workspace</small></div></div></div></aside><div class="work"><header><div class="crumb">' +
    icon('grid', 15) +
    '<span>Workspace</span><b>/</b><strong>' +
    current +
    '</strong></div><div class="head-actions">' +
    btn(icon('search', 15) + '<kbd>⌘ K</kbd>', 'search', {}, 'search-btn') +
    '<span class="sep"></span>' +
    btn(icon('clock', 15) + 'Run history', 'runs', {}, 'quiet') +
    '</div></header><main id="main" tabindex="-1">'
  );
}
function heading(title, sub, control = '') {
  return (
    '<div class="page-heading"><div><h1>' +
    esc(title) +
    '</h1><p>' +
    esc(sub) +
    '</p></div>' +
    control +
    '</div>'
  );
}
function runbar() {
  return (
    '<div class="runbar">' +
    btn(
      '<span class="squared">' +
        icon('layers', 17) +
        '</span><span class="ctrl-label">Active run</span><strong>' +
        run().id +
        '</strong>' +
        pill('R' + run().rev, 'purple') +
        icon('down', 12),
      'runs',
      { kind: 'run' },
      'run-control',
    ) +
    '<span class="run-vline"></span>' +
    btn(
      icon('swap', 15) +
        '<span class="ctrl-label">Compare</span><b>' +
        base().id +
        '</b><span class="base-date">' +
        base().date +
        ' / R' +
        base().rev +
        '</span>' +
        icon('down', 12),
      'runs',
      { kind: 'base' },
      'run-control baseline',
    ) +
    '<span class="run-date">' +
    icon('calendar', 14) +
    'Valuation ' +
    run().date +
    ' 2026</span></div>'
  );
}
function historyChart(vals, metric, opts = {}) {
  const valid = vals.filter((v) => v != null),
    hi = Math.max(...valid, 0),
    lo = Math.min(...valid, hi),
    range = Math.max(hi - lo, metric === 'Alignment' ? 1 : 0.01),
    top = hi + range * 0.14,
    bot = lo - range * 0.18;
  const W = 560,
    H = 148,
    L = 41,
    R = 21,
    T = 12,
    B = 27,
    y = (v) => T + ((top - v) / (top - bot)) * (H - T - B),
    x = (i) => L + (i * (W - L - R)) / (vals.length - 1 || 1);
  const formatter = (v) =>
    metric === 'Alignment' ? v.toFixed(0) + '%' : metric === 'USD' ? usd(v) : Number(v.toFixed(1));
  let seg = [],
    paths = [];
  vals.forEach((v, i) => {
    if (v == null) {
      if (seg.length) paths.push(seg);
      seg = [];
    } else seg.push([x(i), y(v), i]);
  });
  if (seg.length) paths.push(seg);
  const grid = [hi, (hi + lo) / 2, lo].filter((v, i, a) => a.indexOf(v) === i);
  return (
    '<svg class="history-chart" role="img" aria-label="' +
    esc(
      metric +
        ' by run: ' +
        vals.map((v, i) => runs[i].id + ' ' + (v == null ? 'absent' : formatter(v))).join(', '),
    ) +
    '" viewBox="0 0 ' +
    W +
    ' ' +
    H +
    '"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#70836a" stop-opacity=".32"/><stop offset="1" stop-color="#70836a" stop-opacity=".015"/></linearGradient></defs>' +
    grid
      .map(
        (v) =>
          '<path class="gridline" d="M' +
          L +
          ' ' +
          y(v) +
          ' H' +
          (W - R) +
          '"/><text x="' +
          (L - 9) +
          '" y="' +
          (y(v) + 3) +
          '" text-anchor="end">' +
          formatter(v) +
          '</text>',
      )
      .join('') +
    paths
      .map((p) => {
        const d = p.map(([xx, yy], i) => (i ? 'L' : 'M') + xx + ' ' + yy).join(' ');
        return (
          '<path d="' +
          d +
          ' V' +
          (H - B) +
          ' H' +
          p[0][0] +
          ' Z" fill="url(#area)"/><path d="' +
          d +
          '" fill="none" stroke="#365840" stroke-width="2.6"/>'
        );
      })
      .join('') +
    vals
      .map(
        (v, i) =>
          '<g data-do="chart-run" data-i="' +
          i +
          '" tabindex="0" role="button" aria-label="Select ' +
          runs[i].id +
          '"><title>' +
          runtext(i) +
          ' · ' +
          (v == null ? 'Absent' : formatter(v)) +
          '</title><rect x="' +
          (x(i) - 18) +
          '" y="0" width="36" height="' +
          H +
          '" fill="transparent"/>' +
          (v == null
            ? ''
            : (i === state.run
                ? '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="8" fill="#203e32" opacity=".14"/>'
                : '') +
              '<circle cx="' +
              x(i) +
              '" cy="' +
              y(v) +
              '" r="' +
              (i === state.run ? 4.4 : 3.3) +
              '" stroke="#365840" stroke-width="1.6" fill="' +
              (i === state.run ? '#203e32' : '#fbf8ef') +
              '"/>') +
          '<text x="' +
          x(i) +
          '" y="' +
          (H - 5) +
          '" text-anchor="middle">' +
          (i >= 4 ? '18 Mar · ' + runs[i].rev : runs[i].date) +
          '</text></g>',
      )
      .join('') +
    '</svg>'
  );
}
const metrics = { Alignment: (rows) => A.rate(rows), 'Gross difference': (rows) => A.sum(rows, A.magnitude) };
function assessmentDriver(rows, prev) {
  const drivers = Object.entries(rules)
    .map(([k, r]) => ({ k, r, n: rows.filter(r.test).length, b: prev.filter(r.test).length }))
    .sort((a, b) => Math.abs(b.n - b.b) - Math.abs(a.n - a.b));
  const top = drivers[0];
  if (!top || top.n === top.b) return '';
  const m = monitors.find((m) => m.id === { sign: 'M-001', fx: 'M-003', cpty: 'M-002' }[top.k]);
  return btn(
    '<span class="driver-dot"></span>' +
      esc(top.k === 'sign' ? 'CDX sign inversions' : top.r.title) +
      ' <b>' +
      top.b +
      ' → ' +
      top.n +
      '</b>' +
      icon('chev', 12),
    m ? 'monitor' : 'rule',
    m ? { id: m.id } : { rule: top.k },
    'driver',
  );
}
function pulse() {
  const rows = scope(),
    prev = scope(state.base),
    c = A.changes(rows, prev),
    aligned = rows.filter((r) => !A.broken(r)).length,
    rate = A.rate(rows),
    change = rate - A.rate(prev);
  const cards = [
    ['new', 'New breaks', 'Newly outside tolerance', 'amber', 'trend'],
    ['resolved', 'Newly aligned', 'Previously breaking', 'green', 'check'],
    ['persistent', 'Persistent breaks', 'Breaking in both runs', 'muted', 'layers'],
  ];
  return (
    heading(
      'Validation pulse',
      'Review run-over-run changes and prioritise investigations.',
      pill('Run complete', 'green dot'),
    ) +
    runbar() +
    '<section class="hero"><div class="assessment"><div class="score"><div class="eyebrow"><span class="signal"></span>Run assessment</div><h2>Reconciliation rate</h2><div class="scoreline"><strong>' +
    rate.toFixed(1) +
    '<em>%</em></strong><span class="delta ' +
    (change >= 0 ? 'green' : 'amber') +
    '">' +
    (change >= 0 ? '↗' : '↘') +
    ' ' +
    Math.abs(change).toFixed(1) +
    ' pp</span></div><p><b>' +
    fmt(aligned) +
    '</b> of ' +
    fmt(rows.length) +
    ' comparisons aligned</p>' +
    assessmentDriver(rows, prev) +
    '</div><div class="hero-chart"><div class="chart-title"><span><i></i> Six-run history</span><select aria-label="Chart metric" data-input="metric">' +
    Object.keys(metrics)
      .map((k) => '<option ' + (state.metric === k ? 'selected' : '') + '>' + k + '</option>')
      .join('') +
    '</select></div>' +
    historyChart(
      runs.map((_, i) => metrics[state.metric](scope(i))),
      state.metric === 'Alignment' ? 'Alignment' : 'USD',
    ) +
    '</div></div><div class="change-strip">' +
    cards
      .map(([k, n, s, t, ic]) =>
        btn(
          '<span class="metric-icon ' +
            t +
            '">' +
            icon(ic, 16) +
            '</span><span><span class="metric-title">' +
            n +
            '</span><strong>' +
            fmt(c[k].length) +
            '</strong></span>' +
            icon('chev', 14),
          'change',
          { key: k },
          'change-card',
        ),
      )
      .join('') +
    '</div></section>' +
    '<div class="pulse-grid"><section class="panel queue">' +
    section(
      '<span class="heading-icon">' + icon('list') + '</span>Investigation queue',
      btn('Explore ' + icon('arrow', 14), 'nav', { page: 'explore' }, 'text-btn'),
    ) +
    '<div class="subhead">Observations ranked for investigation</div>' +
    queue(rows, prev) +
    '</section><section class="panel watch">' +
    section(
      '<span class="heading-icon">' + icon('monitors') + '</span>Monitor watchlist',
      btn(
        '<span class="sr">View all monitors</span>' + icon('arrow', 16),
        'nav',
        { page: 'monitors' },
        'icon-btn',
      ),
    ) +
    '<div class="subhead">Recurring checks on this run</div>' +
    monitorRows() +
    '</section></div>' +
    section('Population movement', btn('View attribution ' + icon('arrow', 14), 'attrib', {}, 'text-btn')) +
    '<div class="movement">' +
    [
      ['added', 'New keys'],
      ['departed', 'Departed keys'],
      ['missing', 'Newly absent in Aladdin'],
      ['returned', 'Returned to Aladdin'],
      ['improved', 'Materially improved'],
      ['worsened', 'Materially worsened'],
    ]
      .map(([k, n]) =>
        btn(
          '<strong>' + c[k].length + '</strong><span>' + n + '</span>',
          'change',
          { key: k },
          'movement-item',
        ),
      )
      .join('') +
    '</div>'
  );
}
function queue(rows, prev, lockPopulation = false) {
  const items = Object.entries(rules)
    .map(([k, r]) => {
      const pop = rows.filter(r.test),
        b = prev.filter(r.test).length;
      return {
        k,
        r,
        pop,
        b,
        priority:
          Math.log10(A.sum(pop, A.magnitude) + 1) +
          Math.log10(pop.length + 1) +
          (pop.length > b ? 4 : 0) +
          (pop.length && b ? 1 : 0),
      };
    })
    .filter((o) => o.pop.length)
    .sort((a, b) => b.priority - a.priority);
  return (
    items
      .map(({ k, r, pop, b }) => {
        const diff = pop.length - b,
          tag = !b ? 'New pattern' : diff > 0 ? 'Expanding' : diff < 0 ? 'Improving' : 'Persistent',
          tone = !b || diff > 0 ? 'amber' : diff < 0 ? 'green' : 'purple';
        return btn(
          '<span class="row-icon ' +
            tone +
            '">' +
            icon(r.type === 'scaling' ? 'scale' : r.type, 18) +
            '</span><span class="row-copy"><span class="row-title">' +
            r.title +
            '</span><span class="row-meta">' +
            r.engine +
            ' <i>·</i> ' +
            fmt(pop.length) +
            ' ' +
            (k === 'cpty' ? 'agreements' : 'positions') +
            ' <i>·</i> ' +
            (k === 'cpty'
              ? pct((pop.length / rows.filter((x) => x.engine === 'CES').length) * 100) + ' incomplete'
              : usd(A.sum(pop, A.magnitude)) + ' gross') +
            '</span></span>' +
            pill(tag, tone) +
            icon('chev', 13),
          'rule',
          { rule: k, ...(lockPopulation ? { keys: JSON.stringify(pop.map((r) => r.key)) } : {}) },
          'queue-row',
        );
      })
      .join('') || empty('No patterns in this population.')
  );
}
function monitorData(m, t) {
  const rows = A.filtered(t, m.filter, m.filterBase ?? state.base),
    eligible =
      m.metric === 'Inverted signs'
        ? rows.filter(A.matched)
        : m.metric === 'ID coverage'
          ? rows.filter((r) => r.engine === 'CES' && r.a)
          : rows;
  let bad, value, unit;
  if (m.metric === 'ID coverage') {
    bad = eligible.filter(A.missing);
    value = eligible.length ? (1 - bad.length / eligible.length) * 100 : null;
    unit = '%';
  } else if (m.metric === 'Missing portfolios') {
    const present = new Set(rows.filter((r) => r.a).map((r) => r.portfolio));
    bad = rows.filter((r) => r.l && !present.has(r.portfolio));
    value = uniq(bad, 'portfolio');
    unit = '';
  } else {
    bad = eligible.filter(m.metric === 'Inverted signs' ? A.sign : A.broken);
    value = bad.length;
    unit = '';
  }
  const pass =
    value != null &&
    eligible.length > 0 &&
    (m.metric === 'ID coverage' ? value >= m.target : value <= m.target);
  return { rows: eligible, bad, value, unit, pass };
}
function monitorStatus(m, d) {
  return !d.rows.length
    ? ['No population', 'neutral']
    : m.mode === 'Informational'
      ? ['Tracking', 'purple']
      : d.pass
        ? ['Passing', 'green']
        : m.metric === 'ID coverage'
          ? ['Below target', 'amber']
          : ['Attention', 'amber'];
}
const mvalue = (d) => (d.value == null ? '—' : d.unit ? d.value.toFixed(1) + '%' : fmt(d.value));
const availableMonitors = () =>
  monitors.filter((m) => state.engine === 'All' || !m.filter.engine || m.filter.engine === state.engine);
function monitorRows() {
  return (
    availableMonitors()
      .map((m) => {
        const d = monitorData(m, state.run),
          b = monitorData(m, state.base),
          [s, t] = monitorStatus(m, d);
        return btn(
          '<span class="watch-top"><span class="row-title">' +
            esc(m.name) +
            '</span>' +
            icon('chev', 13) +
            '</span><span class="watch-measure"><b>' +
            mvalue(d) +
            '</b> ' +
            {
              'ID coverage': 'populated',
              'Missing portfolios': 'portfolios missing',
              'Inverted signs': 'inverted signs',
              'Breaking keys': 'breaking keys',
            }[m.metric] +
            '</span><span class="watch-body"><span class="status ' +
            t +
            '"><i></i>' +
            s +
            '</span><span class="watch-history" title="Comparison value">vs ' +
            mvalue(b) +
            '</span>' +
            spark(
              runs.map((_, i) => monitorData(m, i).value ?? 0),
              t === 'green' ? 'green' : 'violet',
            ) +
            '</span>',
          'monitor',
          { id: m.id },
          'watch-row',
        );
      })
      .join('') || empty('No monitors in this engine scope.')
  );
}
const changeNames = {
  new: 'New breaks',
  resolved: 'Newly aligned',
  persistent: 'Persistent breaks',
  added: 'New keys',
  departed: 'Departed keys',
  missing: 'Newly absent in Aladdin',
  returned: 'Returned to Aladdin',
  improved: 'Materially improved',
  worsened: 'Materially worsened',
};
const grains = ['Group', 'Step', 'Product', 'Portfolio', 'Position'],
  fields = ['group', 'step', 'product', 'portfolio', 'key'];
const lenses = ['Reconciliation', 'Matrix', 'History', 'Population', 'Distribution', 'Patterns', 'What-if'];
function fieldSelect(label, opts, selected, action) {
  return (
    '<label class="select-label">' +
    esc(label) +
    '<select data-input="' +
    action +
    '">' +
    opts.map((x) => '<option ' + (x === selected ? 'selected' : '') + '>' + esc(x) + '</option>').join('') +
    '</select></label>'
  );
}
function filterLabel(k, v) {
  if (k === 'keys') return v.length + ' captured keys';
  if (k === 'rule') return rules[v].title;
  if (k === 'change') return changeNames[v];
  return v;
}
function filtersText(f) {
  return (
    Object.entries(f)
      .filter(([k, v]) => !!v)
      .map(([k, v]) => filterLabel(k, v))
      .join(' / ') || 'All positions'
  );
}
const tabbar = (opts, sel, action) =>
  '<div class="tabs" role="group">' +
  opts.map((x) => btn(esc(x), action, { value: x }, 'tab ' + (x === sel ? 'on' : ''))).join('') +
  '</div>';
function stats(items) {
  return (
    '<div class="stat-line">' +
    items
      .map(
        ([label, val, note]) =>
          '<div><span>' +
          esc(label) +
          '</span><strong>' +
          esc(val) +
          '</strong>' +
          (note ? '<small>' + esc(note) + '</small>' : '') +
          '</div>',
      )
      .join('') +
    '</div>'
  );
}
function table(headers, rows) {
  return (
    '<div class="table-wrap"><table><thead><tr>' +
    headers.map((h) => '<th>' + h + '</th>').join('') +
    '</tr></thead><tbody>' +
    rows.join('') +
    '</tbody></table></div>'
  );
}
function tableRow(cells) {
  return '<tr>' + cells.map((c) => '<td>' + c + '</td>').join('') + '</tr>';
}
function actionCell(s, act, p, ic = 'chev') {
  return btn(esc(s) + ' ' + icon(ic, 13), act, p, 'table-link');
}
function explore() {
  const f = filter(),
    rows = investigation(),
    title = state.filters.rule
      ? rules[state.filters.rule].title
      : state.filters.change
        ? changeNames[state.filters.change]
        : 'Explore';
  return (
    (state.depth ? btn(icon('left', 14) + 'Back to previous view', 'back', {}, 'back') : '') +
    heading(
      title,
      'Reconcile source populations and trace differences to individual records.',
      btn(icon('plus', 15) + 'Create monitor', 'create-monitor') +
        btn(icon('flag', 15) + 'Draft finding', 'draft', {}, 'btn primary'),
    ) +
    runbar() +
    ruleSummary(f, rows) +
    '<section class="panel explore-panel"><div class="filter-row">' +
    btn(icon('filter', 15) + 'Filters', 'filters') +
    Object.entries(f)
      .filter(([k, v]) => v)
      .map(([k, v]) => btn(esc(filterLabel(k, v)) + ' ×', 'remove-filter', { key: k }, 'chip'))
      .join('') +
    '<span class="tolerance">USD · $1,000 tolerance</span></div>' +
    stats([
      ['Comparison keys', fmt(rows.length)],
      ['Matched', fmt(rows.filter(A.matched).length)],
      ['Breaking', fmt(rows.filter(A.broken).length)],
      ['Gross difference', usd(A.sum(rows, A.magnitude))],
    ]) +
    tabbar(lenses, state.lens, 'lens') +
    (state.filters.change === 'departed'
      ? '<div class="callout">Departed keys show evidence from ' +
        base().id +
        '. They are absent in ' +
        run().id +
        '.</div>'
      : '') +
    (state.lens === 'Reconciliation'
      ? reconcile(rows)
      : state.lens === 'Matrix'
        ? matrix(rows)
        : state.lens === 'History'
          ? historyLens(f)
          : state.lens === 'Population'
            ? population(rows)
            : state.lens === 'Distribution'
              ? distribution(rows)
              : state.lens === 'What-if'
                ? whatIf(rows)
                : '<div class="pad">' +
                  section('Detected patterns') +
                  '<p class="muted">Counts describe observed rules within this scope. Inspect a population for evidence.</p>' +
                  queue(rows, A.filtered(state.base, f, state.base)) +
                  '</div>') +
    '</section>'
  );
}
function ruleSummary(f, rows) {
  if (!f.rule) return '';
  const r = rules[f.rule],
    before = A.filtered(state.base, f, state.base),
    baseline = A.sum(before, A.magnitude);
  return (
    '<div class="evidence-banner"><span class="row-icon purple">' +
    icon(r.type === 'scaling' ? 'scale' : r.type) +
    '</span><div><b>Observed pattern</b><p>' +
    r.description +
    ' ' +
    rows.length +
    ' keys match in ' +
    run().id +
    ', compared with ' +
    before.length +
    ' in ' +
    base().id +
    '.</p></div><span class="evidence-total">' +
    usd(A.sum(rows, A.magnitude)) +
    '<small>gross · was ' +
    usd(baseline) +
    '</small></span></div>'
  );
}
function reconcile(rows) {
  const fld = fields[grains.indexOf(state.grain)] || 'group',
    groups = new Map();
  for (const r of rows) {
    if (!groups.has(r[fld])) groups.set(r[fld], []);
    groups.get(r[fld]).push(r);
  }
  const sorted = [...groups].sort(
    (a, b) => A.sum(b[1], A.magnitude) - A.sum(a[1], A.magnitude) || a[0].localeCompare(b[0]),
  );
  const start = state.listPage * 25;
  return (
    '<div class="table-tools">' +
    fieldSelect('Grain', grains, state.grain, 'grain') +
    '<span>Ordered by gross difference</span></div>' +
    table(
      [esc(state.grain), 'Keys', 'Aladdin', 'Legacy', 'Gross |Δ|', 'Net Δ', 'Breaks'],
      sorted.slice(start, start + 25).map(([k, p]) => {
        const a = p.filter((r) => r.a),
          l = p.filter((r) => r.l);
        return tableRow([
          actionCell(k, fld === 'key' ? 'source' : 'drill', { field: fld, value: k }),
          fmt(p.length),
          a.length ? usd(A.sum(a, (r) => r.a.exposure)) : '—',
          l.length ? usd(A.sum(l, (r) => r.l.exposure)) : '—',
          usd(A.sum(p, A.magnitude)),
          usd(A.sum(p, A.delta)),
          pill(String(p.filter(A.broken).length), p.some(A.broken) ? 'amber' : 'neutral'),
        ]);
      }),
    ) +
    (!rows.length ? empty('No positions match this scope. Adjust the filters to continue.') : '') +
    '<div class="table-foot"><span>' +
    fmt(sorted.length) +
    ' ' +
    state.grain.toLowerCase() +
    ' groups · ' +
    fmt(rows.length) +
    ' comparison keys</span>' +
    (sorted.length > 25
      ? btn('Previous', 'paginate', { n: -1 }, 'text-btn') +
        'Page ' +
        (state.listPage + 1) +
        ' / ' +
        Math.ceil(sorted.length / 25) +
        btn('Next', 'paginate', { n: 1 }, 'text-btn')
      : '') +
    '</div>'
  );
}
function matrix(rows) {
  const ps = [...new Set(rows.map((r) => r.product))];
  return (
    '<div class="pad">' +
    section('Portfolio × instrument') +
    '<p class="muted">Gross exposure difference in USD. Select a cell to inspect its positions.</p>' +
    table(
      ['Portfolio', ...ps],
      portfolios
        .filter((p) => rows.some((r) => r.portfolio === p))
        .map((p) =>
          tableRow([
            p,
            ...ps.map((product) => {
              const pop = rows.filter((r) => r.portfolio === p && r.product === product);
              return pop.length
                ? btn(
                    usd(A.sum(pop, A.magnitude)),
                    'matrix',
                    { p, product },
                    'heat ' + (pop.some(A.broken) ? 'hot' : ''),
                  )
                : '—';
            }),
          ]),
        ),
    ) +
    '</div>'
  );
}
function historyLens(f) {
  const hist = runs.map((_, i) => A.filtered(i, f, state.base));
  return (
    '<div class="pad">' +
    section('Discrepancy history') +
    historyChart(
      hist.map((p) => (p.length ? A.sum(p, A.magnitude) : null)),
      'USD',
    ) +
    table(
      ['Execution', 'Valuation', 'Keys', 'Legacy', 'Aladdin', 'Gross |Δ|', 'Alignment'],
      hist.map((p, i) =>
        tableRow([
          actionCell(runs[i].id, 'chart-run', { i }),
          runs[i].date + ' · R' + runs[i].rev,
          fmt(p.length),
          p.some((r) => r.l) ? usd(A.sum(p, (r) => r.l?.exposure ?? 0)) : '—',
          p.some((r) => r.a) ? usd(A.sum(p, (r) => r.a?.exposure ?? 0)) : '—',
          p.length ? usd(A.sum(p, A.magnitude)) : '—',
          pct(A.rate(p)),
        ]),
      ),
    ) +
    '</div>'
  );
}
function population(rows) {
  const types = [
    ['Matched', A.matched],
    ['Legacy only', (r) => !r.a],
    ['Aladdin only', (r) => !r.l],
  ];
  return (
    '<div class="pad">' +
    section('Population attribution') +
    '<p class="muted">Each key belongs to one source population. Net Δ is Aladdin less legacy, with absent sides contributing zero to totals. Gross |Δ| sums absolute key-level differences.</p>' +
    table(
      ['Population', 'Keys', 'Net Δ', 'Gross |Δ|'],
      [
        ...types.map(([s, test]) => {
          const p = rows.filter(test);
          return tableRow([
            actionCell(s, 'status', { value: s }),
            fmt(p.length),
            usd(A.sum(p, A.delta)),
            usd(A.sum(p, A.magnitude)),
          ]);
        }),
        tableRow([
          '<b>Total</b>',
          fmt(rows.length),
          usd(A.sum(rows, A.delta)),
          usd(A.sum(rows, A.magnitude)),
        ]),
      ],
    ) +
    '</div>'
  );
}
function whatIf(rows) {
  const scenario = state.scenario || 'Correct inverted CDX signs';
  const test =
    scenario === 'Correct inverted CDX signs'
      ? rules.sign.test
      : scenario === 'Normalise 1.10× swap factor'
        ? rules.scale.test
        : (r) => !A.matched(r);
  const eligible = rows.filter(test);
  const hypothetical =
    scenario === 'Exclude unpaired keys'
      ? rows.filter((r) => !test(r))
      : rows.map((r) =>
          test(r)
            ? {
                ...r,
                a: {
                  ...r.a,
                  exposure: scenario === 'Correct inverted CDX signs' ? -r.a.exposure : r.a.exposure / 1.1,
                },
              }
            : r,
        );
  return (
    '<div class="pad">' +
    section('Hypothetical reconciliation', pill('Simulation', 'purple')) +
    fieldSelect(
      'Scenario',
      ['Correct inverted CDX signs', 'Normalise 1.10× swap factor', 'Exclude unpaired keys'],
      scenario,
      'scenario',
    ) +
    '<p class="muted">' +
    eligible.length +
    ' keys meet this scenario within the current investigation.</p>' +
    table(
      ['Measure', 'Actual run', 'Hypothetical'],
      [
        tableRow(['Comparison keys', fmt(rows.length), fmt(hypothetical.length)]),
        tableRow(['Breaking keys', rows.filter(A.broken).length, hypothetical.filter(A.broken).length]),
        tableRow(['Reconciliation rate', pct(A.rate(rows)), pct(A.rate(hypothetical))]),
        tableRow(['Gross difference', usd(A.sum(rows, A.magnitude)), usd(A.sum(hypothetical, A.magnitude))]),
      ],
    ) +
    '</div>'
  );
}
function distribution(rows) {
  const bins = [
      [0, 0],
      [0, 1000],
      [1000, 10000],
      [10000, 100000],
      [100000, Infinity],
    ],
    label = ['Zero', 'Up to $1k', '$1k – $10k', '$10k – $100k', 'Over $100k'];
  return (
    '<div class="pad">' +
    section('Absolute difference distribution') +
    '<p class="muted">Matched positions only. One-sided records are shown under Population.</p>' +
    bins
      .map(([lo, hi], i) => {
        const n = rows.filter(
          (r) => A.matched(r) && (i ? A.magnitude(r) > lo && A.magnitude(r) <= hi : A.magnitude(r) === 0),
        ).length;
        return (
          '<div class="bar-row"><span>' +
          label[i] +
          '</span><div><i style="width:' +
          (n / (rows.filter(A.matched).length || 1)) * 100 +
          '%"></i></div><b>' +
          fmt(n) +
          '</b></div>'
        );
      })
      .join('') +
    '</div>'
  );
}
function monitorsPage() {
  const m = monitors.find((m) => m.id === state.detail);
  if (m) return monitorDetail(m);
  return (
    heading(
      'Monitors',
      'Track recurring validation questions across runs.',
      btn(icon('plus', 15) + 'Create monitor', 'create-monitor', {}, 'btn primary'),
    ) +
    runbar() +
    '<section class="panel">' +
    section('Monitor library', pill(availableMonitors().length + ' monitors')) +
    table(
      ['Analytical question', 'Engine', 'Latest outcome', 'Value', 'History', ''],
      availableMonitors().map((m) => {
        const d = monitorData(m, state.run);
        return tableRow([
          '<strong>' + esc(m.name) + '</strong><small>' + esc(m.question) + '</small>',
          esc(m.filter.engine || 'All'),
          pill(...monitorStatus(m, d)),
          mvalue(d),
          spark(runs.map((_, i) => monitorData(m, i).value ?? 0)),
          actionCell('Inspect', 'monitor', { id: m.id }),
        ]);
      }),
    ) +
    '</section>'
  );
}
function continuity(m) {
  const population = runs.map((_, i) => monitorData(m, i).rows);
  const members = portfolios.map((name) => {
    const cells = population.map((rows) => {
      const scoped = rows.filter((r) => r.portfolio === name);
      if (!scoped.length) return 'No position';
      if (!scoped.some((r) => r.l)) return 'Aladdin only';
      return scoped.some((r) => r.a) ? 'Present' : 'Legacy only';
    });
    const prev = cells.slice(0, state.run),
      now = cells[state.run];
    const note =
      now === 'Legacy only'
        ? prev.includes('Present')
          ? 'Intermittent'
          : 'Persistently missing'
        : now === 'No position'
          ? 'Absent'
          : now === 'Aladdin only'
            ? 'Aladdin only'
            : prev.at(-1) === 'Legacy only'
              ? 'Returning'
              : prev.length && !prev.includes('Present')
                ? 'New membership'
                : prev.includes('Legacy only')
                  ? 'Intermittent'
                  : 'Continuous';
    return { name, cells, note };
  });
  const order = [
    'Intermittent',
    'Returning',
    'Persistently missing',
    'New membership',
    'Aladdin only',
    'Absent',
    'Continuous',
  ];
  const show = members
    .filter((p) => !state.fxExceptions || p.note !== 'Continuous')
    .sort((a, b) => order.indexOf(a.note) - order.indexOf(b.note));
  const changed = members.filter((p) => p.cells[state.base] !== p.cells[state.run]);
  return (
    '<div class="pad continuity">' +
    section(
      'Portfolio continuity',
      btn(state.fxExceptions ? 'Show all portfolios' : 'Show exceptions', 'fx-exceptions', {}, 'btn'),
    ) +
    '<p class="muted">Membership changed in ' +
    changed.length +
    ' portfolios since ' +
    base().id +
    '. Select a cell to inspect the source positions.</p><div class="legend">' +
    pill('● Present', 'green') +
    pill('◐ Legacy only', 'amber') +
    pill('— No position') +
    '</div>' +
    table(
      [
        'Portfolio',
        ...runs.map(
          (r, i) =>
            '<span class="' +
            (i === state.run ? 'current-run' : '') +
            '">' +
            r.date +
            ' / R' +
            r.rev +
            '</span>',
        ),
        'Through selected run',
      ],
      show.map(({ name, cells, note }) =>
        tableRow([
          esc(name),
          ...cells.map((v, i) =>
            btn(
              '<span class="sr">' +
                esc(name) +
                ' ' +
                runs[i].id +
                ' ' +
                v +
                '</span>' +
                (v === 'Present' ? '●' : v === 'Legacy only' ? '◐' : v === 'Aladdin only' ? '◑' : '—'),
              'continuity',
              { p: name, i, id: m.id },
              'matrix-cell ' +
                (v === 'Present' ? 'green' : v === 'Legacy only' ? 'amber' : '') +
                (i === state.run ? ' current-cell' : ''),
            ),
          ),
          note === 'Continuous'
            ? note
            : pill(note, note === 'Returning' ? 'green' : note === 'Intermittent' ? 'purple' : 'amber'),
        ]),
      ),
    ) +
    '</div>'
  );
}
function monitorDetail(m) {
  const d = monitorData(m, state.run),
    b = monitorData(m, state.base),
    [s, t] = monitorStatus(m, d),
    counts = m.metric === 'ID coverage',
    isFX = m.metric === 'Missing portfolios',
    sign = m.metric === 'Inverted signs';
  const evidence = d.bad.length ? 'Inspect affected population' : 'Inspect evaluated population';
  const diff = d.value != null && b.value != null ? Number((d.value - b.value).toFixed(1)) : null;
  return (
    btn(icon('left', 14) + 'Monitor library', 'nav', { page: 'monitors' }, 'back') +
    heading(m.name, m.question, pill(s, t)) +
    runbar() +
    '<section class="panel">' +
    section(
      'Monitor evaluation',
      btn(evidence + ' ' + icon('arrow', 14), 'monitor-evidence', { id: m.id }, 'text-btn'),
    ) +
    stats([
      [
        m.metric,
        mvalue(d),
        sign && d.rows.length ? pct((100 * d.bad.length) / d.rows.length) + ' of matched positions' : '',
      ],
      ['Change vs comparison', diff == null ? '—' : signed(diff) + (counts ? ' pp' : '')],
      [counts ? 'Eligible agreements' : sign ? 'Matched positions' : 'Eligible keys', fmt(d.rows.length)],
      [
        counts ? 'Missing IDs' : isFX ? 'Missing positions' : 'Affected portfolios',
        fmt(counts || isFX ? d.bad.length : uniq(d.bad, 'portfolio')),
      ],
    ]) +
    '<div class="detail-note">' +
    esc(
      m.mode === 'Informational'
        ? 'Informational measure'
        : 'Expected ' + (counts ? '≥ ' : '≤ ') + m.target + (counts ? '%' : ''),
    ) +
    ' · ' +
    esc(filtersText(m.filter)) +
    ' · Saved baseline ' +
    runs[m.base].id +
    ' (' +
    mvalue(monitorData(m, m.base)) +
    ')' +
    (m.ref ? ' · ' + esc(m.ref) : '') +
    '</div></section><section class="panel spaced">' +
    (isFX
      ? continuity(m)
      : '<div class="pad">' +
        section(counts ? 'Coverage through time' : 'Outcome through time') +
        historyChart(
          runs.map((_, i) => {
            const x = monitorData(m, i);
            return x.rows.length ? x.value : null;
          }),
          counts ? 'Alignment' : 'Count',
        ) +
        table(
          [
            'Run',
            'Valuation',
            counts ? 'Eligible' : 'Evaluated',
            counts ? 'Populated' : 'Affected',
            counts ? 'Missing' : 'Gross affected |Δ|',
            sign ? 'Opposite signs (%)' : m.metric,
          ],
          runs.map((r, i) => {
            const x = monitorData(m, i);
            return tableRow([
              actionCell(r.id, 'chart-run', { i }),
              r.date + ' / R' + r.rev,
              fmt(x.rows.length),
              fmt(counts ? x.rows.length - x.bad.length : x.bad.length),
              counts ? fmt(x.bad.length) : usd(A.sum(x.bad, A.magnitude)),
              sign ? pct(x.rows.length ? (100 * x.bad.length) / x.rows.length : null) : mvalue(x),
            ]);
          }),
        ) +
        '</div>') +
    '</section>' +
    (counts
      ? '<section class="panel spaced pad">' +
        section('Coverage by portfolio') +
        coverageBreakdown(m, d, b) +
        '</section>'
      : '') +
    (sign
      ? '<section class="panel spaced pad">' +
        section('Direction evidence') +
        stats([
          [
            'Near −1× ratio',
            d.rows.filter((r) => r.l.exposure !== 0 && Math.abs(r.a.exposure / r.l.exposure + 1) < 0.01)
              .length,
          ],
          [
            'Near +1× ratio',
            d.rows.filter((r) => r.l.exposure !== 0 && Math.abs(r.a.exposure / r.l.exposure - 1) < 0.01)
              .length,
          ],
          [
            'Other / undefined',
            d.rows.filter((r) => !r.l.exposure || Math.abs(Math.abs(r.a.exposure / r.l.exposure) - 1) >= 0.01)
              .length,
          ],
          ['Affected net Δ', usd(A.sum(d.bad, A.delta))],
        ]) +
        btn('Inspect residual breaks ' + icon('arrow', 14), 'residual', { id: m.id }, 'text-btn') +
        '</section>'
      : '') +
    linkedFindings(m.id)
  );
}
function coverageBreakdown(m, d, b) {
  const keys = new Map(b.rows.map((r) => [r.key, r]));
  const fixed = d.rows.filter((r) => keys.has(r.key) && A.missing(keys.get(r.key)) && !A.missing(r)).length;
  return (
    '<p class="muted">' +
    fixed +
    ' previously incomplete agreements now have an identifier. Eligible population changed by ' +
    signed(d.rows.length - b.rows.length) +
    ' agreements.</p>' +
    table(
      ['Portfolio', 'Eligible', 'Missing', 'Coverage'],
      portfolios.map((p) => {
        const rows = d.rows.filter((r) => r.portfolio === p),
          n = rows.filter(A.missing).length;
        return tableRow([
          actionCell(p, 'coverage', { p, id: m.id }),
          rows.length,
          n,
          pct(rows.length ? (1 - n / rows.length) * 100 : null),
        ]);
      }),
    )
  );
}
function linkedFindings(id) {
  const list = findings.filter(
    (f) => f.monitor === id || monitors.find((m) => m.id === id)?.finding === f.id,
  );
  return list.length
    ? '<section class="panel spaced">' +
        section('Related findings') +
        list
          .map((f) =>
            btn(
              esc(f.id + ' · ' + f.name) + ' ' + pill(f.status) + ' ' + icon('chev', 14),
              'finding',
              { id: f.id },
              'related',
            ),
          )
          .join('') +
        '</section>'
    : '';
}
const statuses = ['Suspected', 'Confirmed', 'Acknowledged', 'Fixed', 'Verified', 'Accepted'];
function findingTest(f, r) {
  if (!A.matches(r, f.filter) || (f.restrict && !f.keys?.includes(r.key))) return false;
  return f.condition && rules[f.condition] ? rules[f.condition].test(r) : A.broken(r);
}
function findingRows(f, t) {
  return snapshots[t].filter((r) => findingTest(f, r));
}
function verification(f, execution = state.run) {
  const recorded = f.keys || findingRows(f, f.run).map((r) => r.key);
  const current = new Map(snapshots[execution].map((r) => [r.key, r]));
  const present = recorded.filter((k) => current.get(k) && A.matched(current.get(k))).length;
  const affected = findingRows(f, execution);
  return {
    recorded,
    present,
    affected,
    ready: execution > f.run && recorded.length > 0 && present === recorded.length && !affected.length,
  };
}
function findingsPage() {
  const f = findings.find((f) => f.id === state.detail);
  if (f) return findingDetail(f);
  const rows = scope(),
    breaks = rows.filter(A.broken);
  const covered = breaks.filter((r) =>
    findings.some(
      (f) => ['Confirmed', 'Acknowledged', 'Fixed', 'Verified'].includes(f.status) && findingTest(f, r),
    ),
  );
  const accepted = breaks.filter(
    (r) => !covered.includes(r) && findings.some((f) => f.status === 'Accepted' && findingTest(f, r)),
  );
  const unexplained = breaks.filter((r) => !covered.includes(r) && !accepted.includes(r));
  const shown = findings.filter(
    (f) => !f.filter.engine || state.engine === 'All' || f.filter.engine === state.engine,
  );
  return (
    heading(
      'Findings & readiness',
      'Review documented issues, verify fixes and assess barriers to sign-off.',
      btn(icon('plus', 15) + 'Draft finding', 'draft', {}, 'btn primary'),
    ) +
    runbar() +
    '<section class="panel">' +
    section(
      'Readiness assessment',
      pill(breaks.length ? 'Open breaks' : 'Aligned', breaks.length ? 'amber' : 'green'),
    ) +
    stats([
      ['Breaking keys', fmt(breaks.length)],
      ['Reviewed known issues', fmt(covered.length) + ' keys'],
      ['Unexplained breaks', fmt(unexplained.length)],
      ['Accepted keys', fmt(accepted.length)],
    ]) +
    '<div class="detail-note">Each breaking key is counted once. ' +
    fmt(breaks.filter((r) => !A.matched(r) || A.missing(r)).length) +
    ' breaks involve population or identifier coverage. Resolving all reviewed known issues could close ' +
    covered.length +
    ' breaks if other checks also pass.</div></section><section class="panel spaced">' +
    section('Finding register', pill(shown.length + ' findings')) +
    table(
      ['Finding', 'Status', 'Reference', 'Affected now', 'Gross |Δ|', ''],
      shown.map((f) => {
        const p = findingRows(f, state.run);
        return tableRow([
          '<strong>' +
            esc(f.name) +
            '</strong><small>' +
            esc(f.id) +
            ' · Captured ' +
            runs[f.run].id +
            '</small>',
          pill(f.status, f.status === 'Verified' ? 'green' : 'purple'),
          esc(f.ref || '—'),
          p.length,
          usd(A.sum(p, A.magnitude)),
          actionCell('Review', 'finding', { id: f.id }),
        ]);
      }),
    ) +
    (!shown.length ? empty('No findings for this engine.') : '') +
    '</section><section class="panel spaced">' +
    section('Unexplained barriers') +
    queue(
      unexplained,
      scope(state.base).filter(
        (r) => !findings.some((f) => !['Suspected'].includes(f.status) && findingTest(f, r)),
      ),
      true,
    ) +
    '</section>'
  );
}
function findingDetail(f) {
  const v = verification(f),
    mon = monitors.find((m) => m.id === f.monitor || m.finding === f.id);
  return (
    btn(icon('left', 14) + 'Finding register', 'nav', { page: 'findings' }, 'back') +
    heading(f.name, f.id + ' · Captured ' + runtext(f.run), pill(f.status, 'purple')) +
    runbar() +
    '<section class="panel pad">' +
    section('Finding evidence', btn('Edit finding', 'edit-finding', { id: f.id })) +
    stats([
      ['Affected now', v.affected.length],
      ['Gross |Δ|', usd(A.sum(v.affected, A.magnitude))],
      ['Original keys matched', v.present + ' / ' + v.recorded.length],
      ['Defect reference', f.ref || '—'],
    ]) +
    [
      ['Observed behaviour', f.observed],
      ['Expected behaviour', f.expected],
      ['Working hypothesis', f.hypothesis || 'None recorded'],
      ['Captured scope', filtersText(f.filter) + (f.condition ? ' / ' + rules[f.condition].title : '')],
    ]
      .map(([h, s]) => '<div class="fact"><b>' + h + '</b><p>' + esc(s) + '</p></div>')
      .join('') +
    '<div class="actions">' +
    btn('Open captured evidence', 'finding-evidence', { id: f.id }) +
    (mon
      ? btn('Open monitor', 'monitor', { id: mon.id })
      : btn('Create linked monitor', 'finding-monitor', { id: f.id })) +
    btn('Copy context', 'copy', { id: f.id }) +
    '</div></section><section class="panel spaced pad">' +
    section(
      'Fix verification',
      f.verifiedRun != null ? pill('Verified on ' + runs[f.verifiedRun].id, 'green') : '',
    ) +
    '<p>' +
    (v.ready
      ? 'All originally affected keys are matched and the recorded condition has cleared.'
      : v.affected.length
        ? v.affected.length + ' keys still meet the recorded condition.'
        : 'Verification needs a later run with every original key matched and the recorded condition cleared.') +
    '</p><div class="actions">' +
    (v.ready && f.status !== 'Verified'
      ? btn(icon('check', 15) + 'Verify fix on ' + run().id, 'verify', { id: f.id }, 'btn primary')
      : '') +
    btn('Inspect remaining population breaks', 'finding-residual', { id: f.id }) +
    '</div></section><section class="panel spaced pad">' +
    section('Affected keys over time') +
    historyChart(
      runs.map((_, i) => findingRows(f, i).length),
      'Count',
    ) +
    '</section>'
  );
}
function render() {
  const content =
    state.page === 'explore'
      ? explore()
      : state.page === 'monitors'
        ? monitorsPage()
        : state.page === 'findings'
          ? findingsPage()
          : pulse();
  app.innerHTML =
    shell() +
    content +
    '</main><footer><span class="foot-mark">' +
    icon('wave', 14) +
    ' Meridian Workbench</span><span>Synthetic validation data · USD</span></footer></div>';
  document.title = (views[state.page] || 'Pulse') + ' · Meridian';
}
function showDialog(title, body, wide = false) {
  if (!dialog.open) {
    dialog.showModal();
  }
  dialog.className = wide ? 'wide' : '';
  dialog.innerHTML =
    '<div class="dialog-head"><h2 id="dialog-title">' +
    esc(title) +
    '</h2>' +
    btn('<span class="sr">Close dialog</span>' + icon('close'), 'close', {}, 'icon-btn') +
    '</div>' +
    body;
  const first = dialog.querySelector('input:not([type=hidden]),textarea,select');
  if (first) first.focus();
}
function closeDialog() {
  if (dialog.open) dialog.close();
  modal = null;
}
function runDialog(kind = 'run') {
  modal = { type: 'runs', kind };
  showDialog(
    kind === 'base' ? 'Comparison baseline' : 'Run history',
    '<div class="dialog-body"><p class="muted">Select ' +
      (kind === 'base' ? 'a comparison baseline' : 'an active execution') +
      '. All publication times are UTC.</p>' +
      [...runs]
        .reverse()
        .map((r, j) => {
          const i = runs.length - 1 - j;
          return (
            '<button class="run-choice" data-do="select-run" data-kind="' +
            kind +
            '" data-i="' +
            i +
            '" ' +
            (kind === 'base' && i === state.run ? 'disabled' : '') +
            '><span class="row-icon purple">' +
            icon('layers') +
            '</span><span><b>' +
            r.id +
            ' · ' +
            r.note +
            '</b><small>Valuation ' +
            r.date +
            ' 2026 · R' +
            r.rev +
            ' · Published ' +
            r.time +
            '</small></span>' +
            ((kind === 'run' ? state.run : state.base) === i
              ? pill('Selected', 'purple')
              : icon('chev', 14)) +
            '</button>'
          );
        })
        .join('') +
      '</div>',
  );
}
function selectRun(i, kind) {
  closeDialog();
  const p =
    kind === 'base'
      ? { base: i, baselinePinned: true }
      : { run: i, base: state.baselinePinned && state.base !== i ? state.base : i ? i - 1 : 1 };
  go({ ...p, listPage: 0 });
}
const input = (name, label, value = '', required = false, type = 'text') =>
  '<label>' +
  esc(label) +
  '<input name="' +
  name +
  '" type="' +
  type +
  '" value="' +
  esc(value) +
  '" ' +
  (required ? 'required' : '') +
  (type === 'number' ? ' min="0" step="any"' : '') +
  '></label>';
const textarea = (name, label, value = '', required = false) =>
  '<label>' +
  esc(label) +
  '<textarea name="' +
  name +
  '" rows="2" ' +
  (required ? 'required' : '') +
  '>' +
  esc(value) +
  '</textarea></label>';
const select = (name, label, opts, val) =>
  '<label>' +
  esc(label) +
  '<select name="' +
  name +
  '">' +
  opts
    .map((o) => {
      const [v, l] = Array.isArray(o) ? o : [o, o];
      return '<option value="' + esc(v) + '" ' + (v === val ? 'selected' : '') + '>' + esc(l) + '</option>';
    })
    .join('') +
  '</select></label>';
function form(type, body, submit) {
  return (
    '<form data-form="' +
    type +
    '"><div class="form-body">' +
    body +
    '</div><div class="form-foot">' +
    btn('Cancel', 'close') +
    '<button type="submit" class="btn primary">' +
    submit +
    '</button></div></form>'
  );
}
function filtersDialog() {
  const f = filter();
  showDialog(
    'Investigation filters',
    form(
      'filters',
      input('search', 'Search keys, groups or portfolios', f.search) +
        select('engine', 'Engine', [['', 'All engines'], 'DES', 'CES'], f.engine) +
        select(
          'product',
          'Instrument',
          [['', 'All instruments'], ...RiskData.products.map((p) => [p.code, p.name + ' (' + p.code + ')'])],
          f.product,
        ) +
        select('portfolio', 'Portfolio', [['', 'All portfolios'], ...portfolios], f.portfolio) +
        select(
          'status',
          'Comparison status',
          [
            ['', 'All comparisons'],
            'Break',
            'Aligned',
            'Matched',
            'Legacy only',
            'Aladdin only',
            'Missing ID',
          ],
          f.status,
        ),
      'Apply filters',
    ),
  );
}
function sourceDialog(key, t = state.run) {
  const r = snapshots[t].find((x) => x.key === key);
  modal = { type: 'source', key, t };
  if (!r) {
    showDialog(key, empty('Position absent in this execution.'));
    return;
  }
  const rows = [
    ['Exposure (USD)', r.l && exact(r.l.exposure), r.a && exact(r.a.exposure)],
    ['Direction', r.l?.direction, r.a?.direction],
    ['Input factor', r.l?.factor, r.a?.factor],
    ['Reference exposure', r.l && exact(r.l.reference), r.a && exact(r.a.reference)],
    ...(r.engine === 'CES' ? [['Counterparty ID', r.l?.counterparty, r.a?.counterparty]] : []),
    ['Calculator', r.l && 'LEG-' + r.product + '-v3', r.a && 'ALD-' + r.product + '-v2'],
    ['Source record', r.l && 'L/' + runs[t].id + '/' + key, r.a && 'A/' + runs[t].id + '/' + key],
    ['Warnings', r.l ? 'None' : null, r.a ? (A.missing(r) ? 'Identifier missing' : 'None') : null],
  ];
  const ratio = A.matched(r) && r.l.exposure ? r.a.exposure / r.l.exposure : null;
  showDialog(
    key + ' · Source comparison',
    '<div class="dialog-body"><div class="source-meta">' +
      pill(r.engine, 'purple') +
      ' ' +
      esc(r.portfolio) +
      ' · ' +
      esc(r.instrument) +
      '<small>' +
      runtext(t) +
      ' / R' +
      runs[t].rev +
      ' · Compare ' +
      base().id +
      ' · Position key</small></div>' +
      stats([
        ['Net difference', usd(A.delta(r))],
        ['Relative Δ', ratio == null ? '—' : pct((A.delta(r) / Math.abs(r.l.exposure)) * 100)],
        ['Exposure ratio', ratio == null ? '—' : ratio.toFixed(3) + '×'],
        ['Source records', Number(!!r.a) + Number(!!r.l)],
      ]) +
      table(
        ['Source field', 'Legacy', 'Aladdin'],
        rows.map(([label, l, a]) =>
          tableRow([
            label,
            '<span>' + esc(l ?? (r.l ? 'Missing' : 'Absent')) + '</span>',
            '<span class="' +
              (l !== a ? 'highlight' : '') +
              '">' +
              esc(a ?? (r.a ? 'Missing' : 'Absent')) +
              '</span>',
          ]),
        ),
      ) +
      '<div class="callout">' +
      (A.matched(r)
        ? 'Both sources contain this key. ' +
          (A.sign(r)
            ? 'The exposure signs are opposite.'
            : A.scale(r)
              ? 'The Aladdin-to-legacy ratio is 1.10×.'
              : A.missing(r)
                ? 'The Aladdin identifier is missing.'
                : 'The signed exposure difference is ' + exact(A.delta(r)) + '.')
        : 'This key appears in ' + (r.l ? 'legacy only.' : 'Aladdin only.')) +
      '</div>' +
      section('Exposure difference by execution') +
      table(
        runs.map((x) => x.id),
        [
          tableRow(
            snapshots.map((pop) => {
              const v = pop.find((x) => x.key === key);
              return v ? (A.matched(v) ? usd(A.delta(v)) : v.a ? 'Aladdin only' : 'Legacy only') : 'Absent';
            }),
          ),
        ],
      ) +
      sourceFindings(r, t) +
      '<div class="actions">' +
      btn(icon('copy', 14) + 'Copy evidence', 'copy', { key, t }) +
      btn('Draft finding', 'source-draft', { key, t }, 'btn primary') +
      '</div></div>',
    true,
  );
}
function sourceFindings(r, t) {
  const related = findings.filter(
    (f) => findingTest(f, r) || f.keys?.includes(r.key) || findingRows(f, f.run).some((x) => x.key === r.key),
  );
  return related.length
    ? '<div class="source-findings">Linked evidence ' +
        related
          .map((f) =>
            btn(esc(f.id + ' · ' + f.name) + ' ' + icon('chev', 12), 'finding', { id: f.id }, 'text-btn'),
          )
          .join('') +
        '</div>'
    : '';
}
function draftDialog(f = null, context = null, t = state.run) {
  const fl = context || filter(),
    pop = A.filtered(t, fl, state.base),
    condition = f?.condition || fl.rule || '',
    stable = { ...fl };
  delete stable.rule;
  delete stable.status;
  delete stable.change;
  modal = {
    type: 'draft',
    f,
    fl: f?.filter || stable,
    t: f?.run ?? t,
    condition,
    keys: f?.keys || pop.filter(A.broken).map((r) => r.key),
    restrict: f?.restrict || !!(fl.status || fl.change),
  };
  const detected = condition
    ? rules[condition].description
    : 'There are ' + pop.filter(A.broken).length + ' breaking keys in the selected population.';
  showDialog(
    f ? 'Edit finding' : 'Draft finding',
    form(
      'draft',
      '<div class="form-context">' +
        icon('layers', 15) +
        esc(filtersText(fl)) +
        ' · ' +
        runs[t].id +
        '</div>' +
        input('name', 'Finding title', f?.name || (condition ? rules[condition].title : ''), true) +
        textarea('observed', 'Observed behaviour', f?.observed || detected, true) +
        textarea(
          'expected',
          'Expected behaviour',
          f?.expected || 'Matched records should reconcile within the configured tolerance.',
          true,
        ) +
        textarea('hypothesis', 'Working hypothesis (optional)', f?.hypothesis) +
        select(
          'condition',
          'Evidence condition',
          [['', 'Any breaking key'], ...Object.entries(rules).map(([k, r]) => [k, r.title])],
          condition,
        ) +
        select(
          'status',
          'Investigation status',
          statuses.filter((s) => s !== 'Verified' || f?.status === 'Verified'),
          f?.status || 'Suspected',
        ) +
        input('ref', 'External defect reference (optional)', f?.ref),
      'Save finding',
    ),
  );
}
function createMonitor(f = null, finding = '') {
  const fl = { ...(f || filter()) };
  let metric =
    fl.rule === 'sign' || fl.product === 'CDX'
      ? 'Inverted signs'
      : fl.engine === 'CES' || fl.rule === 'cpty'
        ? 'ID coverage'
        : fl.product === 'FXF' || fl.rule === 'fx'
          ? 'Missing portfolios'
          : 'Breaking keys';
  // Inversion and coverage metrics require their eligible denominator, including healthy rows.
  if (fl.rule === 'sign') {
    fl.product = 'CDX';
    delete fl.rule;
  }
  if (fl.rule === 'cpty') {
    fl.engine = 'CES';
    delete fl.rule;
  }
  if (fl.rule === 'fx') {
    fl.product = 'FXF';
    delete fl.rule;
  }
  modal = { type: 'create-monitor', fl, finding };
  showDialog(
    'Create monitor',
    form(
      'monitor',
      '<div class="form-context">' +
        icon('filter', 14) +
        'Captured population · ' +
        esc(filtersText(fl)) +
        '</div>' +
        input('name', 'Monitor name', '', true) +
        textarea('question', 'Analytical question', '', true) +
        select(
          'metric',
          'Measure',
          ['Breaking keys', 'Inverted signs', 'ID coverage', 'Missing portfolios'],
          metric,
        ) +
        select('mode', 'Evaluation', ['Threshold', 'Informational'], 'Threshold') +
        input(
          'target',
          'Passing threshold (maximum count or minimum coverage %) ',
          metric === 'ID coverage' ? 100 : 0,
          true,
          'number',
        ) +
        select(
          'base',
          'Historical baseline',
          runs.map((r, i) => [String(i), runtext(i)]),
          String(state.base),
        ) +
        select(
          'finding',
          'Related finding',
          [['', 'None'], ...findings.map((f) => [f.id, f.id + ' · ' + f.name])],
          finding,
        ) +
        input('ref', 'External reference (optional)'),
      'Create monitor',
    ),
  );
}
function investigate(fl, other = {}) {
  closeDialog();
  go({
    page: 'explore',
    engine: fl.engine || 'All',
    filters: { ...fl },
    grain: fl.key || fl.product || fl.rule || fl.change || fl.status ? 'Position' : 'Group',
    lens: 'Reconciliation',
    listPage: 0,
    detail: null,
    ...other,
  });
}
function searchDialog() {
  modal = { type: 'search' };
  showDialog(
    'Search workspace',
    '<div class="dialog-body"><input id="global-search" aria-label="Search workspace" placeholder="Search pages, monitors, findings or position keys…"><div id="results"></div></div>',
  );
  searchResults('');
}
function searchResults(q) {
  const res = document.querySelector('#results');
  if (!res) return;
  const list = [
    ...Object.entries(views).map(([page, v]) => [v, 'Workspace', 'nav', { page }]),
    ...monitors.map((m) => [m.name, 'Monitor', 'monitor', { id: m.id }]),
    ...findings.map((f) => [f.name, 'Finding', 'finding', { id: f.id }]),
    ...snapshots[state.run].map((r) => [r.key, r.portfolio, 'source', { value: r.key }]),
  ]
    .filter(([s, d]) => (s + ' ' + d).toLowerCase().includes(q.toLowerCase()))
    .slice(0, 12);
  res.innerHTML =
    list
      .map(([s, d, act, p]) =>
        btn('<span>' + esc(s) + '</span><small>' + esc(d) + '</small>', act, p, 'search-result'),
      )
      .join('') || empty('No matching results.');
}
function nav(page) {
  closeDialog();
  go({ page, detail: null, listPage: 0 });
}
async function copyEvidence(p) {
  const f = findings.find((f) => f.id === p.id),
    r = p.key && snapshots[p.t].find((r) => r.key === p.key);
  const text = f
    ? [
        f.id + ' ' + f.name,
        f.observed,
        'Expected: ' + f.expected,
        'Hypothesis: ' + f.hypothesis,
        'Evidence: ' + runtext(f.run) + ' · ' + filtersText(f.filter),
        f.ref,
      ].join('\n')
    : [
        r.key + ' · ' + r.portfolio,
        runtext(p.t) + ' · Compared with ' + base().id,
        'Legacy: ' + (r.l ? exact(r.l.exposure) : 'Absent'),
        'Aladdin: ' + (r.a ? exact(r.a.exposure) : 'Absent'),
        'Difference: ' + exact(A.delta(r)),
        'Tolerance: USD 1,000',
        'Scope: ' + filtersText(filter()),
      ].join('\n');
  try {
    await navigator.clipboard.writeText(text);
    notify('Evidence copied');
  } catch {
    showDialog(
      'Copy investigation context',
      '<div class="dialog-body">' + textarea('evidence', 'Select and copy the evidence', text) + '</div>',
    );
    dialog.querySelector('textarea').select();
  }
}
document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-do]');
  if (!el) return;
  const p = el.dataset,
    m = monitors.find((x) => x.id === p.id),
    f = findings.find((x) => x.id === p.id),
    fl = filter();
  switch (p.do) {
    case 'back':
      history.back();
      break;
    case 'close':
      closeDialog();
      break;
    case 'search':
      searchDialog();
      break;
    case 'nav':
      nav(p.page);
      break;
    case 'engine': {
      const next = { ...state.filters };
      delete next.engine;
      go({ engine: p.engine, detail: null, filters: next, listPage: 0 });
      break;
    }
    case 'runs':
      runDialog(p.kind);
      break;
    case 'select-run':
      selectRun(+p.i, p.kind);
      break;
    case 'chart-run':
      selectRun(+p.i, 'run');
      break;
    case 'rule':
      investigate({
        ...(state.page === 'explore' ? fl : {}),
        engine: rules[p.rule].engine,
        rule: p.rule,
        ...(p.keys ? { keys: JSON.parse(p.keys) } : {}),
      });
      break;
    case 'change':
      investigate({ engine: state.engine, change: p.key });
      break;
    case 'attrib':
      investigate({ engine: state.engine }, { lens: 'Population' });
      break;
    case 'filters':
      filtersDialog();
      break;
    case 'remove-filter': {
      const next = { ...fl };
      delete next[p.key];
      go({ filters: next, engine: p.key === 'engine' ? 'All' : state.engine, listPage: 0 });
      break;
    }
    case 'lens':
      go({ lens: p.value });
      break;
    case 'drill':
      go({
        filters: { ...fl, [p.field]: p.value },
        grain: grains[Math.min(4, fields.indexOf(p.field) + 1)],
        listPage: 0,
      });
      break;
    case 'paginate': {
      const total = uniq(investigation(), fields[grains.indexOf(state.grain)]);
      go(
        { listPage: Math.min(Math.max(0, Math.ceil(total / 25) - 1), Math.max(0, state.listPage + +p.n)) },
        true,
      );
      break;
    }
    case 'status':
      investigate({ ...fl, status: p.value });
      break;
    case 'matrix':
      investigate({ ...fl, product: p.product, portfolio: p.p });
      break;
    case 'source':
      sourceDialog(p.value, state.page === 'explore' && fl.change === 'departed' ? state.base : state.run);
      break;
    case 'source-draft':
      draftDialog(null, { engine: snapshots[p.t].find((x) => x.key === p.key).engine, key: p.key }, +p.t);
      break;
    case 'create-monitor':
      createMonitor(state.page === 'explore' ? fl : { engine: state.engine });
      break;
    case 'draft':
      draftDialog(null, state.page === 'explore' ? fl : { engine: state.engine });
      break;
    case 'edit-finding':
      draftDialog(f, f.filter, f.run);
      break;
    case 'monitor':
      closeDialog();
      go({ page: 'monitors', detail: m.id, engine: m.filter.engine || 'All' });
      break;
    case 'finding':
      closeDialog();
      go({ page: 'findings', detail: f.id, engine: f.filter.engine || 'All' });
      break;
    case 'finding-monitor':
      createMonitor(
        {
          ...f.filter,
          ...(f.restrict ? { keys: f.keys } : {}),
          ...(f.condition ? { rule: f.condition } : {}),
        },
        f.id,
      );
      break;
    case 'monitor-evidence': {
      const d = monitorData(m, state.run),
        filter = { ...m.filter };
      if (d.bad.length) {
        if (m.metric === 'Inverted signs') filter.rule = 'sign';
        else if (m.metric === 'ID coverage') filter.rule = 'cpty';
        else if (m.metric === 'Missing portfolios') filter.keys = d.bad.map((r) => r.key);
        else filter.status = 'Break';
      } else if (m.metric === 'Inverted signs') filter.status = 'Matched';
      else if (m.metric === 'ID coverage') filter.engine = 'CES';
      investigate(filter, { grain: 'Position', ...(m.filter.change ? { base: m.filterBase } : {}) });
      break;
    }
    case 'coverage':
      investigate({ ...m.filter, engine: 'CES', portfolio: p.p, status: 'Missing ID' });
      break;
    case 'fx-exceptions':
      go({ fxExceptions: !state.fxExceptions }, true);
      break;
    case 'continuity':
      investigate(
        { ...m.filter, portfolio: p.p },
        { run: +p.i, base: +p.i === state.base ? (+p.i ? +p.i - 1 : 1) : state.base, grain: 'Position' },
      );
      break;
    case 'residual':
      investigate({ ...m.filter, status: 'Break' });
      break;
    case 'finding-residual':
      investigate({ ...f.filter, ...(f.restrict ? { keys: f.keys } : {}), status: 'Break' });
      break;
    case 'finding-evidence':
      investigate(
        {
          ...f.filter,
          ...(f.restrict ? { keys: f.keys } : {}),
          ...(f.condition ? { rule: f.condition } : { status: 'Break' }),
        },
        { run: f.run, base: f.run === state.base ? (f.run ? f.run - 1 : 1) : state.base },
      );
      break;
    case 'verify':
      if (verification(f).ready) {
        f.status = 'Verified';
        f.verifiedRun = state.run;
        save();
        render();
        notify('Fix verification recorded for ' + run().id);
      }
      break;
    case 'copy':
      copyEvidence(p);
      break;
  }
});
document.addEventListener('change', (event) => {
  const el = event.target;
  if (el.dataset.input === 'metric') go({ metric: el.value }, true);
  if (el.dataset.input === 'scenario') go({ scenario: el.value }, true);
  if (el.dataset.input === 'grain') go({ grain: el.value, listPage: 0 });
  if (el.name === 'metric' && modal?.type === 'create-monitor') {
    el.form.elements.target.value = el.value === 'ID coverage' ? 100 : 0;
  }
  if (el.name === 'mode' && modal?.type === 'create-monitor')
    el.form.elements.target.disabled = el.value === 'Informational';
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'global-search') searchResults(e.target.value);
});
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    searchDialog();
  }
  if (e.key === 'Enter' && e.target.tagName.toLowerCase() === 'g')
    e.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
});
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) closeDialog();
});
dialog.addEventListener('cancel', () => {
  modal = null;
});
document.addEventListener('submit', (e) => {
  const form = e.target;
  e.preventDefault();
  const v = Object.fromEntries(new FormData(form));
  Object.keys(v).forEach((k) => (v[k] = v[k].trim()));
  if (form.dataset.form === 'filters') {
    const next = { ...state.filters, ...v };
    Object.keys(next).forEach((k) => {
      if (!next[k]) delete next[k];
    });
    closeDialog();
    go({ filters: next, engine: v.engine || 'All', listPage: 0 });
    return;
  }
  if (form.dataset.form === 'monitor') {
    if (v.mode === 'Threshold' && (+v.target < 0 || (v.metric === 'ID coverage' && +v.target > 100))) {
      notify('Enter a valid threshold for this measure.');
      return;
    }
    const m = {
      ...v,
      id: 'M-' + String(monitors.length + 1).padStart(3, '0'),
      target: +v.target || 0,
      base: +v.base,
      filter: modal.fl,
      filterBase: state.base,
    };
    monitors.push(m);
    save();
    closeDialog();
    go({ page: 'monitors', detail: m.id, engine: m.filter.engine || 'All' });
    notify('Monitor created');
    return;
  }
  if (form.dataset.form === 'draft') {
    const f = modal.f || {
      id: 'F-' + String(findings.length + 1).padStart(3, '0'),
      filter: modal.fl,
      run: modal.t,
    };
    Object.assign(f, v);
    f.restrict = modal.restrict;
    f.keys = modal.keys;
    f.keys = findingRows(f, f.run).map((r) => r.key);
    if (f.status === 'Verified' && (f.verifiedRun == null || !verification(f, f.verifiedRun).ready))
      f.status = 'Fixed';
    if (f.status !== 'Verified') delete f.verifiedRun;
    if (!modal.f) findings.push(f);
    save();
    closeDialog();
    go({ page: 'findings', detail: f.id, engine: f.filter.engine || 'All' });
    notify('Finding saved');
  }
});
render();
