/* Shared by the four wish previews.
   - Made-up sample wishes. ?n= sets how many (0 to 2000), so each preview can be seen empty, with a few, and with hundreds.
   - A pretend store. Sending waits a moment, as a real one would, then tells the storyboard page, which passes the wish
     to every other preview: that is how every guest would see it.
   - The form, the sheet (used for "Read all" and for writing), and the parts of the page above and below the section.
   ?place=day shows the section after the photos instead of at the end of the page. ?still turns motion off (screenshots). */
(function () {
'use strict';
const Q = new URLSearchParams(location.search);
const N = Math.max(0, Math.min(2000, parseInt(Q.get('n') || '60', 10) || 0));
const PLACE = Q.get('place') === 'day' ? 'day' : 'night';
const STILL = Q.has('still');
const reduce = STILL || matchMedia('(prefers-reduced-motion: reduce)').matches;
if (STILL) document.documentElement.classList.add('still');

const MSG = [
  'Wishing you both a lifetime of love, laughter and long chai conversations. Can\'t wait to dance with you in Udaipur!',
  'Bahut bahut badhai ho! Ganesh ji aap dono ko hamesha khush rakhein.',
  'So happy for you two ❤️',
  'Dearest Poojan and Rishabh, I still remember the afternoon you two first met over a borrowed umbrella. Little did any of us know! Wishing you a marriage as warm and patient as that afternoon, and many more rainy days with one umbrella between you. All my love, always.',
  'आप दोनों को शादी की ढेर सारी शुभकामनाएँ। सदा खुश रहो।',
  'Poojan, you deserve all the happiness in the world. Rishabh, you are one lucky man!',
  'May your home always be full of laughter, good food and family.',
  'Congratulations! See you on the dance floor 💃',
  'Rishabh bhaiya, finally! 😄 Congratulations to both of you.',
  'Shaadi mubarak! Haldi pe milte hain 🌼',
  'Two of my favourite people, now one family. Congratulations!',
  'May you always find your way back to each other, whatever the day brings.',
  'Wishing you both a beautiful journey ahead. Lots of love from all of us in Pune.',
  'Can\'t wait to see Udaipur all lit up for you!',
  'सदा सुहागन रहो, बेटा। ढेर सारा आशीर्वाद।',
  'Many congratulations! May your love grow stronger every year.',
  'To the couple who plans trips better than any travel agent: here\'s to the best trip of all.',
  'Badhai ho! Humein toh pehle se hi pata tha 😉',
  'Congratulations, you two! Save me a seat near the food.',
  'Here\'s to adventures, inside jokes and many, many Sunday breakfasts together.',
  'Rishabh, take care of our Poojan. Poojan, keep him in line! Lots of love.',
  'Udaipur, January, and you two. It\'s going to be magical ✨',
  'Love you both so much. Congratulations on finding your person.',
  'Shubh vivah! Bhagwan aap dono ko hamesha saath rakhe.',
  'Sending love from across the ocean. We\'ll be up at 4 am to watch the photos come in!',
  'Every love story is beautiful, but yours is our favourite.',
  'May the diyas lit for you keep your home bright for years to come. 🪔',
  'So proud of you both. Can\'t wait for the baraat!',
  'Wishing you patience on the hard days and dancing on the good ones.',
  'Best wishes from the whole office team! Enjoy every moment, and please don\'t check your email.',
  'From school friends to this! Congratulations Poojan, love you.',
  'May your marriage be full of good food, good friends and great music 🎶',
  'Blessings from Nani and the whole family in Jaipur. Jeete raho.',
  'Rishabh, remember: "Yes dear" is a full sentence 😄 Congratulations!',
  'Lots of love and blessings. May you grow old together, still laughing at the same jokes.',
  'Can\'t believe it\'s finally happening! Over the moon for you both.',
  'Thank you for letting us be part of your big day. We love you!',
  'Wishing you a home full of love, plants and very good coffee ☕',
  'Shaadi ki dher saari shubhkamnayein!',
  'May you always be each other\'s safe place.',
  'Blessings for a long, healthy and happy married life.',
  'Here\'s to love, laughter and happily ever after!',
  'I have known Rishabh since we were six and fighting over cricket bats. Watching him find someone as kind and clever as Poojan has been the best thing. Congratulations, both of you. The bat is still mine though.',
  'Congratulations from the Mumbai gang! Bring us back some dal baati.',
  'May Ganesh ji remove every obstacle from your path. Mangal kamnayein.',
  'Two wonderful people, one wonderful wedding. Congratulations!',
  'Wishing you a love that grows deeper with every year 💛',
  'Sorry we can\'t be there in person. Sending all our love and a big hug!',
];
const NAMES = ['Asha Mausi', 'Kabir', 'Neha & Arjun', 'Dadi', 'Rohan (college gang)', 'Meera', 'The Sharma family', 'Ananya', 'Vikram Chacha', 'Tanvi',
  'Sid', 'Priya Didi', 'Aditya & Riya', 'Bua ji', 'Karan', 'Ishita', 'नानी', 'Manav', 'The office lot', 'Sneha', 'Varun', 'Pooja Bhabhi', 'Arnav',
  'Kavya', 'Mama ji & Mami ji', 'Rahul', 'Diya', 'Fatima', 'Joseph & Anita', 'Harpreet', 'Tara', 'Nikhil', 'Shreya', 'Gaurav Bhaiya', 'Lakshmi Aunty',
  'Yash', 'Zoya', 'Devika', 'Amit Uncle', 'Rhea', 'Aarav', 'Sanya', 'Mohit', 'Ira', 'Kunal & Simran', 'Radhika', 'Dev', 'Anjali Masi', 'Tejas'];

const MIN = 6e4, DAY = 864e5, now = Date.now();
let list = [];
for (let i = 0; i < N; i++) {
  const t = now - 23 * MIN - Math.pow(N > 1 ? i / (N - 1) : 0, 1.25) * 46 * DAY - ((i * 7919) % 89) * MIN * (i ? 1 : 0);
  list.push({ id: 's' + i, name: NAMES[(i * 5) % NAMES.length], msg: MSG[i % MSG.length], t });
}
list.sort((a, b) => b.t - a.t);
/* wishes sent in other previews during this visit to the storyboard come in the address (#s=...) */
try { const s = new URLSearchParams(location.hash.slice(1)).get('s'); if (s) list = JSON.parse(s).concat(list); } catch (e) { }

/* ---------- store ---------- */
const subs = [];
const tell = (w, mine) => subs.forEach(f => f(w, mine));
const W = {
  N, PLACE, STILL, reduce, list,
  phone: () => innerWidth < 760,
  on(fn) { subs.push(fn); },
  /* sending: as a real one would, wait a little, then add it at the top */
  send(name, msg) {
    return new Promise(res => setTimeout(() => {
      const w = { id: 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, msg, t: Date.now() };
      list.unshift(w); tell(w, true);
      if (parent !== window) parent.postMessage({ type: 'wishes:sent', w }, '*');
      res(w);
    }, 650));
  },
  visible: true, onVis: [], onSheet: [],
};
addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'wishes:arrive' && d.w && !list.some(x => x.id === d.w.id)) { list.unshift(d.w); tell(d.w, false); }
  if (d.type === 'wishes:vis') { W.visible = !!d.on; W.onVis.forEach(f => f(W.visible)); }
});

