/* নিবন্ধন প্রস্তুতি (লোকাল ডেমো) — অফলাইন ক্যাশ। tools/make_sw.py দিয়ে বানানো, হাতে বদলাবে না।
   প্রথমবার খুললেই সব ফাইল ফোনে সেভ হয়; পরে Wi-Fi না থাকলে সেভ করা কপি চলে।
   আপডেটে শুধু কোড+প্রশ্নের ডেটা আবার নামে; ছবি/PDF আলাদা ক্যাশে থাকে। */
const VERSION = 'np-live-427b3c958d';
const CORE = ["./", "index.html", "style.css", "app.js", "account.js", "entry.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/logo.png", "fonts/kalpurush.woff", "data/bcs/bank.json", "data/bcs/notes.json", "data/bcs/notes3140.json", "data/college/bank.json", "data/college/notes.json", "data/school/bank.json", "data/school/notes.json", "data/school2/bank.json", "data/school2/notes.json", "data/primary/bank.json", "data/primary/notes.json"];
const ASSETS = 'np-assets-v1';  // ছবি/PDF/ফন্ট: ভার্সন বদলালেও মোছে না, তাই প্রতি আপডেটে আবার নামে না
const EXTRA = ["img/bcs/34-100_q.svg", "img/bcs/35-178_q.svg", "img/bcs/35-183_q.svg", "img/bcs/35-184_q.svg", "img/bcs/35-185_q.svg", "img/bcs/36-170_q.svg", "img/bcs/36-174_q.svg", "img/bcs/36-177_q.svg", "img/bcs/36-183_q.svg", "img/bcs/36-184_q.svg", "img/bcs/36-190_q.svg", "img/bcs/37-186_q.svg", "img/bcs/38-175_q.svg", "img/bcs/38-181_q.svg", "img/bcs/38-182_q.svg", "img/bcs/38-188_q.svg", "img/bcs/40-172_q.svg", "img/bcs/40-180_q.svg", "img/bcs/40-184_q.svg", "img/bcs/40-185_q.svg", "img/bcs/40-186_q.svg", "img/bcs/40-188_q.svg", "img/bcs/41-100_exp1.png", "img/bcs/41-109_exp1.png", "img/bcs/41-124_exp1.png", "img/bcs/41-130_exp1.png", "img/bcs/41-135_exp1.png", "img/bcs/41-33_exp1.png", "img/bcs/41-38_exp1.png", "img/bcs/41-46_exp1.png", "img/bcs/41-50_exp1.png", "img/bcs/41-61_exp1.png", "img/bcs/41-62_exp1.png", "img/bcs/41-63_exp1.png", "img/bcs/41-64_exp1.png", "img/bcs/41-65_exp1.png", "img/bcs/41-66_exp1.png", "img/bcs/41-67_exp1.png", "img/bcs/41-68_exp1.png", "img/bcs/41-69_exp1.png", "img/bcs/41-70_exp1.png", "img/bcs/41-71_exp1.png", "img/bcs/41-72_exp1.png", "img/bcs/41-73_exp1.png", "img/bcs/41-75_exp1.png", "img/bcs/41-76_exp1.png", "img/bcs/41-78_exp1.png", "img/bcs/41-80_exp1.png", "img/bcs/41-83_exp1.png", "img/bcs/41-85_exp1.png", "img/bcs/41-87_exp1.png", "img/bcs/41-87_q1.png", "img/bcs/41-89_exp1.png", "img/bcs/41-94_exp1.png", "img/bcs/41-95_exp1.png", "img/bcs/41-96_exp1.png", "img/bcs/42-100_exp1.png", "img/bcs/42-11_exp1.png", "img/bcs/42-12_exp1.png", "img/bcs/42-16_exp1.png", "img/bcs/42-19_exp1.png", "img/bcs/42-29_exp1.png", "img/bcs/42-41_exp1.png", "img/bcs/42-45_exp1.png", "img/bcs/42-48_exp1.png", "img/bcs/42-50_exp1.png", "img/bcs/42-55_exp1.png", "img/bcs/42-60_exp1.png", "img/bcs/42-61_exp1.png", "img/bcs/42-68_exp1.png", "img/bcs/42-69_exp1.png", "img/bcs/42-84_exp1.png", "img/bcs/42-85_q1.png", "img/bcs/42-8_exp1.png", "img/bcs/42-95_exp1.png", "img/bcs/42-98_exp1.png", "img/bcs/42-99_exp1.png", "img/bcs/43-139_exp1.png", "img/bcs/43-171_exp1.png", "img/bcs/43-182_exp1.png", "img/bcs/43-189_exp1.png", "img/bcs/43-197_exp1.png", "img/bcs/43-198_exp1.png", "img/bcs/43-199_exp1.png", "img/bcs/43-36_exp1.png", "img/bcs/43-46_exp1.png", "img/bcs/43-61_exp1.png", "img/bcs/43-62_exp1.png", "img/bcs/43-63_exp1.png", "img/bcs/43-64_exp1.png", "img/bcs/43-66_exp1.png", "img/bcs/43-67_exp1.png", "img/bcs/43-68_exp1.png", "img/bcs/43-69_exp1.png", "img/bcs/43-70_exp1.png", "img/bcs/43-71_exp1.png", "img/bcs/43-72_exp1.png", "img/bcs/43-73_exp1.png", "img/bcs/43-74_exp1.png", "img/bcs/43-75_exp1.png", "img/bcs/43-75_q1.png", "img/bcs/43-76_exp1.png", "img/bcs/43-76_q1.png", "img/bcs/43-78_exp1.png", "img/bcs/43-79_exp1.png", "img/bcs/43-79_q1.png", "img/bcs/43-80_exp1.png", "img/bcs/43-81_exp1.png", "img/bcs/43-85_exp1.png", "img/bcs/43-85_q1.png", "img/bcs/43-86_exp1.png", "img/bcs/43-87_exp1.png", "img/bcs/43-90_q1.png", "img/bcs/44-100_exp1.png", "img/bcs/44-101_exp1.png", "img/bcs/44-102_exp1.png", "img/bcs/44-103_exp1.png", "img/bcs/44-104_exp1.png", "img/bcs/44-105_exp1.png", "img/bcs/44-116_exp1.png", "img/bcs/44-133_exp1.png", "img/bcs/44-137_exp1.png", "img/bcs/44-138_exp1.png", "img/bcs/44-145_exp1.png", "img/bcs/44-148_exp1.png", "img/bcs/44-173_exp1.png", "img/bcs/44-186_q1.png", "img/bcs/44-187_exp1.png", "img/bcs/44-189_exp1.png", "img/bcs/44-190_exp1.png", "img/bcs/44-190_q1.png", "img/bcs/44-191_exp1.png", "img/bcs/44-191_q1.png", "img/bcs/44-192_exp1.png", "img/bcs/44-193_exp1.png", "img/bcs/44-194_exp1.png", "img/bcs/44-195_exp1.png", "img/bcs/44-195_q1.png", "img/bcs/44-198_exp1.png", "img/bcs/44-199_exp1.png", "img/bcs/44-200_exp1.png", "img/bcs/44-91_exp1.png", "img/bcs/44-92_exp1.png", "img/bcs/44-93_exp1.png", "img/bcs/44-94_exp1.png", "img/bcs/44-95_exp1.png", "img/bcs/44-96_exp1.png", "img/bcs/44-97_exp1.png", "img/bcs/44-98_exp1.png", "img/bcs/44-99_exp1.png", "img/bcs/45-101_exp1.png", "img/bcs/45-102_exp1.png", "img/bcs/45-103_exp1.png", "img/bcs/45-104_exp1.png", "img/bcs/45-105_exp1.png", "img/bcs/45-106_exp1.png", "img/bcs/45-107_exp1.png", "img/bcs/45-108_exp1.png", "img/bcs/45-109_exp1.png", "img/bcs/45-110_exp1.png", "img/bcs/45-111_exp1.png", "img/bcs/45-112_exp1.png", "img/bcs/45-113_exp1.png", "img/bcs/45-114_exp1.png", "img/bcs/45-115_exp1.png", "img/bcs/45-116_exp1.png", "img/bcs/45-117_exp1.png", "img/bcs/45-120_exp1.png", "img/bcs/45-121_q1.png", "img/bcs/45-122_exp1.png", "img/bcs/45-123_q1.png", "img/bcs/45-125_exp1.png", "img/bcs/45-126_exp1.png", "img/bcs/45-127_exp1.png", "img/bcs/45-127_q1.png", "img/bcs/45-128_exp1.png", "img/bcs/45-129_exp1.png", "img/bcs/45-142_exp1.png", "img/bcs/45-159_exp1.png", "img/bcs/45-160_exp1.png", "img/bcs/45-60_exp1.png", "img/bcs/46-10_exp1.png", "img/bcs/46-112_exp1.png", "img/bcs/46-11_exp1.png", "img/bcs/46-121_exp1.png", "img/bcs/46-123_exp1.png", "img/bcs/46-12_exp1.png", "img/bcs/46-137_exp1.png", "img/bcs/46-13_exp1.png", "img/bcs/46-14_exp1.png", "img/bcs/46-15_exp1.png", "img/bcs/46-162_exp1.png", "img/bcs/46-169_exp1.png", "img/bcs/46-16_exp1.png", "img/bcs/46-17_exp1.png", "img/bcs/46-17_q1.png", "img/bcs/46-18_exp1.png", "img/bcs/46-19_exp1.png", "img/bcs/46-1_exp1.png", "img/bcs/46-22_q1.png", "img/bcs/46-23_exp1.png", "img/bcs/46-25_exp1.png", "img/bcs/46-25_q1.png", "img/bcs/46-26_exp1.png", "img/bcs/46-26_q1.png", "img/bcs/46-28_exp1.png", "img/bcs/46-2_exp1.png", "img/bcs/46-30_exp1.png", "img/bcs/46-3_exp1.png", "img/bcs/46-4_exp1.png", "img/bcs/46-5_exp1.png", "img/bcs/46-6_exp1.png", "img/bcs/46-76_exp1.png", "img/bcs/46-78_exp1.png", "img/bcs/46-7_exp1.png", "img/bcs/46-89_exp1.png", "img/bcs/46-8_exp1.png", "img/bcs/46-9_exp1.png", "img/bcs/47-146_exp1.png", "img/bcs/47-162_exp1.png", "img/bcs/47-167_exp1.png", "img/bcs/47-169_exp1.png", "img/bcs/47-170_exp1.png", "img/bcs/47-177_exp1.png", "img/bcs/47-178_exp1.png", "img/bcs/47-178_q1.png", "img/bcs/47-179_q1.png", "img/bcs/47-180_exp1.png", "img/bcs/47-180_q1.png", "img/bcs/47-181_exp1.png", "img/bcs/47-182_exp1.png", "img/bcs/47-186_exp1.png", "img/bcs/47-188_exp1.png", "img/bcs/47-188_q1.png", "img/bcs/47-190_q1.png", "img/bcs/48-27_q1.png", "img/bcs/48-84_q1.png", "img/bcs/49-5_exp1.png", "img/bcs/49-61_exp1.png", "img/bcs/49-85_exp1.png", "img/bcs/49-87_exp1.png", "img/bcs/50-124_exp1.png", "img/bcs/50-126_exp1.png", "img/bcs/50-14_exp1.png", "img/bcs/50-156_exp1.png", "img/bcs/50-156_exp2.png", "img/bcs/50-165_exp1.png", "img/bcs/50-191_exp1.png", "img/bcs/50-200_exp1.png", "img/bcs/50-47_exp1.png", "img/bcs/50-65_exp1.png", "img/bcs/50-66_exp1.png"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION)
    .then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k !== VERSION && k !== ASSETS).map((k) => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => {  // ছবিগুলো ধীরে ধীরে, একটা একটা করে (একসাথে নয়), যেগুলো আগে নেই শুধু সেগুলো
      caches.open(ASSETS).then(async (a) => {
        for (const u of EXTRA) { try { if (!(await a.match(u))) { const r = await fetch(u); if (r.ok) await a.put(u, r); } } catch (err) { return; } }
      });
    }));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const isAsset = /\/(img|icons|guide|fonts)\//.test(url.pathname);
  if (isAsset) {
    e.respondWith(caches.open(ASSETS).then(async (a) => {
      const hit = await a.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) a.put(e.request, r.clone());
      return r;
    }));
    return;
  }
  e.respondWith(caches.open(VERSION).then(async (c) => {
    try {
      // পিসি না পেলে (মোবাইল ডেটা, লাইব্রেরির Wi-Fi) ৩ সেকেন্ড পর সেভ করা কপি খোলে
      const r = await Promise.race([
        fetch(e.request, { cache: 'no-cache' }),
        new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 3000)),
      ]);
      if (r.ok && !url.search) c.put(e.request, r.clone());
      return r;
    } catch (err) {
      const hit = await c.match(e.request, { ignoreSearch: true });
      return hit || Response.error();
    }
  }));
});
