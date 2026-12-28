/* নিবন্ধন প্রস্তুতি — ঢোকার পথ (২৮ ডিসে ২০২৬): ফেসবুক/মেসেঞ্জারের ভেতর থেকে Chrome-এ নেওয়া, ছবিসহ ইনস্টল গাইড,
   চলতি প্র্যাকটিস/মক ফোনে সেভ, আর অ্যাপ কখন লুকাল/ফিরল/নতুন করে খুলল তার লগ। account.js-এর পরে, app.js-এর আগে লোড হয়। */

/* ---------- লগ: শুধু এই ফোনে থাকে, কোথাও পাঠানো হয় না ---------- */
const NPLog = {
  K: 'np.log',
  all() { try { return JSON.parse(localStorage.getItem(this.K) || '[]'); } catch (e) { return []; } },
  add(ev, x) { try { const a = this.all(); a.push([Date.now(), ev, x || '']); localStorage.setItem(this.K, JSON.stringify(a.slice(-80))); } catch (e) { /* */ } },
  text() {
    return `${navigator.userAgent}\n` + this.all().map(([t, ev, x]) => `${new Date(t).toLocaleString('en-GB', { hour12: false })}  ${ev}${x ? '  ' + x : ''}`).join('\n');
  },
};
(() => {
  const nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  const alone = window.matchMedia && matchMedia('(display-mode: standalone)').matches;
  NPLog.add('open', `${nav.type || ''}${document.wasDiscarded ? ' discarded' : ''}${alone ? ' app' : ' browser'} ${location.search}${location.hash}`);
  document.addEventListener('visibilitychange', () => NPLog.add(document.visibilityState));
  window.addEventListener('pagehide', (e) => NPLog.add('pagehide', e.persisted ? 'kept' : 'closed'));
  document.addEventListener('freeze', () => NPLog.add('freeze'));
  document.addEventListener('resume', () => NPLog.add('resume'));
  window.addEventListener('error', (e) => NPLog.add('error', String(e.message || '').slice(0, 120)));
})();

/* ---------- চলতি প্র্যাকটিস/মক: অ্যাপ বন্ধ হলেও একই প্রশ্নে ফেরা ---------- */
const Sess = {
  key: (pid) => `np.sess.${pid}`,
  save() {
    if (!PID || !Session.mode) return;
    const { mode, i, maxI, ans, label, recycled, revealed, start, limit } = Session;
    try { localStorage.setItem(this.key(PID), JSON.stringify({ mode, ids: Session.qs.map((q) => q.id), i, maxI, ans, label, recycled, revealed, start, limit, at: Date.now() })); } catch (e) { /* */ }
  },
  clear() { try { localStorage.removeItem(this.key(PID)); } catch (e) { /* */ } },
  peek(pid) {
    try {
      const d = JSON.parse(localStorage.getItem(this.key(pid)) || 'null');
      if (!d || !Array.isArray(d.ids) || !d.ids.length) return null;
      return Date.now() - d.at > (d.mode === 'mock' ? 1 : 7) * 864e5 ? null : d;
    } catch (e) { return null; }
  },
  restore() {
    const d = this.peek(PID); if (!d) return;
    const qs = d.ids.map((id) => BY_ID[id]);
    if (qs.some((q) => !q)) { this.clear(); return; }  // আপডেটে প্রশ্ন বদলে গেলে
    Object.assign(Session, { mode: d.mode, qs, i: d.i, maxI: d.maxI || 0, ans: d.ans, label: d.label, recycled: d.recycled, revealed: d.revealed, skippedLast: false, start: d.start, limit: d.limit });
  },
  card(pid) {
    const d = this.peek(pid); if (!d) return '';
    const n = d.ids.length, done = d.ans.filter((a) => a !== null).length, mock = d.mode === 'mock';
    const over = mock && Date.now() - d.start > d.limit * 1000;
    return `<section class="card plan resume"><h2>${I('clock')}${mock ? 'চলতি মক টেস্ট' : 'চলতি প্র্যাকটিস'}</h2>
      <p class="small">${esc(PLATS[pid].name)} · ${esc(d.label)}: ${mock ? `${bn(done)}/${bn(n)}টির উত্তর দেওয়া` : `প্রশ্ন ${bn(d.i + 1)}/${bn(n)}`}</p>
      <a class="btn primary block" href="./?p=${pid}#/${mock ? 'mocktest' : 'quiz'}">${over ? 'সময় শেষ, ফলাফল দেখুন' : 'যেখানে ছিলেন, সেখান থেকে চালান'}</a></section>`;
  },
};