/* ---------- small helpers ---------- */
const el = W.el = (tag, cls, parent, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.append(e); return e; };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
W.ago = t => {
  const s = (Date.now() - t) / 1000, d = Math.floor(s / 86400), dt = new Date(t);
  return s < 60 ? 'just now' : s < 3600 ? Math.floor(s / 60) + ' min ago' : s < 86400 ? Math.floor(s / 3600) + ' h ago' : d === 1 ? 'yesterday' : d < 7 ? d + ' days ago' : dt.getDate() + ' ' + MON[dt.getMonth()];
};
W.count = n => n === 0 ? 'No wishes yet' : n === 1 ? '1 wish' : n.toLocaleString('en-IN') + ' wishes';
W.X = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
W.PEN = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 3.5l3 3L7 16l-4 1 1-4Z"/><path d="M11.5 5.5l3 3"/></svg>';
W.LEFT = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
W.RIGHT = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5L13 10l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* one wish. Everything a guest typed goes in as text, never as HTML */
W.item = (w, cls) => {
  const a = el('article', 'wi' + (cls ? ' ' + cls : '')); a.dataset.id = w.id;
  el('p', 'wi-m', a, w.msg);
  const f = el('p', 'wi-n', a); el('b', null, f, w.name);
  const t = el('time', null, f, W.ago(w.t)); t.dateTime = new Date(w.t).toISOString();
  return a;
};

