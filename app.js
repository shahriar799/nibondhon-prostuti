/* নিবন্ধন প্রস্তুতি — পরীক্ষামূলক সংস্করণ: BCS, NTRCA কলেজ, স্কুল, স্কুল-২, প্রাথমিক সহকারী শিক্ষক (নিবন্ধনের কোড থেকে tools/port_app.py দিয়ে বানানো) */
'use strict';

/* ---------- পাঁচটি প্ল্যাটফর্ম (ক্রম: BCS, কলেজ, স্কুল, স্কুল-২, প্রাথমিক) ---------- */
const BCS_SUBJ = ['BL', 'BS', 'EL', 'EX', 'BD', 'IN', 'GE', 'SC', 'IT', 'MA', 'MN', 'ET'];
const PRIMARY_SUBJ = ['BL', 'BS', 'EL', 'EX', 'MA', 'BD', 'IN', 'PE', 'SC', 'GE', 'IT'];
const NTRCA_SUBJ = ['BN', 'EN', 'MA', 'GK'];
const ntrcaLabel = (b) => `${ord(b)} নিবন্ধন`;
/* BCS-এ দুই ভাগের PDF আর স্টাডি নোট আলাদা (১ জানু ২০২৭): ৪১–৫১তম (notes.json) আর ৩১–৪০তম (notes3140.json) */
const RANGES = [
  { k: '41-51', name: '৪১–৫১তম', bn: '৪১তম–৫১তম', has: (b) => b > 40, total: 1800 },
  { k: '31-40', name: '৩১–৪০তম', bn: '৩১তম–৪০তম', has: (b) => b <= 40, total: 1500, file: 'notes3140.json' },
];
const PLATS = {
  bcs: {
    name: 'BCS', long: 'BCS প্রিলিমিনারি, ৩১তম–৫১তম', sub: 'BCS প্রিলি · ৩১তম–৫১তম', total: 3300, subj: BCS_SUBJ,
    neg: 0.5, kind: 'BCS প্রিলি', kindIn: 'BCS প্রিলিতে', rangeIn: '৩১তম–৫১তম BCS প্রিলিতে', ranges: RANGES, label: (b) => (b === 51 ? '৫১তম বিশেষ BCS' : `${bn(b)}তম BCS`),
    practiceN: [10, 30, 50], mockN: [50, 100, 200], hasSub: true, pdfName: 'Nibondhon-Prostuti-BCS-Study-Guide.pdf',
    heroH: 'BCS-এর প্রস্তুতি শুরু হোক বিগত বছরের প্রশ্ন দিয়ে।',
    heroP: '১ম থেকে ২০তম, যে গ্রেডের চাকরিই হোক, প্রস্তুতির প্রথম ধাপ BCS-এর প্রশ্ন সমাধান। ৩১–৫১তম BCS প্রিলির',
  },
  college: {
    name: 'কলেজ', long: 'NTRCA কলেজ পর্যায়, ৬ষ্ঠ–১৮তম', sub: 'NTRCA · কলেজ পর্যায়', total: 1300, subj: NTRCA_SUBJ,
    neg: 0.25, kind: 'নিবন্ধন পরীক্ষা', kindIn: 'নিবন্ধন পরীক্ষায়', rangeIn: '৬ষ্ঠ–১৮তম নিবন্ধনে (কলেজ পর্যায়)', label: ntrcaLabel,
    practiceN: [10, 20, 50], mockN: [25, 50, 100], hasSub: false, pdfName: 'Nibondhon-Prostuti-College-Study-Guide.pdf',
    heroH: 'নিবন্ধনের প্রস্তুতি শুরু হোক বিগত বছরের প্রশ্ন দিয়ে।',
    heroP: 'শিক্ষক নিবন্ধনের প্রিলিতে একই টপিক থেকে প্রশ্ন ঘুরে ফিরে আসে। ৬ষ্ঠ থেকে ১৮তম নিবন্ধনের (কলেজ পর্যায়)',
  },
  school: {
    name: 'স্কুল', long: 'NTRCA স্কুল পর্যায়, ৬ষ্ঠ–১৮তম', sub: 'NTRCA · স্কুল পর্যায়', total: 1300, subj: NTRCA_SUBJ,
    neg: 0.25, kind: 'নিবন্ধন পরীক্ষা', kindIn: 'নিবন্ধন পরীক্ষায়', rangeIn: '৬ষ্ঠ–১৮তম নিবন্ধনে (স্কুল পর্যায়)', label: ntrcaLabel,
    practiceN: [10, 20, 50], mockN: [25, 50, 100], hasSub: false, pdfName: 'Nibondhon-Prostuti-School-Study-Guide.pdf',
    heroH: 'নিবন্ধনের প্রস্তুতি শুরু হোক বিগত বছরের প্রশ্ন দিয়ে।',
    heroP: 'শিক্ষক নিবন্ধনের প্রিলিতে একই টপিক থেকে প্রশ্ন ঘুরে ফিরে আসে। ৬ষ্ঠ থেকে ১৮তম নিবন্ধনের (স্কুল পর্যায়)',
  },
  school2: {
    name: 'স্কুল-২', long: 'NTRCA স্কুল পর্যায়-২, ১০ম–১৮তম', sub: 'NTRCA · স্কুল পর্যায়-২', total: 900, subj: NTRCA_SUBJ,
    neg: 0.25, kind: 'নিবন্ধন পরীক্ষা', kindIn: 'নিবন্ধন পরীক্ষায়', rangeIn: '১০ম–১৮তম নিবন্ধনে (স্কুল পর্যায়-২)', label: ntrcaLabel,
    practiceN: [10, 20, 50], mockN: [25, 50, 100], hasSub: false, pdfName: 'Nibondhon-Prostuti-School2-Study-Guide.pdf',
    heroH: 'নিবন্ধনের প্রস্তুতি শুরু হোক বিগত বছরের প্রশ্ন দিয়ে।',
    heroP: 'শিক্ষক নিবন্ধনের প্রিলিতে একই টপিক থেকে প্রশ্ন ঘুরে ফিরে আসে। ১০ম থেকে ১৮তম নিবন্ধনের (স্কুল পর্যায়-২)',
  },
  /* ২৮ ডিসে ২০২৬: exams[b].name-এ পরীক্ষার নাম (যেমন "২০২৪ (১ম ধাপ)"); প্রশ্নপত্র ৭৫–৯০ নম্বরের, প্রশ্নপ্রতি ১ মিনিট */
  primary: {
    name: 'প্রাথমিক সহকারী শিক্ষক নিয়োগ', short: 'প্রাথমিক', long: 'সরকারি প্রাথমিক বিদ্যালয়, ২০১২–২০২৬', sub: 'প্রাথমিক সহকারী শিক্ষক নিয়োগ', total: 1995, subj: PRIMARY_SUBJ,
    neg: 0.25, sec: 60, kind: 'প্রাথমিক নিয়োগ পরীক্ষা', kindIn: 'প্রাথমিক নিয়োগ পরীক্ষার সেটে', rangeIn: '২০১২–২০২৬ সালের প্রাথমিক সহকারী শিক্ষক নিয়োগ পরীক্ষায়', label: (b) => (BANK && BANK.exams[b] ? BANK.exams[b].name : bn(b)),
    practiceN: [10, 20, 50], mockN: [40, 80], hasSub: false, pdfName: 'Nibondhon-Prostuti-Primary-Study-Guide.pdf',
    heroH: 'প্রাথমিক শিক্ষক নিয়োগের প্রস্তুতি শুরু হোক বিগত বছরের প্রশ্ন দিয়ে।',
    heroP: 'প্রাথমিক সহকারী শিক্ষক নিয়োগে একই টপিক থেকে প্রশ্ন ঘুরে ফিরে আসে। ২০১২ থেকে ২০২৬ সালের',
  },
};
const PLAT_ORDER = ['bcs', 'college', 'school', 'school2', 'primary'];
const PID = PLATS[new URLSearchParams(location.search).get('p')] ? new URLSearchParams(location.search).get('p') : null;
const P = PID ? PLATS[PID] : null;

const SUBJ_ORDER = P ? P.subj : [];
const BRAND = 'নিবন্ধন প্রস্তুতি';
const SITE = 'নিবন্ধন প্রস্তুতি (পরীক্ষামূলক)';
let EXAM_N = 0;
const LETTERS = ['ক', 'খ', 'গ', 'ঘ'];
const NEG_MARK = P ? P.neg : 0.25;
const SEC_PER_Q = (P && P.sec) || 36;  // প্রাথমিক: ৮০ প্রশ্ন = ৮০ মিনিট; BCS: ২০০ প্রশ্ন = ২ ঘণ্টা; NTRCA: ১০০ প্রশ্ন = ১ ঘণ্টা
const WEAK = 0.6, STRONG = 0.8, MIN_TRY = 3;
const MAKER = 'সিয়াম শাহরিয়ার';
const WA_NUMBER = '8801717247651';     // ভুল রিপোর্ট ও যোগাযোগ
/* রেজিস্ট্রেশন (৮ ডিসে ২০২৬): Google Apps Script ওয়েব-অ্যাপের /exec লিংক; ফাঁকা থাকলে তথ্য ফোনে জমা থাকে, লিংক বসলে পরেরবার নিজে থেকে যায় */
const REG_URL = 'https://script.google.com/macros/s/AKfycbxE_n0rIBoctHjfhFjP01uXGCFmPmBXNLPvYdGIj6S-recaAb-wGL4zaFKDFVsvl9ft7g/exec';
const PDF_LOCK = true;   // এখন অ্যাপ থেকে কোনো PDF নামানো/সেভ করা যাবে না
const FB_URL = 'https://www.facebook.com/siyama.sahariyara.289749/'; // নির্মাতার ফেসবুক

let BANK = null, BY_ID = {}, SUBJ = {};
const $view = () => document.getElementById('view');

/* ---------- ছোট সহায়ক ---------- */
const BN = '০১২৩৪৫৬৭৮৯';
const bn = (x) => String(x).replace(/\d/g, (d) => BN[d]);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ORD = { 1: 'ম', 2: 'য়', 3: 'য়', 4: 'র্থ', 5: 'ম', 6: 'ষ্ঠ', 7: 'ম', 8: 'ম', 9: 'ম', 10: 'ম' };
const ord = (b) => `${bn(b)}${b <= 10 && b !== 10 ? ORD[b] : 'তম'}`;
const bcsLabel = (b) => P.label(b);
const yrLabel = (b) => (P.short ? P.label(b) : ord(b));   // নোটের "কোন কোন পরীক্ষায়" লাইনে
const yrTail = (b) => (P.short ? '' : ` <small class="muted">(${bn(BANK.exams[b].date.slice(0, 4))})</small>`);   // প্রাথমিকের নামেই সাল আছে
const FRAC = /\{\{((?:(?!\{\{|\}\}).)+?)\/\/((?:(?!\{\{|\}\}).)+?)\}\}/g;   // {{লব//হর}} (প্রাথমিকের গণিত)
const fmt = (s) => { let t = esc(s).replace(/&lt;(\/?)(sup|sub|b|i|u|br)&gt;/g, '<$1$2>'), p; do { p = t; t = t.replace(FRAC, '<span class="fr"><span>$1</span><span>$2</span></span>'); } while (t !== p); return t.replace(/([0-9০-৯])\u0307/g, '<span class="rd">$1</span>'); };
const plain = (s) => String(s ?? '').replace(FRAC, '($1)/($2)').replace(/<[^>]+>/g, '');
function fmtTime(sec) { const m = Math.floor(sec / 60), s = sec % 60; return `${bn(m)}:${bn(String(s).padStart(2, '0'))}`; }

/* ---------- ১-৪-৭ রুল: ভুল প্রশ্ন ১ম দিন → ৪র্থ দিন → ৭ম দিন ----------
   box[id] = { b: ধাপ ১|২|৩, due: যেদিন আসবে (দিন নম্বর), src }  (পুরনো নাম box রাখা, যাতে লগইন sync না ভাঙে) */
const RULE_DAYS = [1, 4, 7];
const RULE_GAP = 3;              // এক ধাপ থেকে পরের ধাপ ৩ দিন পর: ১ → ৪ → ৭
const DAILY_MAX = 30;            // দিনে সর্বোচ্চ রিভিশন প্রশ্ন
const EXAM_KIND = P ? P.kind : '';
let MEMO = {}; const MEMO_OLD = {
  BN: ['বাংলা সাহিত্য: যুগ, কবি-লেখক, গ্রন্থ ও পত্রিকা', 'সমার্থক শব্দ, বিপরীত শব্দ ও শব্দার্থ', 'বাগধারা', 'এক কথায় প্রকাশ', 'পত্র, ভাবসম্প্রসারণ, অনুবাদ ও পরিভাষা'],
  EN: ['Vocabulary: Synonym, Antonym & Word Meaning', 'Idioms & Phrases', 'Preposition & Phrasal Verbs', 'Translation & Proverbs', 'Spelling'],
  GK: '*',
};
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
const dayText = (n) => {
  const t = today();
  if (n <= t) return 'আজ';
  if (n === t + 1) return 'কাল';
  return new Date(n * 86400000).toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', timeZone: 'UTC' });
};
const freshData = () => ({ attempts: {}, fav: [], history: [], box: {}, mastered: {}, memo: {}, memo2: {}, round: 1, roundStart: 0 });
function dueList() {
  const box = Store.data.box, t = today();
  return Object.keys(box).filter((id) => BY_ID[id] && box[id].due <= t)
    .sort((a, b) => box[a].due - box[b].due || box[a].b - box[b].b).map((id) => BY_ID[id]);
}
const isSkip = (q) => { const e = Store.data.box[q.id]; return !!(e && e.src === 's'); };
function ruleSummary() {
  const box = Store.data.box, t = today(), o = { later1: 0, d4: 0, d7: 0, done: Object.keys(Store.data.mastered).length };
  Object.values(box).forEach((e) => { if (e.due > t) { if (e.b === 1) o.later1++; else if (e.b === 2) o.d4++; else o.d7++; } });
  return o;
}
/* এই রাউন্ডে দেখা হয়েছে কিনা ("নতুন রাউন্ড" চাপলে সব আবার নতুন) */
const seenNow = (id) => { const a = Store.data.attempts[id]; return !!(a && a.last >= Store.data.roundStart); };
function boxLine() { return ''; } // প্রশ্নের নিচে ধাপ বা তারিখ দেখানো হয় না (ইউজারের অনুরোধ)

/* ---------- স্টোরেজ ---------- */
const KEY = PID ? `np.${PID}.v1` : 'np.none';
const Store = {
  data: freshData(),
  load() {
    try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d) { this.data = Object.assign(freshData(), d); if (!d.box) this.data.box = null; } } catch (e) { /* প্রাইভেট মোড */ }
    this.migrate();
  },
  /* পুরনো ডেটা: শেষবার ভুল প্রশ্নগুলো আজই বক্স ১-এ */
  migrate() {
    const d = this.data, t = today();
    if (!d.box) {
      d.box = {};
      Object.keys(d.attempts).forEach((id) => { if (d.attempts[id].ok === false) d.box[id] = { b: 1, due: t, src: 'w' }; });
    }
    if (d.rule !== 147) { // ৫ বক্স → ১-৪-৭: বক্স ১/২ একই ধাপ, ৩-৫ → ধাপ ৩; ফেভারিট আর নিয়মে নেই
      Object.keys(d.box).forEach((id) => { const e = d.box[id]; if (e.src === 'f') delete d.box[id]; else e.b = Math.min(e.b || 1, 3); });
      d.rule = 147;
    }
    d.mastered = d.mastered || {}; d.memo = d.memo || {}; d.memo2 = d.memo2 || {}; d.round = d.round || 1; d.roundStart = d.roundStart || 0;
  },
  save(noSync) {
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* জায়গা নেই */ }
    if (!noSync && typeof NPA !== 'undefined') NPA.queueSync();
  },
  record(id, correct) {
    const a = this.data.attempts[id] || { n: 0, c: 0, w: 0 };
    a.n++; if (correct === true) a.c++; if (correct === false) a.w++;
    a.ok = correct; a.last = Date.now();
    this.data.attempts[id] = a;
    this.leitner(id, correct);
  },
  /* ১-৪-৭ রুল: ভুল → ধাপ ১, আজই রিভিশন (রিভিশনের সময় ভুল হলে কাল নতুন ১ম দিন)।
     নির্ধারিত দিনে সঠিক → ৩ দিন পর পরের ধাপ; ৭ম দিনেও সঠিক → শেষ। দিনের আগে সঠিক হলে কিছু বদলায় না। */
  leitner(id, correct) {
    const box = this.data.box, t = today(), e = box[id];
    if (correct === false) {
      box[id] = { b: 1, due: e && e.due <= t ? t + 1 : t, src: 'w' };
      delete this.data.mastered[id];
      return;
    }
    if (correct !== true || !e || e.due > t) return;
    if (e.b >= RULE_DAYS.length) { delete box[id]; this.data.mastered[id] = Date.now(); return; }
    e.b++; e.due = t + RULE_GAP;
  },
  /* মক টেস্টে বাদ দেওয়া (স্কিপ) প্রশ্ন → ১-৪-৭ রুলে ধাপ ১, আজই; আগে থেকে রুলে থাকলে যেমন আছে তেমন */
  skip(id) {
    const box = this.data.box;
    if (box[id]) return;
    box[id] = { b: 1, due: today(), src: 's' };
    delete this.data.mastered[id];
  },
  /* মুখস্থ সেকশনে "পারিনি" → নিয়মে ধাপ ১, আজই */
  toRule(id) {
    const box = this.data.box, t = today();
    box[id] = { b: 1, due: Math.min(box[id] ? box[id].due : t, t), src: box[id] ? box[id].src : 'm' };
    delete this.data.mastered[id]; delete this.data.memo[id];
  },
  isFav(id) { return this.data.fav.includes(id); },
  toggleFav(id) {
    const f = this.data.fav; const i = f.indexOf(id);
    if (i >= 0) f.splice(i, 1); else f.unshift(id);
    this.save(); return i < 0;
  },
};

/* ---------- ইতিহাসের প্রতিটি পরীক্ষার ভুল/স্কিপ প্রশ্ন (৩০ ডিসে ২০২৬) ----------
   নতুন এন্ট্রি: h.x = ভুল প্রশ্নের id, h.k = স্কিপ করা id।
   পুরোনো এন্ট্রিতে id ছিল না; attempts-এর শেষ উত্তরের সময় দেখে যতটা নিশ্চিত জানা যায়, একবার বের করে data.hx[date]-এ রাখা হয়।
   (এন্ট্রি নিজে বদলানো যাবে না: সিঙ্ক পুরো এন্ট্রি মিলিয়ে ডুপ্লিকেট ধরে।) */