/* ---------- ফেসবুক/মেসেঞ্জারের ভেতরের ব্রাউজার থেকে বের করা ---------- */
const InApp = {
  KEY: 'np.inapp',
  /* fbclid বাদ দিয়ে পরিষ্কার লিংক */
  url() {
    const u = new URL(location.href); u.hash = '';
    [...u.searchParams.keys()].forEach((k) => { if (k !== 'p') u.searchParams.delete(k); });
    return u.href;
  },
  /* Android: Chrome-এ খোলে; ফোনে Chrome না থাকলে একই পাতা এখানেই থাকে */
  chromeUrl() {
    const u = new URL(this.url());
    return `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=${u.protocol.replace(':', '')};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(u.href)};end`;
  },
  needed() { try { return IN_APP && !isStandalone() && !sessionStorage.getItem(this.KEY); } catch (e) { return IN_APP; } },
  async copy(btn) {
    let ok = false;
    try { await navigator.clipboard.writeText(this.url()); ok = true; } catch (e) {
      const t = document.createElement('textarea'); t.value = this.url(); t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (x) { /* */ } t.remove();
    }
    btn.textContent = ok ? 'লিংক কপি হয়েছে ✓' : this.url();
  },
};
function viewInApp(done) {
  NPLog.add('in-app');
  document.querySelectorAll('.tabs').forEach((t) => (t.hidden = true));
  const total = PLAT_ORDER.reduce((s, k) => s + PLATS[k].total, 0), br = IS_IOS ? 'Safari' : 'Chrome';
  $view().innerHTML = `<section class="card reg">
    <p class="hi">আসসালামু আলাইকুম</p>
    <h1>${esc(BRAND)}-এ স্বাগতম</h1>
    <p class="muted">BCS, শিক্ষক নিবন্ধন আর প্রাথমিক শিক্ষক নিয়োগের বিগত <b>${bn(total)}টি প্রশ্ন</b>, ব্যাখ্যাসহ। অ্যাকাউন্ট খুললে প্রথম ৭ দিন ফ্রি।</p>
    ${IS_IOS ? `<h2>আগে ${br}-এ খুলুন</h2>${guideHTML('ios-open')}`
    : `<a class="btn primary block big" href="${esc(InApp.chromeUrl())}">${br}-এ খুলুন</a>
       <p class="small muted" style="margin-top:8px">এখন আপনি Facebook বা Messenger-এর ভেতরে আছেন। ${br}-এ খুললে অ্যাপটা ফোনে রাখা যাবে, পরে আর লিংক খুঁজতে হবে না।</p>
       <details><summary class="small">বোতামে কাজ না হলে</summary>${guideHTML('fb-open')}</details>`}
    <button class="btn block" type="button" id="iacopy" style="margin-top:12px">লিংক কপি করুন</button>
    <p class="small" style="margin-top:14px;text-align:center"><a href="#" id="iaskip">এখানেই চালিয়ে যান</a></p>
  </section>`;
  document.getElementById('iacopy').onclick = (e) => InApp.copy(e.currentTarget);
  document.getElementById('iaskip').onclick = (e) => {
    e.preventDefault(); try { sessionStorage.setItem(InApp.KEY, '1'); } catch (x) { /* */ }
    InApp.needed = () => false;
    document.querySelectorAll('.tabs').forEach((t) => (t.hidden = false)); done();
  };
}