/* a long list that adds wishes as you near its end, so 500 wishes don't all go on the page at once */
W.feed = (box, { scroller = null, step = 30, empty = 'No wishes yet. Yours could be the first.', end = 'That’s every wish so far.' } = {}) => {
  let shown = 0, endEl = null, emptyEl = null;
  const sent = el('div', null, null); sent.style.height = '1px';
  const more = () => {
    const to = Math.min(list.length, shown + step);
    for (; shown < to; shown++) box.insertBefore(W.item(list[shown]), sent);
    if (shown >= list.length && list.length) { if (!endEl) endEl = el('p', 'wend', null, end); box.insertBefore(endEl, sent); }
  };
  const draw = () => {
    box.replaceChildren(); shown = 0; endEl = null;
    if (!list.length) { emptyEl = el('p', 'wempty', box, empty); return; }
    box.append(sent); more();
  };
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && shown < list.length) more(); }, { root: scroller, rootMargin: '0px 0px 600px 0px' });
  io.observe(sent); draw();
  return {
    draw,
    add(w) { if (!shown && emptyEl) { draw(); const f = box.querySelector('.wi'); if (f) f.classList.add('new'); return; } const it = W.item(w, 'new'); box.prepend(it); shown++; return it; },
  };
};

/* ---------- the form ---------- */
W.form = ({ label = 'Send wishes', onSent, placeholder = 'A few words for Rishabh & Poojan' } = {}) => {
  const f = el('form', 'wf'); f.noValidate = true;
  f.innerHTML = '<label class="wfl"><span>Your name</span><input name="name" maxlength="40" autocomplete="name" enterkeyhint="next" placeholder="As you’d like it shown"></label>'
    + '<label class="wfl"><span>Your wishes</span><textarea name="msg" maxlength="300" rows="4" placeholder=""></textarea><i class="wcnt" aria-live="polite"></i></label>'
    + '<input class="whp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'
    + '<p class="werr" role="alert" hidden></p>'
    + '<div class="wfr"><button class="wbtn" type="submit"></button><p class="wnote">Everyone who opens this page will see it.</p></div>';
  const nm = f.elements.name, ms = f.elements.msg, btn = f.querySelector('.wbtn'), err = f.querySelector('.werr'), cnt = f.querySelector('.wcnt');
  ms.placeholder = placeholder; btn.innerHTML = label;
  try { nm.value = localStorage.getItem('wishes:name') || ''; } catch (e) { }
  const upd = () => { const left = 300 - ms.value.length; cnt.textContent = left + ' left'; cnt.classList.toggle('on', left <= 60); cnt.classList.toggle('low', left <= 15); };
  ms.addEventListener('input', () => { upd(); ms.classList.remove('bad'); err.hidden = true; });
  nm.addEventListener('input', () => { nm.classList.remove('bad'); err.hidden = true; });
  const fail = (field, text) => { field.classList.add('bad'); err.textContent = text; err.hidden = false; field.focus(); };
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (f.elements.website.value) return;                 /* a bot filled the hidden field */
    const name = nm.value.trim().replace(/\s+/g, ' '), msg = ms.value.trim().replace(/\n{3,}/g, '\n\n');
    if (!name) return fail(nm, 'Please add your name.');
    if (msg.length < 2) return fail(ms, 'Please write a few words.');
    btn.disabled = true; btn.textContent = 'Sending…';
    try { localStorage.setItem('wishes:name', name); } catch (e) { }
    W.send(name, msg).then(w => {
      btn.textContent = 'Sent ✓'; btn.classList.add('sent'); ms.value = ''; upd();
      setTimeout(() => { btn.disabled = false; btn.innerHTML = label; btn.classList.remove('sent'); }, 1800);
      if (onSent) onSent(w);
    });
  });
  upd();
  return f;
};

