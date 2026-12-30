/* নিবন্ধন প্রস্তুতি — অ্যাকাউন্ট (১৬ ডিসে ২০২৬): মোবাইল + পাসওয়ার্ড, প্রোফাইল, যেকোনো ডিভাইসে একই হিস্টোরি।
   সার্ভার: Google Apps Script (tools/account-apps-script.gs)। পড়ার হিসাব আগে ফোনে জমা হয় (অফলাইনেও চলে),
   তারপর অ্যাপ পেছনে গেলে বা ৪৫ সেকেন্ড পরপর (কিছু বদলালে) অনলাইনে যায়। app.js-এর আগে লোড হয়। */
const ACCT_API = localStorage.getItem('np.api') || 'https://script.google.com/macros/s/AKfycbxE_n0rIBoctHjfhFjP01uXGCFmPmBXNLPvYdGIj6S-recaAb-wGL4zaFKDFVsvl9ft7g/exec';
const PARTS = ['bcs', 'college', 'school', 'school2', 'primary'];

const NPA = {
  K: 'np.acct.v1',
  s: null,            // { mobile, token, me, min, lastPull, lastPush }
  dirty: false, timer: 0, visAt: 0, notice: '',
  load() { try { this.s = JSON.parse(localStorage.getItem(this.K) || 'null'); } catch (e) { this.s = null; } return this.s; },
  save() { try { if (this.s) localStorage.setItem(this.K, JSON.stringify(this.s)); else localStorage.removeItem(this.K); } catch (e) { /* */ } },
  ok() { return !!(this.s && this.s.token); },
  pdfs: (() => { try { return JSON.parse(localStorage.getItem('np.pdfs') || 'null'); } catch (e) { return null; } })(),
  setPdfs(files) { this.pdfs = files; try { localStorage.setItem('np.pdfs', JSON.stringify(files)); } catch (e) { /* */ } },
  /* ট্রায়াল/প্রিমিয়াম (১৬ ডিসে ২০২৬): অ্যাকাউন্ট খোলার ৭ দিন সব খোলা; তারপর শিটে Approve না থাকলে প্রোফাইল ছাড়া সব বন্ধ।
     সময় ধরা হয় সার্ভারের ঘড়ি থেকে (ফোনের তারিখ বদলে ফাঁকি এড়াতে) */
  now() { const me = this.s && this.s.me; return me && me.now ? me.now + (Date.now() - (this.s.meAt || Date.now())) : Date.now(); },
  plan() {
    const me = this.ok() && this.s.me;
    if (!me) return { kind: 'none' };
    if (me.premium) return { kind: 'premium' };
    const left = (me.trialEndMs || 0) - this.now();
    return left > 0 ? { kind: 'trial', days: Math.ceil(left / 864e5) } : { kind: 'expired' };
  },
  locked() { return this.plan().kind === 'expired'; },

  async api(a, body, ms = 20000) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
    try {
      const r = await fetch(ACCT_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ a, ...body }), signal: ctl.signal, keepalive: body && body.keep });
      return await r.json();
    } catch (e) { return { ok: false, why: 'net' }; } finally { clearTimeout(t); }
  },
  async pwHash(mobile, pw) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`np|${mobile}|${pw}`));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  },
  dev() {
    const u = navigator.userAgent;
    const os = /Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iPhone' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : 'ডিভাইস';
    const br = /Edg\//.test(u) ? 'Edge' : /Chrome\//.test(u) ? 'Chrome' : /Firefox\//.test(u) ? 'Firefox' : /Safari\//.test(u) ? 'Safari' : '';
    return `${os} ${br}`.trim();
  },

  /* ---------- ফোনের হিসাব ---------- */
  local() {
    const parts = {};
    PARTS.forEach((k) => { try { const d = JSON.parse(localStorage.getItem(`np.${k}.v1`) || 'null'); if (d) parts[k] = d; } catch (e) { /* */ } });
    return { parts };
  },
  apply(data) {
    if (!data || !data.parts) return;
    const loc = this.local().parts;
    Object.keys(data.parts).forEach((k) => {
      if (!PARTS.includes(k)) return;
      const m = loc[k] ? mergePart(loc[k], data.parts[k]) : data.parts[k];
      try { localStorage.setItem(`np.${k}.v1`, JSON.stringify(m)); } catch (e) { /* */ }
    });
  },
  clearLocal() { PARTS.forEach((k) => { try { localStorage.removeItem(`np.${k}.v1`); localStorage.removeItem(`np.sess.${k}`); } catch (e) { /* */ } }); },

  /* ---------- মিনিট গোনা: অ্যাপ সামনে থাকার সময় ---------- */
  tick() { if (this.visAt && this.s) { this.s.min = (this.s.min || 0) + (Date.now() - this.visAt) / 6e4; this.visAt = Date.now(); this.save(); } },

  /* ---------- সার্ভারের সাথে ---------- */
  /* লগইনের আগে: এই ফোনের পড়া অন্য নম্বরের হলে মুছে দাও, যাতে অন্যের অ্যাকাউন্টে না ওঠে */
  forLogin(mobile) {
    const owner = localStorage.getItem('np.owner');
    if (owner && owner !== mobile) this.clearLocal();
    try { localStorage.removeItem('np.owner'); } catch (e) { /* */ }
    return this.local();
  },
  start(res, mobile) {
    this.s = { mobile, token: res.token, me: res.me, meAt: Date.now(), min: 0, lastPull: Date.now(), lastPush: Date.now() };
    this.save(); this.apply(res.data);
    try { localStorage.removeItem('np.reg.v1'); localStorage.setItem('np.had', '1'); } catch (e) { /* */ }
  },
  async pull() {
    if (!this.ok() || !navigator.onLine) return;
    const r = await this.api('pull', { mobile: this.s.mobile, token: this.s.token }, 6000);
    if (r.why === 'kicked') { this.kick(); return; }
    if (!r.ok) return;
    this.s.me = r.me; this.s.meAt = Date.now(); this.s.lastPull = Date.now(); this.save();
    const before = JSON.stringify(this.local());
    this.apply(r.data);
    return JSON.stringify(this.local()) !== before;
  },
  queueSync() {
    if (!this.ok()) return;
    this.dirty = true;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.push(), 45000);
  },
  async push(keep) {
    if (!this.ok() || !navigator.onLine || this.busy) return;
    this.tick();
    const min = Math.floor(this.s.min || 0);
    if (!this.dirty && min < 1) return;
    const body = { mobile: this.s.mobile, token: this.s.token, data: this.local(), min };
    const size = JSON.stringify(body).length;
    this.busy = true; clearTimeout(this.timer);
    const r = await this.api('push', { ...body, keep: keep && size < 60000 });
    this.busy = false;
    if (r.why === 'kicked') { this.kick(); return; }
    if (!r.ok) return;
    this.dirty = false; this.s.min = (this.s.min || 0) - min; this.s.me = r.me; this.s.meAt = Date.now(); this.s.lastPush = Date.now(); this.save();
  },
  /* বের হয়ে গেলে ফোনের পড়া মোছে না (ভুল করে মুছে না যায়); আবার একই নম্বরে লগইন করলে মিলে যায়, অন্য নম্বরে লগইন করলে তখন মোছে */
  kick() {
    try { localStorage.setItem('np.owner', this.s.mobile); } catch (e) { /* */ }
    this.s = null; this.save();
    sessionStorage.setItem('np.kicked', '1');
    location.reload();
  },
  async logout() {
    if (!this.ok()) return true;
    this.tick();
    const r = await this.api('logout', { mobile: this.s.mobile, token: this.s.token, data: this.local(), min: Math.floor(this.s.min || 0) });
    if (!r.ok && r.why === 'net') return false;
    this.s = null; this.save(); this.clearLocal();
    try { localStorage.removeItem('np.pdfs'); } catch (e) { /* */ } this.pdfs = null;
    return true;
  },
};
NPA.load();
if (NPA.ok()) { try { localStorage.setItem('np.had', '1'); } catch (e) { /* */ } }

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { NPA.push(true); NPA.visAt = 0; }
  else { NPA.visAt = Date.now(); if (NPA.ok() && Date.now() - (NPA.s.lastPull || 0) > 30 * 6e4) NPA.pull(); }
});
if (document.visibilityState === 'visible') NPA.visAt = Date.now();
window.addEventListener('online', () => { if (NPA.dirty) NPA.push(); });