/* ---------- ছবিসহ ধাপ ---------- */
const PIC = (() => {
  const phone = (inner) => `<svg viewBox="0 0 120 132" aria-hidden="true"><rect x="10" y="3" width="100" height="126" rx="12" class="g-ph"/>${inner}</svg>`;
  const lines = (y, n) => Array.from({ length: n }, (_, i) => `<rect x="20" y="${y + i * 11}" width="${i % 2 ? 58 : 78}" height="5" rx="2.5" class="g-l"/>`).join('');
  const ring = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" class="g-r"/>`;
  const dots = (x, y, v) => [-5, 0, 5].map((d) => `<circle cx="${v ? x : x + d}" cy="${v ? y + d : y}" r="1.8" class="g-d"/>`).join('');
  const row = (y, t, on) => `<rect x="30" y="${y}" width="74" height="18" rx="5" class="${on ? 'g-on' : 'g-l'}"/>${t ? `<text x="67" y="${y + 12.5}" class="g-t ${on ? 'on' : ''}">${t}</text>` : ''}`;
  const sheet = (y) => `<rect x="14" y="${y}" width="92" height="${126 - y}" rx="8" class="g-s"/>`;
  const icon = '<image href="icons/icon-192.png" x="42" y="38" width="36" height="36"/>';
  return {
    menu: phone(`<rect x="18" y="12" width="70" height="12" rx="6" class="g-l"/>${dots(98, 18, true)}${ring(98, 18)}${lines(38, 7)}`),
    menuH: phone(`<rect x="18" y="12" width="66" height="12" rx="6" class="g-l"/>${dots(96, 18)}${ring(96, 18)}${lines(38, 7)}`),
    openChrome: phone(`${lines(14, 3)}${row(50, '')}${row(72, 'Open in Chrome', true)}${row(94, '')}`),
    openExt: phone(`${lines(14, 3)}${row(50, '')}${row(72, 'Open in browser', true)}${row(94, '')}`),
    install: phone(`${lines(14, 3)}${row(50, '')}${row(72, 'Install app', true)}${row(94, '')}`),
    button: phone(`${lines(16, 5)}<rect x="20" y="78" width="80" height="20" rx="10" class="g-on"/><text x="60" y="91.5" class="g-t on">ইনস্টল করুন</text>${lines(108, 1)}`),
    confirm: phone(`${lines(14, 4)}${sheet(66)}<image href="icons/icon-192.png" x="22" y="74" width="20" height="20"/><rect x="48" y="78" width="48" height="5" rx="2.5" class="g-l"/><rect x="58" y="100" width="42" height="18" rx="9" class="g-on"/><text x="79" y="112.5" class="g-t on">Install</text>`),
    home: phone(`${icon}<text x="60" y="87" class="g-t">নিবন্ধন প্রস্তুতি</text>${[26, 50, 74].map((x) => `<rect x="${x}" y="102" width="18" height="18" rx="5" class="g-l"/>`).join('')}`),
    share: phone(`${lines(14, 7)}<path d="M60 116v-14 M55 106l5-5 5 5 M54 110h-3v10h18v-10h-3" class="g-p"/>${ring(60, 111, 14)}`),
    addHome: phone(`${lines(14, 2)}${sheet(40)}${row(48, '')}<rect x="20" y="70" width="80" height="18" rx="5" class="g-on"/><text x="60" y="82" class="g-t on xs">Add to Home Screen</text>${row(92, '')}`),
    add: phone(`<text x="94" y="22" class="g-t b">Add</text>${ring(94, 19, 12)}${icon}${lines(88, 3)}`),
  };
})();
const GUIDES = {
  'fb-open': [['menuH', 'ওপরের কোণে তিন ডট চাপুন'], ['openChrome', '"Open in Chrome" বা "Open in external browser" চাপুন']],
  'ios-open': [['menuH', 'কোণের তিন ডট (⋯) চাপুন'], ['openExt', '"Open in browser" বা "Open in external browser" চাপুন']],
  auto: [['button', 'নিচের "ইনস্টল করুন" চাপুন'], ['confirm', 'বক্স এলে "Install" চাপুন'], ['home', 'হোম স্ক্রিনের আইকন থেকে খুলুন']],
  manual: [['menu', 'Chrome-এর ওপরে তিন ডট (⋮) চাপুন'], ['install', '"Install app" বা "Add to Home screen" চাপুন'], ['home', 'হোম স্ক্রিনের আইকন থেকে খুলুন']],
  ios: [['share', 'নিচের Share চিহ্ন চাপুন'], ['addHome', '"Add to Home Screen" চাপুন'], ['add', 'ওপরে "Add" চাপুন']],
};
const guideHTML = (k) => `<ol class="gsteps n${GUIDES[k].length}">${GUIDES[k].map(([p, t], i) => `<li>${PIC[p]}<span><b>${bn(i + 1)}.</b> ${esc(t)}</span></li>`).join('')}</ol>`;
const installGuide = () => (IN_APP ? guideHTML(IS_IOS ? 'ios-open' : 'fb-open') : IS_IOS
  ? `${guideHTML('ios')}<p class="small muted">আইকন থেকে প্রথমবার খুললে একবার লগইন করতে হবে।</p>` : guideHTML(installEvt ? 'auto' : 'manual'));