/* ---------- the sheet ---------- */
let open = null;
W.sheet = ({ title, sub = '', cls = '', label = title } = {}) => {
  if (open) open.close(true);
  const back = document.activeElement;
  const s = el('div', 'wsh paper ' + cls, document.body);
  s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-label', label);
  s.innerHTML = '<div class="wsh-bk"></div><div class="wsh-p"><div class="wsh-h"><div><p class="wsh-t"></p><p class="wsh-s"></p></div><button class="wsh-x" type="button" aria-label="Close">' + W.X + '</button></div><div class="wsh-b"></div></div>';
  s.querySelector('.wsh-t').textContent = title; s.querySelector('.wsh-s').textContent = sub;
  if (!title) s.querySelector('.wsh-t').remove();
  document.documentElement.classList.add('lock');
  const api = {
    el: s, body: s.querySelector('.wsh-b'), sub: s.querySelector('.wsh-s'), closers: [],
    onClose(fn) { api.closers.push(fn); },
    close(now) {
      if (api.done) return; api.done = true;
      if (open === api) open = null;
      document.removeEventListener('keydown', key);
      s.classList.remove('on'); document.documentElement.classList.remove('lock');
      setTimeout(() => s.remove(), now || W.reduce ? 0 : 420);
      if (back && back.focus) back.focus({ preventScroll: true });
      api.closers.forEach(f => f());
    },
  };
  const key = e => { if (e.key === 'Escape') api.close(); };
  document.addEventListener('keydown', key);
  s.querySelector('.wsh-bk').addEventListener('click', () => api.close());
  s.querySelector('.wsh-x').addEventListener('click', () => api.close());
  requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('on')));
  open = api;
  W.onSheet.forEach(f => f(api));
  return api;
};
/* every wish, newest first, in a sheet */
W.readAll = () => {
  const sh = W.sheet({ title: 'Wishes', sub: W.count(list.length) + ' · newest first', label: 'All the wishes' });
  const box = el('div', null, sh.body), L = W.feed(box, { scroller: sh.body });
  const on = w => { L.add(w); sh.sub.textContent = W.count(list.length) + ' · newest first'; };
  subs.push(on); sh.onClose(() => subs.splice(subs.indexOf(on), 1));
  return sh;
};
/* one wish, whole, in a sheet */
W.readOne = w => { const sh = W.sheet({ title: '', cls: 'one', label: 'A wish from ' + w.name }); sh.body.append(W.item(w)); return sh; };
/* the form in a sheet */
W.write = ({ title = 'Your wishes', label, onSent } = {}) => {
  const sh = W.sheet({ title, sub: 'For Rishabh & Poojan', cls: 'form' });
  const f = W.form({ label, onSent: w => { setTimeout(() => sh.close(), 500); if (onSent) onSent(w); } });
  sh.body.append(f);
  setTimeout(() => (f.elements.name.value ? f.elements.msg : f.elements.name).focus({ preventScroll: true }), W.reduce ? 0 : 380);
  return sh;
};