/* ---------- দুই ডিভাইসের হিসাব মেলানো (সার্ভারের mergePart_-এর হুবহু একই নিয়ম) ---------- */
function mergePart(a, b) {
  const o = { ...a }, LIST = ['attempts', 'box', 'mastered', 'memo', 'memo2', 'fav', 'history'];
  Object.keys(b).forEach((k) => { if (!LIST.includes(k)) o[k] = (typeof b[k] === 'number' && typeof a[k] === 'number') ? Math.max(a[k], b[k]) : b[k]; });
  const A = a.attempts || {}, B = b.attempts || {}, at = { ...A };
  Object.keys(B).forEach((id) => {
    const x = at[id], y = B[id];
    if (!x) { at[id] = y; return; }
    const nw = (y.last || 0) >= (x.last || 0) ? y : x;
    at[id] = { n: Math.max(x.n || 0, y.n || 0), c: Math.max(x.c || 0, y.c || 0), w: Math.max(x.w || 0, y.w || 0), ok: nw.ok, last: Math.max(x.last || 0, y.last || 0) };
  });
  o.attempts = at;
  const MA = a.mastered || {}, MB = b.mastered || {}, ms = { ...MA };
  Object.keys(MB).forEach((id) => { ms[id] = Math.max(ms[id] || 0, MB[id]); });
  const XA = a.box || {}, XB = b.box || {}, bx = {};
  const lastA = (id) => (A[id] || {}).last || 0, lastB = (id) => (B[id] || {}).last || 0;
  new Set([...Object.keys(XA), ...Object.keys(XB)]).forEach((id) => {
    const useB = lastB(id) >= lastA(id);
    const nX = useB ? XB : XA, oX = useB ? XA : XB, nM = useB ? MB : MA;
    const e = nX[id] || (nM[id] ? null : oX[id]);
    if (e) { bx[id] = e; delete ms[id]; }
  });
  o.box = bx; o.mastered = ms;
  o.memo = { ...(a.memo || {}), ...(b.memo || {}) }; o.memo2 = { ...(a.memo2 || {}), ...(b.memo2 || {}) };
  if (a.hx || b.hx) o.hx = { ...(b.hx || {}), ...(a.hx || {}) };   // পুরোনো পরীক্ষার ভুল প্রশ্নের তালিকা
  o.fav = [...new Set([...(a.fav || []), ...(b.fav || [])])];
  const seen = new Set(), hist = [];
  [...(a.history || []), ...(b.history || [])].forEach((h) => { const s = JSON.stringify(h); if (!seen.has(s)) { seen.add(s); hist.push(h); } });
  const tm = (h) => (typeof h.date === 'number' ? h.date : new Date(h.date).getTime()) || 0;
  o.history = hist.sort((x, y) => tm(y) - tm(x)).slice(0, 100);
  return o;
}