function recoverHist() {
  const d = Store.data, hist = d.history, hx = d.hx || (d.hx = {});
  let changed = false;
  hist.forEach((h, i) => {
    if (h.x || hx[h.date]) return;
    const from = hist[i + 1] ? hist[i + 1].date : 0;
    const last = (q) => (d.attempts[q.id] || {}).last || 0;
    let pool = BANK.questions.filter((q) => q.a != null), paper = null;
    for (const b of Object.keys(BANK.exams).map(Number)) {
      const lab = bcsLabel(b);
      if (h.label === `${lab} প্রশ্নপত্র` || h.label === `${lab} প্রশ্নপত্র (প্র্যাকটিস)`) paper = examQs(b);
      else if (h.label.startsWith(`${lab}: `)) paper = examQs(b).filter((q) => `${lab}: ${SUBJ[q.s]}` === h.label);
      if (paper) break;
    }
    if (paper) pool = paper.slice(0, h.n).filter((q) => q.a != null);
    else { const p = pool.filter((q) => SUBJ[q.s] === h.label || q.t === h.label); if (p.length) pool = p; }
    const inWin = (q) => last(q) > from && last(q) <= h.date;
    const x = pool.filter((q) => inWin(q) && d.attempts[q.id].ok === false).sort((a, b) => last(b) - last(a)).slice(0, h.w);
    // স্কিপ শুধু পুরো প্রশ্নপত্রে নিশ্চিত জানা যায়: তালিকায় ছিল, অথচ এই পরীক্ষায় বা পরে উত্তর দেওয়া হয়নি
    const k = paper ? pool.filter((q) => !inWin(q) && last(q) <= h.date).slice(0, h.s) : [];
    hx[h.date] = { x: x.map((q) => q.id), k: k.map((q) => q.id) };
    changed = true;
  });
  if (changed) Store.save(true);
}
function histMissed(h) {
  const e = h.x ? h : (Store.data.hx || {})[h.date] || {};
  return [...(e.x || []), ...(e.k || [])].map((id) => BY_ID[id]).filter(Boolean);
}
const MISS_TAIL = ' (ভুল ও স্কিপ)';
function histRowHTML(h, i) {
  const n = histMissed(h).length;
  return `<tr><td>${esc(h.label)}<div class="small muted">${new Date(h.date).toLocaleDateString('bn-BD')} · ${h.mode === 'mock' ? 'মক টেস্ট' : 'প্র্যাকটিস'}</div>${n ? `<button class="btn histbtn" data-miss="${i}">${I('pen')}ভুল/স্কিপ প্র্যাকটিস (${bn(n)})</button>` : ''}</td><td class="num">${bn(h.c)}/${bn(h.n)}${h.mode === 'mock' ? `<div class="small muted">নম্বর ${bn(h.score)}</div>` : ''}</td></tr>`;
}

/* ---------- প্রশ্ন বাছাই: আগে না-দেখা, তারপর ভুলগুলো ---------- */
function pickQuestions(pool, n) {
  const att = Store.data.attempts;
  const unseen = shuffle(pool.filter((q) => !seenNow(q.id)));
  if (unseen.length >= n) return { qs: unseen.slice(0, n), recycled: 0 };
  const seen = pool.filter((q) => seenNow(q.id)).sort((x, y) => {
    const a = att[x.id], b = att[y.id];
    if ((a.ok === false) !== (b.ok === false)) return a.ok === false ? -1 : 1; // শেষবার ভুল আগে
    if (b.w !== a.w) return b.w - a.w;                                        // বেশি ভুল আগে
    return a.last - b.last;                                                   // অনেক দিন আগে দেখা আগে
  });
  const need = n - unseen.length;
  return { qs: unseen.concat(seen.slice(0, need)), recycled: Math.min(need, seen.length) };
}

function related(q, limit = 6) {
  const byYear = (a, b) => a.b - b.b || a.n - b.n;
  let r = BANK.questions.filter((x) => x.t === q.t && x.s === q.s && x.id !== q.id).sort((a, b) => b.b - a.b || a.n - b.n); // একই টপিক, নতুন পরীক্ষা আগে
  if (false) {
    const more = BANK.questions.filter((x) => x.t === q.t && x.s === q.s && x.id !== q.id && x.u !== q.u).sort(byYear);
    r = r.concat(more);
  }
  return r.slice(0, limit);
}
const topicCount = (q) => BANK.questions.filter((x) => x.t === q.t && x.s === q.s).length;
const subtopicCount = (q) => BANK.questions.filter((x) => x.u === q.u).length;

/* ---------- টপিকভিত্তিক দক্ষতা ---------- */
function topicStats() {
  const att = Store.data.attempts, map = {};
  for (const q of BANK.questions) {
    const a = att[q.id]; if (!a) continue;
    const k = q.s + '|' + q.t;
    const m = map[k] || (map[k] = { s: q.s, t: q.t, n: 0, c: 0 });
    m.n += a.c + a.w; m.c += a.c;
  }
  const all = Object.values(map).filter((m) => m.n >= MIN_TRY);
  all.forEach((m) => (m.r = m.c / m.n));
  return {
    weak: all.filter((m) => m.r < WEAK).sort((a, b) => a.r - b.r),
    strong: all.filter((m) => m.r >= STRONG).sort((a, b) => b.r - a.r || b.n - a.n),
  };
}

/* ---------- রেন্ডারিং অংশ ---------- */
function expHTML(q) {
  const parts = q.eh != null ? q.eh : (q.e || '').split(/\s*•\s*/).filter(Boolean).map((p) => `<p>${fmt(p)}</p>`).join('');
  const imgs = (q.ei || []).map((src) => `<img src="${src}" alt="ব্যাখ্যার চিত্র" decoding="async">`).join('');
  const note = q.notes ? q.notes.map((x) => `<p class="note small">${x}</p>`).join('') : q.note ? `<p class="note small"><b>${esc(q.note)}</b></p>` : '';
  return note + parts + imgs || '<p class="muted">এই প্রশ্নের আলাদা ব্যাখ্যা নেই।</p>';
}
function qImgHTML(q) { return (q.qi || []).map((src) => `<div class="qimg"><img src="${src}" alt="প্রশ্নের চিত্র"></div>`).join(''); }
const ansText = (q) => (q.a == null ? (q.note || 'কোনো অপশন সঠিক নয়') : `(${LETTERS[q.a]}) ${q.o[q.a]}`);
/* ---------- আইকন (ইমোজির বদলে SVG) ---------- */
const ICON_PATHS = {
  home: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z',
  pen: 'm4 20 1-5L15 5l4 4L9 19z M13 7l4 4',
  clock: 'M12 6a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M12 10v4l3 2 M10 3h4',
  book: 'M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h10',
  archive: 'M4 5h16v4H4z M6 9v10h12V9 M10 13h4',
  down: 'M12 4v11 M7 10l5 5 5-5 M5 20h14',
  chat: 'M4 19l1.5-4A7 7 0 1 1 9 18.5z',
  fb: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z',
  flag: 'M6 21V4 M6 4h11l-2 4 2 4H6',
  star: 'm12 4 2.4 5 5.4.7-4 3.8 1 5.4L12 16.3 7.2 18.9l1-5.4-4-3.8 5.4-.7z',
  check: 'm5 12 5 5 9-10',
  x: 'M6 6l12 12 M18 6 6 18',
  alert: 'M12 4 3 20h18z M12 10v4 M12 17h.01',
  pin: 'M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z M12 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 20a8 8 0 0 1 16 0',
  logout: 'M15 4h4v16h-4 M10 8l-4 4 4 4 M6 12h10',
  shield: 'M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z',
  table: 'M4 5h16v14H4z M4 10h16 M10 5v14',
  lock: 'M6 11h12v9H6z M9 11V8a3 3 0 0 1 6 0v3'
};
const I = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON_PATHS[n]}"/></svg>`;
const bar = (p) => `<i style="transform:scaleX(${(Math.max(0, Math.min(100, p)) / 100).toFixed(3)})"></i>`;

function reportLink(q) {
  const r = Reg.get();
  const who = r ? `\nপাঠিয়েছেন: ${r.name} (${r.mobile})` : '';
  const text = `${BRAND} (${P.name}) — ভুল রিপোর্ট${who}\n${bcsLabel(q.b)}, প্রশ্ন ${bn(q.n)}\n"${plain(q.q || 'চিত্রভিত্তিক প্রশ্ন').slice(0, 140)}"\nসমস্যা: `;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}
const reportBtn = (q) => `<a class="rep" href="${reportLink(q)}" target="_blank" rel="noopener" title="এই প্রশ্নে ভুল থাকলে WhatsApp-এ জানান">${I('flag')}ভুল জানান</a>`;
function makerHTML() {
  return `<footer class="card maker">
    <div class="small muted">নির্মাতা</div>
    <h2 style="margin:2px 0 4px">${esc(MAKER)}</h2>
    <p class="small muted">শিক্ষক নিবন্ধন আর BCS প্রার্থীদের প্রস্তুতি সহজ করার একটা উদ্যোগ। মতামত বা কোনো ভুল চোখে পড়লে জানাবেন।</p>
    <div class="row">
      <a class="btn" href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener">${I('chat')}WhatsApp</a>
      ${FB_URL ? `<a class="btn" href="${FB_URL}" target="_blank" rel="noopener">${I('fb')}Facebook</a>` : ''}
    </div>
  </footer>`;
}
/* ---------- স্টাডি নোট (data/notes.json: {বিষয়কোড: {টপিক: html}}) ---------- */
let NOTES = {};
/* লাইভ সাইটে notes.json নেই (GitHub-এ তোলা হয় না), তাই নোট লক থাকে; শুধু নিজের কম্পিউটারের কপিতে খোলে */
let NOTES_LOCKED = false;
const NOTE_SETS = {};                    // BCS: { '41-51': {...}, '31-40': {...} }; অন্য অংশে ফাঁকা
const rangeOf = (q) => (P && P.ranges ? P.ranges.find((r) => r.has(q.b)).k : '');
const notesIn = (k) => (k && NOTE_SETS[k]) || NOTES;
const hasNote = (s, t, k = '') => { const N = notesIn(k); return NOTES_LOCKED || !!(N[s] && N[s][t]); };
const noteUrl = (s, t, k = '') => `#/notes/${k ? k + '/' : ''}${s}/${encodeURIComponent(t)}`;
const readySubjects = () => (NOTES_LOCKED ? SUBJ_ORDER.slice() : SUBJ_ORDER.filter((s) => NOTES[s] && Object.keys(NOTES[s]).length));
const allTopics = () => [...new Set(BANK.questions.map((q) => q.s + '|' + q.t))].length;
function lockedNotesHTML() {
  return `<section class="card locked">
    <div class="lock-ic">${I('lock')}</div>
    <span class="badge">পেইড ফিচার</span>
    <h1 style="margin:10px 0 6px">স্টাডি নোট</h1>
    <p class="muted">${bn(allTopics())}টি টপিকের নিয়ম, চেনার উপায় আর গুরুত্বপূর্ণ উদাহরণ, যা পড়লে ${bn(BANK.questions.length)}টি প্রশ্নের সবকিছু জানা হয়ে যাবে। সাথে পূর্ণ স্টাডি গাইড PDF আর আপনার ভুল টপিকের ব্যক্তিগত নোট।</p>
    <p class="small">স্টাডি নোট পেইড সদস্যদের জন্য, শীঘ্রই চালু হবে। প্র্যাকটিস, মক টেস্ট আর ব্যাখ্যা এখন খোলা আছে।</p>
    <div class="row" style="margin-top:12px">
      <a class="btn primary" style="flex:1" href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(BRAND + ' স্টাডি নোট পেতে চাই')}" target="_blank" rel="noopener">${I('chat')}আগ্রহী, জানাবেন</a>
      <a class="btn" style="flex:1" href="#/practice">${I('pen')}প্র্যাকটিস করুন</a>
    </div>
  </section>`;
}
const GUIDE_PDF = `guide/${PID}.pdf`;
const GUIDE_BTN = `<button type="button" class="btn block" style="margin-top:8px" data-guide>${I('down')}পূর্ণ স্টাডি গাইড PDF</button>`;
function notesSoonHTML() {
  if (NOTES_LOCKED) return `<section class="card soon"><div class="spread"><h2 style="margin:0">${I('lock')}স্টাডি নোট</h2><span class="badge">পেইড</span></div>
    <p class="small muted" style="margin:6px 0 10px">প্রতিটা টপিকের নিয়ম আর মূল কথা সংক্ষেপে, সাথে পূর্ণ স্টাডি গাইড PDF। পেইড সদস্যদের জন্য, শীঘ্রই চালু হবে।</p>
    <a class="btn block" href="#/notes">${I('lock')}বিস্তারিত দেখুন</a></section>`;
  const ready = readySubjects();
  const left = SUBJ_ORDER.length - ready.length;
  return `<section class="card soon">
    <div class="spread"><h2 style="margin:0">স্টাডি নোট</h2>${left ? `<span class="badge">${ready.length ? 'আরও আসছে' : 'শীঘ্রই আসছে'}</span>` : ''}</div>
    <p class="small muted" style="margin:6px 0 10px">প্রতিটা টপিকের নিয়ম আর মূল কথা সংক্ষেপে, যা পড়লে ${bn(BANK.questions.length)}টি প্রশ্নের সবকিছু জানা হয়ে যাবে। প্র্যাকটিসে যে টপিকে ভুল করবেন, শুধু সেগুলোর নোটও আলাদা করে পাবেন।</p>
    ${ready.length && left ? `<p class="small" style="margin-bottom:10px">তৈরি: ${ready.map((s) => esc(SUBJ[s])).join(', ')} · বাকি ${bn(left)}টি বিষয় শীঘ্রই</p>` : ''}
    ${!left ? `<p class="small" style="margin-bottom:12px">${bn(SUBJ_ORDER.length)}টি বিষয়ের নোটই তৈরি।</p>` : ''}
    ${ready.length ? `<a class="btn primary block" href="#/notes">${I('book')}স্টাডি নোট পড়ুন</a>` : ''}
    ${!left ? GUIDE_BTN : ''}
  </section>`;
}
const metaHTML = (q) => `<div class="meta"><span class="tag">${bcsLabel(q.b)}</span>, প্রশ্ন ${bn(q.n)}<br>${esc(SUBJ[q.s])} › ${esc(q.t)}</div>`;

function relatedHTML(q) {
  const qs = BANK.questions.filter((x) => x.s === q.s && x.t === q.t);
  const by = {}; qs.forEach((x) => (by[x.b] = (by[x.b] || 0) + 1));
  const exams = Object.keys(BANK.exams).map(Number).sort((a, b) => b - a);
  const hit = exams.filter((b) => by[b]), miss = exams.filter((b) => !by[b]);
  const chips = hit.map((b) => `<span class="yr"><b>${bcsLabel(b)}</b><small>${bn(by[b])}টি</small></span>`).join('');
  const sub = q.u && q.u !== q.t ? `<p class="small">এর মধ্যে ${P.ranges ? '৪১–৫১তমে ' : ''}“${esc(q.u)}” থেকে <b class="hl">${bn(subtopicCount(q))}টি</b>।</p>` : '';
  const locked = typeof NOTES_LOCKED !== 'undefined' && NOTES_LOCKED;
  const noteLink = hasNote(q.s, q.t, rangeOf(q)) ? `<a class="btn block" style="margin:10px 0 4px" href="${noteUrl(q.s, q.t, rangeOf(q))}" target="_blank" rel="noopener">${I('book')}“${esc(q.t)}” টপিকের স্টাডি নোট পড়ুন${locked ? ' (পেইড)' : ''}</a>` : '';
  return `<div class="rel proof">
    <h3>এই টপিক কতবার এসেছে?</h3>
    <p>“${esc(q.t)}” টপিক থেকে ${bn(exams.length)}টি ${EXAM_KIND}র মধ্যে <b class="hl">${bn(hit.length)}টিতে</b>, মোট <b class="hl">${bn(qs.length)}টি</b> প্রশ্ন এসেছে:</p>
    <div class="yrs">${chips}</div>
    ${miss.length ? `<p class="small muted">এই টপিক থেকে প্রশ্ন আসেনি: ${miss.map((b) => bcsLabel(b)).join(', ')}</p>` : ''}
    ${sub}
    <p class="small muted">এই টপিকের অন্য প্রশ্নগুলো উত্তরসহ দেখাবে সেশন শেষে, ফলাফল পেজে। তাতে পরের প্রশ্ন নিজে থেকে পারছেন কিনা বোঝা যায়।</p>
    ${noteLink}
  </div>`;
}
const metaLine = (x) => `<span class="tag">${bcsLabel(x.b)}</span>`;

