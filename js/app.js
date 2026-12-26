'use strict';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const main = $('main'),
  finder = $('#finder'),
  drawer = $('#sidebar');
const icon = (name) => `<svg aria-hidden="true" viewBox="0 0 24 24">${icons[name]}</svg>`;
$$('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const escapeHTML = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const number = (n) => n.toLocaleString('fa-IR');
const read = (key) => {
  try {
    return localStorage.getItem('hookDocs:' + key);
  } catch {
    return null;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem('hookDocs:' + key, value);
  } catch {
    /* Storage may be disabled for file URLs. */
  }
};
const versions = [...new Set(hooks.flatMap((h) => h.changelog.map((c) => c.version)))].sort((a, b) =>
  b.localeCompare(a, 'en', { numeric: true }),
);
const labels = { ...categories, deprecated: ['هوک‌های منسوخ', 'triangle-alert'] };
const mobile = matchMedia('(max-width: 760px)');
const behavior = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
const options = (items) =>
  Object.entries(items)
    .map(([v, label]) => `<option value="${v}">${label}</option>`)
    .join('');
const versionNames = Object.fromEntries(versions.map((v) => [v, v === 'current' ? 'کد فعلی' : 'v' + v]));
$('#release').innerHTML = options(versionNames);
let release = versions[0],
  available,
  current,
  filters,
  anchor,
  page,
  recent = (read('recent') || '').split(',').filter(Boolean);
const expanded = new Set();
const isOld = (h) => h.deprecated && versions.indexOf(h.deprecatedSince) >= versions.indexOf(release);
const categoryMatch = (h, c) => !c || (c === 'deprecated' ? isOld(h) : h.category === c);
const byId = (id) => available.find((h) => h.id === id);
const badge = (h) =>
  `<span class="badge ${h.type}" lang="en">${h.type === 'action' ? 'Action' : 'Filter'}</span>`;
const oldBadge = '<span class="badge old">منسوخ</span>';
const button = (name, label, attrs = '') =>
  `<button title="${label}" aria-label="${label}" ${attrs}>${icon(name)}</button>`;
const action = (op, name, text) => `<button data-op="${op}">${icon(name)}${text}</button>`;

// Keep page, section, edition and list state in the fragment, including on file://.
function url(id = 'home', section = '', values = {}) {
  const params = new URLSearchParams();
  if (release !== versions[0]) params.set('v', release);
  for (const [key, value] of Object.entries(values)) if (value) params.set(key, value);
  return '#' + id + (section ? '/' + section : '') + (params.size ? '?' + params : '');
}
function go(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}
function route() {
  const [path, query] = location.hash.slice(1).split('?');
  [page, anchor] = path.split('/');
  const params = new URLSearchParams(query);
  release = versions.includes(params.get('v')) ? params.get('v') : versions[0];
  $('#release').value = release;
  $('.logo').href = url();
  available = hooks.filter((h) => versions.indexOf(h.since) >= versions.indexOf(release));
  current = byId(page);
  if (!current && page !== 'guide') page = 'home';
  filters = Object.fromEntries(
    ['q', 'type', 'category', 'since', 'status'].map((k) => [k, params.get(k) || '']),
  );
  if (current) {
    expanded.add(current.category);
    recent = [page, ...recent.filter((id) => id !== page)].slice(0, 6);
    save('recent', recent.join(','));
  } else if (filters.category) expanded.add(filters.category);
}
$('#release').onchange = (e) => {
  release = e.target.value;
  go(url(current && versions.indexOf(current.since) < versions.indexOf(release) ? 'home' : page));
};

// Search visible fields plus parameter details and full PHP examples.
const normalize = (text) => text.toLowerCase().replaceAll('ي', 'ی').replaceAll('ك', 'ک');
const index = new Map(
  hooks.map((h) => [
    h,
    [
      h.name,
      h.description,
      h.context,
      h.type,
      categories[h.category][0],
      h.category,
      ...h.locations.flatMap((l) => [l.file, ...l.call.split('\n')]),
      h.since,
      ...h.parameters.flatMap((p) => [p.name, p.description, p.type]),
      ...h.examples.flatMap((e) => e.code.split('\n')),
    ],
  ]),
);
function match(h, q) {
  const needle = normalize(q.trim());
  return index.get(h).find((s) => normalize(s).includes(needle));
}
function highlight(text, q) {
  q = q.trim();
  if (!q) return escapeHTML(text);
  let rest = text,
    html = '',
    pos;
  while ((pos = normalize(rest).indexOf(normalize(q))) >= 0) {
    html +=
      escapeHTML(rest.slice(0, pos)) + '<mark>' + escapeHTML(rest.slice(pos, pos + q.length)) + '</mark>';
    rest = rest.slice(pos + q.length);
  }
  return html + escapeHTML(rest);
}
function summary(h, q) {
  const hit = match(h, q);
  return `<span class="summary"><code dir="ltr">${highlight(h.name, q)}</code><small>${highlight(h.description, q)}</small>${hit && hit !== h.name && hit !== h.description ? `<small dir="auto">${highlight(hit, q)}</small>` : ''}</span>`;
}
function sidebar() {
  const q = $('#sideQuery').value;
  const active = current?.category || filters.category;
  const found = available.filter((h) => match(h, q));
  const groups = Object.entries(labels)
    .map(([key, [label, symbol]]) => {
      const items = found.filter((h) => categoryMatch(h, key));
      if (!items.length) return '';
      const open = expanded.has(key) || !!q.trim();
      return `<div class="group ${active === key ? 'selected' : ''}">
      <button data-category="${key}" aria-expanded="${open}">${icon(symbol)}${label}<span class="count">${number(items.length)}</span>${icon('chevron-left')}</button>
      ${open ? items.map((h) => `<a href="${url(h.id)}" ${current === h ? 'aria-current="page"' : ''}><b class="${h.type}" title="${h.type}">${h.type[0].toUpperCase()}</b><code dir="ltr">${highlight(h.name, q)}</code></a>`).join('') : ''}</div>`;
    })
    .join('');
  $('#categories').innerHTML =
    `<a class="all ${!active && page === 'home' ? 'selected' : ''}" href="${url()}">${icon('layers')}همه هوک‌ها<span class="count">${number(available.length)}</span></a><h3>دسته‌بندی‌ها</h3>${groups || '<p>هوکی یافت نشد.</p>'}`;
}
$('#sideQuery').oninput = sidebar;
$('#categories').onclick = (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const key = btn.dataset.category;
  $('#sideQuery').value = '';
  if (!current && filters.category === key) {
    if (expanded.has(key)) expanded.delete(key);
    else expanded.add(key);
    sidebar();
    $(`[data-category="${key}"]`).focus();
  } else go(url('home', '', { ...filters, category: key }));
};

const crumbs = (last) =>
  `<nav class="crumbs"><a href="${url()}" aria-label="خانه">${icon('house')}</a>${icon('chevron-left')}<a href="${url()}">مستندات</a>${icon('chevron-left')}${last}</nav>`;
const art = `<svg class="art" viewBox="0 0 245 144" aria-hidden="true">
  <g class="traces"><path d="M3 51h40l22 22h34M8 101h32l17-17h40M29 27h30l16 16h56M119 92h40l23 23h33M133 71h55l22-22h28M119 55h41l19-19h23M48 121h19l21-21h38"/>
  <circle cx="29" cy="27" r="3"/><circle cx="8" cy="101" r="3"/><circle cx="202" cy="36" r="3"/><circle cx="215" cy="115" r="3"/><circle cx="48" cy="121" r="3"/></g>
  <g class="plates"><path d="M61 91q-6 4 0 8l48 27q6 3 12 0l48-27q6-4 0-8l-54-30Z"/><path d="M61 73q-6 4 0 8l48 27q6 3 12 0l48-27q6-4 0-8l-54-30Z"/><path d="M61 53q-6 4 0 8l48 27q6 3 12 0l48-27q6-4 0-8l-48-27q-6-3-12 0Z"/></g>
  <path class="glyph" d="m104 49-15 8 15 8m22-16 15 8-15 8m-5-22-12 28"/></svg>`;
const homeSections = {
  intro: 'معرفی',
  stats: 'آمار هوک‌ها',
  browse: 'جستجو و فیلتر',
  list: 'فهرست هوک‌ها',
  latest: 'تازه‌های این نسخه',
};
function overview() {
  const stats = [
    ['layers', 'کل هوک‌ها', 'total', available.length],
    ['zap', 'اکشن‌ها', 'action', available.filter((h) => h.type === 'action').length],
    ['funnel', 'فیلترها', 'filter', available.filter((h) => h.type === 'filter').length],
    ['triangle-alert', 'منسوخ', 'old', available.filter(isOld).length],
    ['sparkles', 'جدید', 'new', available.filter((h) => h.since === release).length],
  ];
  const controls = [
    ['type', 'نوع هوک', 'list-filter', { action: 'Action', filter: 'Filter' }],
    ['category', 'دسته‌بندی', 'folder', Object.fromEntries(Object.entries(labels).map(([k, [l]]) => [k, l]))],
    ['since', 'نسخه', 'tags', versionNames],
    ['status', 'وضعیت', 'circle-check', { active: 'فعال', deprecated: 'منسوخ' }],
  ];
  main.innerHTML = `<section id="intro">${crumbs('مرجع هوک‌ها')}
    <div class="welcome">${art}<div><h1 dir="ltr">DrPlus Hooks Reference</h1>
    <p>با اکشن‌ها و فیلترهای دکتر پلاس، نوبت‌دهی، پروفایل متخصصان و امکانات قالب را سفارشی کنید.</p>
    <div class="quick"><a href="${url('home', 'list', { type: 'action' })}">${icon('zap')}اکشن‌ها</a><a href="${url('home', 'list', { type: 'filter' })}">${icon('funnel')}فیلترها</a><a href="${url('guide')}">${icon('book-open')}راهنمای توسعه‌دهندگان</a></div></div></div></section>
    <section id="stats" aria-label="آمار هوک‌ها">${stats.map(([i, title, color, n]) => `<div class="${color}"><strong>${icon(i)}${number(n)}</strong>${title}</div>`).join('')}</section>
    <section id="browse"><label class="field big">${icon('search')}<input id="query" aria-label="جستجو در هوک‌ها" placeholder="جستجو در نام هوک، توضیحات، پارامترها و کدها...">${button('x', 'پاک کردن', 'id="clear" hidden')}<kbd dir="ltr">Ctrl K</kbd></label>
    <div class="filters">${controls.map(([key, title, symbol, values]) => `<label>${icon(symbol)}<select aria-label="${title}" id="${key}">${options({ '': title, ...values })}</select>${icon('chevron-down')}</label>`).join('')}</div></section>
    <section id="list"></section><section id="latest"><h2>${icon('sparkles')}تازه‌های این نسخه</h2>${rows(available.filter((h) => h.since === release).slice(0, 6))}<a class="reset" href="${url('home', 'list', { since: release })}">نمایش همه</a></section>`;
  $('#query').value = filters.q;
  for (const [key] of controls) {
    $('#' + key).value = filters[key];
    $('#' + key).onchange = (e) => {
      filters[key] = e.target.value;
      updateList();
    };
  }
  $('#query').oninput = (e) => {
    filters.q = e.target.value;
    updateList();
  };
  $('#clear').onclick = () => {
    filters.q = $('#query').value = '';
    updateList();
    $('#query').focus();
  };
  updateList(false);
}
function rows(items, q = '') {
  return `<div class="rows">${items.map((h) => `<a class="row" href="${url(h.id)}">${summary(h, q)}<span class="badges">${badge(h)}${isOld(h) ? oldBadge : ''}</span><span>${categories[h.category][0]}</span><bdi>${versionNames[h.since]}</bdi>${icon('chevron-left')}</a>`).join('')}</div>`;
}
function updateList(sync = true) {
  const { q, type, category, since, status } = filters;
  const items = available.filter(
    (h) =>
      match(h, q) &&
      categoryMatch(h, category) &&
      (!type || h.type === type) &&
      (!since || h.since === since) &&
      (!status || isOld(h) === (status === 'deprecated')),
  );
  $('#clear').hidden = !q;
  $('#list').innerHTML =
    `<h2>فهرست هوک‌ها<span class="count" aria-live="polite">${number(items.length)} هوک</span>${Object.values(filters).some(Boolean) ? `<a class="reset" href="${url()}">حذف فیلترها</a>` : ''}</h2>` +
    (items.length
      ? `<div class="row heading"><span>نام و توضیحات هوک</span><span>نوع</span><span>دسته‌بندی</span><span>نسخه</span></div>${rows(items, q)}`
      : '<p class="empty">نتیجه‌ای پیدا نشد. عبارت جستجو یا فیلترها را تغییر دهید.</p>');
  if (sync) {
    history.replaceState(null, '', url('home', '', filters));
    $$('[data-section]').forEach((a) => (a.href = url('home', a.dataset.section, filters)));
    sidebar();
    track();
  }
}

const sections = {
  description: 'توضیحات',
  info: 'اطلاعات هوک',
  parameters: 'پارامترها',
  returns: 'مقدار بازگشتی',
  examples: 'نمونه کد',
  location: 'محل اجرا',
  related: 'هوک‌های مرتبط',
  changes: 'تاریخچه تغییرات',
};
function documentation(h) {
  const old = isOld(h),
    replacement = byId(h.replacement);
  const info = [
    ['نوع هوک', badge(h)],
    ['تعداد آرگومان‌ها', [...new Set(h.locations.map((l) => l.count))].sort().map(number).join(' یا ')],
    ['اولویت پیش‌فرض', number(h.priority)],
    ['فایل مبدأ', `<code dir="ltr">${h.source}:${h.locations[0].line}</code>`],
    ['نخستین مشاهده', `<bdi>${versionNames[h.since]}</bdi>`],
    ['وضعیت', old ? oldBadge : 'فعال'],
  ];
  const content = {
    description: `<p>${escapeHTML(h.context)}</p>`,
    info: `<dl>${info.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>`,
    parameters: h.parameters.length
      ? `<div class="scroll"><table><thead><tr><th>نام</th><th>نوع</th><th>توضیحات</th><th>پیش‌فرض</th><th>وضعیت</th></tr></thead><tbody>${h.parameters.map((p) => `<tr><td><code dir="ltr">${p.name}</code></td><td>${p.type}</td><td>${p.description}</td><td dir="ltr">${escapeHTML(p.value)}</td><td>${p.optional ? 'اختیاری' : 'الزامی'}</td></tr>`).join('')}</tbody></table></div>`
      : '<p>این اکشن پارامتری دریافت نمی‌کند.</p>',
    returns: h.returnValue
      ? `<p><code>${h.returnValue.type}</code> — ${h.returnValue.text} را پس از ویرایش برگردانید. اگر تغییری لازم نیست، مقدار اصلی <code dir="ltr">${h.arguments[0]}</code> را برگردانید.</p>`
      : '<p>این اکشن مقدار بازگشتی ندارد. وردپرس خروجی return را نادیده می‌گیرد.</p>',
    examples: `<div class="example"><div class="tabs">${h.examples.map((ex, i) => `<button data-tab="${i}">${ex.title}</button>`).join('')}<span>PHP</span>${button('wrap-text', 'شکستن خطوط', 'data-op="wrap" aria-pressed="false"')}${button('copy', 'کپی کد', 'data-op="code"')}</div><pre dir="ltr" tabindex="0"><code></code></pre></div>`,
    location: h.locations
      .map(
        (l, i) =>
          `<div class="path" dir="ltr"><code>/${l.file}:${l.line}</code>${button('copy', 'کپی مسیر', `data-op="path" data-site="${i}"`)}</div><pre class="source-call wrap" dir="ltr" tabindex="0"><code>${Prism.highlight(l.call, Prism.languages.php, 'php')}</code></pre>`,
      )
      .join(''),
    related: h.related.some(byId)
      ? rows(h.related.map(byId).filter(Boolean).slice(0, 4))
      : '<p>در این نسخه هوک مرتبطی پیدا نشد.</p>',
    changes: h.changelog
      .filter((c) => versions.indexOf(c.version) >= versions.indexOf(release))
      .map((c) => `<p><bdi>${versionNames[c.version]}</bdi> — ${c.text}</p>`)
      .join(''),
  };
  main.innerHTML = `${crumbs(`<a href="${url('home', '', { category: h.category })}">${categories[h.category][0]}</a>`)}<article>
    <h1 dir="ltr">${h.name}</h1><p>${h.description}</p><div class="actions">${badge(h)}<bdi>${versionNames[h.since]}</bdi>${old ? oldBadge : ''}${action('name', 'copy', 'کپی نام')}${action('link', 'link', 'کپی پیوند')}</div>
    ${old && replacement ? `<p class="old">به جای این هوک از <a href="${url(replacement.id)}">${replacement.name}</a> استفاده کنید.</p>` : ''}
    ${Object.entries(sections)
      .map(
        ([key, title]) =>
          `<details open id="${key}"><summary>${title}${icon('chevron-down')}</summary>${content[key]}</details>`,
      )
      .join('')}</article>`;
  showExample(0);
}
let tab = 0;
function showExample(i) {
  tab = i;
  $$('[data-tab]').forEach((el, j) => el.setAttribute('aria-pressed', i === j));
  $('pre code').innerHTML = current.examples[i].code
    .split('\n')
    .map((line) => `<span class="line">${Prism.highlight(line, Prism.languages.php, 'php') || ' '}</span>`)
    .join('');
}
const guideSections = { start: 'شروع کار', actions: 'اکشن‌ها', filters: 'فیلترها', priority: 'اولویت اجرا' };
function guide() {
  main.innerHTML = `${crumbs('راهنما')}<h1>راهنمای توسعه‌دهندگان</h1>
    <section id="start"><h2>شروع کار</h2><p>این مرجع فراخوانی‌های اختصاصی دکتر پلاس را مستند می‌کند. شماره نسخه، اولین برچسب مخزن است که هوک در آن مشاهده شده است. «کد فعلی» یعنی هوک در هیچ‌یک از برچسب‌های بررسی‌شده پیدا نشد. انتخاب نسخه فهرست را محدود می‌کند؛ مسیر فایل‌ها، امضا و نمونه‌ها همیشه بر اساس کد فعلی هستند.</p><p>نوع پارامترها از کد استنباط شده است. برای موارد نامشخص از mixed استفاده شده است. بخش داخل آکولاد در نام هوک پویا را با مقدار واقعی جایگزین کنید. نمونه‌ها را در افزونه اختصاصی یا فایل <code>functions.php</code> پوسته فرزند قرار دهید.</p></section>
    <section id="actions"><h2>اکشن‌ها</h2><p>برای اجرای کد در یک نقطه مشخص از <code>add_action</code> استفاده کنید. متن خروجی را متناسب با محل نمایش با <code>esc_html</code> یا <code>esc_attr</code> ایمن کنید.</p>${rows(available.filter((h) => h.type === 'action').slice(0, 1))}</section>
    <section id="filters"><h2>فیلترها</h2><p>با <code>add_filter</code> مقدار ورودی را تغییر دهید. در تمام مسیرهای تابع یک مقدار از همان نوع برگردانید و از چاپ مستقیم بپرهیزید.</p>${rows(available.filter((h) => h.type === 'filter').slice(0, 1))}</section>
    <section id="priority"><h2>اولویت اجرا</h2><p>آرگومان سوم اولویت است؛ عدد ۵ زودتر از ۱۰ اجرا می‌شود. آرگومان چهارم تعداد پارامترهایی است که تابع شما دریافت می‌کند. برای دسترسی به پارامتر دوم آن را روی ۲ تنظیم کنید.</p></section>`;
}

function outline(map) {
  const viewed = recent
    .map(byId)
    .filter((h) => h && h !== current)
    .slice(0, 4);
  $('#outline').innerHTML = `<h3>${icon('list')}در این صفحه</h3><nav>${Object.entries(map)
    .map(([key, title]) => `<a data-section="${key}" href="${url(page, key, filters)}">${title}</a>`)
    .join('')}</nav>
    ${viewed.length ? `<h3>${icon('history')}بازدیدهای اخیر</h3>${viewed.map((h) => `<a class="viewed" href="${url(h.id)}"><code dir="ltr">${h.name}</code></a>`).join('')}` : ''}
    <h3>${icon('book-open')}منابع</h3><a class="resource" href="${url('guide')}">راهنمای توسعه‌دهندگان${icon('arrow-left')}</a><a class="resource" target="_blank" rel="noopener" href="js/hook-sources.js">منبع مستندات${icon('file-code')}</a>`;
}
function track() {
  const links = $$('[data-section]');
  const active =
    scrollY + innerHeight >= document.documentElement.scrollHeight - 2 && scrollY > 0
      ? links.at(-1)
      : links
          .filter((a) => document.getElementById(a.dataset.section).getBoundingClientRect().top < 130)
          .at(-1) || links[0];
  links.forEach((a) => a.classList.toggle('active', a === active));
  $('#top').hidden = scrollY < 400;
}
function jump(key, smooth = true) {
  const target = document.getElementById(key);
  if (!target || !main.contains(target)) return;
  if (target.matches('details')) target.open = true;
  target.scrollIntoView({ behavior: smooth ? behavior() : 'instant' });
}
function render() {
  route();
  setDrawer(false);
  finder.close();
  document.title =
    (current?.name || (page === 'guide' ? 'راهنمای توسعه‌دهندگان' : 'DrPlus Hooks Reference')) +
    ' | مستندات هوک‌ها';
  $('#sideQuery').value = '';
  sidebar();
  if (current) documentation(current);
  else if (page === 'guide') guide();
  else overview();
  main.insertAdjacentHTML(
    'beforeend',
    '<footer>هوک‌های اختصاصی دکتر پلاس · مسیرها و امضاها بر اساس کد فعلی قالب</footer>',
  );
  outline(current ? sections : page === 'guide' ? guideSections : homeSections);
  main.focus({ preventScroll: true });
  scrollTo(0, 0);
  if (history.state?.scroll != null) scrollTo(0, history.state.scroll);
  else if (anchor) jump(anchor, false);
  track();
}
history.scrollRestoration = 'manual';
window.onhashchange = render;
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
  if (link.hash === location.hash) {
    e.preventDefault();
    scrollTo({ top: 0, behavior: behavior() });
    main.focus({ preventScroll: true });
    return;
  }
  history.replaceState({ scroll: scrollY }, '', location.href);
});
window.onscroll = track;
$('#outline').onclick = (e) => {
  const link = e.target.closest('[data-section]');
  if (!link || e.ctrlKey || e.metaKey) return;
  e.preventDefault();
  anchor = link.dataset.section;
  history.pushState(null, '', url(page, anchor, filters));
  jump(anchor);
};
$('#top').onclick = () => {
  history.replaceState(null, '', url(page, '', filters));
  scrollTo({ top: 0, behavior: behavior() });
};

