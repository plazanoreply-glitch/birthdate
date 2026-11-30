/* Ferial's Birthday · script.js */
const CONFIG = {
  age: 23,
  birthday: new Date(2026, 11, 12),            // 12 Dec 2026, the day she turns 23
  // 🎬 VIDEOS: drop your MP4 files in /videos with these names (or change the paths, titles, captions here)
  videos: [
    { src: 'videos/video1.mp4', title: 'Scene I · The Shire says hello', cap: 'Even Middle-earth stops to celebrate you, Ferial.' },
    { src: 'videos/video2.mp4', title: 'Scene II · Pure joy', cap: 'Bello, princess! This one is for the little girl who still lives in your smile.' },
    { src: 'videos/video3.mp4', title: 'Scene III · It’s your day', cap: 'The whole world is dancing for you tonight. I just have the best seat.' },
    { src: 'videos/video4.mp4', title: 'Scene IV · The cake', cap: 'A cake for my princess. Make it a big slice.' }
    // 🎬 Want more? Add another { src, title, cap } line here and put the file in /videos
  ],
  // 🎵 MUSIC: leave '' for the built-in music-box lullaby, or use your own file, e.g. 'music/song.mp3'
  music: '',
  // ✏️ LETTER: edit letter.txt (it is loaded first); this is only the fallback if that file is missing
  letter: (window.LETTER || 'Happy birthday, my love. You deserve every beautiful thing this world has to offer. I’m so lucky to have you. ❤️').trim()
};

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- Canvases: floating stars, hearts, dust ---------- */
const bg = $('#bg'), bc = bg.getContext('2d'), fx = $('#fx'), fc = fx.getContext('2d');
let W = 0, H = 0, dots = [];
function resize() {
  const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
  for (const c of [bg, fx]) { c.width = W * d; c.height = H * d; c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); }
  const n = Math.min(reduce ? 25 : 90, Math.round(W * H / 16000));
  dots = Array.from({ length: n }, (_, i) => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(.6, 2), v: rnd(.15, .5), t: rnd(0, 6.3), k: i % 6 == 0 ? '♥' : i % 4 == 0 ? '✦' : '•' }));
}
function drawBg() {
  bc.clearRect(0, 0, W, H);
  for (const p of dots) {
    p.t += .02; p.y -= p.v * (p.k == '♥' ? 1.3 : .5);
    if (p.y < -20) { p.y = H + 20; p.x = rnd(0, W); }
    bc.globalAlpha = .35 + .45 * Math.sin(p.t) ** 2;
    bc.fillStyle = p.k == '♥' ? '#ff6fae' : '#ffe3f0';
    if (p.k == '•') { bc.beginPath(); bc.arc(p.x, p.y, p.r, 0, 6.3); bc.fill(); }
    else { bc.font = p.r * (p.k == '♥' ? 9 : 7) + 'px serif'; bc.fillText(p.k, p.x, p.y); }
  }
  requestAnimationFrame(drawBg);
}