/* ---------- রাউটার ---------- */
const routes = {
  '': viewHome, practice: viewPracticeSetup, mock: viewMockSetup, quiz: viewQuiz, mocktest: viewMockTest,
  result: viewResult, notebook: viewNotebook, ability: viewAbility, resource: viewResource, memo: viewResource, guide: viewGuide, notes: viewNotes, about: viewAbout, account: viewProfile, privacy: viewPrivacy,
};
function go(path) { location.hash = '#/' + path; }
function render() {
  const [name, ...rest] = location.hash.replace(/^#\/?/, '').split('/');
  const fn = (NPA.locked() && name !== 'account') ? viewLocked : (routes[name] || viewHome);
  if (Session.mockTimer && name !== 'mocktest') stopMockTimer();
  document.querySelectorAll('.tabs a').forEach((a) => {
    const tab = a.dataset.tab;
    const on = (tab === 'home' && !name) || tab === name || (tab === 'practice' && name === 'quiz') ||
      (tab === 'mock' && name === 'mocktest') || (tab === 'notebook' && (name === 'guide' || name === 'notes')) || (tab === 'resource' && name === 'memo');
    a.classList.toggle('on', on);
  });
  fn(rest);
  window.scrollTo(0, 0);
}

/* ---------- হোম ---------- */
function viewHome() {
  const att = Store.data.attempts, total = BANK.questions.length;
  const ids = Object.keys(att), seen = ids.filter(seenNow).length, round = Store.data.round;
  let c = 0, w = 0; ids.forEach((id) => { c += att[id].c; w += att[id].w; });
  // উইক/স্ট্রং জোন বাদ (৬ ডিসে ২০২৬, ইউজারের কথায়: একই জিনিস দুবার আসত)। শুধু "টপিক অনুযায়ী সামর্থ্য": এখানে বিষয়ভিত্তিক সারাংশ, ভেতরে সব টপিক
  const subjAbl = SUBJ_ORDER.map((s) => {
    let n = 0, k = 0; BANK.questions.forEach((q) => { if (q.s === s && att[q.id]) { n += att[q.id].c + att[q.id].w; k += att[q.id].c; } });
    return `<div class="zone"><span>${esc(SUBJ[s])}</span>${n ? `<span class="pct ${cls(k / n)}">${bn(pct(k, n))}%</span>` : '<span class="muted small">এখনো দেননি</span>'}</div>`;
  }).join('');
  $view().innerHTML = `
  <section class="card hero">
    <p class="hi">আসসালামু আলাইকুম</p>
    <h1>${P.heroH}</h1>
    <p class="muted">${P.heroP} <b>${bn(total)}টি প্রশ্ন</b> ব্যাখ্যাসহ এখানে বিষয়, টপিক আর বছর ধরে সাজানো আছে।</p>
    <div class="grid2">
      <div class="stat"><b>${bn(seen)}/${bn(total)}</b><span>${round > 1 ? `রাউন্ড ${bn(round)}: ` : ''}প্রশ্ন দেখা হয়েছে</span></div>
      <div class="stat"><b>${bn(pct(c, c + w))}%</b><span>সঠিক উত্তরের হার</span></div>
    </div>
    <div class="bar">${bar(pct(seen, total))}</div>
  </section>
  ${Sess.card(PID)}
  <section class="row" style="margin-bottom:24px">
    <a class="btn primary" style="flex:1" href="#/practice">${I('pen')}প্র্যাকটিস শুরু</a>
    <a class="btn" style="flex:1" href="#/mock">${I('clock')}মক টেস্ট</a>
  </section>
  ${pieHTML()}
  ${reviewCardHTML()}
  <section class="card">
    <h2>টপিক অনুযায়ী আমার সামর্থ্য</h2>
    <p class="muted small" style="margin-top:-4px">বিষয় ধরে আপনার সঠিকের হার; ভেতরে প্রতিটা টপিকের হিসাব, দুর্বলগুলো ওপরে।</p>
    ${subjAbl}
    <a class="btn primary block" style="margin-top:12px" href="#/ability">${I('table')}সব টপিকের সামর্থ্য দেখুন</a>
    <a class="btn block" style="margin-top:8px" href="#/guide">${I('archive')}দুর্বল টপিকের বিগত প্রশ্ন সংকলন</a>
  </section>
  ${notesSoonHTML()}
  ${makerHTML()}
  <p class="small muted" style="text-align:center"><a href="#/about">${BRAND} সম্পর্কে</a></p>`;
  bindReview();
}
/* হোমের পাই চার্ট: এই রাউন্ডে সঠিক, ভুল আর বাকি */
function pieHTML() {
  const att = Store.data.attempts, total = BANK.questions.length;
  let ok = 0, bad = 0;
  BANK.questions.forEach((q) => { if (seenNow(q.id)) { if (att[q.id].ok === false) bad++; else ok++; } });
  const left = total - ok - bad, R = 15.915, seg = [[ok, 'var(--ok)'], [bad, 'var(--bad)'], [left, 'var(--line-strong)']];
  let off = 25;
  const arcs = seg.map(([n, c]) => { const p = (n / total) * 100; const a = p ? `<circle r="${R}" cx="21" cy="21" fill="none" stroke="${c}" stroke-width="6" stroke-dasharray="${p.toFixed(2)} ${(100 - p).toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"/>` : ''; off -= p; return a; }).join('');
  const row = (n, c, t) => `<li><i style="background:${c}"></i><span>${t}</span><b>${bn(n)}</b><small>${bn(pct(n, total))}%</small></li>`;
  return `<section class="card pie">
    <h2>আমার অগ্রগতি${Store.data.round > 1 ? ` <small class="muted">(রাউন্ড ${bn(Store.data.round)})</small>` : ''}</h2>
    <div class="pie-in">
      <svg viewBox="0 0 42 42" role="img" aria-label="সঠিক ${bn(ok)}, ভুল ${bn(bad)}, বাকি ${bn(left)}">${arcs}<text x="21" y="20" text-anchor="middle" class="pie-n">${bn(pct(ok + bad, total))}%</text><text x="21" y="26" text-anchor="middle" class="pie-l">পড়া হয়েছে</text></svg>
      <ul class="legend">${row(ok, 'var(--ok)', 'সঠিক')}${row(bad, 'var(--bad)', 'ভুল')}${row(left, 'var(--line-strong)', 'বাকি')}</ul>
    </div>
  </section>`;
}
/* হোম আর খাতার "আজকের রিভিশন" কার্ড */
function reviewCardHTML() {
  const inRule = Object.keys(Store.data.box).length, sm = ruleSummary();
  if (!inRule && !sm.done) return '';
  const due = dueList();
  const line = (n, txt) => (n ? `<li><span>${txt}</span><b>${bn(n)}টি</b></li>` : '');
  return `<section class="card review">
    <div class="spread"><h2 style="margin:0">আজকের রিভিশন</h2><span class="badge">১-৪-৭ রুল</span></div>
    ${due.length
      ? `<p style="margin:8px 0 12px">আজ <b>${bn(Math.min(due.length, DAILY_MAX))}টি</b> প্রশ্নের রিভিশন${due.length > DAILY_MAX ? ` <small class="muted">(মোট ${bn(due.length)}টি জমেছে, আজ ${bn(DAILY_MAX)}টি)</small>` : ''}।<br><small class="muted">ভুল ${bn(due.slice(0, DAILY_MAX).filter((q) => !isSkip(q)).length)}টি · স্কিপ ${bn(due.slice(0, DAILY_MAX).filter(isSkip).length)}টি</small></p>
         <button class="btn primary block" data-act="review">${I('pen')}রিভিশন শুরু করুন</button>`
      : `<p style="margin:8px 0 4px"><b>আজকের ভুলগুলোর রিভিশন শেষ।</b></p>`}
    <ul class="rsum">
      ${line(sm.later1, 'কাল ১ম দিনের রিভিশনে আসবে')}
      ${line(sm.d4, '৪র্থ দিনের রিভিশনে আসবে')}
      ${line(sm.d7, '৭ম দিনের রিভিশনে আসবে')}
      ${line(sm.done, 'তিন ধাপ শেষ, আয়ত্ত হয়েছে')}
    </ul>
  </section>`;
}
function ruleHowHTML() {
  return `<details class="card howbox"><summary>১-৪-৭ রুল কী, কীভাবে কাজ করে?</summary>
    <p class="small">একবার পড়া জিনিস আমরা খুব দ্রুত ভুলে যাই: পড়ার পরের এক-দুই দিনেই বেশিরভাগ হারিয়ে যায় (একে বলে ভুলে যাওয়ার রেখা)। কিন্তু ভুলে যাওয়ার ঠিক আগে আবার মনে করার চেষ্টা করলে স্মৃতি প্রতিবার আরও মজবুত হয়, আর পরের বার ভুলতে বেশি সময় লাগে। ১-৪-৭ রুল এই কাজটাই করে: একটা ভুল প্রশ্ন তিনটা নির্দিষ্ট দিনে আপনার সামনে আসে।</p>
    <div class="tw"><table><thead><tr><th>ধাপ</th><th>কবে আসবে</th><th>সঠিক হলে</th></tr></thead><tbody>
      <tr><td>১ম দিন</td><td>যেদিন রিভিশন দেবেন (ভুল করার দিনই আজকের রিভিশনে আসে)</td><td>৩ দিন পর ৪র্থ দিনে আসবে</td></tr>
      <tr><td>৪র্থ দিন</td><td>১ম দিনের ৩ দিন পর</td><td>৩ দিন পর ৭ম দিনে আসবে</td></tr>
      <tr><td>৭ম দিন</td><td>৪র্থ দিনের ৩ দিন পর</td><td>শেষ, প্রশ্নটি আয়ত্ত হয়েছে</td></tr>
    </tbody></table></div>
    <ul class="small">
      <li><b>মাঝে ভুল করলে:</b> যে ধাপেই থাকুক, প্রশ্নটি আবার ১ম দিনে ফিরে যায়, পরের দিন থেকে নতুন করে শুরু।</li>
      <li><b>দিন বাদ গেলে:</b> কোনো দিন রিভিশন না দিলে প্রশ্নগুলো জমে থাকে। যেদিন দেবেন, সেদিনই সেটা ওই ধাপের দিন ধরা হয়, পরের ধাপ গোনা শুরু হয় সেদিন থেকে।</li>
      <li><b>আগেভাগে সঠিক করলে:</b> নির্দিষ্ট দিনের আগে অন্য কোথাও প্রশ্নটি সঠিক হলে ধাপ বদলায় না, যাতে এক দিনে বারবার দিয়ে তিন ধাপ পার না হয়।</li>
      <li><b>আজকের তালিকা:</b> “আজকের ভুল” তালিকায় শুধু আজ যেগুলোর দিন, সেগুলোই থাকে। সঠিক করলেই তালিকা থেকে সরে যায়। দিনে সর্বোচ্চ ${bn(DAILY_MAX)}টি।</li>
      <li><b>স্কিপ করা প্রশ্ন:</b> মক টেস্টে যেগুলোর উত্তর দেননি, সেগুলোও এই নিয়মে ঢোকে, ভুলের মতোই ১ম দিন আজ থেকে। খাতার “স্কিপ” ঘরে থাকে।</li>
      <li><b>পরের ধাপে যান:</b> রিভিশনে উত্তর দিলে ব্যাখ্যা খোলা থাকে; পড়া শেষে “পরের ধাপে যান” চাপলে প্রশ্নটি আজকের তালিকা থেকে সরে যায়।</li>
    </ul>
    <p class="small muted">উদাহরণ: সোমবার ভুল করলেন, সেদিনই রিভিশনে সঠিক → বৃহস্পতিবার (৪র্থ দিন) আসবে → সঠিক হলে রবিবার (৭ম দিন) → সঠিক হলে শেষ। বৃহস্পতিবার ভুল হলে শুক্রবার আবার ১ম দিন।</p>
  </details>`;
}
function bindReview() {
  const b = $view().querySelector('[data-act="review"]');
  if (b) b.onclick = () => startPractice(dueList().slice(0, DAILY_MAX), 'আজকের রিভিশন');
}

/* ---------- টপিক অনুযায়ী সামর্থ্য (#/ability) ---------- */
let ablSubj = '';
function viewAbility() {
  const att = Store.data.attempts, map = {};
  BANK.questions.forEach((q) => {
    const k = q.s + '|' + q.t, m = map[k] || (map[k] = { s: q.s, t: q.t, total: 0, done: 0, n: 0, c: 0 });
    m.total++; const a = att[q.id]; if (a) { m.done++; m.n += a.c + a.w; m.c += a.c; }
  });
  const subs = SUBJ_ORDER.filter((s) => !ablSubj || s === ablSubj);
  const body = subs.map((s) => {
    const rows = Object.values(map).filter((m) => m.s === s)
      .sort((a, b) => (b.n ? 1 : 0) - (a.n ? 1 : 0) || (a.n && b.n ? a.c / a.n - b.c / b.n : b.total - a.total));
    const tried = rows.filter((m) => m.n);
    const sn = tried.reduce((x, m) => x + m.n, 0), sc = tried.reduce((x, m) => x + m.c, 0);
    return `<section class="card"><div class="spread"><h2 style="margin:0">${esc(SUBJ[s])}</h2>${sn ? `<span class="pct ${cls(sc / sn)}">${bn(pct(sc, sn))}%</span>` : ''}</div>
      <div class="abl">${rows.map((m) => {
        const r = m.n ? m.c / m.n : null;
        return `<div class="abl-row"><div class="abl-t"><span>${esc(m.t)}</span><small class="muted">${bn(m.done)}/${bn(m.total)}টি প্রশ্ন দিয়েছেন${m.n ? ` · ${bn(m.c)}/${bn(m.n)} সঠিক` : ''}</small></div>
          ${r == null ? '<span class="abl-p muted small">এখনো দেননি</span>' : `<span class="abl-p pct ${cls(r)}">${bn(pct(m.c, m.n))}%</span>`}
          <div class="bar abl-bar ${r == null ? '' : cls(r)}">${bar(r == null ? 0 : pct(m.c, m.n))}</div></div>`;
      }).join('')}</div></section>`;
  }).join('');
  $view().innerHTML = `
  <h1>টপিক অনুযায়ী আমার সামর্থ্য</h1>
  <p class="muted small">প্রতিটা টপিকে আপনার সব উত্তর মিলিয়ে সঠিকের হার। <b style="color:var(--bad)">৬০%-এর নিচে</b> দুর্বল, <b style="color:var(--warn)">৬০–৭৯%</b> মাঝারি, <b style="color:var(--ok)">৮০% বা তার বেশি</b> শক্ত। দুর্বল টপিকগুলো ওপরে।</p>
  <div class="chips scroll" style="margin-bottom:12px"><button class="chip ${!ablSubj ? 'on' : ''}" data-as="">সব বিষয়</button>${SUBJ_ORDER.map((s) => `<button class="chip ${ablSubj === s ? 'on' : ''}" data-as="${s}">${esc(SUBJ[s])}</button>`).join('')}</div>
  ${body}`;
  $view().querySelectorAll('[data-as]').forEach((b) => (b.onclick = () => { ablSubj = b.dataset.as; viewAbility(); }));
}
const cls = (r) => (r < WEAK ? 'bad' : r < STRONG ? 'mid' : 'ok');

/* ---------- রিসোর্স (#/resource), ৬ ডিসে ২০২৬: "মুখস্থ" ট্যাবের জায়গায়। এখন শুধু তালিকা, চাপলে "শীঘ্রই আসছে";
   পরে এখানে পাঁচ অংশের প্রশ্নব্যাংক PDF, পাঁচটি স্টাডি গাইড আর টপিকভিত্তিক PDF বসবে। (পুরনো viewMemo কোড নিচে রাখা, কোনো রুটে নেই) */
function viewResource() {
  const order = P ? [PID, ...PLAT_ORDER.filter((k) => k !== PID)] : PLAT_ORDER;
  const item = (icon, t, sub) => `<button type="button" class="pick res-item" data-res><span>${I(icon)} ${esc(t)}<small class="muted" style="display:block">${esc(sub)}</small></span><small class="res-soon">শীঘ্রই</small></button>
    <p class="note small res-note" hidden>এই রিসোর্সটি তৈরির কাজ চলছে, শীঘ্রই এখানে যুক্ত হবে। তখন এখান থেকেই খুলে পড়তে পারবেন।</p>`;
  const topics = [
    ['সমাস', 'বাংলা'], ['কারক ও বিভক্তি', 'বাংলা'], ['সন্ধি', 'বাংলা'], ['বানান ও শুদ্ধ শব্দ', 'বাংলা'],
    ['Synonym ও Antonym', 'English'], ['Right Form of Verbs', 'English'], ['শতকরা, লাভ-ক্ষতি ও সুদ', 'গণিত'], ['সাম্প্রতিক সাধারণ জ্ঞান', 'সাধারণ জ্ঞান'],
  ];
  // BCS-এর দুই ভাগের আলাদা PDF, অন্য অংশে একটাই
  const rows = (icon, label, sub, kind) => order.flatMap((k) => { const p = PLATS[k], nm = p.short || p.name;
    return p.ranges ? p.ranges.map((r) => pdfItem(icon, `${nm} ${label} · ${r.name}`, sub('BCS প্রিলিমিনারি, ' + r.bn, r.total), k, kind, r.k)) : [pdfItem(icon, `${nm} ${label}`, sub(p.long, p.total), k, kind)]; }).join('');
  $view().innerHTML = `
  <h1>রিসোর্স</h1>
  <p class="muted small">পড়ার জন্য দরকারি সব PDF এক জায়গায়: পাঁচ অংশের ব্যাখ্যাসহ প্রশ্নব্যাংক আর স্টাডি গাইড (প্রিমিয়াম), আর টপিক ধরে গুরুত্বপূর্ণ নোট (শীঘ্রই)।</p>
  <section class="card"><h2>প্রশ্নব্যাংক (ব্যাখ্যাসহ)</h2><div class="list">${rows('archive', 'প্রশ্নব্যাংক', (l, n) => `${l} · ${bn(n)}টি প্রশ্ন`, 'bank')}</div></section>
  <section class="card"><h2>স্টাডি গাইড</h2><div class="list">${rows('book', 'স্টাডি গাইড', (l) => 'বিষয় ও টপিক ধরে সাজানো নোট, ' + l, 'guide')}</div></section>
  <section class="card"><h2>টপিকভিত্তিক নোট</h2><div class="list">${topics.map(([t, s]) => item('book', t, s + ' · গুরুত্বপূর্ণ নিয়ম, তালিকা আর বিগত প্রশ্ন')).join('')}</div>
    <p class="small muted" style="margin-top:10px">আরও টপিক যুক্ত হবে।</p></section>`;
  $view().querySelectorAll('[data-res]').forEach((b) => (b.onclick = () => {
    const n = b.nextElementSibling; const open = n.hidden;
    $view().querySelectorAll('.res-note').forEach((x) => (x.hidden = true));
    n.hidden = !open;
  }));
  bindPdfItems();
}
/* প্রিমিয়াম PDF (১৬ ডিসে ২০২৬): সার্ভার শুধু Approve পাওয়া ইউজারকে Drive-এর লিংক দেয় */
function pdfItem(icon, t, sub, part, kind, range = '') {
  return `<button type="button" class="pick res-item" data-pdf="${part}|${kind}|${range}"><span>${I(icon)} ${esc(t)}<small class="muted" style="display:block">${esc(sub)}</small></span><small class="res-soon">প্রিমিয়াম</small></button>
    <div class="note small res-note res-pdf" hidden></div>`;
}
async function bindPdfItems() {
  const v = $view(), items = [...v.querySelectorAll('[data-pdf]')];
  const premium = NPA.plan().kind === 'premium';
  // তালিকা ফোনে মনে থাকে (np.pdfs), তাই পাতা খুললেই আসে; পেছনে সার্ভার থেকে নতুন করে মিলিয়ে নেয়
  const fill = (files, loading) => items.forEach((b) => {
    const [part, kind, range] = b.dataset.pdf.split('|');
    const old = (x) => /(৩১|31)\D{0,6}(৪০|40)/.test(x.name || '');   // ফাইলের নামে ৩১-৪০ থাকলে সেই ভাগের, নইলে ৪১–৫১তমের
    const f = (files || []).find((x) => x.part === part && x.kind === kind && (!range || old(x) === (range === '31-40'))), box = b.nextElementSibling;
    b.querySelector('.res-soon').textContent = !premium ? 'প্রিমিয়াম' : f ? 'PDF' : loading ? '…' : 'শীঘ্রই';
    box.innerHTML = !premium ? `এই PDF শুধু প্রিমিয়াম ইউজারদের জন্য। <a href="#/account">প্রিমিয়াম নিন</a> (একবার কিনলে সারাজীবন)।`
      : !f ? (loading ? 'লোড হচ্ছে…' : 'এই PDF শীঘ্রই যুক্ত হবে।')
      : `<div class="pdf-acts"><a class="btn primary" href="${esc(f.view)}" target="_blank" rel="noopener">${I('book')}খুলুন</a><a class="btn" href="${esc(f.dl)}" target="_blank" rel="noopener">${I('archive')}ডাউনলোড<small>${bn(f.mb)} MB</small></a></div>`;
  });
  items.forEach((b) => (b.onclick = () => { const n = b.nextElementSibling, open = n.hidden; v.querySelectorAll('.res-note').forEach((x) => (x.hidden = true)); n.hidden = !open; }));
  fill(NPA.pdfs, premium && !NPA.pdfs);
  if (!premium) return;
  const r = await NPA.api('pdfs', { mobile: NPA.s.mobile, token: NPA.s.token }, 20000);
  if (r.why === 'kicked') { NPA.kick(); return; }
  if (r.ok) NPA.setPdfs(r.files);
  if (v.isConnected) fill(NPA.pdfs, false);
}

/* ---------- মুখস্থ সেকশন (#/memo): MCQ নয়। স্টাডি গাইডের ছক আর তালিকা থেকে "পড়ার কার্ড":
   যেমন অগ্নি → অনল, বহ্নি, পাবক…; পাশাপাশি গুলিয়ে যাওয়া দলগুলো একসাথে। "পড়া হয়েছে" / "পড়া হয়নি" ---------- */
const memoState = { s: '', t: '', show: 30, all: false };
const isMemoTopic = (q) => MEMO[q.s] && (MEMO[q.s] === '*' || MEMO[q.s].includes(q.t));
const hashStr = (x) => { let h = 5381; for (let i = 0; i < x.length; i++) h = ((h << 5) + h + x.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const memoCache = {};
function memoCards(s, t) {
  const key = s + '|' + t;
  if (memoCache[key]) return memoCache[key];
  const html = NOTES[s] && NOTES[s][t], out = [];
  if (html) {
    const root = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html').body.firstChild;
    let group = 'মূল তথ্য';
    const walk = (n) => {
      if (n.nodeType !== 1) return;
      const tag = n.tagName;
      if (/^H[1-4]$/.test(tag)) { group = n.textContent.trim(); return; }
      if (/শুরুর আগে/.test(group) || n.classList.contains('tip')) return;
      if (tag === 'TABLE') {
        const rows = [...n.querySelectorAll('tr')];
        const hasHead = rows[0] && rows[0].querySelector('th');
        const head = hasHead ? [...rows[0].children].map((c) => c.textContent.trim()) : [];
        rows.slice(hasHead ? 1 : 0).forEach((r) => {
          const c = [...r.children];
          if (c.length < 2) return;
          const v = c.length === 2 ? c[1].innerHTML
            : c.slice(1).map((x, i) => `<span class="mh">${esc(head[i + 1] || '')}</span> ${x.innerHTML}`).join('<br>');
          out.push({ g: group, k: c[0].innerHTML, vh: c.length === 2 ? head[1] || '' : '', v });
        });
        return;
      }
      if (tag === 'UL' || tag === 'OL') { [...n.children].forEach((li) => out.push({ g: group, k: '', vh: '', v: li.innerHTML })); return; }
      if (tag === 'DIV' || tag === 'SECTION') [...n.children].forEach(walk);
    };
    [...root.children].forEach(walk);
  }
  out.forEach((c) => (c.id = key + '|' + hashStr(c.k + '|' + c.v)));
  return (memoCache[key] = out);
}
function memoCard(c) {
  const st = Store.data.memo2[c.id];
  return `<article class="memo-card mc2 ${st === 0 ? 'again' : ''}" data-mid="${esc(c.id)}">
    <div class="mg">${esc(c.g)}${st === 0 ? ' · <b>আবার পড়ুন</b>' : ''}</div>
    ${c.k ? `<p class="mk">${c.k}</p>` : ''}
    ${c.vh ? `<div class="mh">${esc(c.vh)}</div>` : ''}
    <p class="mv">${c.v}</p>
    <div class="row"><button class="btn" data-mk="1" style="flex:1">${I('check')}পড়া হয়েছে</button><button class="btn" data-mk="0" style="flex:1">${I('x')}পড়া হয়নি</button></div>
  </article>`;
}
function viewMemo() {
  const m2 = Store.data.memo2, v = $view();
  const topics = [];
  SUBJ_ORDER.forEach((s) => [...new Set(BANK.questions.filter((q) => q.s === s && isMemoTopic(q)).map((q) => q.t))]
    .forEach((t) => { const cards = memoCards(s, t); if (cards.length) topics.push({ s, t, cards }); }));
  if (!memoState.t) {
    v.innerHTML = `
    <h1>মুখস্থ</h1>
    <p class="muted small">যে টপিকগুলো বোঝার চেয়ে মনে রাখার: শব্দার্থ, সমার্থক-বিপরীত শব্দ, বাগধারা, Vocabulary, Preposition, সাহিত্য আর সাধারণ জ্ঞান। এখানে প্রশ্ন-অপশন নেই, স্টাডি গাইড থেকে দল ধরে পড়ার কার্ড, যেমন <b>অগ্নি → অনল, বহ্নি, পাবক…</b>, আর পাশেই গুলিয়ে যাওয়া দল (<b>বাতাস → পবন, অনিল…</b>)। পড়া শেষে “পড়া হয়েছে” চাপুন; মনে না থাকলে “পড়া হয়নি”, কার্ডটি আবার পড়ার তালিকায় থাকবে।</p>
    ${SUBJ_ORDER.filter((s) => topics.some((x) => x.s === s)).map((s) => `<section class="card"><h2>${esc(SUBJ[s])}</h2><div class="list">${topics.filter((x) => x.s === s).map((x) => {
      const read = x.cards.filter((c) => m2[c.id] === 1).length;
      return `<button class="pick" data-ms="${s}" data-mt="${esc(x.t)}"><span>${esc(x.t)}<div class="bar">${bar(pct(read, x.cards.length))}</div></span><small>${bn(read)}/${bn(x.cards.length)}</small></button>`;
    }).join('')}</div></section>`).join('') || '<p class="card empty">এই অংশের স্টাডি নোট এখনো যোগ হয়নি।</p>'}`;
    v.querySelectorAll('[data-mt]').forEach((b) => (b.onclick = () => { Object.assign(memoState, { s: b.dataset.ms, t: b.dataset.mt, show: 30 }); viewMemo(); window.scrollTo(0, 0); }));
    return;
  }
  const cards = memoCards(memoState.s, memoState.t), read = cards.filter((c) => m2[c.id] === 1).length;
  const left = cards.filter((c) => m2[c.id] !== 1).sort((a, b) => (m2[a.id] === 0) - (m2[b.id] === 0));
  const list = memoState.all ? cards : left;
  v.innerHTML = `
  <button class="btn" data-mback style="margin-bottom:12px">← সব টপিক</button>
  <h1 style="margin-bottom:4px">${esc(memoState.t)}</h1>
  <p class="muted small">${esc(SUBJ[memoState.s])} · পড়া হয়েছে: <b id="mknown">${bn(read)}</b>/${bn(cards.length)}টি কার্ড</p>
  <div class="seg"><button data-mall="0" class="${!memoState.all ? 'on' : ''}">বাকি (${bn(cards.length - read)})</button><button data-mall="1" class="${memoState.all ? 'on' : ''}">সব (${bn(cards.length)})</button></div>
  ${list.length ? list.slice(0, memoState.show).map(memoCard).join('') : '<p class="card empty">এই টপিকের সব কার্ড পড়া হয়েছে। “সব” চাপলে আবার পড়তে পারবেন।</p>'}
  ${list.length > memoState.show ? `<button class="btn block" data-mmore>আরও ${bn(Math.min(30, list.length - memoState.show))}টি কার্ড</button>` : ''}`;
  v.querySelector('[data-mback]').onclick = () => { memoState.t = ''; viewMemo(); window.scrollTo(0, 0); };
  v.querySelectorAll('[data-mall]').forEach((b) => (b.onclick = () => { memoState.all = b.dataset.mall === '1'; viewMemo(); }));
  const more = v.querySelector('[data-mmore]'); if (more) more.onclick = () => { memoState.show += 30; viewMemo(); };
  v.querySelectorAll('.memo-card').forEach((card) => card.querySelectorAll('[data-mk]').forEach((b) => (b.onclick = () => {
    const id = card.dataset.mid, ok = b.dataset.mk === '1';
    Store.data.memo2[id] = ok ? 1 : 0; Store.save();
    card.querySelector('.row').innerHTML = ok ? `<p class="verdict ok" style="margin:0;flex:1">${I('check')}পড়া হয়েছে</p>`
      : `<p class="verdict bad" style="margin:0;flex:1">${I('pen')}আবার পড়ার তালিকায় থাকলো</p>`;
    document.getElementById('mknown').textContent = bn(cards.filter((c) => Store.data.memo2[c.id] === 1).length);
    if (!memoState.all && ok) setTimeout(() => { card.classList.add('gone'); setTimeout(() => card.remove(), 320); }, 700);
  })));
}

/* ---------- প্র্যাকটিস সেটআপ ---------- */
const setup = { by: 'subject', s: SUBJ_ORDER[0], t: null, b: 0, n: 10, open: null, subOpen: false };
function poolFor(cfg) {
  const Q = BANK.questions;
  if (cfg.by === 'subject') return Q.filter((q) => q.s === cfg.s);
  if (cfg.by === 'topic') return Q.filter((q) => q.s === cfg.s && q.t === cfg.t);
  if (cfg.by === 'exam') return Q.filter((q) => q.b === cfg.b);
  return Q;
}
function seenCount(pool) { return pool.filter((q) => seenNow(q.id)).length; }

function viewPracticeSetup() {
  const Q = BANK.questions;
  const subjPicks = SUBJ_ORDER.map((s) => {
    const pool = Q.filter((q) => q.s === s), seen = seenCount(pool);
    return `<button class="pick ${setup.s === s ? 'on' : ''}" data-s="${s}"><span>${esc(SUBJ[s])}<div class="bar">${bar(pct(seen, pool.length))}</div></span><small>${bn(seen)}/${bn(pool.length)}</small></button>`;
  }).join('');
  const topics = [...new Set(Q.filter((q) => q.s === setup.s).map((q) => q.t))]
    .map((t) => ({ t, pool: Q.filter((q) => q.s === setup.s && q.t === t) }))
    .sort((a, b) => b.pool.length - a.pool.length);
  if (setup.by === 'topic' && !topics.some((x) => x.t === setup.t)) setup.t = topics[0].t;
  const topicPicks = topics.map(({ t, pool }) => `<button class="pick ${setup.t === t ? 'on' : ''}" data-t="${esc(t)}"><span>${esc(t)}</span><small>${bn(seenCount(pool))}/${bn(pool.length)}</small></button>`).join('');
  const examPicks = Object.keys(BANK.exams).map((b) => +b).sort((x, y) => y - x).map((b) => {
    const pool = Q.filter((q) => q.b === b);
    const open = setup.open === b;
    // বছরে চাপলে মক টেস্টের মতো নিচে দুটি অপশন (এখানে "পরীক্ষা দিন" নেই)
    const subs = SUBJ_ORDER.filter((s) => pool.some((q) => q.s === s));
    const panel = open ? `<div class="mockopts">
      <button class="btn block" data-yr="full">${I('pen')}পুরো প্রশ্নপত্র প্র্যাকটিস করুন<small>একটা একটা প্রশ্ন, উত্তরের পর ব্যাখ্যা</small></button>
      <button class="btn block ${setup.subOpen ? 'on' : ''}" data-yr="subject">${I('book')}বিষয়ভিত্তিক প্র্যাকটিস করুন<small>এই প্রশ্নপত্রের একটি বিষয় আলাদা করে</small></button>
      ${setup.subOpen ? `<div class="chips" style="margin:2px 0 6px">${subs.map((s) => `<button class="chip" data-yrsub="${s}">${esc(SUBJ[s])} · ${bn(pool.filter((q) => q.s === s).length)}টি</button>`).join('')}</div>` : ''}
    </div>` : '';
    return `<button class="pick ${open ? 'on' : ''}" data-b="${b}"><span>${bcsLabel(b)}${yrTail(b)}</span><small>${bn(seenCount(pool))}/${bn(pool.length)} ${open ? '▴' : '▾'}</small></button>${panel}`;
  }).join('');

  const pool = poolFor(setup), seen = seenCount(pool);
  $view().innerHTML = `
  <h1>প্র্যাকটিস</h1>
  <p class="muted small">প্রতিটা উত্তরের পর ব্যাখ্যা পড়ে তারপর পরের প্রশ্নে যাবেন। একবার দেওয়া প্রশ্ন আবার আসবে না, যতক্ষণ নতুন প্রশ্ন বাকি আছে।</p>
  <div class="seg" role="tablist">
    <button data-by="subject" class="${setup.by === 'subject' ? 'on' : ''}">বিষয়ভিত্তিক</button>
    <button data-by="topic" class="${setup.by === 'topic' ? 'on' : ''}">টপিকভিত্তিক</button>
    <button data-by="exam" class="${setup.by === 'exam' ? 'on' : ''}">বছরভিত্তিক</button>
  </div>
  ${setup.by === 'exam' ? `<section class="card"><h2>কোন পরীক্ষা?</h2><p class="small muted" style="margin:-4px 0 10px">যে বছরে চাপবেন, তার নিচে দুটি অপশন আসবে: পুরো প্রশ্নপত্র, অথবা বিষয়ভিত্তিক।</p><div class="list">${examPicks}</div></section>`
    : setup.by === 'topic' ? `
  <section class="card">
    <h3 class="muted" style="font-weight:500">১. বিষয় বেছে নিন</h3>
    <div class="chips scroll" id="subjrow">${SUBJ_ORDER.map((s) => `<button class="chip ${setup.s === s ? 'on' : ''}" data-s="${s}">${esc(SUBJ[s])}</button>`).join('')}</div>
    <p class="small muted" style="margin:4px 0 0">পাশে সরালে আরও বিষয় দেখাবে</p>
  </section>
  <section class="card">
    <h3 class="muted" style="font-weight:500">২. টপিক বেছে নিন</h3>
    <h2>${esc(SUBJ[setup.s])} <small class="muted" style="font-size:.85rem;font-weight:400">· ${bn(topics.length)}টি টপিক</small></h2>
    <div class="list">${topicPicks}</div>
  </section>`
    : `<section class="card"><h2>বিষয়</h2><div class="list">${subjPicks}</div></section>`}
  ${setup.by === 'exam' ? '' : `<section class="card">
    <h2>কয়টি প্রশ্ন?</h2>
    <div class="chips">${P.practiceN.map((n) => `<button class="chip ${setup.n === n ? 'on' : ''}" data-n="${n}">${bn(n)}টি</button>`).join('')}</div>
    <p class="small muted" style="margin-top:10px">এই অংশে নতুন প্রশ্ন বাকি: <b>${bn(pool.length - seen)}টি</b>${pool.length - seen < setup.n ? ' — বাকিগুলো আসবে আপনার আগের ভুল প্রশ্ন থেকে।' : ''}</p>
  </section>
  <div class="sticky-actions"><button class="btn primary" data-act="start">শুরু করুন</button></div>`}`;

  const v = $view();
  const onChip = v.querySelector('#subjrow .chip.on');  // বাছাই করা বিষয় চোখের সামনে রাখো
  if (onChip) onChip.parentElement.scrollLeft = onChip.offsetLeft - onChip.parentElement.offsetLeft - 8;
  v.querySelectorAll('[data-by]').forEach((b) => (b.onclick = () => { setup.by = b.dataset.by; viewPracticeSetup(); }));
  v.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { setup.s = b.dataset.s; setup.t = null; viewPracticeSetup(); }));
  v.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { setup.t = b.dataset.t; viewPracticeSetup(); }));
  v.querySelectorAll('[data-b]').forEach((b) => (b.onclick = () => {
    const x = +b.dataset.b; setup.b = x; setup.open = setup.open === x ? null : x; setup.subOpen = false;
    viewPracticeSetup();
    const el = $view().querySelector(`[data-b="${x}"]`); if (el && setup.open) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }));
  const yqs = () => examQs(setup.open), ylab = () => bcsLabel(setup.open);
  v.querySelectorAll('[data-yr]').forEach((b) => (b.onclick = () => {
    if (b.dataset.yr === 'full') startPractice(yqs(), `${ylab()} প্রশ্নপত্র (প্র্যাকটিস)`);
    else { setup.subOpen = !setup.subOpen; viewPracticeSetup(); }
  }));
  v.querySelectorAll('[data-yrsub]').forEach((b) => (b.onclick = () => {
    const s = b.dataset.yrsub; startPractice(yqs().filter((q) => q.s === s), `${ylab()}: ${SUBJ[s]}`);
  }));
  v.querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => { setup.n = +b.dataset.n; viewPracticeSetup(); }));
  const stBtn = v.querySelector('[data-act="start"]');
  if (stBtn) stBtn.onclick = () => {
    const { qs, recycled } = pickQuestions(poolFor(setup), setup.n);
    const label = setup.by === 'exam' ? bcsLabel(setup.b) : setup.by === 'topic' ? setup.t : SUBJ[setup.s];
    startPractice(qs, label, recycled);
  };
}