/* ---------- লগইন / নতুন অ্যাকাউন্ট / পাসওয়ার্ড ভুলে গেলে ---------- */
const toEnDigits = (s) => String(s || '').replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)));
const cleanMob = (s) => toEnDigits(s).replace(/[\s-]/g, '').replace(/^\+?88/, '');
const okMob = (m) => /^01[3-9]\d{8}$/.test(m);
const WHY = {
  net: 'ইন্টারনেট সংযোগ পাওয়া যাচ্ছে না। সংযোগ দেখে আবার চেষ্টা করুন।',
  exists: 'এই নম্বরে আগেই অ্যাকাউন্ট খোলা আছে। "লগইন" থেকে ঢুকুন।',
  wrong: 'মোবাইল নম্বর বা পাসওয়ার্ড মেলেনি।',
  invalid: 'তথ্যগুলো ঠিকমতো দিন।',
  'bad-email': 'ইমেইল ঠিকানাটি সঠিক নয়।',
  'bad-code': 'কোড মেলেনি বা মেয়াদ শেষ। আবার কোড নিন।',
  'not-approved': 'রিসেটের অনুমোদন এখনো হয়নি। নির্মাতাকে জানানোর পর অনুমোদন হলে আবার চেষ্টা করুন।',
  server: 'সার্ভারে সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করুন।',
};
const whyText = (r) => (r.why === 'locked' ? `পরপর কয়েকবার ভুল পাসওয়ার্ড দেওয়ায় ${bn(r.min || 15)} মিনিটের জন্য লগইন বন্ধ। পরে চেষ্টা করুন।`
  : (WHY[r.why] || WHY.server) + (r.why === 'wrong' && r.left ? ` (আর ${bn(r.left)} বার চেষ্টা করা যাবে)` : ''));

