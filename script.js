/* =====================================================
   ✿ EDIT DI SINI SAJA ✿  (nama, password, foto, lagu, isi)
   ===================================================== */
const CONFIG = {
  to: "Hauraa Khansaa Mazaayaa",
  from: "Mutta Farizy",
  password: "01122026",            // tanggal 1-12-2026 → DDMMYYYY (angka 0–9)
  openMsg: "Happy birthday, my love. I made this little garden of memories just for you.",
  wrong: [
    "Hmm, that's not our special date… try again, my love 💕",
    "Oops! Even my heart skipped a beat. One more time?",
    "Not quite! Hint: it's the day we celebrate you ✿"
  ],
  bouquetMsg: "Flowers fade, but what I feel for you keeps blooming. ♡",
  letter: {
    greeting: "My dearest Haura Khansa Mazaya,",
    paragraphs: [
      "On your special day, I just want you to know how lucky I am to have you in my life. Every day with you feels like a gift, and you always bring so much happiness into my days—even when things feel hard.",
      "Your laugh is honestly my favorite sound, and the way you treat everyone with kindness always inspires me to be a better person.",
      "Thank you for just being you—for your unique personality, your kind heart, and your amazing energy. Having you around is truly one of the best things that has ever happened to me.",
      "On your birthday, I hope all your dreams come true, all your wishes are answered, and you get all the happiness you deserve. You deserve the very best things in life.",
      "P.S. — I will always be here for you, today, tomorrow, and always."
    ],
    closing: "With all my love,"
  },
  photos: [   // ganti src dengan file foto di folder 
    { src: "foto-1.jpg", caption: "Reaching the top, side by side ☀" },
    { src: "foto-2.jpg", caption: "Our silliest side 😜" },
    { src: "foto-3.jpg", caption: "Walking beside you, always" },
    { src: "", caption: "Our next memory ♡" }   // placeholder: tap → Change photo
  ],
  story: [
    { d: "Once upon a time", t: "Where it all began", s: "Two people, one little moment, and a story that quietly started to bloom.", i: "✿" },
    { d: "A sunny day up high", t: "Chasing the view", s: "Tired legs, big smiles, and the bluest sky. Everything felt lighter with you there.", i: "☀" },
    { d: "Every silly moment", t: "Our silly side", s: "Funny faces, loud laughs, and memories I'd never trade for anything.", i: "♡" },
    { d: "One evening, side by side", t: "Lights and long walks", s: "No rush, no plans. Just us, and a glow I still remember.", i: "✧" },
    { d: "Today · 1 December 2026", t: "Your birthday", s: "And now I get to celebrate the one who makes every day brighter.", i: "🎂" }
  ],
  songs: [    // yt = ID video YouTube, cover = file gambar album di repo
    { title: "Purple", artist: "Olivia Rodrigo", yt: "nXIXeFgBAa8", cover: "cover-purple.jpg" },
    { title: "Heaven", artist: "Bryan Adams", yt: "3eT464L1YRA", cover: "cover-heaven.jpg" },
    { title: "Thinking Out Loud", artist: "Ed Sheeran", yt: "Q5z6RHIpi2Y", cover: "cover-thinking.jpg" }
  ],
  reasons: [
    { t: "Your Smile", ic: "☺", m: "Your smile can turn the heaviest day into a soft, bright one." },
    { t: "Your Kindness", ic: "❀", m: "The way you treat everyone gently makes me want to be a better person." },
    { t: "Your Laugh", ic: "♪", m: "Your laugh is my favorite sound in the whole world." },
    { t: "Your Love", ic: "♡", m: "Your love feels like home, warm, safe, and real." },
    { t: "Your Presence", ic: "✧", m: "Having you around is one of the best things that ever happened to me." }
  ],
  jar: [
    "You make ordinary days feel special.",
    "Thank you for being my safe place.",
    "I'm proud of you, always.",
    "Your energy lights up every room.",
    "I'm so lucky to know you.",
    "You deserve all the happiness in the world.",
    "I will always be here for you.",
    "Being with you is my favorite thing."
  ],
  finalMsg: "May this year bring you every flower you wish for. I'll be right here, cheering for you, today, tomorrow, and always. ♡"
};