/* ---------- প্র্যাকটিস সেশন ---------- */
const Session = { mode: null, qs: [], i: 0, ans: [], label: '', recycled: 0, revealed: false, start: 0, mockTimer: null };

function startPractice(qs, label, recycled = 0) {
  if (!qs.length) { alert('এই অংশে কোনো প্রশ্ন নেই।'); return; }
  Object.assign(Session, { mode: 'practice', qs, i: 0, maxI: 0, ans: new Array(qs.length).fill(null), label, recycled, revealed: false, skippedLast: false, start: Date.now() });
  go('quiz');
}
function startWrongPractice() {
  const att = Store.data.attempts;
  const qs = shuffle(BANK.questions.filter((q) => att[q.id] && att[q.id].ok === false)).slice(0, 50);
  startPractice(qs, 'আমার ভুল প্রশ্ন');
}

function viewQuiz() {
  if (Session.mode !== 'practice' || !Session.qs.length) { go('practice'); return; }
  Sess.save();
  const q = Session.qs[Session.i], chosen = Session.ans[Session.i], total = Session.qs.length;
  const answered = chosen !== null;
  const fav = Store.isFav(q.id);
  const optHTML = q.o.map((o, k) => {
    let cls = '';
    if (answered) { if (k === q.a) cls = 'ok'; else if (k === chosen) cls = 'bad'; }
    return `<button class="opt ${cls}" data-k="${k}" ${answered ? 'disabled' : ''}><span class="l">${LETTERS[k]}</span><span class="t">${fmt(o)}</span></button>`;
  }).join('');
  let verdict = '';
  if (answered) {
    verdict = q.a == null ? `<div class="verdict warn">${I('alert')}প্রশ্নটি বাতিল: কোনো অপশনই সঠিক নয়।</div>`
      : chosen === q.a ? `<div class="verdict ok">${I('check')}সঠিক উত্তর!</div>`
        : `<div class="verdict bad">${I('x')}ভুল হয়েছে। সঠিক উত্তর: (${LETTERS[q.a]}) ${fmt(q.o[q.a])}</div>`;
  }
  const last = Session.i === total - 1;
  $view().innerHTML = `
  <div class="qhead"><span class="small muted">${esc(Session.label)}, প্রশ্ন ${bn(Session.i + 1)}/${bn(total)}</span>
    <span class="qtools">${reportBtn(q)}<button class="star ${fav ? 'on' : ''}" data-act="fav" aria-label="ফেভারিট" title="ফেভারিট করে রাখুন">${I('star')}</button></span></div>
  <div class="progress">${bar(pct(Session.i + (answered ? 1 : 0), total))}</div>
  ${Session.i === 0 && Session.recycled ? `<p class="note small">এই অংশের নতুন প্রশ্ন শেষ হয়ে আসছে, তাই ${bn(Session.recycled)}টি প্রশ্ন আপনার আগের ভুলগুলো থেকে দেওয়া হলো।</p>` : ''}
  <article class="card">
    ${metaHTML(q)}
    <div class="qtext">${fmt(q.q)}</div>
    ${qImgHTML(q)}
    <div class="opts">${optHTML}</div>
    ${verdict}
    <div id="expbox">${answered && Session.revealed ? `<div class="exp"><h3>ব্যাখ্যা</h3>${expHTML(q)}</div>${relatedHTML(q)}` : ''}</div>
  </article>
  <div class="sticky-actions quiznav">
    <button class="btn" data-act="prev" ${Session.i === 0 ? 'disabled' : ''}>← আগের</button>
    ${answered && !Session.revealed ? `<button class="btn primary" data-act="reveal">ব্যাখ্যা দেখুন</button>`
      : `<button class="btn ${answered ? 'primary' : ''}" data-act="next">${last ? 'ফলাফল দেখুন' : answered ? 'পরের প্রশ্ন →' : 'স্কিপ →'}</button>`}
    <button class="btn" data-act="end">শেষ করুন</button>
  </div>`;

  const v = $view();
  v.querySelectorAll('.opt').forEach((b) => (b.onclick = () => {
    const k = +b.dataset.k;
    Session.ans[Session.i] = k; Session.revealed = false;
    Store.record(q.id, q.a == null ? null : k === q.a); Store.save();
    viewQuiz();
  }));
  v.querySelector('[data-act="fav"]').onclick = (e) => { const on = Store.toggleFav(q.id); e.currentTarget.classList.toggle('on', on); };
  const act = (n, f) => { const b = v.querySelector(`[data-act="${n}"]`); if (b) b.onclick = f; };
  act('reveal', () => { Session.revealed = true; viewQuiz(); document.getElementById('expbox').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  const moveTo = (i) => { Session.i = i; Session.maxI = Math.max(Session.maxI || 0, i); Session.revealed = Session.ans[i] !== null; viewQuiz(); window.scrollTo(0, 0); };
  act('prev', () => { if (Session.i > 0) moveTo(Session.i - 1); });
  act('next', () => {
    if (!answered && q.a != null) { Store.skip(q.id); Store.save(); }
    if (last) { Session.skippedLast = !answered; finishSession(); } else moveTo(Session.i + 1);
  });
  act('end', () => { if (confirm('প্র্যাকটিস এখানেই শেষ করবেন?')) finishSession(); });
}

/* ---------- মক টেস্ট ---------- */
const mockSetup = { by: 'exam', b: 0, n: 100, open: null, subOpen: false };
function examQs(b) { return BANK.questions.filter((q) => q.b === b).sort((x, y) => x.n - y.n); }
function startExamMock(qs, label) {
  Object.assign(Session, { mode: 'mock', qs, i: 0, ans: new Array(qs.length).fill(null), label, recycled: 0, start: Date.now(), limit: qs.length * SEC_PER_Q });
  go('mocktest');
}
function viewMockSetup() {
  const exams = Object.keys(BANK.exams).map(Number).sort((x, y) => y - x);
  const panel = (b) => {
    const qs = examQs(b), e = BANK.exams[b];
    const subs = SUBJ_ORDER.filter((s) => qs.some((q) => q.s === s));
    return `<div class="mockopts">
      <button class="btn block" data-go="practice">${I('pen')}পুরো প্রশ্নপত্র প্র্যাকটিস করুন<small>একটা একটা প্রশ্ন, উত্তরের পর ব্যাখ্যা</small></button>
      <button class="btn block ${mockSetup.subOpen ? 'on' : ''}" data-go="subject">${I('book')}বিষয়ভিত্তিক প্র্যাকটিস করুন<small>এই প্রশ্নপত্রের একটি বিষয় আলাদা করে</small></button>
      ${mockSetup.subOpen ? `<div class="chips" style="margin:2px 0 6px">${subs.map((s) => `<button class="chip" data-sub="${s}">${esc(SUBJ[s])} · ${bn(qs.filter((q) => q.s === s).length)}টি</button>`).join('')}</div>` : ''}
      <button class="btn primary block" data-go="exam">${I('clock')}পরীক্ষা দিন<small>${bn(e.count * SEC_PER_Q / 60)} মিনিট, প্রতি ভুলে ${bn(NEG_MARK)} কাটা</small></button>
    </div>`;
  };
  $view().innerHTML = `
  <h1>মক টেস্ট</h1>
  <p class="muted small">যে ${P.short ? 'পরীক্ষায়' : 'নিবন্ধনে'} চাপবেন, তার নিচে তিনটি অপশন আসবে: পুরো প্রশ্নপত্র প্র্যাকটিস, বিষয়ভিত্তিক প্র্যাকটিস, অথবা আসল পরীক্ষার মতো সময় বেঁধে পরীক্ষা।</p>
  <div class="seg">
    <button data-by="exam" class="${mockSetup.by === 'exam' ? 'on' : ''}">পূর্ণ প্রশ্নপত্র</button>
    <button data-by="mixed" class="${mockSetup.by === 'mixed' ? 'on' : ''}">মিশ্র মডেল টেস্ট</button>
  </div>
  <section class="card">
  ${mockSetup.by === 'exam' ? `<h2>${P.short ? 'কোন পরীক্ষা?' : 'কোন নিবন্ধন?'}</h2><div class="list">${exams.map((b) => {
    const e = BANK.exams[b], open = mockSetup.open === b;
    return `<button class="pick ${open ? 'on' : ''}" data-b="${b}"><span>${bcsLabel(b)}${yrTail(b)}</span><small>${bn(e.count)}টি প্রশ্ন ${open ? '▴' : '▾'}</small></button>${open ? panel(b) : ''}`;
  }).join('')}</div>`
    : `<h2>কয়টি প্রশ্ন?</h2><div class="chips">${P.mockN.map((n) => `<button class="chip ${mockSetup.n === n ? 'on' : ''}" data-n="${n}">${bn(n)}টি · ${bn(n * SEC_PER_Q / 60)} মিনিট</button>`).join('')}</div>
       <p class="small muted" style="margin-top:10px">সব বিষয় থেকে, আগে আপনার না-দেখা প্রশ্ন।</p>`}
  </section>
  ${mockSetup.by === 'mixed' ? `<div class="sticky-actions"><button class="btn primary" data-act="start">পরীক্ষা শুরু করুন</button></div>` : ''}`;
  const v = $view();
  v.querySelectorAll('[data-by]').forEach((b) => (b.onclick = () => { mockSetup.by = b.dataset.by; viewMockSetup(); }));
  v.querySelectorAll('[data-b]').forEach((b) => (b.onclick = () => {
    const x = +b.dataset.b; mockSetup.open = mockSetup.open === x ? null : x; mockSetup.subOpen = false; mockSetup.b = x;
    viewMockSetup();
    const el = $view().querySelector(`[data-b="${x}"]`); if (el && mockSetup.open) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }));
  v.querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => { mockSetup.n = +b.dataset.n; viewMockSetup(); }));
  const ob = mockSetup.open, lab = ob ? bcsLabel(ob) : '';
  v.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => {
    const qs = examQs(ob);
    if (b.dataset.go === 'practice') startPractice(qs, `${lab} প্রশ্নপত্র (প্র্যাকটিস)`);
    else if (b.dataset.go === 'exam') startExamMock(qs, `${lab} প্রশ্নপত্র`);
    else { mockSetup.subOpen = !mockSetup.subOpen; viewMockSetup(); }
  }));
  v.querySelectorAll('[data-sub]').forEach((b) => (b.onclick = () => {
    const s = b.dataset.sub; startPractice(examQs(ob).filter((q) => q.s === s), `${lab}: ${SUBJ[s]}`);
  }));
  const st = v.querySelector('[data-act="start"]');
  if (st) st.onclick = () => {
    const qs = pickQuestions(BANK.questions, mockSetup.n).qs;
    qs.sort((a, b) => SUBJ_ORDER.indexOf(a.s) - SUBJ_ORDER.indexOf(b.s));
    startExamMock(qs, `মিশ্র মডেল টেস্ট (${bn(qs.length)})`);
  };
}