function viewAuth(done, mode) {
  document.querySelectorAll('.tabs').forEach((t) => (t.hidden = true));
  const old = (typeof Reg !== 'undefined' && Reg.get()) || null;
  const kicked = sessionStorage.getItem('np.kicked');
  // এই ফোনে আগে অ্যাকাউন্ট না থাকলে (অ্যাড থেকে আসা নতুন মানুষ) সরাসরি অ্যাকাউন্ট খোলার পাতা
  mode = mode || (!old && (kicked || localStorage.getItem('np.had') || localStorage.getItem('np.owner')) ? 'login' : 'signup');
  sessionStorage.removeItem('np.kicked');
  const pw = (id, label, ac) => `<label for="${id}">${label}</label>
    <div class="pwbox"><input id="${id}" type="password" autocomplete="${ac}" minlength="6" maxlength="64" required><button type="button" class="pweye" data-eye="${id}" aria-label="পাসওয়ার্ড দেখুন">দেখুন</button></div>`;
  const mobF = (v) => `<label for="am">মোবাইল নম্বর</label><input id="am" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="01XXXXXXXXX" value="${esc(v || '')}" required>`;
  let body = '';
  if (mode === 'signup') body = `
    ${old ? '<p class="note small">আগের রেজিস্ট্রেশনের নাম আর নম্বর বসানো আছে। শুধু একটা পাসওয়ার্ড বানিয়ে নিন; এই ফোনে যা পড়েছেন সব অ্যাকাউন্টে উঠে যাবে।</p>' : ''}
    <form id="af" class="form" novalidate>
      <label for="an">আপনার নাম</label><input id="an" type="text" autocomplete="name" maxlength="60" placeholder="যেমন: মোঃ রাকিব হাসান" value="${esc(old ? old.name : '')}" required>
      ${mobF(old && old.mobile)}
      ${pw('ap', 'পাসওয়ার্ড <small class="muted">(কমপক্ষে ৬ অক্ষর)</small>', 'new-password')}
      ${pw('ap2', 'পাসওয়ার্ড আবার লিখুন', 'new-password')}
      <label for="ae">ইমেইল <small class="muted">(ঐচ্ছিক: পাসওয়ার্ড ভুলে গেলে নিজেই রিসেট করতে)</small></label>
      <input id="ae" type="email" inputmode="email" autocomplete="email" maxlength="100" placeholder="example@gmail.com">
      <p class="err small" id="aerr" role="alert" hidden></p>
      <button class="btn primary block" type="submit" style="margin-top:16px">অ্যাকাউন্ট খুলুন</button>
    </form>
    <p class="small" style="margin-top:12px;text-align:center">আগে অ্যাকাউন্ট খুলেছেন? <a href="#" data-mode="login">লগইন করুন</a></p>`;
  else if (mode === 'login') body = `
    ${kicked ? `<p class="note small">আপনার অ্যাকাউন্টে অন্য ডিভাইস থেকে লগইন হওয়ায় এখান থেকে বের হয়ে গেছেন (একসাথে সর্বোচ্চ ২টি ডিভাইস)। আপনার পড়ার হিসাব অ্যাকাউন্টে আছে; আবার লগইন করলে ফিরে আসবে।</p>` : ''}
    <form id="af" class="form" novalidate>
      ${mobF(old && old.mobile)}
      ${pw('ap', 'পাসওয়ার্ড', 'current-password')}
      <p class="err small" id="aerr" role="alert" hidden></p>
      <button class="btn primary block" type="submit" style="margin-top:16px">লগইন</button>
    </form>
    <p class="small" style="margin-top:12px;text-align:center"><a href="#" data-mode="forgot">পাসওয়ার্ড ভুলে গেছেন?</a></p>
    <p class="small" style="text-align:center">নতুন? <a href="#" data-mode="signup">অ্যাকাউন্ট খুলুন</a></p>`;
  else body = `
    <p class="muted small">যে নম্বরে অ্যাকাউন্ট খুলেছিলেন সেটা দিন।</p>
    <form id="ff" class="form" novalidate>
      ${mobF(old && old.mobile)}
      <button class="btn block" type="submit" style="margin-top:12px">খুঁজুন</button>
    </form>
    <div id="fres"></div>
    <p class="small" style="margin-top:12px;text-align:center"><a href="#" data-mode="login">লগইনে ফিরুন</a></p>`;
  $view().innerHTML = `<section class="card reg">
    <p class="hi">আসসালামু আলাইকুম</p>
    <h1>${mode === 'signup' ? `${esc(BRAND)}-এ স্বাগতম` : mode === 'login' ? 'লগইন' : 'পাসওয়ার্ড রিসেট'}</h1>
    ${mode === 'signup' ? '<p class="muted">একটা অ্যাকাউন্ট খুলুন। যেকোনো ফোন বা কম্পিউটারে লগইন করলে আপনার পড়ার পুরো হিসাব পাবেন। <b>প্রথম ৭ দিন সব ফ্রি।</b></p>' : ''}
    ${body}
    <p class="small muted" style="margin-top:12px">আপনার তথ্য শুধু ${esc(BRAND)}-এর কাছে থাকবে, কারো সাথে শেয়ার করা হবে না। পাসওয়ার্ড কেউ দেখতে পায় না, নির্মাতাও না।</p>
  </section>`;
  const v = $view();
  v.querySelectorAll('[data-mode]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); viewAuth(done, a.dataset.mode); }));
  v.querySelectorAll('[data-eye]').forEach((b) => (b.onclick = () => { const i = document.getElementById(b.dataset.eye); i.type = i.type === 'password' ? 'text' : 'password'; b.textContent = i.type === 'password' ? 'দেখুন' : 'লুকান'; }));
  const err = (t) => { const e = document.getElementById('aerr'); e.textContent = t; e.hidden = !t; };
  const busy = (f, on, label) => { const b = f.querySelector('button[type=submit]'); b.disabled = on; if (label) b.textContent = label; };
  const finish = (r, mob) => { NPA.start(r, mob); document.querySelectorAll('.tabs').forEach((t) => (t.hidden = false)); done(); };
  const f = document.getElementById('af');
  if (f && mode === 'signup') f.onsubmit = async (e) => {
    e.preventDefault();
    const name = document.getElementById('an').value.replace(/\s+/g, ' ').trim(), mob = cleanMob(document.getElementById('am').value);
    const p1 = document.getElementById('ap').value, p2 = document.getElementById('ap2').value, em = document.getElementById('ae').value.trim();
    if (name.length < 3) return err('নাম লিখুন (কমপক্ষে ৩ অক্ষর)।');
    if (!okMob(mob)) return err('সঠিক বাংলাদেশি মোবাইল নম্বর দিন, যেমন 01712345678।');
    if (p1.length < 6) return err('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের দিন।');
    if (p1 !== p2) return err('দুই পাসওয়ার্ড মেলেনি।');
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) return err(WHY['bad-email']);
    err(''); busy(f, true, 'খোলা হচ্ছে…');
    const r = await NPA.api('signup', { name, mobile: mob, pw: await NPA.pwHash(mob, p1), email: em, dev: NPA.dev(), data: NPA.forLogin(mob) });
    if (!r.ok) { busy(f, false, 'অ্যাকাউন্ট খুলুন'); return err(whyText(r)); }
    finish(r, mob);
  };
  if (f && mode === 'login') f.onsubmit = async (e) => {
    e.preventDefault();
    const mob = cleanMob(document.getElementById('am').value), p = document.getElementById('ap').value;
    if (!okMob(mob)) return err('সঠিক বাংলাদেশি মোবাইল নম্বর দিন, যেমন 01712345678।');
    if (!p) return err('পাসওয়ার্ড দিন।');
    err(''); busy(f, true, 'লগইন হচ্ছে…');
    const r = await NPA.api('login', { mobile: mob, pw: await NPA.pwHash(mob, p), dev: NPA.dev(), data: NPA.forLogin(mob) });
    if (!r.ok) { busy(f, false, 'লগইন'); return err(whyText(r)); }
    finish(r, mob);
  };
  const ff = document.getElementById('ff');
  if (ff) ff.onsubmit = async (e) => {
    e.preventDefault();
    const mob = cleanMob(document.getElementById('am').value), box = document.getElementById('fres');
    if (!okMob(mob)) { box.innerHTML = '<p class="err small">সঠিক মোবাইল নম্বর দিন।</p>'; return; }
    box.innerHTML = '<p class="muted small">খোঁজা হচ্ছে…</p>';
    const r = await NPA.api('forgot', { mobile: mob });
    if (!r.ok) { box.innerHTML = `<p class="err small">${esc(whyText(r))}</p>`; return; }
    const newPw = `${pw('np1', 'নতুন পাসওয়ার্ড <small class="muted">(কমপক্ষে ৬ অক্ষর)</small>', 'new-password')}${pw('np2', 'নতুন পাসওয়ার্ড আবার', 'new-password')}`;
    box.innerHTML = `
      ${r.email ? `<div class="card soft"><h3>ইমেইলে কোড</h3><p class="small">আপনার ইমেইল <b>${esc(r.email)}</b>-এ ৬ সংখ্যার কোড পাঠানো যাবে।</p>
        <button class="btn block" type="button" id="sendc">কোড পাঠান</button></div>` : ''}
      <div class="card soft"><h3>${r.email ? 'অথবা নির্মাতার মাধ্যমে' : 'নির্মাতার মাধ্যমে'}</h3>
        <p class="small">নির্মাতাকে ফেসবুকে আপনার নাম আর মোবাইল নম্বর জানান। তিনি রিসেট অনুমোদন দিলে নিচে নতুন পাসওয়ার্ড দিন।</p>
        <a class="btn block" href="${esc(FB_URL)}" target="_blank" rel="noopener">নির্মাতাকে জানান</a></div>
      <form id="rf" class="form" novalidate>
        <div id="codewrap" hidden><label for="rc">ইমেইলে পাওয়া কোড</label><input id="rc" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></div>
        ${newPw}
        <p class="err small" id="aerr" role="alert" hidden></p>
        <button class="btn primary block" type="submit" style="margin-top:12px">নতুন পাসওয়ার্ড সেভ করুন</button>
      </form>`;
    box.querySelectorAll('[data-eye]').forEach((b) => (b.onclick = () => { const i = document.getElementById(b.dataset.eye); i.type = i.type === 'password' ? 'text' : 'password'; b.textContent = i.type === 'password' ? 'দেখুন' : 'লুকান'; }));
    const sc = document.getElementById('sendc');
    if (sc) sc.onclick = async () => {
      sc.disabled = true; sc.textContent = 'পাঠানো হচ্ছে…';
      const s = await NPA.api('forgot', { mobile: mob, send: true });
      sc.textContent = s.ok ? 'কোড পাঠানো হয়েছে (স্প্যাম ফোল্ডারও দেখুন)' : 'পাঠানো যায়নি, আবার চাপুন';
      sc.disabled = !!s.ok;
      if (s.ok) { document.getElementById('codewrap').hidden = false; document.getElementById('rc').focus(); }
    };
    const rf = document.getElementById('rf');
    rf.onsubmit = async (ev) => {
      ev.preventDefault();
      const p1 = document.getElementById('np1').value, p2 = document.getElementById('np2').value, code = (document.getElementById('rc').value || '').trim();
      if (p1.length < 6) return err('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের দিন।');
      if (p1 !== p2) return err('দুই পাসওয়ার্ড মেলেনি।');
      err(''); busy(rf, true, 'সেভ হচ্ছে…');
      NPA.forLogin(mob);
      const x = await NPA.api('reset', { mobile: mob, code: toEnDigits(code), newPw: await NPA.pwHash(mob, p1), dev: NPA.dev() });
      if (!x.ok) { busy(rf, false, 'নতুন পাসওয়ার্ড সেভ করুন'); return err(whyText(x)); }
      finish(x, mob);
    };
  };
}