/* =====================================================
   Core
   ===================================================== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const pages = $$('.page'), LAST = pages.length - 1, FIRST_NAV = 3;
let cur = -1, unlocked = false;
const rnd = a => a[Math.random() * a.length | 0];

function flowerSVG(c, c2, n = 8, r = 22) {
  let p = '';
  for (let i = 0; i < n; i++) p += `<ellipse cy="${-r * .62}" rx="${r * .34}" ry="${r * .62}" fill="${c}" transform="rotate(${i * 360 / n})" opacity=".95"/>`;
  return `<g>${p}<circle r="${r * .28}" fill="${c2}"/></g>`;
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 3200); }

/* ---------- navigation ---------- */
function go(n) {
  if (n < 0 || n > LAST || n === cur) return;
  if (cur >= 0) { pages[cur].classList.remove('active'); leave(cur); }
  cur = n; pages[n].classList.add('active'); pages[n].scrollTop = 0; enter(n); updateNav();
}
function updateNav() {
  const showNav = cur >= FIRST_NAV;
  $('#nav').classList.toggle('hidden', !showNav);
  $('#pager').classList.toggle('hidden', !showNav);
  $('#next').classList.toggle('hidden', cur === LAST);
  $$('#pager i').forEach((d, i) => d.classList.toggle('on', i === cur - FIRST_NAV));
}
$('#next').onclick = () => go(cur + 1);
$('#prev').onclick = () => go(cur === FIRST_NAV ? 0 : cur - 1);
$$('[data-go]').forEach(b => b.onclick = () => { startMusic(); go(+b.dataset.go); });
for (let i = FIRST_NAV; i <= LAST; i++) $('#pager').appendChild(document.createElement('i'));

function enter(n) {
  fxMode(n === 3 || n === 10 ? 2 : 1);
  if (n === 2) resetGift();
  if (n === 3) buildBouquet();
  if (n === 4) typeLetter();
  if (n === 5) buildPhotos();
  if (n === 6) buildStory();
  if (n === 9) fillJar();
  if (n === 10) { lightCake(); setTimeout(() => burst(), 500); }
}
function leave(n) { if (n === 4) clearInterval(tw); }

/* ---------- text ---------- */
$$('[data-to]').forEach(e => e.textContent = CONFIG.to);
$('#openMsg').textContent = CONFIG.openMsg;
$('#bqMsg').textContent = CONFIG.bouquetMsg;
$('#finalMsg').textContent = CONFIG.finalMsg;

/* ---------- floating flowers (opening decor) ---------- */
(() => {
  const f = $('#floaters'), cols = [['#f6cfd8', '#e3c08a'], ['#e9a8ba', '#fff3e6'], ['#d9758f', '#e3c08a']];
  for (let i = 0; i < 9; i++) {
    const [a, b] = cols[i % 3], s = 26 + Math.random() * 36, d = document.createElement('div');
    d.className = 'fl';
    d.style.cssText = `left:${Math.random() * 92}%;top:${Math.random() * 92}%;width:${s}px;height:${s}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:-${Math.random() * 10}s`;
    d.innerHTML = `<svg viewBox="-30 -30 60 60">${flowerSVG(a, b, 6 + (i % 3) * 2, 24)}</svg>`;
    f.appendChild(d);
  }
})();