function stopMockTimer() { clearInterval(Session.mockTimer); Session.mockTimer = null; }
function viewMockTest() {
  if (Session.mode !== 'mock') { go('mock'); return; }
  Sess.save();
  const qs = Session.qs;
  $view().innerHTML = `
  <div class="timer" id="timer"><span class="small">${esc(Session.label)}</span><b id="clock"></b></div>
  <section class="card">${qs.map((q, i) => `
    <div class="mq" id="mq${i}">
      <div class="spread"><div class="meta">${bn(i + 1)}. <span class="tag">${bcsLabel(q.b)}</span> ${esc(SUBJ[q.s])}</div><span class="qtools"><button class="star ${Store.isFav(q.id) ? 'on' : ''}" data-fav="${q.id}" aria-label="ফেভারিট" title="ফেভারিট করে রাখুন">${I('star')}</button></span></div>
      <div class="qtext">${fmt(q.q)}</div>${qImgHTML(q)}
      <div class="opts">${q.o.map((o, k) => `<button class="opt ${Session.ans[i] === k ? 'sel' : ''}" data-i="${i}" data-k="${k}"><span class="l">${LETTERS[k]}</span><span class="t">${fmt(o)}</span></button>`).join('')}</div>
    </div>`).join('')}
  </section>
  <div class="sticky-actions"><button class="btn primary" data-act="submit">জমা দিন (<span id="cnt">${bn(Session.ans.filter((a) => a !== null).length)}</span>/${bn(qs.length)})</button></div>`;
  const v = $view();
  v.querySelectorAll('.opt').forEach((b) => (b.onclick = () => {
    const i = +b.dataset.i, k = +b.dataset.k;
    Session.ans[i] = Session.ans[i] === k ? null : k; // আবার চাপলে উত্তর মুছে যায়
    v.querySelectorAll(`[data-i="${i}"]`).forEach((x) => x.classList.toggle('sel', Session.ans[i] === +x.dataset.k));
    document.getElementById('cnt').textContent = bn(Session.ans.filter((a) => a !== null).length);
    Sess.save();
  }));
  bindFavButtons();
  v.querySelector('[data-act="submit"]').onclick = () => {
    const left = Session.ans.filter((a) => a === null).length;
    if (confirm(left ? `${bn(left)}টি প্রশ্ন উত্তর ছাড়া আছে। জমা দেবেন?` : 'জমা দেবেন?')) submitMock();
  };
  const tick = () => {
    const rem = Session.limit - Math.floor((Date.now() - Session.start) / 1000);
    const c = document.getElementById('clock'); if (!c) return;
    c.textContent = fmtTime(Math.max(rem, 0));
    document.getElementById('timer').classList.toggle('low', rem < 300);
    if (rem <= 0) { stopMockTimer(); alert('সময় শেষ! উত্তরপত্র জমা হয়ে গেল।'); submitMock(); }
  };
  stopMockTimer(); tick(); Session.mockTimer = setInterval(tick, 1000);
}
function submitMock() {
  stopMockTimer();
  Session.qs.forEach((q, i) => { const k = Session.ans[i]; if (k !== null) Store.record(q.id, q.a == null ? null : k === q.a); else if (q.a != null) Store.skip(q.id); });
  finishSession();
}

/* ---------- ফলাফল ---------- */
let lastResult = null;
function finishSession() {
  stopMockTimer();
  let { qs, ans, mode, label } = Session;
  if (mode === 'practice') {  // দেখা হয়নি এমন শেষের প্রশ্নগুলো বাদ, শুধু দেখা অংশের ফলাফল
    let n = Math.max(Session.maxI || 0, Session.i) + 1;
    if (ans[n - 1] === null && Session.i === n - 1 && n > 1 && !Session.skippedLast) n--;  // যেটায় থেমে "শেষ করুন" চাপলেন, সেটা উত্তর ছাড়া হলে গোনা নয়
    qs = qs.slice(0, n); ans = ans.slice(0, n);
  }
  let c = 0, w = 0, s = 0; const bySub = {};
  qs.forEach((q, i) => {
    const k = ans[i], b = bySub[q.s] || (bySub[q.s] = { c: 0, w: 0, s: 0 });
    if (k === null) { s++; b.s++; } else if (q.a == null) { /* গণনায় নেই */ } else if (k === q.a) { c++; b.c++; } else { w++; b.w++; }
  });
  const score = c - (mode === 'mock' ? w * NEG_MARK : 0);
  lastResult = { mode, label, qs, ans, c, w, s, score, bySub, secs: Math.round((Date.now() - Session.start) / 1000), date: Date.now() };
  const ids = (f) => qs.filter((q, i) => q.a != null && f(ans[i], q)).map((q) => q.id);
  Store.data.history.unshift({ mode, label, n: qs.length, c, w, s, score, date: lastResult.date, x: ids((k, q) => k !== null && k !== q.a), k: ids((k) => k === null) });
  Store.data.history = Store.data.history.slice(0, 100);
  Store.save();
  Session.mode = null; Sess.clear();
  go('result');
}
function viewResult() {
  const r = lastResult;
  if (!r) { go(''); return; }
  const answered = r.c + r.w;
  const rows = SUBJ_ORDER.filter((s) => r.bySub[s]).map((s) => {
    const b = r.bySub[s];
    return `<tr><td>${esc(SUBJ[s])}</td><td class="num">${bn(b.c)}</td><td class="num">${bn(b.w)}</td><td class="num">${bn(b.s)}</td></tr>`;
  }).join('');
  const reviewIdx = r.qs.map((q, i) => i).filter((i) => r.qs[i].a != null && r.ans[i] !== r.qs[i].a);
  const nW = reviewIdx.filter((i) => r.ans[i] !== null).length, nS = reviewIdx.length - nW;
  const wrongIds = r.qs.filter((q, i) => r.ans[i] !== null && q.a != null && r.ans[i] !== q.a).map((q) => q.id);
  $view().innerHTML = `
  <section class="card score">
    <div class="muted small">${esc(r.label)}</div>
    <div class="big">${bn(Number.isInteger(r.score) ? r.score : +r.score.toFixed(2))}<small class="muted" style="font-size:1rem"> / ${bn(r.qs.length)}</small></div>
    <p class="muted small">${r.mode === 'mock' ? `ভুলের জন্য কাটা গেছে ${bn(+(r.w * NEG_MARK).toFixed(2))} · ` : ''}সময়: ${fmtTime(r.secs)}</p>
    <div class="grid2" style="grid-template-columns:repeat(3,1fr)">
      <div class="stat"><b style="color:var(--ok)">${bn(r.c)}</b><span>সঠিক</span></div>
      <div class="stat"><b style="color:var(--bad)">${bn(r.w)}</b><span>ভুল</span></div>
      <div class="stat"><b>${bn(r.s)}</b><span>স্কিপ</span></div>
    </div>
    <p class="small" style="margin-top:10px">যেগুলোর উত্তর দিয়েছেন তার <b>${bn(pct(r.c, answered))}%</b> সঠিক।</p>
  </section>
  <section class="row" style="margin-bottom:24px">
    ${wrongIds.length ? `<button class="btn primary" style="flex:1" data-act="redo">ভুলগুলো আবার দিন</button>` : ''}
    <a class="btn" style="flex:1" href="#/guide">${I('archive')}বিগত প্রশ্ন সংকলন</a>
  </section>
  ${(() => {
    if (!wrongIds.length) return '';
    const withNote = [...new Set(wrongIds.map((id) => BY_ID[id]).filter((q) => hasNote(q.s, q.t, rangeOf(q))).map((q) => q.s + '|' + q.t))];
    return withNote.length
      ? `<section class="card"><h2>ভুল হওয়া টপিকের স্টাডি নোট</h2><p class="small muted">এই সেশনে যে ${bn(withNote.length)}টি টপিকে ভুল হয়েছে, সেগুলোর নিয়ম আর মূল কথা।</p><a class="btn primary block" href="#/notes/mine">নোট পড়ুন</a></section>`
      : `<p class="note small" style="margin-bottom:16px">যে টপিকগুলোতে ভুল হয়েছে, সেগুলোর <b>স্টাডি নোট</b> শীঘ্রই এখানে পাবেন।</p>`;
  })()}
  ${r.mode === 'practice' ? moreFromTopicsHTML(r) : ''}
  <section class="card"><h2>বিষয়ভিত্তিক ফলাফল</h2>
    <table><thead><tr><th>বিষয়</th><th class="num">সঠিক</th><th class="num">ভুল</th><th class="num">স্কিপ</th></tr></thead><tbody>${rows}</tbody></table>
  </section>
  <section class="card"><h2>ভুল ও স্কিপ করা প্রশ্ন</h2>
    ${reviewIdx.length ? `<p class="small muted">ভুল ${bn(nW)}টি · স্কিপ ${bn(nS)}টি। যে প্রশ্নে চাপবেন, শুধু সেটির অপশন আর ব্যাখ্যা খুলবে।${nS ? ' স্কিপ করা প্রশ্ন “আমার খাতা”-য় চলে গেছে।' : ''}</p>` + reviewIdx.map((i) => reviewItem(r.qs[i], r.ans[i])).join('') : '<p class="empty">কোনো ভুল বা স্কিপ নেই, চমৎকার!</p>'}
  </section>`;
  const b = $view().querySelector('[data-act="redo"]');
  if (b) b.onclick = () => startPractice(wrongIds.map((id) => BY_ID[id]), 'ভুলগুলো আবার');
  bindFavButtons();
}
function moreFromTopicsHTML(r) {
  const inSession = new Set(r.qs.map((q) => q.id)), keys = [];
  r.qs.forEach((q) => { const k = q.s + '|' + q.t; if (!keys.includes(k)) keys.push(k); });
  const blocks = keys.map((k) => {
    const [s, t] = k.split('|');
    const all = BANK.questions.filter((q) => q.s === s && q.t === t);
    const more = all.filter((q) => !inSession.has(q.id)).sort((a, b) => b.b - a.b || a.n - b.n);
    if (!more.length) return '';
    return `<details class="rel" style="margin:0 0 8px"><summary><b>${esc(t)}</b> <small class="muted">· আরও ${bn(more.length)}টি প্রশ্ন</small></summary>
      ${more.slice(0, 40).map((q) => reviewItem(q, undefined)).join('')}
      ${more.length > 40 ? `<p class="small muted">আরও ${bn(more.length - 40)}টি “বিগত প্রশ্ন সংকলন”-এ পাবেন।</p>` : ''}</details>`;
  }).join('');
  return blocks ? `<section class="card"><h2>এই টপিকগুলো থেকে আর যা এসেছে</h2>
    <p class="small muted">প্র্যাকটিস শেষ, তাই এখন উত্তরসহ পড়ুন। কোন টপিক থেকে কোন প্রশ্ন বারবার আসে, তার প্রমাণ।</p>${blocks}</section>` : '';
}
function reviewItem(q, chosen) {
  const state = chosen === undefined ? '' : chosen === null ? '<span class="muted">স্কিপ করেছেন</span>'
    : q.a == null ? '<span class="muted">কোনো অপশন সঠিক নয়</span>'
      : chosen === q.a ? '<span class="pct ok">সঠিক</span>' : `<span class="pct bad">আপনার উত্তর: (${LETTERS[chosen]}) ${fmt(q.o[chosen])}</span>`;
  const fav = Store.isFav(q.id);
  return `<details class="rel" style="margin:0 0 8px">
    <summary>${metaLine(q)} ${fmt(q.q || 'চিত্রভিত্তিক প্রশ্ন')}</summary>
    <div class="spread"><div class="small">${state}${boxLine(q.id)}</div><span class="qtools">${reportBtn(q)}<button class="star ${fav ? 'on' : ''}" data-fav="${q.id}" aria-label="ফেভারিট">${I('star')}</button></span></div>
    ${qImgHTML(q)}
    <p class="ans" style="color:var(--ok);font-weight:600">সঠিক উত্তর: ${fmt(ansText(q))}</p>
    <div class="exp">${expHTML(q)}</div>
  </details>`;
}
/* খাতার প্রশ্ন: আগে উত্তর লুকানো MCQ; উত্তর দিলে ফল, ভুল হলে সাথে সাথে ব্যাখ্যা */
const nbChosen = {}, nbDue = {};
function nextStepText(id, right) {
  if (!right) return 'ভুল হয়েছে, তাই কাল আবার ১ম দিন থেকে আসবে।';
  if (Store.data.mastered[id]) return 'তিন ধাপ শেষ, প্রশ্নটি আয়ত্ত হয়েছে।';
  const e = Store.data.box[id];
  if (!e) return '';
  return `${e.b === 2 ? '৪র্থ' : '৭ম'} দিনের রিভিশনে আসবে (${dayText(e.due)})।`;
}
function nbQuizInner(q) {
  const chosen = q.id in nbChosen ? nbChosen[q.id] : null, answered = chosen !== null;
  const fav = Store.isFav(q.id);
  const opts = q.o.map((o, k) => {
    let cls = '';
    if (answered) { if (k === q.a) cls = 'ok'; else if (k === chosen) cls = 'bad'; }
    return `<button class="opt ${cls}" data-nbk="${k}" ${answered ? 'disabled' : ''}><span class="l">${LETTERS[k]}</span><span class="t">${fmt(o)}</span></button>`;
  }).join('');
  let after = '';
  if (answered) {
    const right = q.a != null && chosen === q.a;
    const verdict = q.a == null ? `<div class="verdict warn">${I('alert')}প্রশ্নটি বাতিল: কোনো অপশনই সঠিক নয়।</div>`
      : right ? `<div class="verdict ok">${I('check')}সঠিক উত্তর!</div>`
        : `<div class="verdict bad">${I('x')}ভুল হয়েছে। সঠিক উত্তর: (${LETTERS[q.a]}) ${fmt(q.o[q.a])}</div>`;
    const exp = `<div class="exp"><h3>ব্যাখ্যা</h3>${expHTML(q)}</div>`;
    const due = nbDue[q.id];
    after = verdict + (right && !due ? `<details class="nbexp"><summary>ব্যাখ্যা দেখুন</summary>${exp}</details>` : exp)
      + (due ? `<p class="small muted" style="margin:8px 0 6px">${nextStepText(q.id, right)}</p><button class="btn primary block" data-nbnext>পরের ধাপে যান →</button>`
        : `<button class="btn block" data-nbagain style="margin-top:4px">আবার চেষ্টা করুন</button>`);
  }
  return `<div class="spread"><div class="meta">${metaLine(q)} প্রশ্ন ${bn(q.n)} · ${esc(SUBJ[q.s])}${boxLine(q.id)}</div>
      <span class="qtools">${reportBtn(q)}<button class="star ${fav ? 'on' : ''}" data-fav="${q.id}" aria-label="ফেভারিট">${I('star')}</button></span></div>
    <div class="qtext">${fmt(q.q || 'চিত্রভিত্তিক প্রশ্ন')}</div>${qImgHTML(q)}
    <div class="opts">${opts}</div>${after}`;
}
const nbQuizItem = (q) => `<article class="nbq" data-nbq="${q.id}">${nbQuizInner(q)}</article>`;
function bindNbQuiz() {
  $view().querySelectorAll('[data-nbq]').forEach((el) => {
    const q = BY_ID[el.dataset.nbq];
    const paint = () => { el.innerHTML = nbQuizInner(q); wire(); };
    const wire = () => {
      el.querySelectorAll('[data-nbk]').forEach((b) => (b.onclick = () => {
        const k = +b.dataset.nbk; nbChosen[q.id] = k;
        const e = Store.data.box[q.id], wasDue = !!(e && e.due <= today());
        nbDue[q.id] = (nbTab === 'wrong' || nbTab === 'skip') && wasDue && q.a != null;
        Store.record(q.id, q.a == null ? null : k === q.a); Store.save();
        paint();
      }));
      const nx = el.querySelector('[data-nbnext]');
      if (nx) nx.onclick = () => { delete nbDue[q.id]; delete nbChosen[q.id]; removeNbItem(el); };
      const again = el.querySelector('[data-nbagain]');
      if (again) again.onclick = () => { delete nbChosen[q.id]; paint(); };
      const st = el.querySelector('[data-fav]');
      if (st) st.onclick = (e) => { e.preventDefault(); st.classList.toggle('on', Store.toggleFav(q.id)); };
    };
    wire();
  });
}
function removeNbItem(el) {
  el.classList.add('gone');
  setTimeout(() => {
    el.remove();
    const left = $view().querySelectorAll('[data-nbq]').length, c = document.getElementById('wcnt');
    if (c) c.textContent = bn(left);
    const card = $view().querySelector('.review');
    if (card) { card.outerHTML = reviewCardHTML(); bindReview(); }
    if (!left) viewNotebook();
  }, 320);
}
function bindFavButtons() {
  $view().querySelectorAll('[data-fav]').forEach((b) => (b.onclick = (e) => {
    e.preventDefault();
    const on = Store.toggleFav(b.dataset.fav); b.classList.toggle('on', on);
  }));
}