/* অ্যাকাউন্ট খোলা/লগইনের ঠিক পরে একবার: অ্যাপ ফোনে রাখার পাতা */
function wantInstallStep() { return !isStandalone() && !IN_APP && /Android|iPhone|iPad/i.test(navigator.userAgent) && !localStorage.getItem('np.inst'); }
function viewInstallStep(done) {
  try { localStorage.setItem('np.inst', '1'); } catch (e) { /* */ }
  document.querySelectorAll('.tabs').forEach((t) => (t.hidden = true));
  const paint = () => {
    $view().innerHTML = `<section class="card reg" id="inststep">
      <p class="hi">অ্যাকাউন্ট প্রস্তুত ✓</p>
      <h1>এবার অ্যাপটা ফোনে রাখুন</h1>
      <p class="muted">হোম স্ক্রিনে আইকন থাকলে এক চাপেই পড়া শুরু হবে, লিংক খুঁজতে হবে না।</p>
      ${installGuide()}
      ${installEvt ? `<button type="button" class="btn primary block big" id="instgo">${I('down')}ইনস্টল করুন</button>` : ''}
      <button type="button" class="btn block" id="instskip" style="margin-top:8px">${installEvt ? 'পরে করব, এখন পড়া শুরু করি' : 'পড়া শুরু করি'}</button>
    </section>`;
    const go1 = document.getElementById('instgo');
    if (go1) go1.onclick = async () => {
      const ev = installEvt; installEvt = null; if (!ev) return paint();
      ev.prompt(); let c = null; try { c = await ev.userChoice; } catch (e) { /* */ }
      if (c && c.outcome === 'accepted') {
        const g = document.querySelector('#inststep'); if (!g) return;
        g.innerHTML = `<h1>ইনস্টল হচ্ছে</h1><p class="muted">কিছুক্ষণের মধ্যে হোম স্ক্রিনে "${esc(BRAND)}" আইকন আসবে। এরপর থেকে ওটা চেপেই ঢুকুন।</p><button type="button" class="btn primary block" id="instskip">এখানেই পড়া শুরু করি</button>`;
        document.getElementById('instskip').onclick = leave;
      } else leave();
    };
    document.getElementById('instskip').onclick = leave;
  };
  const late = () => { if (document.getElementById('instskip') && installEvt) paint(); };  // Chrome অনুমতি দিতে একটু দেরি করলে বোতামটা তখন আসে
  const leave = () => { window.removeEventListener('beforeinstallprompt', late); document.querySelectorAll('.tabs').forEach((t) => (t.hidden = false)); done(); };
  window.addEventListener('beforeinstallprompt', late);
  paint();
}