/* ---------- password ---------- */
let code = '';
const PW_LEN = CONFIG.password.length;
for (let i = 0; i < PW_LEN; i++) $('#pwDots').appendChild(document.createElement('i'));
['1','2','3','4','5','6','7','8','9','⌫','0','✓'].forEach(k => {
  const b = document.createElement('button'); b.textContent = k;
  b.onclick = () => key(k); $('#keypad').appendChild(b);
});
function drawDots() { $$('#pwDots i').forEach((d, i) => d.classList.toggle('on', i < code.length)); }
function key(k) {
  if (k === '⌫') code = code.slice(0, -1);
  else if (k === '✓') return check();
  else if (code.length < PW_LEN) code += k;
  drawDots();
  if (code.length === PW_LEN) setTimeout(check, 180);
}
function check() {
  const ok = code === CONFIG.password || code === CONFIG.password.replace(/^0/, '');
  const msg = $('#pwMsg');
  if (ok) { msg.textContent = "Welcome, my love ♡"; burst(); setTimeout(() => { code = ''; drawDots(); msg.innerHTML = '&nbsp;'; go(2); }, 1100); }
  else {
    msg.textContent = rnd(CONFIG.wrong); code = ''; drawDots();
    const d = $('#pwDots'); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake');
  }
}
document.addEventListener('keydown', e => {
  if (cur !== 1) return;
  if (/^\d$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('⌫'); else if (e.key === 'Enter') key('✓');
});

/* ---------- gift ---------- */
let opened = false;
function resetGift() { opened = false; $('#gift').classList.remove('open'); $('#giftTxt').textContent = 'Opening your gift...'; }
$('#gift').onclick = () => {
  if (opened) return; opened = true;
  $('#gift').classList.add('open'); $('#giftTxt').textContent = 'Surprise! ✿'; burst();
  setTimeout(() => go(3), 2300);
};

/* ---------- bouquet ---------- */
function buildBouquet() {
  const F = [[150,70,'#fff3e6','#e3c08a',10,26],[100,112,'#e9a8ba','#e3c08a',8,26],[200,106,'#d9344f','#7a1428',9,26],
    [58,168,'#f7d24a','#b9770e',10,22],[242,162,'#f6cfd8','#d9758f',8,24],[150,142,'#d9758f','#fff3e6',12,28],
    [104,192,'#fff3e6','#f7d24a',8,20],[196,192,'#e9a8ba','#fff3e6',9,22]];
  let stems = '', fl = '', lv = '';
  F.forEach(([x, y, c, c2, n, r], i) => {
    const bx = 150 + (x - 150) * .25, mx = (bx + x) / 2, my = (310 + y) / 2 + 18;
    stems += `<path class="stem" style="animation-delay:${i * .25}s" d="M${bx} 312 Q${mx} ${my} ${x} ${y + r * .5}"/>`;
    lv += `<ellipse class="bloom" style="animation-delay:${1 + i * .2}s" rx="13" ry="5" fill="#6f9a6a" transform="translate(${mx + (i % 2 ? 6 : -6)} ${my + 6}) rotate(${i % 2 ? -35 : 35})"/>`;
    fl += `<g transform="translate(${x} ${y})"><g class="sway" style="animation-delay:-${i}s"><g class="bloom" style="animation-delay:${.9 + i * .25}s">${flowerSVG(c, c2, n, r)}</g></g></g>`;
  });
  const vase = `<defs><linearGradient id="vg" x1="0" x2="1"><stop offset="0" stop-color="#f6cfd8" stop-opacity=".9"/><stop offset=".5" stop-color="#e9a8ba" stop-opacity=".95"/><stop offset="1" stop-color="#b8566f" stop-opacity=".95"/></linearGradient></defs>
    <path d="M108 300 Q92 345 114 392 Q150 408 186 392 Q208 345 192 300 Z" fill="url(#vg)"/>
    <rect x="102" y="294" width="96" height="12" rx="6" fill="#f6cfd8"/><path d="M118 330 Q112 355 122 380" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  $('#bouquet').innerHTML = stems + vase + lv + fl;
}

/* ---------- letter (typewriter) ---------- */
let tw;
const letterText = () => { const L = CONFIG.letter; return [L.greeting, ...L.paragraphs, L.closing + '\n' + CONFIG.from].join('\n\n'); };
function typeLetter() {
  clearInterval(tw);
  const el = $('#typed'), full = letterText(), pg = $('#p4'); let i = 0;
  el.textContent = ''; el.classList.add('typing');
  tw = setInterval(() => {
    el.textContent = full.slice(0, ++i); pg.scrollTop = pg.scrollHeight;
    if (i >= full.length) { clearInterval(tw); el.classList.remove('typing'); }
  }, 24);
}
$('#skipType').onclick = () => { clearInterval(tw); const el = $('#typed'); el.textContent = letterText(); el.classList.remove('typing'); };

/* ---------- photos ---------- */
let photoIdx = 0;
function buildPhotos() {
  const g = $('#polaroids'); g.innerHTML = '';
  CONFIG.photos.forEach((p, i) => {
    const d = document.createElement('button'); d.className = 'polaroid';
    d.style.setProperty('--rot', [-5, 4, -3, 6, -6, 3][i % 6] + 'deg'); d.style.animationDelay = i * .15 + 's';
    d.innerHTML = `<div class="ph">${p.src ? `<img src="${p.src}" alt="" onerror="this.style.display='none'">` : '<span>✿<br>tap to add<br>your photo</span>'}</div><p>${p.caption}</p>`;
    d.onclick = () => openModal(i); g.appendChild(d);
  });
}
function openModal(i) {
  photoIdx = i; const p = CONFIG.photos[i], img = $('#mImg');
  img.style.display = p.src ? 'block' : 'none'; img.src = p.src || '';
  $('#mCap').textContent = p.caption; $('#modal').classList.add('show');
}
$('#mClose').onclick = () => $('#modal').classList.remove('show');
$('#modal').onclick = e => { if (e.target.id === 'modal') $('#modal').classList.remove('show'); };
$('#mChange').onclick = () => $('#file').click();
$('#file').onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  CONFIG.photos[photoIdx].src = URL.createObjectURL(f);
  openModal(photoIdx); buildPhotos(); e.target.value = '';
};

/* ---------- story ---------- */
let storyBuilt = false;
function buildStory() {
  if (storyBuilt) return; storyBuilt = true;
  const t = $('#timeline');
  CONFIG.story.forEach((s, i) => {
    t.insertAdjacentHTML('beforeend', `<div class="tcard" data-i="${i + 1}"><span class="ic">${s.i}</span><small>${s.d}</small><h3>${s.t}</h3><p>${s.s}</p></div>`);
  });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { root: $('#p6'), threshold: .15 });
  $$('.tcard').forEach(c => io.observe(c));
}

/* ---------- music (YouTube; mp3 opsional lewat field src) ---------- */
const audio = new Audio(); audio.preload = 'none';
let ti = 0, warned = false, started = false;
let yt = null, ytReady = false, ytId = '', ytState = -1, ytPending = false;
const song = () => CONFIG.songs[ti];
const isYT = () => !!song().yt;
const isPlaying = () => isYT() ? (ytState === 1 || ytState === 3) : !audio.paused;
const viz = $('#viz'); for (let i = 0; i < 24; i++) viz.appendChild(document.createElement('i'));
CONFIG.songs.forEach((s, i) => {
  const b = document.createElement('button');
  b.innerHTML = `<img src="${s.cover || ''}" alt=""><span>${i + 1}. ${s.title} — ${s.artist}</span>`;
  b.onclick = () => { load(i); play(); }; $('#tracks').appendChild(b);
});
/* YouTube player (tersembunyi, hanya suara) */
document.body.insertAdjacentHTML('beforeend', '<div id="ytwrap"><div id="ytp"></div></div>');
window.onYouTubeIframeAPIReady = () => {
  yt = new YT.Player('ytp', { height: '200', width: '200', playerVars: { playsinline: 1, controls: 0, rel: 0 },
    events: {
      onReady: () => { ytReady = true; if (ytPending) { ytPending = false; play(); } },
      onStateChange: e => { ytState = e.data; if (e.data === 0) { load(ti + 1); play(); } syncUI(); },
      onError: () => { toast('Video ini tidak bisa diputar di sini 😢'); ytState = -1; syncUI(); }
    } });
};
{ const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s); }

function load(i) {
  ti = (i + CONFIG.songs.length) % CONFIG.songs.length; const s = song();
  if (isYT()) audio.pause(); else if (ytReady) yt.pauseVideo();
  if (!isYT()) audio.src = s.src;
  $('#songTitle').textContent = s.title; $('#songArtist').textContent = s.artist;
  const v = $('#vinyl'); v.innerHTML = '';
  if (s.cover) { const im = new Image(); im.alt = ''; im.onerror = () => im.remove(); im.src = s.cover; v.appendChild(im); } else v.textContent = '♪';
  $$('#tracks button').forEach((b, k) => b.classList.toggle('on', k === ti));
  $('#barFill').style.width = '0'; $('#tCur').textContent = '0:00'; $('#tDur').textContent = '0:00';
}
function play() {
  if (isYT()) {
    if (!ytReady) { ytPending = true; return; }
    const id = song().yt;
    if (ytId !== id) { ytId = id; yt.loadVideoById(id); } else yt.playVideo();
  } else audio.play().catch(() => { if (!warned) { warned = true; toast('File musik belum ada ♪'); } syncUI(); });
}
function pause() { if (isYT()) { if (ytReady) yt.pauseVideo(); } else audio.pause(); }
function toggle() { isPlaying() ? pause() : play(); }
function startMusic() { if (!started) { started = true; play(); } }
function syncUI() {
  const on = isPlaying();
  $('#mPlay').textContent = on ? '⏸' : '▶'; $('#vinyl').classList.toggle('spin', on); $('#musicBtn').classList.toggle('on', on);
}
const fmt = t => isFinite(t) && t > 0 ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00';
function showTime(c, d) { $('#barFill').style.width = (d ? c / d * 100 : 0) + '%'; $('#tCur').textContent = fmt(c); $('#tDur').textContent = fmt(d); }
audio.onplay = audio.onpause = syncUI;
audio.onended = () => { load(ti + 1); play(); };
audio.ontimeupdate = () => { if (!isYT()) showTime(audio.currentTime, audio.duration); };
setInterval(() => { if (isYT() && ytReady && ytId === song().yt && yt.getCurrentTime) showTime(yt.getCurrentTime(), yt.getDuration()); }, 500);
$('#bar').onclick = e => {
  const r = e.currentTarget.getBoundingClientRect(), k = (e.clientX - r.left) / r.width;
  if (isYT()) { if (ytReady && ytId === song().yt) yt.seekTo(k * yt.getDuration(), true); }
  else if (isFinite(audio.duration)) audio.currentTime = k * audio.duration;
};
$('#mPlay').onclick = toggle; $('#musicBtn').onclick = toggle;
$('#mNext').onclick = () => { const p = isPlaying(); load(ti + 1); if (p) play(); };
$('#mPrev').onclick = () => { const p = isPlaying(); load(ti - 1); if (p) play(); };
setInterval(() => { if (cur !== 7) return; const on = isPlaying(); $$('#viz i').forEach(b => b.style.height = (on ? 6 + Math.random() * 38 : 4) + 'px'); }, 150);
load(0);

/* ---------- reasons ---------- */
CONFIG.reasons.forEach(r => {
  const c = document.createElement('div'); c.className = 'rcard';
  c.innerHTML = `<div class="in"><div class="face front"><span>${r.ic}</span><h3>${r.t}</h3><small>TAP ME</small></div><div class="face back"><p>${r.m}</p></div></div>`;
  c.onclick = () => { c.classList.toggle('flip'); if (c.classList.contains('flip')) burst(innerWidth / 2, innerHeight / 2, 18); };
  $('#reasons').appendChild(c);
});

/* ---------- gratitude jar ---------- */
const PCOL = ['#fff3e6', '#f6cfd8', '#e3c08a', '#fbdde4'];
function fillJar() {
  const j = $('#jar'); if (j.children.length) return;
  for (let i = 0; i < 16; i++) {
    const p = document.createElement('div'); p.className = 'paperbit'; p.style.background = rnd(PCOL);
    p.style.left = 10 + Math.random() * 130 + 'px'; p.style.top = 80 + Math.random() * 120 + 'px';
    p.style.transform = `rotate(${Math.random() * 120 - 60}deg)`; j.appendChild(p);
  }
}
let lastJar = -1, shaking = false;
$('#shake').onclick = () => {
  if (shaking) return; shaking = true; const w = $('#jarwrap'), bits = $$('.paperbit'), note = $('#note');
  note.classList.remove('show'); w.classList.add('shaking');
  let n = 0; const iv = setInterval(() => {
    bits.forEach(p => p.style.transform = `translate(${Math.random() * 50 - 25}px,${Math.random() * -70}px) rotate(${Math.random() * 360}deg)`);
    if (++n > 5) { clearInterval(iv); bits.forEach(p => p.style.transform = `translate(0,${Math.random() * 10}px) rotate(${Math.random() * 120 - 60}deg)`); }
  }, 150);
  setTimeout(() => {
    w.classList.remove('shaking'); let k; do { k = Math.random() * CONFIG.jar.length | 0; } while (k === lastJar && CONFIG.jar.length > 1);
    lastJar = k; $('#noteTxt').textContent = CONFIG.jar[k]; void note.offsetWidth; note.classList.add('show'); burst(innerWidth / 2, innerHeight / 2, 16); shaking = false;
  }, 1000);
};

/* ---------- final cake ---------- */
(() => {
  let fl = ''; [74, 100, 126].forEach((x, i) => fl += `<rect x="${x - 4}" y="62" width="8" height="30" rx="2" fill="#fff3e6"/><rect x="${x - 4}" y="70" width="8" height="5" fill="#e9a8ba"/><path class="flame" style="animation-delay:${i * .12}s" d="M${x} 42 Q${x + 8} 54 ${x} 62 Q${x - 8} 54 ${x} 42Z" fill="#ffcf6b"/>`);
  $('#cake').innerHTML = `<ellipse cx="100" cy="176" rx="86" ry="10" fill="#f6cfd8" opacity=".85"/>
  <rect x="30" y="128" width="140" height="46" rx="10" fill="#f6cfd8"/><rect x="48" y="92" width="104" height="40" rx="10" fill="#e9a8ba"/>
  <path d="M48 102 q10 14 20 0 t20 0 t20 0 t20 0 t24 0 v-6 H48z" fill="#fff3e6"/><path d="M30 138 q12 16 23 0 t23 0 t23 0 t23 0 t23 0 t22 0 v-8 H30z" fill="#fff3e6"/>
  <circle cx="70" cy="156" r="4" fill="#d9758f"/><circle cx="100" cy="160" r="4" fill="#e3c08a"/><circle cx="130" cy="156" r="4" fill="#d9758f"/>${fl}`;
})();
function lightCake() { $('#cake').classList.remove('out'); $('#cakeHint').textContent = 'tap the cake to blow the candles 🕯'; }
$('#cake').onclick = () => {
  const c = $('#cake'); c.classList.toggle('out');
  if (c.classList.contains('out')) { $('#cakeHint').textContent = 'Make a wish… 🌸 (tap to relight)'; burst(); }
  else lightCake();
};
$('#closeBtn').onclick = () => { go(0); };

/* =====================================================
   FX: petals, sparkles, confetti (satu canvas ringan)
   ===================================================== */
const cv = $('#fx'), ctx = cv.getContext('2d');
let W, H, dpr, parts = [], conf = [], target = 30, mult = 1;
const FC = ['#f6cfd8', '#e9a8ba', '#d9758f', '#fff3e6', '#e3c08a'];
function resize() { dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); target = W < 600 ? 26 : 46; }
addEventListener('resize', resize); resize();
const mkPetal = init => ({ x: Math.random() * W, y: init ? Math.random() * H : -20, s: 5 + Math.random() * 8, vx: -.1 + Math.random() * .4, vy: .25 + Math.random() * .55,
  r: Math.random() * 6.28, vr: (Math.random() - .5) * .03, c: rnd(FC), a: .35 + Math.random() * .55, ph: Math.random() * 6, spark: Math.random() < .25 });
for (let i = 0; i < target; i++) parts.push(mkPetal(true));
function fxMode(m) { mult = m; }
function burst(x = W / 2, y = H * .6, n = 90) {
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, v = 5 + Math.random() * 9;
    conf.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 5 + Math.random() * 6, h: 3 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: rnd([...FC, '#f7d24a', '#d9344f']) }); }
}
let t = 0;
(function loop() {
  requestAnimationFrame(loop); if (document.hidden) return; t += .02;
  ctx.clearRect(0, 0, W, H);
  const want = Math.round(target * mult); while (parts.length < want) parts.push(mkPetal(false));
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.x += p.vx + Math.sin(t + p.ph) * .35; p.y += p.vy; p.r += p.vr;
    if (p.y > H + 20) { if (parts.length > want) { parts.splice(i, 1); continue; } Object.assign(p, mkPetal(false)); }
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
    if (p.spark) { ctx.shadowColor = '#fff3e6'; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(0, 0, 1.8, 0, 6.28); }
    else { ctx.beginPath(); ctx.ellipse(0, 0, p.s * .45, p.s, 0, 0, 6.28); }
    ctx.fill(); ctx.restore();
  }
  for (let i = conf.length - 1; i >= 0; i--) {
    const c = conf[i]; c.vy += .22; c.vx *= .992; c.x += c.vx; c.y += c.vy; c.r += c.vr;
    if (c.y > H + 20) { conf.splice(i, 1); continue; }
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.r); ctx.fillStyle = c.c; ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h); ctx.restore();
  }
})();

/* ---------- start ---------- */
go(0);