/* ---------- আমার খাতা: ভুল, স্কিপ, ফেভারিট, ইতিহাস ---------- */
let nbTab = 'wrong';
let nbAuto = true;
function viewNotebook() {
  if (nbAuto) { nbAuto = false; const d = dueList().slice(0, DAILY_MAX); if (!d.some((q) => !isSkip(q)) && d.some(isSkip)) nbTab = 'skip'; }
  const att = Store.data.attempts;
  const box = Store.data.box;
  const dueToday = dueList().slice(0, DAILY_MAX);
  const wrong = dueToday.filter((q) => !isSkip(q)), skipped = dueToday.filter(isSkip);
  const fav = Store.data.fav.map((id) => BY_ID[id]).filter(Boolean);
  recoverHist();
  const hist = Store.data.history;
  const list = nbTab === 'wrong' ? wrong : nbTab === 'skip' ? skipped : fav;
  $view().innerHTML = `
  <h1>আমার খাতা</h1>
  <div class="seg">
    <button data-tab="wrong" class="${nbTab === 'wrong' ? 'on' : ''}">ভুল (<span id="${nbTab === 'wrong' ? 'wcnt' : 'x1'}">${bn(wrong.length)}</span>)</button>
    <button data-tab="skip" class="${nbTab === 'skip' ? 'on' : ''}">স্কিপ (<span id="${nbTab === 'skip' ? 'wcnt' : 'x2'}">${bn(skipped.length)}</span>)</button>
    <button data-tab="fav" class="${nbTab === 'fav' ? 'on' : ''}">ফেভারিট (${bn(fav.length)})</button>
    <button data-tab="hist" class="${nbTab === 'hist' ? 'on' : ''}">ইতিহাস (${bn(hist.length)})</button>
  </div>
  ${nbTab !== 'hist' ? reviewCardHTML() : ''}
  ${nbTab !== 'hist' ? ruleHowHTML() : ''}
  <a class="btn block" href="#/guide" style="margin-bottom:16px">${I('archive')}বিগত প্রশ্ন সংকলন</a>
  ${nbTab === 'hist' ? `<section class="card">${hist.length ? `<table><thead><tr><th>পরীক্ষা</th><th class="num">ফল</th></tr></thead><tbody>${hist.map(histRowHTML).join('')}</tbody></table>${hist.some((h) => histMissed(h).length < h.w + h.s) ? '<p class="small muted" style="margin:12px 8px 0">এই সুবিধা চালুর আগের কিছু পরীক্ষার সব ভুল প্রশ্ন আলাদা করে জমা ছিল না, তাই সেখানে সংখ্যা কম বা বোতাম নেই। এখন থেকে প্রতিটি পরীক্ষার সব ভুল আর স্কিপ থাকবে।</p>' : ''}` : '<p class="empty">এখনো কোনো পরীক্ষা দেননি।</p>'}</section>`
    : `<section class="card">
      ${list.length ? `<button class="btn block" data-act="practice" style="margin-bottom:8px">সবগুলো এখনই প্র্যাকটিস করুন</button><p class="small muted" style="margin:0 0 4px">এখানেই উত্তর দিন। উত্তরের পর ব্যাখ্যা খোলা থাকবে; পড়া শেষে “পরের ধাপে যান” চাপুন।</p>${list.map((q) => nbQuizItem(q)).join('')}`
        : `<p class="empty">${nbTab === 'wrong' ? 'আজকের ভুলগুলোর রিভিশন শেষ। পরের দিনগুলোর হিসাব ওপরের কার্ডে।' : nbTab === 'skip' ? 'আজ স্কিপ করা কোনো প্রশ্নের রিভিশন বাকি নেই। মক টেস্টে উত্তর না দেওয়া প্রশ্ন এখানে আসে।' : 'প্রশ্নের পাশের তারা চিহ্ন চাপলে এখানে জমা থাকবে — যেগুলো আন্দাজে মিলেছে বা আবার পড়তে চান।'}</p>`}
    </section>`}
  ${resetHTML()}`;
  const v = $view();
  bindReview(); bindReset(); bindNbQuiz();
  v.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => { nbTab = b.dataset.tab; viewNotebook(); }));
  v.querySelectorAll('[data-miss]').forEach((b) => (b.onclick = () => { const h = hist[+b.dataset.miss]; startPractice(histMissed(h), h.label.replace(MISS_TAIL, '') + MISS_TAIL); }));
  const p = v.querySelector('[data-act="practice"]');
  if (p) p.onclick = () => startPractice(shuffle(list).slice(0, 50), nbTab === 'wrong' ? 'আমার ভুল প্রশ্ন' : nbTab === 'skip' ? 'স্কিপ করা প্রশ্ন' : 'ফেভারিট প্রশ্ন');
}

/* ---------- নতুন রাউন্ড / সব মুছুন ---------- */
function resetHTML() {
  const seen = BANK.questions.filter((q) => seenNow(q.id)).length;
  return `<section class="card">
    <h2>নতুন করে শুরু</h2>
    <p class="small muted">এই রাউন্ডে ${bn(seen)}/${bn(BANK.questions.length)}টি প্রশ্ন দেখা হয়েছে (রাউন্ড ${bn(Store.data.round)})।</p>
    <button class="btn block" data-act="round" style="margin-top:8px">নতুন রাউন্ড শুরু করুন</button>
    <p class="small muted" style="margin:6px 0 12px">সব প্রশ্ন আবার “নতুন” হিসেবে আসবে। টপিকের সামর্থ্যের হিসাব, বক্সের প্রশ্ন, ফেভারিট আর ইতিহাস থেকে যাবে।</p>
    <button class="btn block danger" data-act="wipe">সব মুছে ফেলুন</button>
    <p class="small muted" style="margin-top:6px">উত্তর, ভুল, বক্স, ফেভারিট, ইতিহাস সব মুছে শূন্য থেকে শুরু। এটা আর ফেরানো যাবে না।</p>
  </section>`;
}
function bindReset() {
  const v = $view();
  const r = v.querySelector('[data-act="round"]');
  if (r) r.onclick = () => {
    if (!confirm(`রাউন্ড ${bn(Store.data.round + 1)} শুরু হবে: সব প্রশ্ন আবার নতুন হিসেবে আসবে। আপনার টপিকের সামর্থ্যের হিসাব, বক্সের প্রশ্ন, ফেভারিট আর ইতিহাস থাকবে। শুরু করবেন?`)) return;
    Store.data.round++; Store.data.roundStart = Date.now(); Store.save(); go('');
  };
  const w = v.querySelector('[data-act="wipe"]');
  if (w) w.onclick = () => {
    if (!confirm('সব উত্তর, ভুল, বক্সের প্রশ্ন, ফেভারিট আর ইতিহাস মুছে যাবে। এটা আর ফেরানো যাবে না। মুছবেন?')) return;
    if (!confirm('শেষবার নিশ্চিত করুন: সত্যিই সব মুছে ফেলবেন?')) return;
    Store.data = freshData(); Store.data.wipedAt = Date.now(); Store.save(); go('');
  };
}

/* ---------- বিগত প্রশ্ন সংকলন (টপিক ধরে আগের বছরের সব প্রশ্ন) ---------- */
let guideSubj = '';
function viewGuide() {
  const att = Store.data.attempts;
  const { weak } = topicStats();
  // ব্যক্তিগত: দুর্বল টপিক + যেসব টপিকে শেষবার ভুল করেছেন
  const keys = new Map();
  weak.forEach((m) => keys.set(m.s + '|' + m.t, m));
  BANK.questions.forEach((q) => { if (att[q.id] && att[q.id].ok === false) { const k = q.s + '|' + q.t; if (!keys.has(k)) keys.set(k, { s: q.s, t: q.t }); } });
  const personal = [...keys.values()];
  const topics = guideSubj
    ? [...new Set(BANK.questions.filter((q) => q.s === guideSubj).map((q) => q.t))].map((t) => ({ s: guideSubj, t }))
    : personal;
  const title = guideSubj ? `বিগত প্রশ্ন সংকলন — ${SUBJ[guideSubj]}` : 'বিগত প্রশ্ন সংকলন — আমার দুর্বল টপিক';
  const body = topics.map(({ s, t }) => {
    const qs = BANK.questions.filter((q) => q.s === s && q.t === t).sort((a, b) => b.b - a.b || a.n - b.n);
    let mine = 0, ok = 0; qs.forEach((q) => { const a = att[q.id]; if (a) { mine += a.c + a.w; ok += a.c; } });
    let lastSub = '';
    return `<section class="card guide-topic"><h2>${esc(t)}</h2>
      <p class="small muted">${esc(SUBJ[s])} · ${bn(EXAM_N)}টি ${P.kindIn} এই টপিক থেকে <b>${bn(qs.length)}টি</b> প্রশ্ন${mine ? ` · আপনার সঠিকের হার ${bn(pct(ok, mine))}%` : ''}</p>
      ${qs.map((q) => {
        const head = P.hasSub && q.u !== lastSub && q.u !== q.t ? `<h3 style="margin-top:12px">▸ ${esc(q.u)}</h3>` : ''; lastSub = q.u;
        const wasWrong = att[q.id] && att[q.id].ok === false;
        return `${head}<div class="guide-q"><div class="small muted">${bcsLabel(q.b)} · প্রশ্ন ${bn(q.n)}${wasWrong ? ' · <b style="color:var(--bad)">আপনি ভুল করেছিলেন</b>' : ''}</div>
          <div><b>${fmt(q.q || 'চিত্রভিত্তিক প্রশ্ন')}</b></div>${qImgHTML(q)}
          <div class="ans">উত্তর: ${fmt(ansText(q))}</div><div class="exp">${expHTML(q)}</div></div>`;
      }).join('')}</section>`;
  }).join('');
  $view().innerHTML = `
  <div class="no-print">
    <h1>বিগত প্রশ্ন সংকলন</h1>
    <p class="muted small">যে টপিকে ভুল করেছেন, সেই টপিক থেকে গত ${bn(EXAM_N)}টি ${P.kindIn} আসা <b>সব</b> প্রশ্ন, উত্তর আর ব্যাখ্যা এক জায়গায়। চাইলে একটা পুরো বিষয়ের সংকলনও দেখতে পারেন।</p>
    <div class="chips" style="margin-bottom:12px">
      <button class="chip ${!guideSubj ? 'on' : ''}" data-g="">আমার দুর্বল টপিক</button>
      ${SUBJ_ORDER.map((s) => `<button class="chip ${guideSubj === s ? 'on' : ''}" data-g="${s}">${esc(SUBJ[s])}</button>`).join('')}
    </div>
    ${topics.length && !PDF_LOCK ? `<button class="btn primary block" data-act="print" style="margin-bottom:16px">${I('down')}PDF হিসেবে সেভ করুন</button>` : ''}
  </div>
  <div class="only-print"><h1>${BRAND} — ${esc(title)}</h1><p>${new Date().toLocaleDateString('bn-BD')} · ${SITE}</p></div>
  ${topics.length ? body : `<p class="card empty">এখনো কোনো দুর্বল টপিক পাওয়া যায়নি। কিছু প্র্যাকটিস করুন, অথবা উপর থেকে একটা বিষয় বেছে সেই বিষয়ের পুরো সংকলন দেখুন।</p>`}`;
  const v = $view();
  v.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { guideSubj = b.dataset.g; viewGuide(); }));
  const p = v.querySelector('[data-act="print"]');
  if (p) p.onclick = () => { alert('প্রিন্ট উইন্ডোতে “Save as PDF” বেছে নিন।'); window.print(); };
}