// Modal search keeps keyboard focus on the combobox.
let results = [],
  cursor = 0;
function choose(i) {
  const items = $$('#matches a');
  if (!items.length) return $('#term').removeAttribute('aria-activedescendant');
  cursor = (i + items.length) % items.length;
  items.forEach((el, j) => el.setAttribute('aria-selected', cursor === j));
  $('#term').setAttribute('aria-activedescendant', items[cursor].id);
  items[cursor].scrollIntoView({ block: 'nearest' });
}
function search() {
  const q = $('#term').value;
  results = available.filter((h) => match(h, q));
  $('#matches').innerHTML =
    `<p role="presentation">${results.length ? number(results.length) + ' نتیجه' : 'نتیجه‌ای یافت نشد'}</p>` +
    results
      .map(
        (h, i) =>
          `<a role="option" tabindex="-1" id="result-${i}" href="${url(h.id)}">${summary(h, q)}${badge(h)}</a>`,
      )
      .join('');
  choose(0);
}
function openSearch() {
  setDrawer(false);
  finder.showModal();
  $('#term').value = '';
  search();
  $('#term').focus();
}
$('.global').onclick = openSearch;
$('#term').oninput = search;
$('#dismiss').onclick = () => finder.close();
finder.onclick = (e) => {
  if (e.target === finder || e.target.closest('a')) finder.close();
};
$('#term').onkeydown = (e) => {
  if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
    e.preventDefault();
    choose(cursor + (e.key === 'ArrowDown' ? 1 : -1));
  }
  if (e.key === 'Enter' && results.length) {
    finder.close();
    go(url(results[cursor].id));
  }
};
document.onkeydown = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.code === 'KeyK') {
    e.preventDefault();
    openSearch();
  }
  if (e.key === 'Escape' && drawer.classList.contains('open')) {
    setDrawer(false);
    $('#menu').focus();
  }
};