/* ---------- Effects: confetti, fireworks, heart rain ---------- */
let parts = [], running = false;
const COLORS = ['#ff4f9a', '#ff9cc6', '#ffd1e6', '#fff3e8', '#ffd27a', '#c9a7ff'];
function add(p) { parts.push(p); if (!running) { running = true; requestAnimationFrame(fxLoop); } }
function confetti(n = 150) {
  for (let i = 0; i < n; i++) {
    const left = i % 2;
    add({ k: 'c', x: left ? 0 : W, y: H, vx: rnd(3, 11) * (left ? 1 : -1), vy: -rnd(10, 20), w: rnd(6, 11), h: rnd(4, 7), a: rnd(0, 6.3), va: rnd(-.3, .3), c: pick(COLORS), life: rnd(160, 260) });
  }
}
function firework(x = rnd(W * .15, W * .85), y = rnd(H * .15, H * .5)) {
  const c = pick(COLORS), n = reduce ? 20 : 60;
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.283, s = rnd(2, 6.5) * (i % 2 ? 1 : .6);
    add({ k: 's', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, c, life: rnd(60, 95) });
  }
}
function heartRain(n = 8, g = '♥') {
  for (let i = 0; i < n; i++) add({ k: 'h', x: rnd(0, W), y: -30, vx: rnd(-.4, .4), vy: rnd(1.2, 3), s: rnd(14, 34), c: pick(['#ff4f9a', '#ff7eb6', '#ffd1e6']), g, life: 900 });
}
const celebrate = () => { confetti(); [0, 350, 800, 1300, 1900].forEach(t => setTimeout(firework, t)); };
function fxLoop() {
  fc.clearRect(0, 0, W, H);
  for (const p of parts) {
    p.life--; p.x += p.vx; p.y += p.vy;
    fc.globalAlpha = Math.max(0, Math.min(1, p.life / 30)); fc.fillStyle = fc.strokeStyle = p.c;
    if (p.k == 'c') {
      p.vx *= .985; p.vy = p.vy * .985 + .22; p.a += p.va;
      fc.save(); fc.translate(p.x, p.y); fc.rotate(p.a); fc.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.cos(p.a * 3)); fc.restore();
    } else if (p.k == 's') {
      p.vy += .05; p.vx *= .985; p.vy *= .985; fc.lineWidth = 2;
      fc.beginPath(); fc.moveTo(p.x - p.vx * 3, p.y - p.vy * 3); fc.lineTo(p.x, p.y); fc.stroke();
    } else { p.x += Math.sin(p.life / 20) * .5; fc.font = p.s + 'px serif'; fc.fillText(p.g || '♥', p.x, p.y); }
  }
  fc.globalAlpha = 1;
  parts = parts.filter(p => p.life > 0 && p.y < H + 60);
  parts.length ? requestAnimationFrame(fxLoop) : (running = false, fc.clearRect(0, 0, W, H));
}
let lastT = 0;   // sparkle trail that follows the finger or mouse
addEventListener('pointermove', e => {
  if (reduce || performance.now() - lastT < 45) return; lastT = performance.now();
  add({ k: 's', x: e.clientX, y: e.clientY, vx: rnd(-1, 1), vy: rnd(-1, 1), c: '#ffd1e6', life: 28 });
});

/* ---------- Music: built-in music-box "Happy Birthday" (no file needed) ---------- */
let ac, master, on = false, tm, audio, wasOn = false;
const SONG = '392:.75,392:.25,440:1,392:1,523:1,494:2,392:.75,392:.25,440:1,392:1,587:1,523:2,392:.75,392:.25,784:1,659:1,523:1,494:1,440:2,698:.75,698:.25,659:1,523:1,587:1,523:2'.split(',').map(s => s.split(':').map(Number));
function note(f, t, d) {
  const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d + 1.2); g.connect(master);
  [[f, 'sine', 1], [f * 2, 'triangle', .35], [f * 3.01, 'sine', .12]].forEach(([fr, ty, v]) => {
    const o = ac.createOscillator(), h = ac.createGain(); o.type = ty; o.frequency.value = fr; h.gain.value = v; o.connect(h); h.connect(g); o.start(t); o.stop(t + d + 1.3);
  });
}
function playSong() {
  let t = ac.currentTime + .2; for (const [f, b] of SONG) { note(f, t, b * .62); t += b * .62; }
  tm = setTimeout(playSong, (t - ac.currentTime + 3) * 1000);
}
function setMusic(v) {
  on = v; $('#music').classList.toggle('on', v);
  if (CONFIG.music) { audio = audio || Object.assign(new Audio(CONFIG.music), { loop: true, volume: .5 }); v ? audio.play().catch(() => {}) : audio.pause(); return; }
  clearTimeout(tm);
  if (v) {
    ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = .6;
    const dl = ac.createDelay(), fb = ac.createGain(); dl.delayTime.value = .38; fb.gain.value = .35;
    master.connect(ac.destination); master.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(ac.destination); playSong();
  } else if (ac) { ac.close(); ac = null; }
}
$('#music').onclick = () => { wasOn = false; setMusic(!on); };
function syncMusic() {   // music pauses while a video plays, then comes back
  const playing = $$('video').some(v => !v.paused && !v.ended);
  if (playing && on) { wasOn = true; setMusic(false); } else if (!playing && wasOn) { wasOn = false; setMusic(true); }
}