/* ---------- স্টাডি নোট পেজ: #/notes (মাস্টার), #/notes/BL, #/notes/BL/টপিক, #/notes/mine (ব্যক্তিগত) ---------- */
let notesSubj = null, notesRange = '';
function myWeakNoteTopics() {
  const att = Store.data.attempts, seen = new Map();
  const { weak } = topicStats();
  const isWeak = new Set(weak.map((m) => m.s + '|' + m.t));
  BANK.questions.forEach((q) => {       // যে ভাগের প্রশ্নে ভুল, সেই ভাগের নোট
    const a = att[q.id], k = rangeOf(q);
    if (a && (a.ok === false || (a.w && isWeak.has(q.s + '|' + q.t))) && hasNote(q.s, q.t, k)) seen.set(`${q.s}|${q.t}|${k}`, { s: q.s, t: q.t, k });
  });
  return [...seen.values()].sort((a, b) => SUBJ_ORDER.indexOf(a.s) - SUBJ_ORDER.indexOf(b.s));
}
function noteTopicHTML(s, t, idx, k = '') {
  const rg = k && P.ranges.find((r) => r.k === k);
  const qs = BANK.questions.filter((q) => q.s === s && q.t === t && (!rg || rg.has(q.b)));
  const nEx = rg ? Object.keys(BANK.exams).filter((b) => rg.has(+b)).length : EXAM_N;
  const years = [...new Set(qs.map((q) => q.b))].sort((a, b) => a - b);
  return `<section class="card guide-topic note-body" id="nt-${idx}">
    <div class="small muted">${esc(SUBJ[s])}${rg ? ` · ${rg.name} BCS` : ''}</div>
    <h2>${esc(t)}</h2>
    <p class="small muted">${rg ? rg.name + 'ের' : 'গত'} ${bn(nEx)}টি ${P.kindIn} এই টপিক থেকে <b>${bn(qs.length)}টি</b> প্রশ্ন এসেছে (${years.map((b) => yrLabel(b)).join(', ')})।</p>
    ${notesIn(k)[s][t]}
    <div class="row no-print" style="margin-top:12px">
      <button class="btn" style="flex:1" data-prac="${s}|${esc(t)}">${I('pen')}এই টপিক প্র্যাকটিস</button>
      <a class="btn" style="flex:1" href="#/guide">${I('archive')}বিগত প্রশ্ন সংকলন</a>
    </div>
  </section>`;
}
function viewNotes(rest) {
  if (NOTES_LOCKED) { $view().innerHTML = lockedNotesHTML(); return; }
  const ready = readySubjects();
  if (P.ranges) {
    const r = P.ranges.find((x) => x.k === rest[0]);
    if (r) { notesRange = r.k; rest = rest.slice(1); } else if (!notesRange || (rest[0] && rest[0] !== 'mine')) notesRange = P.ranges[0].k;
  }
  const N = notesIn(notesRange), base = notesRange ? `notes/${notesRange}` : 'notes';
  const mode = rest[0] === 'mine' ? 'mine' : 'master';
  if (rest[0] && rest[0] !== 'mine' && N[rest[0]]) notesSubj = rest[0];
  if (!notesSubj || !ready.includes(notesSubj)) notesSubj = ready[0] || null;
  const focus = rest[1] ? decodeURIComponent(rest[1]) : null;
  let topics = [];
  if (mode === 'mine') topics = myWeakNoteTopics();
  else if (notesSubj) topics = Object.keys(N[notesSubj]).map((t) => ({ s: notesSubj, t, k: notesRange }));
  const title = mode === 'mine' ? 'আমার দুর্বল টপিকের স্টাডি নোট' : `স্টাডি নোট — ${notesSubj ? SUBJ[notesSubj] : ''}`;
  const index = topics.length > 1 ? `<section class="card no-print"><h3>সূচিপত্র</h3><ol class="toc">${topics.map((x, i) => `<li><a href="#" data-jump="${i}">${esc(x.t)}</a>${mode === 'mine' ? ` <small class="muted">· ${esc(SUBJ[x.s])}${x.k ? ` · ${P.ranges.find((r) => r.k === x.k).name}` : ''}</small>` : ''}</li>`).join('')}</ol></section>` : '';
  $view().innerHTML = `
  <div class="no-print">
    <h1>স্টাডি নোট</h1>
    <p class="muted small">প্রতিটা টপিকের নিয়ম, চেনার উপায় আর গুরুত্বপূর্ণ উদাহরণ সংক্ষেপে। ${notesRange && mode === 'master' ? P.ranges.find((r) => r.k === notesRange).bn + ' BCS প্রিলিতে' : P.rangeIn} যা যা এসেছে, তার সবকিছু এখানে আছে।</p>
    <div class="seg">
      <button data-nm="master" class="${mode === 'master' ? 'on' : ''}">পুরো নোট</button>
      <button data-nm="mine" class="${mode === 'mine' ? 'on' : ''}">আমার দুর্বল টপিক</button>
    </div>
    ${P.ranges && mode === 'master' ? `<div class="seg">${P.ranges.map((r) => `<button data-nr="${r.k}" class="${notesRange === r.k ? 'on' : ''}">${r.name}</button>`).join('')}</div>` : ''}
    ${mode === 'master' ? `<div class="chips scroll" id="subjrow" style="margin-bottom:12px">${SUBJ_ORDER.map((s) => ready.includes(s)
      ? `<button class="chip ${notesSubj === s ? 'on' : ''}" data-ns="${s}">${esc(SUBJ[s])}</button>`
      : `<button class="chip" disabled title="শীঘ্রই আসছে">${esc(SUBJ[s])} · শীঘ্রই</button>`).join('')}</div>` : ''}
    ${topics.length && !PDF_LOCK ? `<button class="btn primary block" data-act="print" style="margin-bottom:8px">${I('down')}${mode === 'mine' ? 'এই নোট' : 'এই বিষয়ের নোট'} PDF করুন</button>` : ''}
    ${notesRange === '31-40' ? `<a class="btn block" style="margin-bottom:14px" href="#/resource">${I('down')}পূর্ণ স্টাডি গাইড PDF</a>` : ready.length === SUBJ_ORDER.length ? GUIDE_BTN.replace('margin-top:8px', 'margin-bottom:14px') : ''}
  </div>
  <div class="only-print"><h1>${BRAND} — ${esc(title)}</h1><p>${new Date().toLocaleDateString('bn-BD')} · ${SITE}</p></div>
  ${topics.length ? index + topics.map((x, i) => noteTopicHTML(x.s, x.t, i, x.k)).join('')
    : `<p class="card empty">${mode === 'mine' ? 'এখনো কোনো দুর্বল টপিক পাওয়া যায়নি, অথবা আপনার ভুল টপিকগুলোর নোট এখনো তৈরি হয়নি। কিছু প্র্যাকটিস করুন, অথবা “পুরো নোট” দেখুন।' : 'স্টাডি নোট শীঘ্রই আসছে।'}</p>`}`;
  const v = $view();
  v.querySelectorAll('[data-nm]').forEach((b) => (b.onclick = () => go(b.dataset.nm === 'mine' ? 'notes/mine' : base)));
  v.querySelectorAll('[data-ns]').forEach((b) => (b.onclick = () => go(`${base}/${b.dataset.ns}`)));
  v.querySelectorAll('[data-nr]').forEach((b) => (b.onclick = () => go(`notes/${b.dataset.nr}${notesSubj ? '/' + notesSubj : ''}`)));
  v.querySelectorAll('[data-jump]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); document.getElementById('nt-' + a.dataset.jump).scrollIntoView({ behavior: 'smooth' }); }));
  v.querySelectorAll('[data-prac]').forEach((b) => (b.onclick = () => {
    const [s, t] = b.dataset.prac.split('|');
    Object.assign(setup, { by: 'topic', s, t });
    const { qs, recycled } = pickQuestions(poolFor(setup), setup.n);
    startPractice(qs, t, recycled);
  }));
  const p = v.querySelector('[data-act="print"]');
  if (p) p.onclick = () => { alert('প্রিন্ট উইন্ডোতে “Save as PDF” বেছে নিন।'); window.print(); };
  const onChip = v.querySelector('#subjrow .chip.on');
  if (onChip) onChip.parentElement.scrollLeft = onChip.offsetLeft - onChip.parentElement.offsetLeft - 8;
  if (focus) {
    const i = topics.findIndex((x) => x.t === focus);
    if (i >= 0) setTimeout(() => document.getElementById('nt-' + i).scrollIntoView(), 50);
  }
}

/* ---------- সম্পর্কে ---------- */
function viewAbout() {
  $view().innerHTML = `<section class="card">
    <h1>${BRAND} সম্পর্কে</h1>
    <p>${BRAND} শিক্ষক নিবন্ধন (NTRCA) আর BCS প্রিলিমিনারির প্র্যাকটিস প্ল্যাটফর্ম। এখানে পাঁচটি অংশ: BCS (৩১–৫১তম), NTRCA কলেজ, স্কুল, স্কুল-২ আর প্রাথমিক সহকারী শিক্ষক নিয়োগ। এই অংশে (${P.long}) ${bn(BANK.questions.length)}টি প্রশ্ন উত্তর ও ব্যাখ্যাসহ আছে, প্রতিটি প্রশ্ন বিষয় ও টপিক অনুযায়ী সাজানো।</p>
    <p>প্রিলিতে এই টপিকগুলো থেকেই প্রশ্ন ঘুরে ফিরে আসে। তাই বিগত প্রশ্ন দিয়ে শুরু করাই সবচেয়ে কাজের।</p>
    <p class="note">অগ্রগতি আপনার অ্যাকাউন্টে সেভ থাকে, পাঁচটি অংশের হিসাব আলাদা আলাদা। "সব মুছুন" চাপলে শুধু এই অংশের হিসাব মুছবে।</p>
    <p class="small muted">কোনো উত্তর বা ব্যাখ্যায় ভুল পেলে প্রশ্নের পাশের “ভুল জানান” চাপুন, অথবা নিচের WhatsApp-এ জানান।</p>
    <button class="btn" data-act="reset">আমার সব প্রোগ্রেস মুছে ফেলুন</button>
  </section>${makerHTML()}`;
  $view().querySelector('[data-act="reset"]').onclick = () => {
    if (confirm('সব উত্তর, ভুল, ফেভারিট আর ইতিহাস মুছে যাবে। নিশ্চিত?')) { Store.data = freshData(); Store.data.wipedAt = Date.now(); Store.save(); go(''); }
  };
}



/* ---------- অ্যাপ হিসেবে ইনস্টল (PWA) ---------- */
let installEvt = null;
const IN_APP = /FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|; wv\)/i.test(navigator.userAgent);
const IS_IOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });
window.addEventListener('appinstalled', () => {
  installEvt = null;
  const c = document.getElementById('installcard'); if (c) c.remove();
});
function installHTML() {
  if (isStandalone()) return '';
  return `<section class="card" id="installcard">
    <h2>অ্যাপ হিসেবে রাখুন</h2>
    <p class="small muted">ফোনের হোম স্ক্রিনে ${BRAND} রাখলে এক চাপে খুলবে, ব্রাউজার খুঁজতে হবে না। একবার খোলার পর ইন্টারনেট ছাড়াও প্র্যাকটিস করা যাবে।</p>
    <button type="button" class="btn primary block" data-install>${I('down')}অ্যাপ হিসেবে ইনস্টল করুন</button>
    <div class="note small" id="installhelp" style="margin-top:12px" hidden></div>
  </section>`;
}
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-install]'); if (!b) return;
  e.preventDefault();
  if (IN_APP && !IS_IOS) { location.href = InApp.chromeUrl(); }
  if (installEvt) {
    const ev = installEvt; installEvt = null;
    ev.prompt();
    try { await ev.userChoice; } catch (err) { /* বাতিল */ }
    return;
  }
  const h = document.getElementById('installhelp');
  if (h) { h.innerHTML = installGuide(); h.hidden = false; }
});