let toastTimer;
async function copy(text) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    document.body.append(temp);
    temp.select();
    try {
      ok = document.execCommand('copy');
    } finally {
      temp.remove();
    }
  }
  $('#toast').textContent = ok ? 'کپی شد' : 'امکان کپی وجود ندارد';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($('#toast').textContent = ''), 1800);
}
main.onclick = (e) => {
  const b = e.target.closest('button');
  if (!b || !current) return;
  if (b.hasAttribute('data-tab')) return showExample(+b.dataset.tab);
  if (b.dataset.op === 'wrap') return b.setAttribute('aria-pressed', $('pre').classList.toggle('wrap'));
  const values = {
    name: current.name,
    path: '/' + current.locations[b.dataset.site || 0].file,
    link: location.href,
    code: current.examples[tab].code,
  };
  if (values[b.dataset.op]) copy(values[b.dataset.op]);
};
function setDrawer(open) {
  drawer.classList.toggle('open', open);
  drawer.inert = mobile.matches && !open;
  $('header').inert = main.inert = $('#top').inert = open;
  $('#shade').hidden = !open;
  $('#menu').setAttribute('aria-expanded', open);
  if (open) $('#close').focus();
}
$('#menu').onclick = () => setDrawer(true);
$('#close').onclick = $('#shade').onclick = () => {
  setDrawer(false);
  $('#menu').focus();
};
drawer.addEventListener('click', (e) => {
  if (e.target.closest('a')) setDrawer(false);
});
mobile.onchange = () => setDrawer(false);
function theme(light) {
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  $('#mode').innerHTML = icon(light ? 'moon' : 'sun');
  $('#mode').title = light ? 'حالت تاریک' : 'حالت روشن';
  $('#mode').setAttribute('aria-label', $('#mode').title);
}
$('#mode').onclick = () => {
  const light = document.documentElement.dataset.theme !== 'light';
  theme(light);
  save('theme', light ? 'light' : 'dark');
};
theme(read('theme') === 'light');
render();