/* ---------- প্রোফাইল ---------- */
function viewProfile() {
  const v = $view();
  if (!NPA.ok()) { viewAuth(() => go(''), 'login'); return; }
  NPA.tick();
  const me = NPA.s.me || {}, min = Math.round((me.minutes || 0) + (NPA.s.min || 0));
  const hrs = min >= 60 ? `${bn(Math.floor(min / 60))} ঘণ্টা ${bn(min % 60)} মিনিট` : `${bn(min)} মিনিট`;
  const when = (t) => (t ? new Date(t).toLocaleString('bn-BD', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : 'এখনো হয়নি');
  const pl = NPA.plan();
  const jd = String(me.joined || '').match(/^(\d\d)\/(\d\d)\/(\d{4})/);
  const joined = jd ? bn(`${jd[1]}/${jd[2]}/${jd[3]}`) : '—';
  const initial = esc(String(me.name || '?').trim().charAt(0).toUpperCase());
  v.innerHTML = `
  <section class="card prof">
    <div class="prof-head">
      <div class="prof-av" aria-hidden="true">${initial}</div>
      <div class="prof-id"><b>${esc(me.name || '')}</b><span>${esc(NPA.s.mobile)}</span></div>
      ${planPill(pl)}
    </div>
    <div class="prof-stats">
      <div><b>${hrs}</b><span>মোট পড়েছেন</span></div>
      <div><b>${esc(joined)}</b><span>যোগদান</span></div>
      <div><b>${bn(me.devices || 1)}/${bn(me.maxDev || 2)}</b><span>ডিভাইস</span></div>
    </div>
    <p class="small muted prof-save">শেষ সেভ: ${esc(when(NPA.s.lastPush))}</p>
    <button class="btn block" id="syncnow" type="button">${I('check')}এখনই সেভ করুন</button>
  </section>
  ${pl.kind === 'premium' ? '' : planCardHTML(pl)}
  <section class="card">
    <h2>আপনার তথ্য</h2>
    <form id="pf" class="form" novalidate>
      <label for="pn">নাম</label><input id="pn" type="text" maxlength="60" value="${esc(me.name || '')}">
      <label for="pe">ইমেইল <small class="muted">(ঐচ্ছিক: পাসওয়ার্ড ভুলে গেলে নিজে রিসেট করতে)</small></label>
      <input id="pe" type="email" maxlength="100" value="${esc(me.email || '')}" placeholder="example@gmail.com">
      <button class="btn primary block" type="submit" style="margin-top:12px">সেভ করুন</button>
      <p class="small muted" id="pfmsg" role="status"></p>
    </form>
  </section>
  <section class="card">
    <h2>পাসওয়ার্ড বদলান</h2>
    <form id="cf" class="form" novalidate>
      <label for="c0">এখনকার পাসওয়ার্ড</label><input id="c0" type="password" autocomplete="current-password">
      <label for="c1">নতুন পাসওয়ার্ড <small class="muted">(কমপক্ষে ৬ অক্ষর)</small></label><input id="c1" type="password" autocomplete="new-password">
      <label for="c2">নতুন পাসওয়ার্ড আবার</label><input id="c2" type="password" autocomplete="new-password">
      <button class="btn block" type="submit" style="margin-top:12px">পাসওয়ার্ড বদলান</button>
      <p class="small muted" id="cfmsg" role="status"></p>
    </form>
  </section>
  <section class="card">
    <button class="btn block" id="lo" type="button">${I('logout')}লগআউট</button>
    <p class="small muted" style="margin-top:8px">লগআউট করলে আপনার হিসাব অ্যাকাউন্টে সেভ হয়ে এই ডিভাইস থেকে মুছে যাবে; আবার লগইন করলে ফিরে আসবে।</p>
    <details><summary class="small muted">সমস্যা খোঁজার লগ</summary>
      <p class="small muted">অ্যাপ নিজে থেকে বন্ধ হলে এটা কপি করে নির্মাতাকে পাঠান। এতে প্রশ্নের উত্তর বা পাসওয়ার্ড থাকে না।</p>
      <button class="btn block" id="logcopy" type="button">লগ কপি করুন</button><pre class="nplog">${esc(NPLog.text())}</pre></details>
  </section>`;
  document.getElementById('logcopy').onclick = async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText(NPLog.text()); b.textContent = 'কপি হয়েছে ✓'; } catch (x) { b.textContent = 'কপি হয়নি, নিচের লেখা চেপে ধরে কপি করুন'; } };
  bindPlanCard(v);
  document.getElementById('syncnow').onclick = async (e) => {
    const b = e.currentTarget; b.disabled = true; b.textContent = 'সেভ হচ্ছে…';
    NPA.dirty = true; await NPA.push();
    b.textContent = Date.now() - (NPA.s ? NPA.s.lastPush : 0) < 5000 ? 'সেভ হয়েছে ✓' : 'সেভ হয়নি (ইন্টারনেট দেখুন)'; b.disabled = false;
  };
  const pf = document.getElementById('pf');
  pf.onsubmit = async (e) => {
    e.preventDefault();
    const m = document.getElementById('pfmsg'); m.textContent = 'সেভ হচ্ছে…';
    const r = await NPA.api('update', { mobile: NPA.s.mobile, token: NPA.s.token, name: document.getElementById('pn').value, email: document.getElementById('pe').value.trim() });
    if (r.why === 'kicked') return NPA.kick();
    if (!r.ok) { m.textContent = whyText(r); return; }
    NPA.s.me = r.me; NPA.s.meAt = Date.now(); NPA.save(); m.textContent = 'সেভ হয়েছে।';
  };
  const cf = document.getElementById('cf');
  cf.onsubmit = async (e) => {
    e.preventDefault();
    const m = document.getElementById('cfmsg'), p0 = document.getElementById('c0').value, p1 = document.getElementById('c1').value, p2 = document.getElementById('c2').value;
    if (p1.length < 6) { m.textContent = 'নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের দিন।'; return; }
    if (p1 !== p2) { m.textContent = 'দুই পাসওয়ার্ড মেলেনি।'; return; }
    m.textContent = 'বদলানো হচ্ছে…';
    const mob = NPA.s.mobile;
    const r = await NPA.api('update', { mobile: mob, token: NPA.s.token, oldPw: await NPA.pwHash(mob, p0), newPw: await NPA.pwHash(mob, p1) });
    if (r.why === 'kicked') return NPA.kick();
    m.textContent = r.ok ? 'পাসওয়ার্ড বদলানো হয়েছে। অন্য ডিভাইস থেকে বের হয়ে গেছে।' : r.why === 'wrong' ? 'এখনকার পাসওয়ার্ড মেলেনি।' : whyText(r);
    if (r.ok) { cf.reset(); NPA.s.me = r.me; NPA.s.meAt = Date.now(); NPA.save(); }
  };
  document.getElementById('lo').onclick = async (e) => {
    if (!confirm('লগআউট করবেন?')) return;
    const b = e.currentTarget; b.disabled = true; b.textContent = 'সেভ হচ্ছে…';
    if (await NPA.logout()) location.href = './';
    else { b.disabled = false; b.textContent = 'লগআউট'; alert('ইন্টারনেট ছাড়া লগআউট করলে শেষের পড়াগুলো হারাবে। ইন্টারনেট চালু করে আবার চেষ্টা করুন।'); }
  };
}