/* ---------- লগইন, অ্যাকাউন্ট, অ্যাডমিন (auth.js → window.RA) ---------- */
let pendingGuide = false;
const BCS_OPTS = ['১৯তম নিবন্ধন (কলেজ)', '১৯তম নিবন্ধন (স্কুল)', 'পরের কোনো নিবন্ধন', 'এখনো ঠিক করিনি'];
function renderAcct() {
  const el = document.getElementById('acct'); if (!el) return;
  const RA = window.RA;
  if (!RA || !RA.ready) { el.innerHTML = ''; el.hidden = true; return; }
  el.hidden = false;
  if (!RA.user) { el.className = 'acct btn'; el.innerHTML = 'লগইন'; return; }
  const u = RA.user;
  el.className = 'acct av';
  el.innerHTML = u.photo ? `<img src="${esc(u.photo)}" alt="" width="36" height="36" referrerpolicy="no-referrer">` : esc((u.name || u.email || '?').trim().charAt(0));
  el.title = u.name || u.email;
}
function loginErrorText(e) {
  if (e && e.code === 'in-app') return 'Facebook বা Messenger-এর ভেতরের ব্রাউজারে Google লগইন কাজ করে না। ওপরের তিন-ডট মেনু থেকে “ব্রাউজারে খুলুন” (Open in Chrome) চাপুন, তারপর লগইন করুন।';
  if (e && /popup-closed|cancelled-popup/.test(e.code || '')) return '';
  if (e && /popup-blocked/.test(e.code || '')) return 'ব্রাউজার লগইনের জানালা আটকে দিয়েছে। পপ-আপ চালু করে আবার চেষ্টা করুন।';
  if (e && /network/.test(e.code || '')) return 'ইন্টারনেট সংযোগ পাওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।';
  return 'লগইন করা যায়নি। একটু পরে আবার চেষ্টা করুন।';
}
async function doLogin() {
  const RA = window.RA;
  if (!RA) { alert('লগইন করতে ইন্টারনেট সংযোগ লাগবে।'); return false; }
  try { await RA.login(); return true; } catch (e) { const t = loginErrorText(e); if (t) alert(t); return false; }
}
function startGuideDownload() {
  alert('পূর্ণ স্টাডি গাইড PDF শীঘ্রই যোগ হবে।'); return;
  const a = document.createElement('a');
  a.href = GUIDE_PDF; a.download = P.pdfName;
  document.body.appendChild(a); a.click(); a.remove();
}
async function guideClick() {
  if (PDF_LOCK) { go('resource'); return; } // পূর্ণ PDF এখন রিসোর্সে, শুধু প্রিমিয়াম
  if (NOTES_LOCKED) { go('notes'); return; }
  startGuideDownload(); return;
  const RA = window.RA;
  if (!confirm('পূর্ণ স্টাডি গাইড PDF নামাতে Google দিয়ে লগইন করতে হবে (একবারই)। লগইন করবেন?')) return;
  pendingGuide = true;
  const ok = await doLogin();
  if (!ok) pendingGuide = false;
}
document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-guide]');
  if (g) { e.preventDefault(); guideClick(); return; }
  const l = e.target.closest('[data-login]');
  if (l) { e.preventDefault(); doLogin(); }
});
window.addEventListener('ra-change', () => {
  renderAcct();
  const RA = window.RA, name = location.hash.replace(/^#\/?/, '').split('/')[0];
  if (RA && RA.user && pendingGuide) { pendingGuide = false; startGuideDownload(); }
  if (RA && RA.user && RA.profile && RA.profile.profileDone === false && name !== 'account' && !Session.mode) { go('account'); return; }
  if (['account', 'admin'].includes(name)) render();
});

function viewAccount() {
  const RA = window.RA, v = $view();
  if (!RA || !RA.ready) {
    v.innerHTML = `<section class="card"><h1>অ্যাকাউন্ট</h1><p class="muted">${RA ? 'লোড হচ্ছে…' : 'লগইন করতে ইন্টারনেট সংযোগ লাগবে। সংযোগ থাকলে পেজটা একবার রিফ্রেশ করুন।'}</p></section>`;
    return;
  }
  if (!RA.user) {
    v.innerHTML = `<section class="card">
      <h1>অ্যাকাউন্ট</h1>
      <p>Google দিয়ে লগইন করলে:</p>
      <ul class="plain">
        <li>আপনার অগ্রগতি, ভুল প্রশ্ন আর ফেভারিট অ্যাকাউন্টে সেভ থাকবে।</li>
        <li>পরে পেইড স্টাডি নোট চালু হলে এই অ্যাকাউন্টেই খুলবে।</li>
      </ul>
      <button class="btn primary block" data-login>${I('user')}Google দিয়ে লগইন</button>
      ${RA.inAppBrowser ? `<p class="note small" style="margin-top:12px">${esc(loginErrorText({ code: 'in-app' }))}</p>` : ''}
      <p class="small muted" style="margin-top:12px">লগইন না করেও প্র্যাকটিস আর মক টেস্ট দেওয়া যাবে। আমরা শুধু আপনার নাম আর ইমেইল পাই, পাসওয়ার্ড কখনো নয়। <a href="#/privacy">প্রাইভেসি নীতি</a></p>
    </section>`;
    return;
  }
  const u = RA.user, p = RA.profile || {};
  const first = p.profileDone === false;
  v.innerHTML = `
  <section class="card">
    <h1>${first ? 'স্বাগতম' : 'আপনার তথ্য'}</h1>
    ${first ? `<p>লগইন হয়ে গেছে। নিচের দুটো তথ্য দিলে আপনার প্রস্তুতি অনুযায়ী নতুন কিছু এলে জানাতে পারব। দুটোই ঐচ্ছিক।</p>` : ''}
    <form id="pf" class="form" novalidate>
      <label for="wa">WhatsApp নম্বর <small class="muted">(ঐচ্ছিক)</small></label>
      <input id="wa" name="wa" type="tel" inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX" value="${esc(p.whatsapp || '')}">
      <p class="err small" id="waerr" hidden>সঠিক বাংলাদেশি মোবাইল নম্বর দিন, যেমন 01712345678।</p>
      <label for="bcs">কিসের প্রস্তুতি নিচ্ছেন?</label>
      <select id="bcs" name="bcs"><option value="">বাছাই করুন</option>${BCS_OPTS.map((o) => `<option ${p.bcs === o ? 'selected' : ''}>${o}</option>`).join('')}</select>
      <label class="check"><input type="checkbox" id="consent" ${p.consent ? 'checked' : ''}> নতুন কোর্স, বই বা অফার এলে আমাকে WhatsApp বা ইমেইলে জানাবেন।</label>
      <div class="row" style="margin-top:16px">
        <button class="btn primary" style="flex:1" type="submit">সেভ করুন</button>
        ${first ? `<button class="btn" style="flex:1" type="button" data-act="skip">পরে করব</button>` : ''}
      </div>
      <p class="small muted" id="pfmsg" role="status"></p>
    </form>
  </section>
  <section class="card">
    <h2>অ্যাকাউন্ট</h2>
    <div class="spread"><span>${esc(u.name)}<small class="muted" style="display:block">${esc(u.email)}</small></span>
      <button class="btn" data-act="logout">${I('logout')}লগআউট</button></div>
    <p class="small muted" style="margin-top:12px">আপনার অগ্রগতি এই অ্যাকাউন্টে নিজে থেকেই সেভ হয়। <a href="#/privacy">প্রাইভেসি নীতি</a></p>
    <p id="adminlink"></p>
  </section>`;
  const f = document.getElementById('pf');
  f.onsubmit = async (e) => {
    e.preventDefault();
    const wa = f.wa.value.trim();
    const okWa = !wa || /^(?:\+?88)?01[3-9]\d{8}$/.test(wa.replace(/[\s-]/g, ''));
    document.getElementById('waerr').hidden = okWa;
    if (!okWa) { f.wa.focus(); return; }
    const msg = document.getElementById('pfmsg'); msg.textContent = 'সেভ হচ্ছে…';
    try {
      await RA.saveProfile({ whatsapp: wa.replace(/[\s-]/g, ''), bcs: f.bcs.value, consent: f.consent.checked });
      msg.textContent = 'সেভ হয়েছে।';
      if (first) go('');
    } catch (err) { msg.textContent = 'সেভ করা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।'; }
  };
  const skip = v.querySelector('[data-act="skip"]');
  if (skip) skip.onclick = async () => { try { await RA.saveProfile({ whatsapp: '', bcs: '', consent: false }); } catch (e) { /* পরে */ } go(''); };
  v.querySelector('[data-act="logout"]').onclick = async () => { await RA.logout(); go(''); };
  RA.checkAdmin().then((ok) => { const el = document.getElementById('adminlink'); if (ok && el) el.innerHTML = `<a class="btn block" href="#/admin">${I('table')}অ্যাডমিন: ব্যবহারকারীর হিসাব</a>`; });
}

const fmtDate = (d) => (d ? d.toLocaleDateString('bn-BD', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
async function viewAdmin() {
  const RA = window.RA, v = $view();
  if (!RA || !RA.ready) { v.innerHTML = '<p class="card empty">লোড হচ্ছে…</p>'; return; }
  if (!RA.user) { v.innerHTML = `<section class="card"><h1>অ্যাডমিন</h1><p>এই পেজ দেখতে অ্যাডমিন Gmail দিয়ে লগইন করুন।</p><button class="btn primary block" data-login>${I('user')}Google দিয়ে লগইন</button></section>`; return; }
  v.innerHTML = '<p class="card empty">হিসাব আনা হচ্ছে…</p>';
  if (!(await RA.checkAdmin())) { v.innerHTML = '<section class="card"><h1>অ্যাডমিন</h1><p>এই পেজ শুধু অ্যাডমিনের জন্য।</p></section>'; return; }
  let st, users;
  try { [st, users] = await Promise.all([RA.adminStats(), RA.adminUsers()]); } catch (e) { v.innerHTML = `<p class="card empty">হিসাব আনা যায়নি (${esc(e.code || e.message || '')})।</p>`; return; }
  const notIn = Math.max(0, st.visitors - st.visitorsLoggedIn);
  const tile = (n, label) => `<div class="stat"><b>${bn(n)}</b><span>${label}</span></div>`;
  v.innerHTML = `
  <section class="card">
    <h1>অ্যাডমিন</h1>
    <div class="grid2">
      ${tile(st.visitors, 'মোট ভিজিটর (ডিভাইস)')}
      ${tile(st.users, 'লগইন করা ব্যবহারকারী')}
      ${tile(notIn, 'লগইন করেনি')}
      ${tile(st.visitorsToday, 'আজ এসেছে')}
      ${tile(st.withWa, 'WhatsApp নম্বর দিয়েছে')}
      ${tile(st.consent, 'অফারে সম্মতি দিয়েছে')}
      ${tile(st.usersToday, 'আজ নতুন লগইন')}
      ${tile(st.users7, 'গত ৭ দিনে নতুন লগইন')}
    </div>
    <p class="small muted" style="margin-top:12px">ভিজিটর গোনা হয় ডিভাইস ধরে: একজন দুটো ফোনে এলে দুজন ধরা হয়। ব্রাউজারের ডাটা মুছলেও নতুন ধরা হয়। দিনভিত্তিক গ্রাফ পাবেন Firebase কনসোলের Analytics-এ।</p>
  </section>
  <section class="card">
    <div class="spread"><h2>ব্যবহারকারীর তালিকা</h2><button class="btn" data-act="csv">${I('down')}Excel (CSV)</button></div>
    <div class="tw"><table>
      <thead><tr><th>নাম</th><th>WhatsApp</th><th>প্রস্তুতি</th><th>সম্মতি</th><th class="num">যোগদান</th></tr></thead>
      <tbody>${users.slice(0, 100).map((u) => `<tr><td>${esc(u.name)}<small class="muted" style="display:block">${esc(u.email)}</small></td><td>${esc(u.whatsapp)}</td><td>${esc(u.bcs)}</td><td>${u.consent ? 'হ্যাঁ' : ''}</td><td class="num">${fmtDate(u.created)}</td></tr>`).join('') || '<tr><td colspan="5" class="muted">এখনো কেউ লগইন করেনি।</td></tr>'}</tbody>
    </table></div>
    ${users.length > 100 ? `<p class="small muted">প্রথম ১০০ জন দেখানো হলো। পুরো তালিকা (${bn(users.length)} জন) CSV-তে পাবেন।</p>` : ''}
  </section>`;
  v.querySelector('[data-act="csv"]').onclick = () => {
    const q = (x) => `"${String(x == null ? '' : x).replace(/"/g, '""')}"`;
    const iso = (d) => (d ? d.toISOString().slice(0, 16).replace('T', ' ') : '');
    const rows = [['নাম', 'ইমেইল', 'WhatsApp', 'প্রস্তুতি', 'অফারে সম্মতি', 'যোগদান', 'শেষ লগইন']]
      .concat(users.map((u) => [u.name, u.email, u.whatsapp ? `'${u.whatsapp}` : '', u.bcs, u.consent ? 'হ্যাঁ' : 'না', iso(u.created), iso(u.lastLogin)]));
    const blob = new Blob(['\ufeff' + rows.map((r) => r.map(q).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `ntrca-users-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
}

function viewPrivacy() {
  $view().innerHTML = `
  <section class="card note-body">
    <h1>প্রাইভেসি নীতি</h1>
    <p class="small muted">হালনাগাদ: ১৪ নভেম্বর ২০২৬</p>
    <h3>কী তথ্য নেওয়া হয়</h3>
    <ul>
      <li><b>লগইন না করলে:</b> কোনো ব্যক্তিগত তথ্য নয়। শুধু আপনার ডিভাইসের জন্য একটা এলোমেলো নম্বর তৈরি হয়, যাতে মোট কতজন সাইটে এসেছে গোনা যায়।</li>
      <li><b>Google দিয়ে লগইন করলে:</b> আপনার নাম, ইমেইল আর প্রোফাইল ছবি (Google থেকে)। পাসওয়ার্ড কখনো আমাদের কাছে আসে না।</li>
      <li><b>আপনি নিজে দিলে:</b> WhatsApp নম্বর আর কিসের প্রস্তুতি নিচ্ছেন। দুটোই ঐচ্ছিক।</li>
      <li><b>প্র্যাকটিসের অগ্রগতি:</b> কোন প্রশ্নে সঠিক বা ভুল করেছেন, ফেভারিট আর পরীক্ষার ইতিহাস। লগইন করলে এগুলো অ্যাকাউন্টে সেভ থাকে।</li>
      <li><b>Google Analytics:</b> সাইটে কতজন আসছে, কোন এলাকা থেকে, কোন ডিভাইসে, এমন সামগ্রিক হিসাব। এর জন্য ব্রাউজারে কুকি থাকে।</li>
    </ul>
    <h3>তথ্য কীভাবে ব্যবহার হয়</h3>
    <ul>
      <li>আপনার অগ্রগতি সেভ রাখা।</li>
      <li>সাইট কতজন ব্যবহার করছে বোঝা, যাতে আরও ভালো করা যায়।</li>
      <li>আপনি “অফার এলে জানাবেন”-এ টিক দিলে তবেই নতুন কোর্স, বই বা অফারের খবর WhatsApp বা ইমেইলে পাঠানো হতে পারে। টিক না দিলে পাঠানো হবে না।</li>
      <li>আপনার তথ্য কারও কাছে বিক্রি বা হস্তান্তর করা হয় না।</li>
    </ul>
    <h3>তথ্য কোথায় থাকে</h3>
    <p>তথ্য থাকে Google-এর Firebase সেবায় (সার্ভার মুম্বাই)। শুধু নির্মাতা (শাহরিয়ার) ব্যবহারকারীর তালিকা দেখতে পারেন।</p>
    <h3>আপনার অধিকার</h3>
    <p>যেকোনো সময় অ্যাকাউন্ট পেজ থেকে WhatsApp নম্বর মুছতে বা সম্মতি তুলে নিতে পারবেন। পুরো অ্যাকাউন্ট আর তথ্য মুছতে চাইলে WhatsApp-এ জানান, মুছে দেওয়া হবে।</p>
    <a class="btn" href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener">${I('chat')}WhatsApp-এ জানান</a>
  </section>`;
}

/* ---------- শুরু ---------- */
/* ---------- রেজিস্ট্রেশন: নাম + মোবাইল (৮ ডিসে ২০২৬) ---------- */
const Reg = {
  KEY: 'np.reg.v1',
  get() { try { return JSON.parse(localStorage.getItem(this.KEY) || 'null'); } catch (e) { return null; } },
  set(d) { try { localStorage.setItem(this.KEY, JSON.stringify(d)); } catch (e) { /* প্রাইভেট মোড */ } },
  ok() { const r = this.get(); return !!(r && r.name && r.mobile); },
  async send() {
    const r = this.get();
    if (!r || r.sent || !REG_URL || !navigator.onLine || this.busy) return;
    this.busy = true;
    try {
      await fetch(REG_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ name: r.name, mobile: r.mobile, at: r.at, part: PID || 'hub', ua: navigator.userAgent.slice(0, 160) }) });
      r.sent = true; this.set(r);
    } catch (e) { /* পরেরবার আবার চেষ্টা */ }
    this.busy = false;
  }
};
function viewRegister(done) {
  document.querySelectorAll('.tabs').forEach((t) => (t.hidden = true));
  $view().innerHTML = `
  <section class="card reg">
    <p class="hi">আসসালামু আলাইকুম</p>
    <h1>${esc(BRAND)}-এ স্বাগতম</h1>
    <p class="muted">শুরু করার আগে একবার আপনার নাম আর মোবাইল নম্বর দিন। এরপর আর কখনো চাইবে না।</p>
    <form id="regf" class="form" novalidate>
      <label for="rn">আপনার নাম</label>
      <input id="rn" name="rn" type="text" autocomplete="name" maxlength="60" placeholder="যেমন: মোঃ রাকিব হাসান" required>
      <p class="err small" id="rnerr" hidden>নাম লিখুন (কমপক্ষে ৩ অক্ষর)।</p>
      <label for="rm">মোবাইল নম্বর</label>
      <input id="rm" name="rm" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="01XXXXXXXXX" required>
      <p class="err small" id="rmerr" hidden>সঠিক বাংলাদেশি মোবাইল নম্বর দিন, যেমন 01712345678।</p>
      <input type="text" name="hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
      <button class="btn primary block" type="submit" style="margin-top:16px">রেজিস্ট্রেশন করে শুরু করুন</button>
    </form>
    <p class="small muted" style="margin-top:12px">আপনার নাম আর নম্বর শুধু ${esc(BRAND)}-এর কাছে থাকবে, কারো সাথে শেয়ার করা হবে না। কোনো প্রশ্ন বা ব্যাখ্যায় ভুল পেলে প্রশ্নের পাশের “ভুল জানান” চাপলে আপনার নামসহ WhatsApp-এ জানানো যাবে।</p>
  </section>`;
  const f = document.getElementById('regf');
  f.onsubmit = (e) => {
    e.preventDefault();
    if (f.hp.value) return;
    const name = f.rn.value.replace(/\s+/g, ' ').trim();
    const BN = '০১২৩৪৫৬৭৮৯';
    let mob = f.rm.value.replace(/[০-৯]/g, (d) => String(BN.indexOf(d))).replace(/[\s-]/g, '');
    mob = mob.replace(/^\+?88/, '');
    const okN = name.length >= 3, okM = /^01[3-9]\d{8}$/.test(mob);
    document.getElementById('rnerr').hidden = okN;
    document.getElementById('rmerr').hidden = okM;
    if (!okN) { f.rn.focus(); return; }
    if (!okM) { f.rm.focus(); return; }
    Reg.set({ name, mobile: mob, at: new Date().toISOString(), sent: false });
    document.querySelectorAll('.tabs').forEach((t) => (t.hidden = false));
    done();
  };
}

async function boot() {
  // অ্যাকাউন্ট (১৬ ডিসে ২০২৬): লগইন ছাড়া ঢোকা যায় না; শুধু পুরোনো রেজিস্ট্রেশনের ইউজার নেট ছাড়া খুললে এবারের মতো চলে
  if (InApp.needed()) { buildMenu(); viewInApp(() => boot()); return; }
  if (!NPA.ok() && !(Reg.ok() && !navigator.onLine)) { buildMenu(); viewAuth(() => (wantInstallStep() ? viewInstallStep(() => boot()) : boot())); registerSW(); return; }
  buildMenu();
  if (!P) {
    const hub = () => (location.hash.startsWith('#/account') ? viewProfile() : NPA.locked() ? viewLocked() : bootHub());
    window.addEventListener('hashchange', hub); hub(); registerSW();
    const was = NPA.locked();
    NPA.pull().then((ch) => { if ((ch || NPA.locked() !== was) && !location.hash.startsWith('#/account')) hub(); });
    return;
  }
  Store.load();
  try {
    const r = await fetch(`data/${PID}/bank.json`);
    BANK = await r.json();
  } catch (e) {
    $view().innerHTML = '<p class="card empty">প্রশ্নব্যাংক লোড করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।</p>';
    return;
  }
  SUBJ = BANK.subjects;
  BANK.questions.forEach((q) => (BY_ID[q.id] = q));
  MEMO = BANK.memo || {};
  EXAM_N = Object.keys(BANK.exams).length;
  const lastExam = Math.max(...Object.keys(BANK.exams).map(Number));
  setup.b = lastExam; mockSetup.b = lastExam;
  try { const r = await fetch(`data/${PID}/notes.json`); if (!r.ok) throw new Error(r.status); NOTES = await r.json(); } catch (e) { NOTES = {}; NOTES_LOCKED = true; }
  for (const r of P.ranges || []) {
    NOTE_SETS[r.k] = r.file ? {} : NOTES;
    if (r.file) { try { const x = await fetch(`data/${PID}/${r.file}`); if (x.ok) NOTE_SETS[r.k] = await x.json(); } catch (e) { /* */ } }
  }
  window.addEventListener('hashchange', render);
  window.addEventListener('beforeunload', (e) => { if (Session.mode) { e.preventDefault(); e.returnValue = ''; } });
  Sess.restore(); recoverHist();
  window.RepeatApp = { Store, rerender: render };
  render();
  registerSW();
  const was = NPA.locked();
  NPA.pull().then((ch) => { if (ch || NPA.locked() !== was) { Store.load(); recoverHist(); if (NPA.locked() || !/^#\/(quiz|mocktest)/.test(location.hash)) render(); } }); // অন্য ডিভাইসের পড়া, ট্রায়াল/প্রিমিয়াম বদল
}
function registerSW() {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    // নতুন ভার্সন এলে আর নিজে থেকে রিলোড হয় না (আগে এতে অ্যাপ হঠাৎ "বের করে দিত")।
    // শুধু নিচে ছোট একটা নোটিস; পরেরবার অ্যাপ খুললে নতুন ভার্সন এমনিতেই চলে।
    const hadOld = !!navigator.serviceWorker.controller;
    let shown = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadOld || shown) return;
      shown = true;
      const n = document.createElement('div');
      n.className = 'upd-note';
      n.innerHTML = '<span>নতুন আপডেট এসেছে। পরেরবার খুললে চালু হবে।</span><button type="button">ঠিক আছে</button>';
      n.querySelector('button').onclick = () => n.remove();
      document.body.appendChild(n);
      setTimeout(() => n.remove(), 8000);
    });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  }
}

/* ---------- ওপরের তিন-ডট মেনু: সব অংশ + পাঁচটি প্ল্যাটফর্ম ---------- */
const platUrl = (k) => (k ? `./?p=${k}#/` : './');
function buildMenu() {
  const sub = document.getElementById('brandsub');
  if (sub) sub.textContent = P ? P.sub : 'BCS · শিক্ষক নিবন্ধন · প্রাথমিক';
  document.title = P ? `${BRAND}: ${P.long}` : `${BRAND}: BCS, শিক্ষক নিবন্ধন ও প্রাথমিক প্র্যাকটিস`;
  if (!P) document.body.classList.add('hub-mode');
  const box = document.getElementById('platmenu'), btn = document.getElementById('menubtn');
  if (!box || !btn) return;
  box.innerHTML = `<a href="./" class="${!P ? 'on' : ''}">${I('home')}<span>সব অংশ<small>পাঁচটির মোট হিসাব</small></span></a>` +
    PLAT_ORDER.map((k) => `<a href="${platUrl(k)}" class="${PID === k ? 'on' : ''}"><span class="pm-dot"></span><span>${esc(PLATS[k].name)}<small>${esc(PLATS[k].long)} · ${bn(PLATS[k].total)}টি প্রশ্ন</small></span></a>`).join('');
  const close = () => { box.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  btn.onclick = (e) => { e.stopPropagation(); const open = box.hidden; box.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
  document.addEventListener('click', (e) => { if (!box.hidden && !box.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ---------- সব অংশের হোম (হাব): ব্যাংক লোড না করে প্রতিটি অংশের সেভ করা হিসাব থেকে ---------- */
function platStats(k) {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(`np.${k}.v1`) || 'null'); } catch (e) { /* প্রাইভেট মোড */ }
  const o = { total: PLATS[k].total, seen: 0, ok: 0, bad: 0, c: 0, w: 0, due: 0 };
  if (!d) return o;
  const rs = d.roundStart || 0, t = today();
  Object.values(d.attempts || {}).forEach((a) => {
    o.c += a.c || 0; o.w += a.w || 0;
    if (a.last >= rs) { o.seen++; if (a.ok === false) o.bad++; else o.ok++; }
  });
  Object.values(d.box || {}).forEach((e) => { if (e.due <= t) o.due++; });
  return o;
}
function bootHub() {
  const S = PLAT_ORDER.map((k) => ({ k, ...platStats(k) }));
  const sum = (f) => S.reduce((x, s) => x + s[f], 0);
  const total = sum('total'), seen = sum('seen'), ok = sum('ok'), bad = sum('bad'), c = sum('c'), w = sum('w'), due = sum('due');
  const left = total - ok - bad, R = 15.915;
  let off = 25;
  const arcs = [[ok, 'var(--ok)'], [bad, 'var(--bad)'], [left, 'var(--line-strong)']].map(([n, col]) => {
    const p = (n / total) * 100; const a = p ? `<circle r="${R}" cx="21" cy="21" fill="none" stroke="${col}" stroke-width="6" stroke-dasharray="${p.toFixed(2)} ${(100 - p).toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"/>` : ''; off -= p; return a;
  }).join('');
  const row = (n, col, t) => `<li><i style="background:${col}"></i><span>${t}</span><b>${bn(n)}</b><small>${bn(pct(n, total))}%</small></li>`;
  const cards = S.map((s) => {
    const p = PLATS[s.k];
    return `<div class="card plat">
      <div class="spread"><h2 style="margin:0">${esc(p.name)}</h2><span class="badge">${bn(p.total)}টি প্রশ্ন</span></div>
      <p class="small muted" style="margin:2px 0 10px">${esc(p.long)}</p>
      <div class="bar">${bar(pct(s.seen, s.total))}</div>
      <div class="plat-row small"><span>দেখা হয়েছে <b>${bn(s.seen)}/${bn(s.total)}</b></span><span>সঠিকের হার <b>${bn(pct(s.c, s.c + s.w))}%</b></span>${s.due ? `<span class="due">আজ রিভিশন <b>${bn(s.due)}টি</b></span>` : ''}</div>
      <div class="plat-acts">
        <a class="btn primary" href="${platUrl(s.k)}notebook">আজকের রিভিশন</a>
        <a class="btn" href="${platUrl(s.k)}">${esc(p.short || p.name)} অংশে ঢুকুন</a>
      </div>
    </div>`;
  }).join('');
  $view().innerHTML = `
  <section class="card hero">
    <p class="hi">আসসালামু আলাইকুম</p>
    <h1>প্রস্তুতি শুরু হোক বিগত বছরের প্রশ্ন দিয়ে।</h1>
    <p class="muted">BCS, শিক্ষক নিবন্ধন আর প্রাথমিক শিক্ষক নিয়োগের পাঁচটি অংশ মিলিয়ে <b>${bn(total)}টি প্রশ্ন</b> ব্যাখ্যাসহ, বিষয়, টপিক আর বছর ধরে সাজানো। যে অংশে প্র্যাকটিস করবেন, সেটাতে ঢুকুন; ভেতরে শুধু সেই অংশের হিসাব দেখাবে।</p>
    <div class="grid2">
      <div class="stat"><b>${bn(seen)}/${bn(total)}</b><span>প্রশ্ন দেখা হয়েছে (পাঁচটি অংশ মিলিয়ে)</span></div>
      <div class="stat"><b>${bn(pct(c, c + w))}%</b><span>সঠিক উত্তরের হার</span></div>
    </div>
    <div class="bar">${bar(pct(seen, total))}</div>
    ${due ? `<p class="small" style="margin-top:10px">আজ মোট <b>${bn(due)}টি</b> প্রশ্নের রিভিশন বাকি (অংশ ধরে নিচে দেখুন)।</p>` : ''}
  </section>
  ${PLAT_ORDER.map((k) => Sess.card(k)).join('')}
  <section class="card pie">
    <h2>সব অংশের অগ্রগতি</h2>
    <div class="pie-in">
      <svg viewBox="0 0 42 42" role="img" aria-label="সঠিক ${bn(ok)}, ভুল ${bn(bad)}, বাকি ${bn(left)}">${arcs}<text x="21" y="20" text-anchor="middle" class="pie-n">${bn(pct(ok + bad, total))}%</text><text x="21" y="26" text-anchor="middle" class="pie-l">পড়া হয়েছে</text></svg>
      <ul class="legend">${row(ok, 'var(--ok)', 'সঠিক')}${row(bad, 'var(--bad)', 'ভুল')}${row(left, 'var(--line-strong)', 'বাকি')}</ul>
    </div>
  </section>
  ${cards}
  ${installHTML()}
  <p class="note small">আপনার অগ্রগতি অ্যাকাউন্টে সেভ থাকে। অন্য ফোন বা কম্পিউটারে একই নম্বরে লগইন করলে সেখানেও পাবেন।</p>
  ${makerHTML()}`;
}

boot();