/* ---------- Cinema: build the three scenes with custom controls ---------- */
const fmt = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';
CONFIG.videos.forEach((v, i) => {
  const sc = document.createElement('article'); sc.className = 'scene reveal';
  sc.innerHTML = `<div class="frame"><video playsinline preload="metadata" src="${v.src}"></video><button class="big" aria-label="Play">▶</button><div class="missing"><b class="script">Your video ${i + 1} goes here ❤</b><span>Put your MP4 at <code>${v.src}</code></span></div></div>
  <div class="ctl"><button class="pp" aria-label="Play or pause">▶</button><input class="bar" type="range" min="0" max="1000" value="0" aria-label="Seek"><span class="time">0:00 / 0:00</span><button class="mu" aria-label="Mute">🔊</button><button class="fs" aria-label="Fullscreen">⛶</button></div>
  <h3 class="script">${v.title}</h3><p class="cap">${v.cap}</p>`;
  $('#scenes').append(sc);
  const vid = $('video', sc), pp = $('.pp', sc), bar = $('.bar', sc), time = $('.time', sc), frame = $('.frame', sc);
  const toggle = () => vid.paused ? vid.play().catch(() => {}) : vid.pause();
  pp.onclick = $('.big', sc).onclick = vid.onclick = toggle;
  vid.onplay = () => { $$('video').forEach(o => o !== vid && o.pause()); sc.classList.add('playing'); pp.textContent = '❚❚'; syncMusic(); };
  vid.onpause = vid.onended = () => { sc.classList.remove('playing'); pp.textContent = '▶'; syncMusic(); };
  vid.ontimeupdate = vid.onloadedmetadata = () => { bar.value = vid.currentTime / (vid.duration || 1) * 1000; time.textContent = fmt(vid.currentTime) + ' / ' + fmt(vid.duration); };
  bar.oninput = () => vid.currentTime = bar.value / 1000 * (vid.duration || 0);
  $('.mu', sc).onclick = e => { vid.muted = !vid.muted; e.target.textContent = vid.muted ? '🔇' : '🔊'; };
  $('.fs', sc).onclick = () => document.fullscreenElement ? document.exitFullscreen() : frame.requestFullscreen ? frame.requestFullscreen() : vid.webkitEnterFullscreen && vid.webkitEnterFullscreen();
  vid.addEventListener('error', () => sc.classList.add('nofile'));
});

/* ---------- Story flow ---------- */

$('#begin').onclick = () => {
  $('#flash').classList.add('go'); setMusic(true);
  setTimeout(() => { document.body.classList.remove('locked'); $('#reveal').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }, 700);
  setTimeout(() => firework(W / 2, H * .35), 1100);
};
$('#wish').onclick = e => {
  e.target.disabled = true; e.target.textContent = 'Wish made ✨'; $('#cake').classList.add('out');
  $('#wishmsg').textContent = 'Whatever you wished for, I’ll spend my life helping it come true.'; $('#wishmsg').classList.add('in');
  $('#reveal .next').classList.add('show'); celebrate();
};
$('#cake').onclick = () => $('#wish').disabled || $('#wish').click();

const env = $('#env');
function openEnv() {
  if (env.classList.contains('open')) return; env.classList.add('open'); $('#hint').style.opacity = 0; heartRain(14);
  setTimeout(() => { env.classList.add('gone'); $('#paper').classList.add('show'); typeInk(); }, 1300);
}
env.onclick = openEnv; env.onkeydown = e => (e.key == 'Enter' || e.key == ' ') && (e.preventDefault(), openEnv());
function typeInk() {
  const el = $('#ink'), ch = [...CONFIG.letter], end = () => { el.classList.remove('typing'); $('#letter .next').classList.add('show'); };
  if (reduce) { el.textContent = CONFIG.letter; return end(); }
  const base = Math.min(55, 22000 / ch.length); let i = 0; el.classList.add('typing');
  (function s() { el.textContent = ch.slice(0, ++i).join(''); i < ch.length ? setTimeout(s, ch[i - 1] == '\n' ? base * 6 : '.,'.includes(ch[i - 1]) ? base * 5 : base) : end(); })();
}

const revealIO = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: .2 });
$$('.reveal').forEach((el, i) => { el.style.setProperty('--d', (i % 3) * .15 + 's'); revealIO.observe(el); });

/* Finale: fireworks and a rain of hearts, once, when she gets there */
new IntersectionObserver((es, o) => es.forEach(e => {
  if (!e.isIntersecting) return; o.disconnect(); celebrate();
  let n = 0; const t = setInterval(() => { heartRain(6); if (++n > 8) clearInterval(t); }, 700);
}), { threshold: .25 }).observe($('#finale'));
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); setTimeout(() => { $('#bouquet').classList.add('bloom'); heartRain(12, '🌹'); }, 600); } }), { threshold: .5 }).observe($('#bouquet'));
$('#replay').onclick = () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });

resize(); addEventListener('resize', resize); drawBg();