/* ---------- প্রিমিয়াম: দাম, কেনার পথ (WhatsApp → বিকাশ → শিটে Approve) ---------- */
const PREMIUM_PRICE = 499;
const PAY_NUMBER = '01314624969'; // বিকাশ (Send Money) আর WhatsApp
function buyLink() {
  const me = (NPA.s && NPA.s.me) || {};
  const t = `আসসালামু আলাইকুম। আমি নিবন্ধন প্রস্তুতির প্রিমিয়াম (${PREMIUM_PRICE} টাকা) নিতে চাই।\nনাম: ${me.name || ''}\nঅ্যাপের মোবাইল নম্বর: ${(NPA.s && NPA.s.mobile) || ''}\nবিকাশ ট্রানজেকশন আইডি: `;
  return `https://wa.me/88${PAY_NUMBER}?text=${encodeURIComponent(t)}`;
}
function planPill(pl) {
  if (pl.kind === 'premium') return '<span class="pill ok">প্রিমিয়াম</span>';
  if (pl.kind === 'trial') return `<span class="pill">ট্রায়াল · ${bn(pl.days)} দিন</span>`;
  return '<span class="pill end">ট্রায়াল শেষ</span>';
}
function planCardHTML(pl) {
  if (pl.kind === 'premium') return `<section class="card plan ok"><h2>${I('check')}প্রিমিয়াম চালু</h2><p class="small muted">সারাজীবনের জন্য সব ফিচার খোলা। ধন্যবাদ!</p></section>`;
  const steps = `<ol class="plain-steps">
      <li>বিকাশে <b>${PAY_NUMBER}</b> নম্বরে <b>${bn(PREMIUM_PRICE)} টাকা</b> Send Money করুন।</li>
      <li>নিচের বোতাম চেপে WhatsApp-এ ট্রানজেকশন আইডি (TrxID) পাঠান।</li>
      <li>মিলিয়ে দেখে প্রিমিয়াম চালু করা হবে; তারপর "আবার দেখুন" চাপুন বা অ্যাপ আবার খুলুন।</li>
    </ol>
    <a class="btn primary block" href="${buyLink()}" target="_blank" rel="noopener">WhatsApp-এ প্রিমিয়াম কিনুন</a>
    <button class="btn block" type="button" data-recheck style="margin-top:8px">টাকা পাঠিয়েছি, আবার দেখুন</button>
    <p class="small muted" data-rcmsg role="status"></p>`;
  if (pl.kind === 'trial') return `<section class="card plan"><h2>ফ্রি ট্রায়াল: আর ${bn(pl.days)} দিন</h2>
    <p class="small">ট্রায়ালের পর প্র্যাকটিস, মক টেস্ট, স্টাডি নোট আর রিসোর্স চালাতে প্রিমিয়াম লাগবে। একবার কিনলে সারাজীবন, মাত্র ${bn(PREMIUM_PRICE)} টাকা।</p>
    <details><summary class="small">কীভাবে কিনবেন</summary>${steps}</details></section>`;
  return `<section class="card plan end"><h2>${I('lock')}ফ্রি ট্রায়াল শেষ</h2>
    <p>৭ দিনের ফ্রি ট্রায়াল শেষ হয়েছে। প্রিমিয়াম নিলে আবার সব চালু হবে, আর আপনার এতদিনের পড়ার হিসাব যেমন ছিল তেমনই থাকবে।</p>
    <p class="small">একবার কিনলে সারাজীবন: <b>${bn(PREMIUM_PRICE)} টাকা</b></p>${steps}</section>`;
}
function bindPlanCard(root) {
  const b = root.querySelector('[data-recheck]'); if (!b) return;
  b.onclick = async () => {
    const m = root.querySelector('[data-rcmsg]'); b.disabled = true; m.textContent = 'দেখা হচ্ছে…';
    await NPA.pull();
    if (!NPA.ok()) return;
    const k = NPA.plan().kind;
    if (k === 'premium') { m.textContent = 'প্রিমিয়াম চালু হয়েছে!'; setTimeout(() => location.reload(), 800); return; }
    m.textContent = navigator.onLine ? 'এখনো অনুমোদন হয়নি। একটু পরে আবার চেষ্টা করুন।' : 'ইন্টারনেট সংযোগ নেই।';
    b.disabled = false;
  };
}
/* ট্রায়াল শেষ: প্রোফাইল ছাড়া সব পাতার জায়গায় এটা */
function viewLocked() {
  $view().innerHTML = `${planCardHTML(NPA.plan())}
  <section class="card"><p class="small muted">আপনার পড়ার হিসাব অ্যাকাউন্টে নিরাপদে আছে। <a href="#/account">আমার প্রোফাইল</a></p></section>`;
  bindPlanCard($view());
}