/* ---------- the page around the section ---------- */
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const R = (x, y, w, h, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const C = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const HOR = 420;
function hillPath(base, amp, seed, c) { const r = rng(seed), a = r() * 6, b = r() * 6; let d = `M-900 ${HOR}`; for (let x = -900; x <= 1300; x += 20) d += `L${x} ${(base - amp * (.55 + .3 * Math.sin(x / 95 + a) + .15 * Math.sin(x / 37 + b))).toFixed(1)}`; return `<path d="${d}L1300 ${HOR}Z" fill="${c}"/>`; }
function palace(x, y, w, c) {
  const k = w / 200; let o = R(x - 8 * k, y - 9 * k, w + 16 * k, 9 * k, c.sh);
  [[0, 24, 30, 1], [22, 26, 46, 2], [46, 18, 38, 0], [62, 36, 62, 2], [96, 22, 46, 1], [116, 30, 54, 2], [144, 20, 36, 0], [162, 24, 44, 1], [184, 16, 28, 1]].forEach(([bx, bw, bh, t]) => {
    const X = x + bx * k, Wd = bw * k, H = bh * k, Y = y - H;
    o += R(X, Y, Wd, H, c.pal) + R(X - k, Y, Wd + 2 * k, 1.6 * k, c.sh);
    const cols = Math.max(2, Math.round(bw / 7)), rows = Math.max(1, Math.floor((bh - 14) / 11));
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) { const wx = X + Wd * (i + .5) / cols - 1.2 * k, wy = Y + (6 + r * 11) * k; o += `<path d="M${wx} ${wy + 5 * k}v${-3 * k}a${1.2 * k} ${1.6 * k} 0 0 1 ${2.4 * k} 0v${3 * k}Z" fill="${c.win}"/>`; }
    const dome = (cx, r) => `<path d="M${cx - r} ${Y}a${r} ${r * 1.05} 0 0 1 ${2 * r} 0Z" fill="${c.sh}"/>` + R(cx - .35 * k, Y - r * 1.05 - 3 * k, .7 * k, 3.4 * k, c.sh) + R(cx - r * 1.1, Y - .8 * k, r * 2.2, 1.2 * k, c.pal);
    if (t === 1) o += dome(X + Wd / 2, Wd * .3); if (t === 2) o += dome(X + Wd / 2, Wd * .3) + dome(X + Wd * .12, Wd * .12) + dome(X + Wd * .88, Wd * .12);
    if (t === 0) for (let i = 0; i < 4; i++) o += R(X + Wd * (i + .15) / 4, Y - 2 * k, Wd * .14, 2 * k, c.pal);
  });
  return o;
}
function shore(c) {
  const r = rng(11); let o = '';
  [[-640, 70], [330, 960]].forEach(([a, b]) => { for (let x = a; x < b;) { const w = 14 + r() * 22, h = 9 + r() * 20; o += R(x, HOR - h, w, h, r() > .5 ? c.pal : c.pal2); if (r() > .6) o += `<path d="M${x + w * .2} ${HOR - h}a${w * .3} ${w * .3} 0 0 1 ${w * .6} 0Z" fill="${c.sh}"/>`; if (r() > .4) o += R(x + w * .3, HOR - h + 4, 2, 3.4, c.win) + R(x + w * .62, HOR - h + 4, 2, 3.4, c.win); x += w + (r() > .75 ? 10 + r() * 16 : 0); if (r() > .72) o += C(x - 6, HOR - 5, 6 + r() * 4, c.tree); } });
  const isle = (x, w) => R(x, HOR + 12, w, 9, c.isle) + R(x + w * .1, HOR + 5, w * .8, 8, c.isle) + [.2, .5, .8].map(p => `<path d="M${x + w * p - 5} ${HOR + 5}a5 5 0 0 1 10 0Z" fill="${c.sh}"/>`).join('') + C(x - 3, HOR + 14, 5, c.tree) + C(x + w + 3, HOR + 14, 5, c.tree);
  return o + isle(-250, 80) + isle(590, 60);
}
const NIGHT = { h1: '#1c1f47', h2: '#242856', pal: '#e7c98f', pal2: '#d8b97e', sh: '#b08a4c', win: '#ffd879', tree: '#152233', isle: '#0e1330', rp: '#ffd879' };
W.draw = { rng, R, C, HOR, hillPath, palace, shore, NIGHT };
/* the night lake that closes the page today */
const nightLake = () => {
  const c = NIGHT, r = rng(5); let rip = '';
  for (let i = 0; i < 22; i++) rip += `<rect class="rip" x="${(-300 + r() * 1000).toFixed(0)}" y="${(HOR + 6 + r() * 56).toFixed(0)}" width="${(10 + r() * 26).toFixed(0)}" height="1" fill="${c.rp}" opacity=".35"/>`;
  const pal = palace(105, HOR, 190, c);
  return `<svg id="night" viewBox="0 340 400 140" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><linearGradient id="skn" gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="${HOR}"><stop offset="0" stop-color="#2c1f4d"/><stop offset="1" stop-color="#6b3558"/></linearGradient><linearGradient id="lkn" gradientUnits="userSpaceOnUse" x1="0" y1="${HOR}" x2="0" y2="500"><stop offset="0" stop-color="#1b2250"/><stop offset="1" stop-color="#0d1230"/></linearGradient></defs>
  ${R(-900, 100, 2200, 320, 'url(#skn)')}${hillPath(HOR, 78, 3, c.h1)}${hillPath(HOR, 46, 8, c.h2)}${shore(c)}${pal}${R(-900, HOR, 2200, 300, 'url(#lkn)')}<g transform="translate(0 ${2 * HOR}) scale(1 -1)" opacity=".3">${pal}</g>${R(-900, HOR, 2200, 1.5, c.rp, 'opacity=".35"')}<g>${rip}</g>`
    + Array.from({ length: 16 }, (_, i) => { const x = -120 + (i * 139) % 640, y = 438 + (i * 47) % 40; return `<g class="lamp">${C(x, y, 6, '#ffd879', 'opacity=".18"')}${C(x, y, 1.8, '#ffd879')}</g>`; }).join('') + '</svg>';
};
/* the bottom of the photo section's marigold ring */
const ringTail = () => {
  let o = '';
  for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2, x = 142 + Math.cos(a) * 130, y = 142 + Math.sin(a) * 130; o += C(x.toFixed(1), y.toFixed(1), 9, i % 2 ? '#f2a900' : '#f08a2e'); if (i % 4 === 0) o += `<ellipse cx="${(142 + Math.cos(a) * 141).toFixed(1)}" cy="${(142 + Math.sin(a) * 141).toFixed(1)}" rx="7" ry="3" fill="#6f8f3f" transform="rotate(${(a * 180 / Math.PI + 90).toFixed(0)} ${(142 + Math.cos(a) * 141).toFixed(1)} ${(142 + Math.sin(a) * 141).toFixed(1)})"/>`; }
  return `<svg viewBox="0 0 284 284" aria-hidden="true"><defs><linearGradient id="ph" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b48f"/><stop offset="1" stop-color="#8f5a6a"/></linearGradient></defs><circle cx="142" cy="142" r="118" fill="url(#ph)"/>${o}</svg>`;
};
W.frame = (section, { after = true, end = false } = {}) => {
  document.body.classList.add(PLACE);
  el('div', 'sky', document.body).setAttribute('aria-hidden', 'true');
  const before = el('div', 'ctx'), aft = el('div', 'ctx');
  if (PLACE === 'night') {
    before.innerHTML = '<div class="travel"><div><h3>By air</h3><p>Maharana Pratap Airport (UDR) is the nearest airport.</p></div><div><h3>By train</h3><p>Debari station is a short walk from the venue. Udaipur City is the main station.</p></div><div><h3>What to pack</h3><p>Late January days are mild and sunny. Evenings get cold, so bring a warm layer.</p></div></div>';
    aft.innerHTML = after ? nightLake() : '';
  } else {
    before.className = 'ctx ptail'; before.innerHTML = ringTail() + '<p class="sc">Our story</p><p class="m">12 photos</p>';
    aft.className = 'ctx vstart'; aft.innerHTML = '<p class="eb">The place</p><p class="sc">Shakti Vilas</p><address>by Trulyy · Debari, Udaipur, Rajasthan 313024</address>';
  }
  section.before(before); section.after(aft);
  document.body.insertAdjacentHTML('beforeend', '<span class="ctl top" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></span><span class="ctl snd" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 9.5h3.5l5-4v13l-5-4H3.5Z" fill="currentColor" stroke-width="1.4"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/></svg></span>');
  /* open on the section, with a little of what comes before it showing */
  /* W4 is the end of the page, so it opens scrolled right to the end */
  const go = () => { const y = end ? document.documentElement.scrollHeight : section.getBoundingClientRect().top + scrollY - (W.phone() ? 40 : 70); window.scrollTo({ top: Math.max(0, y), behavior: 'instant' }); };
  go(); if (document.fonts) document.fonts.ready.then(go);
};

window.W = W;
})();
