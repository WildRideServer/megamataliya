/* מגמת עלייה — shared helpers, plots and interactive simulations */
var U = {};
{
const G = 10;
U.G = G;
U.f = (x, d = 2) => { if (!isFinite(x)) return '—'; let s = String(+(+x).toFixed(d)); return s === '-0' ? '0' : s; };
U.tex = t => { try { return '<span class="m">' + katex.renderToString(t, { throwOnError: false, strict: 'ignore', trust: c => c.command === '\\htmlData' }) + '</span>'; } catch (e) { return '<span class="m">' + t + '</span>'; } };
U.M = html => { html = String(html); if (html[0] === '§') { const [, eq, op, say] = html.split('§'); return `<span class="es"><span class="ee">${U.tex(eq)}</span>${op ? `<span class="eo">${U.tex(op)}</span>` : ''}</span>${say ? `<span class="esay">${U.M(say)}</span>` : ''}`; } return html.replace(/\$([^$]+)\$/g, (m, t) => U.tex(t)); };
U.K = (k, t) => `\\htmlData{k=${k}}{${t}}`;
U.hk = (k, h) => `<span data-k="${k}">${h}</span>`;
U.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
U.rad = d => d * Math.PI / 180;
U.motion = () => !(matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('nomo'));

function nice(span) { const p = 10 ** Math.floor(Math.log10(span / 5 || 1)); const r = span / 5 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
U.nice = nice;

/* small line plot. o: {w,h,x0,x1,y0,y1,xl,yl,curves:[{pts,c,dash,w,fill}],marks:[{x,y,c}],vlines} */
U.plot = o => {
  const w = o.w || 340, h = o.h || 210, L = 44, R = 14, T = 14, B = 34;
  let { x0 = 0, x1, y0, y1 } = o;
  if (y1 - y0 < 1e-9) { y1 += 1; y0 -= 1; }
  const sx = x => L + (x - x0) / (x1 - x0) * (w - L - R), sy = y => h - B - (y - y0) / (y1 - y0) * (h - T - B);
  let s = `<svg viewBox="0 0 ${w} ${h}" class="plot" direction="ltr" role="img" aria-label="${U.esc(o.aria || 'גרף')}">`;
  const xs = nice(x1 - x0), ys = nice(y1 - y0);
  for (let x = Math.ceil(x0 / xs) * xs; x <= x1 + 1e-9; x += xs) s += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${T}" y2="${h - B}" stroke="var(--grid)"/><text x="${sx(x)}" y="${h - B + 15}" text-anchor="middle" class="tk">${U.f(x)}</text>`;
  for (let y = Math.ceil(y0 / ys) * ys; y <= y1 + 1e-9; y += ys) s += `<line x1="${L}" x2="${w - R}" y1="${sy(y)}" y2="${sy(y)}" stroke="var(--grid)"/><text x="${L - 6}" y="${sy(y) + 4}" text-anchor="end" class="tk">${U.f(y)}</text>`;
  const zy = y0 <= 0 && y1 >= 0 ? sy(0) : h - B;
  s += `<line x1="${L}" x2="${w - R}" y1="${zy}" y2="${zy}" stroke="var(--mute)" stroke-width="1.4"/><line x1="${L}" x2="${L}" y1="${T}" y2="${h - B}" stroke="var(--mute)" stroke-width="1.4"/>`;
  (o.curves || []).forEach(c => {
    const d = c.pts.map((p, i) => (i ? 'L' : 'M') + sx(p[0]).toFixed(1) + ' ' + sy(p[1]).toFixed(1)).join('');
    if (c.fill) s += `<path ${c.k ? `data-k="${c.k}"` : ''} d="${d}L${sx(c.pts[c.pts.length - 1][0])} ${zy}L${sx(c.pts[0][0])} ${zy}Z" fill="${c.fill}" opacity=".22"/>`;
    s += `<path ${c.k ? `data-k="${c.k}"` : ''} d="${d}" fill="none" stroke="${c.c || 'var(--brand2)'}" stroke-width="${c.w || 2.6}" stroke-linejoin="round" stroke-linecap="round" ${c.dash ? 'stroke-dasharray="6 5"' : ''}/>`;
  });
  (o.labels || []).forEach(l => s += `<text ${l.k ? `data-k="${l.k}"` : ''} x="${sx(l.x) + (l.dx || 0)}" y="${sy(l.y) + (l.dy || 0)}" class="fl" text-anchor="${l.a || 'middle'}" fill="${l.c || 'var(--ink)'}">${l.t}</text>`);
  (o.marks || []).forEach(m => s += `<circle ${m.k ? `data-k="${m.k}"` : ''} cx="${sx(m.x)}" cy="${sy(m.y)}" r="6" fill="${m.c || 'var(--acc)'}" stroke="var(--card)" stroke-width="2"/>`);
  s += `<text x="${w - R}" y="${h - 4}" text-anchor="end" class="al">${o.xl || ''}</text><text x="${L + 4}" y="${T + 2}" class="al" dominant-baseline="hanging">${o.yl || ''}</text></svg>`;
  return s;
};
U.sample = (fn, a, b, n = 80) => { const r = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; r.push([x, fn(x)]); } return r; };

/* arrow in svg coords */
U.arrow = (x1, y1, x2, y2, c, lab, lx = 0, ly = 0, sw = 3.2) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
  if (L < 3) return '';
  const ux = dx / L, uy = dy / L, hs = Math.min(13, L * .5);
  const bx = x2 - ux * hs, by = y2 - uy * hs;
  let s = `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/><path d="M${x2} ${y2}L${bx - uy * hs * .5} ${by + ux * hs * .5}L${bx + uy * hs * .5} ${by - ux * hs * .5}Z" fill="${c}"/>`;
  if (lab) s += `<text x="${x2 + lx}" y="${y2 + ly}" class="fl" fill="${c}" text-anchor="middle">${lab}</text>`;
  return s;
};

U.slider = (id, label, min, max, step, val, unit) => `<div class="sl"><label for="${id}">${label}</label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" dir="ltr"><output for="${id}" id="${id}o" dir="ltr">${val} ${unit || ''}</output></div>`;
function bindSliders(el, ids, units, cb) {
  ids.forEach((id, i) => { const s = el.querySelector('#' + id), o = el.querySelector('#' + id + 'o'); s.addEventListener('input', () => { o.textContent = s.value + ' ' + (units[i] || ''); cb(); }); });
  return () => Object.fromEntries(ids.map(id => [id.split('_').pop(), +el.querySelector('#' + id).value]));
}
U.ro = (k, v) => `<div class="ro"><span>${k}</span><b dir="ltr">${v}</b></div>`;
let uid = 0;
const anims = new Set();
U.stopAll = () => { anims.forEach(a => cancelAnimationFrame(a)); anims.clear(); };
function loop(fn, dur, done) {
  if (!U.motion()) { fn(1); done && done(); return; }
  const t0 = performance.now(); let id;
  const st = now => { const p = Math.min(1, (now - t0) / dur); fn(p); if (p < 1) { id = requestAnimationFrame(st); anims.add(id); } else done && done(); anims.delete(id); };
  id = requestAnimationFrame(st); anims.add(id);
}
U.loop = loop;

const grid = (w, h, id) => `<defs><pattern id="g${id}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="var(--grid)" stroke-width="1"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#g${id})"/>`;

/* ---------- projectile (hero, horizontal, angled) ---------- */
U.W = {};
U.W.proj = (el, opt = {}) => {
  const k = 'p' + (++uid), mode = opt.mode || 'proj';
  const sl = mode === 'horiz'
    ? U.slider(k + '_v', 'מהירות התחלתית', 2, 30, 1, 12, 'm/s') + U.slider(k + '_h', 'גובה הצוק', 5, 80, 1, 30, 'm')
    : U.slider(k + '_v', 'מהירות התחלתית', 5, 35, 1, opt.v || 20, 'm/s') + U.slider(k + '_a', 'זווית שיגור', 5, 85, 1, opt.a || 50, '°') + (opt.hero ? '' : U.slider(k + '_h', 'גובה השיגור', 0, 40, 1, 0, 'm'));
  el.innerHTML = `<div class="sim ${opt.hero ? 'hero-sim' : ''}"><div class="stage"><svg viewBox="0 0 640 340" id="${k}" direction="ltr" role="img" aria-label="הדמיית זריקה: מסלול הכדור"></svg>${opt.hero ? '<p class="hint-drag">גררו על הלוח כדי לכוון</p>' : ''}</div>
  <div class="ctl">${sl}<div class="row"><button class="btn" id="${k}go">שיגור</button><label class="tg"><input type="checkbox" id="${k}cp" class="sw" ${opt.hero ? '' : 'checked'}> רכיבי מהירות</label></div><div class="ros" id="${k}r"></div></div></div>`;
  const svg = el.querySelector('#' + k), rd = el.querySelector('#' + k + 'r');
  const ids = mode === 'horiz' ? [k + '_v', k + '_h'] : opt.hero ? [k + '_v', k + '_a'] : [k + '_v', k + '_a', k + '_h'];
  const get = bindSliders(el, ids, mode === 'horiz' ? ['m/s', 'm'] : ['m/s', '°', 'm'], () => { tNow = -1; draw(); });
  let tNow = -1;
  const P = () => { const p = get(); const a = mode === 'horiz' ? 0 : p.a, h = p.h || 0; const vx = p.v * Math.cos(U.rad(a)), vy = p.v * Math.sin(U.rad(a)); const T = (vy + Math.sqrt(vy * vy + 2 * G * h)) / G; return { v: p.v, a, h, vx, vy, T, R: vx * T, H: h + vy * vy / (2 * G) }; };
  function draw() {
    const p = P(), W = 640, Hh = 340, pad = 40;
    const wx = Math.max(p.R * 1.12, 20), wy = Math.max(p.H * 1.18, 10);
    const sc = Math.min((W - 2 * pad) / wx, (Hh - 2 * pad) / wy);
    const X = x => pad + x * sc, Y = y => Hh - pad - y * sc;
    let s = grid(W, Hh, k);
    s += `<rect x="0" y="${Y(0)}" width="${W}" height="${Hh - Y(0)}" fill="var(--paper)"/><line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--mute)" stroke-width="2"/>`;
    if (p.h > 0) s += `<rect x="0" y="${Y(p.h)}" width="${X(0)}" height="${Y(0) - Y(p.h)}" fill="var(--brand)" opacity=".85"/><text x="${X(0) - 8}" y="${(Y(p.h) + Y(0)) / 2}" text-anchor="end" class="fl" fill="#fff">${U.f(p.h, 0)} m</text>`;
    const path = U.sample(t => [X(p.vx * t), Y(p.h + p.vy * t - G * t * t / 2)], 0, p.T, 60).map(q => q[1]);
    s += `<path d="${path.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('')}" fill="none" stroke="var(--mute)" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/>`;
    s += `<line x1="${X(p.R)}" x2="${X(p.R)}" y1="${Y(0) - 6}" y2="${Y(0) + 6}" stroke="var(--acc2)" stroke-width="3"/><text x="${X(p.R)}" y="${Y(0) + 22}" text-anchor="middle" class="fl" fill="var(--acc2)">${U.f(p.R, 1)} m</text>`;
    // launcher
    s += `<g transform="translate(${X(0)} ${Y(p.h)}) rotate(${-p.a})"><rect x="-4" y="-7" width="34" height="14" rx="5" fill="var(--ink)"/></g><circle cx="${X(0)}" cy="${Y(p.h)}" r="11" fill="var(--acc)" stroke="var(--ink)" stroke-width="2"/>`;
    if (tNow >= 0) {
      const dt = p.T / Math.max(6, Math.min(14, Math.round(p.T / .25)));
      for (let t = 0; t <= tNow + 1e-6; t += dt) s += `<circle cx="${X(p.vx * t)}" cy="${Y(p.h + p.vy * t - G * t * t / 2)}" r="4.5" fill="var(--brand2)" opacity=".55"/>`;
      const bx = X(p.vx * tNow), by = Y(p.h + p.vy * tNow - G * tNow * tNow / 2), vyt = p.vy - G * tNow, q = 2.6;
      if (el.querySelector('#' + k + 'cp').checked) {
        s += U.arrow(bx, by, bx + p.vx * q, by, '#2f6fb3', 'vx', 12, 4) + U.arrow(bx, by, bx, by - vyt * q, '#c2532f', 'vy', 16, vyt > 0 ? -2 : 12) + U.arrow(bx, by, bx + p.vx * q, by - vyt * q, 'var(--ink)', 'v', 10, -6, 2.4);
      }
      s += `<circle cx="${bx}" cy="${by}" r="9" fill="var(--acc)" stroke="var(--ink)" stroke-width="2"/>`;
    }
    svg.innerHTML = s;
    const vI = Math.sqrt(p.vx ** 2 + (p.vy - G * p.T) ** 2);
    rd.innerHTML = U.ro('זמן מעוף', U.f(p.T) + ' s') + U.ro('טווח', U.f(p.R, 1) + ' m') + U.ro('גובה מרבי', U.f(p.H, 1) + ' m') + U.ro('מהירות בפגיעה', U.f(vI, 1) + ' m/s');
  }
  const go = () => { const p = P(); loop(pr => { tNow = pr * p.T; draw(); }, Math.max(1100, Math.min(3200, p.T * 700))); };
  el.querySelector('#' + k + 'go').onclick = go;
  el.querySelector('#' + k + 'cp').onchange = draw;
  if (opt.hero) {
    let drag = false;
    const aim = e => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 640 - 40, y = 300 - (e.clientY - r.top) / r.height * 340;
      const a = Math.max(5, Math.min(85, Math.round(Math.atan2(y, x) * 180 / Math.PI))), v = Math.max(5, Math.min(35, Math.round(Math.hypot(x, y) / 14)));
      const sa = el.querySelector('#' + k + '_a'), sv = el.querySelector('#' + k + '_v');
      sa.value = a; sv.value = v; sa.dispatchEvent(new Event('input')); sv.dispatchEvent(new Event('input'));
    };
    svg.style.touchAction = 'none'; svg.style.cursor = 'crosshair';
    svg.addEventListener('pointerdown', e => { drag = true; svg.setPointerCapture(e.pointerId); aim(e); });
    svg.addEventListener('pointermove', e => drag && aim(e));
    svg.addEventListener('pointerup', () => { if (drag) { drag = false; go(); } });
  }
  draw();
  if (opt.auto) setTimeout(go, 500);
};

/* ---------- straight-line motion ---------- */
U.W.kin = el => {
  const k = 'k' + (++uid), T = 8;
  el.innerHTML = `<div class="sim"><div class="stage"><svg viewBox="0 0 640 120" id="${k}" direction="ltr" role="img" aria-label="מכונית נעה על כביש ישר"></svg><div class="two"><div id="${k}x"></div><div id="${k}vv"></div></div></div>
  <div class="ctl">${U.slider(k + '_v', 'מהירות התחלתית', -10, 20, 1, 4, 'm/s')}${U.slider(k + '_a', 'תאוצה', -4, 4, .5, 1.5, 'm/s²')}<div class="row"><button class="btn" id="${k}go">הפעלה</button></div><div class="ros" id="${k}r"></div><p class="note">השטח הצבוע מתחת לגרף המהירות שווה להעתק.</p></div></div>`;
  let t = T;
  const get = bindSliders(el, [k + '_v', k + '_a'], ['m/s', 'm/s²'], () => { t = T; draw(); });
  function draw() {
    const { v, a } = get(), x = s => v * s + a * s * s / 2, xs = U.sample(x, 0, T, 60).map(p => p[1]);
    let lo = Math.min(0, ...xs), hi = Math.max(1, ...xs); const pad = (hi - lo) * .08 + 1; lo -= pad; hi += pad;
    const X = q => 30 + (q - lo) / (hi - lo) * 580;
    let s = `<rect width="640" height="120" fill="var(--paper)"/><rect y="78" width="640" height="26" fill="var(--ink)" opacity=".85"/><line x1="0" x2="640" y1="91" y2="91" stroke="#fff" stroke-width="2" stroke-dasharray="16 14" opacity=".7"/>`;
    const st = nice(hi - lo); for (let q = Math.ceil(lo / st) * st; q <= hi; q += st) s += `<line x1="${X(q)}" x2="${X(q)}" y1="104" y2="112" stroke="var(--mute)"/><text x="${X(q)}" y="119" class="tk" text-anchor="middle">${U.f(q)}</text>`;
    const cx = X(x(t)), dir = (v + a * t) < 0 ? -1 : 1;
    s += `<g transform="translate(${cx} 0) scale(${-dir} 1)"><path d="M-30 74 L-30 58 Q-28 50 -18 50 L-6 50 L4 38 L18 38 Q26 38 30 50 L32 58 L32 74 Z" fill="var(--acc)" stroke="var(--ink)" stroke-width="2"/><path d="M-2 50 L6 42 L16 42 L22 50Z" fill="var(--card)"/><circle cx="-18" cy="76" r="8" fill="var(--ink)"/><circle cx="20" cy="76" r="8" fill="var(--ink)"/></g>`;
    el.querySelector('#' + k).innerHTML = s;
    el.querySelector('#' + k + 'x').innerHTML = U.plot({ x1: T, y0: Math.min(0, ...xs), y1: Math.max(1, ...xs), xl: 't (s)', yl: 'x (m)', aria: 'גרף מקום זמן', curves: [{ pts: U.sample(x, 0, T) }], marks: [{ x: t, y: x(t) }] });
    const vs = [v, v + a * T];
    el.querySelector('#' + k + 'vv').innerHTML = U.plot({ x1: T, y0: Math.min(0, ...vs), y1: Math.max(1, ...vs), xl: 't (s)', yl: 'v (m/s)', aria: 'גרף מהירות זמן', curves: [{ pts: U.sample(s2 => v + a * s2, 0, t, 30), c: '#2f6fb3', fill: '#2f6fb3', w: 0.01 }, { pts: U.sample(s2 => v + a * s2, 0, T, 2), c: '#2f6fb3' }], marks: [{ x: t, y: v + a * t }] });
    el.querySelector('#' + k + 'r').innerHTML = U.ro('זמן', U.f(t, 1) + ' s') + U.ro('מקום', U.f(x(t), 1) + ' m') + U.ro('מהירות', U.f(v + a * t, 1) + ' m/s');
  }
  el.querySelector('#' + k + 'go').onclick = () => loop(p => { t = p * T; draw(); }, 3200);
  draw();
};

/* ---------- vertical throw / free fall ---------- */
U.W.fall = el => {
  const k = 'f' + (++uid);
  el.innerHTML = `<div class="sim"><div class="stage"><div class="two"><svg viewBox="0 0 300 340" id="${k}" direction="ltr" role="img" aria-label="כדור נזרק אנכית מגג בניין"></svg><div><div id="${k}y"></div><div id="${k}vv"></div></div></div></div>
  <div class="ctl">${U.slider(k + '_h', 'גובה הבניין', 0, 60, 1, 25, 'm')}${U.slider(k + '_v', 'מהירות התחלתית (למעלה +)', -15, 25, 1, 10, 'm/s')}<div class="row"><button class="btn" id="${k}go">זריקה</button></div><div class="ros" id="${k}r"></div><p class="note">${U.M('כיוון חיובי: למעלה. התאוצה תמיד $a=-g=-10\\,\\text{m/s}^2$, גם בנקודה העליונה.')}</p></div></div>`;
  let t = -1;
  const get = bindSliders(el, [k + '_h', k + '_v'], ['m', 'm/s'], () => { t = -1; draw(); });
  function draw() {
    const { h, v } = get(); const T = (v + Math.sqrt(v * v + 2 * G * h)) / G || 0.001, top = h + (v > 0 ? v * v / 2 / G : 0);
    const sc = 280 / Math.max(top * 1.1, 10), Y = y => 320 - y * sc, yAt = s => h + v * s - G * s * s / 2;
    let s = grid(300, 340, k) + `<rect x="0" y="320" width="300" height="20" fill="var(--paper)"/><line x1="0" x2="300" y1="320" y2="320" stroke="var(--mute)" stroke-width="2"/>`;
    if (h > 0) s += `<rect x="40" y="${Y(h)}" width="90" height="${h * sc}" fill="var(--brand)"/>` + [...Array(Math.max(0, Math.floor(h * sc / 26)))].map((_, i) => `<rect x="54" y="${Y(h) + 10 + i * 26}" width="18" height="12" fill="#fff" opacity=".25"/><rect x="98" y="${Y(h) + 10 + i * 26}" width="18" height="12" fill="#fff" opacity=".25"/>`).join('');
    s += `<line x1="160" x2="160" y1="${Y(top)}" y2="320" stroke="var(--mute)" stroke-dasharray="4 5"/><text x="168" y="${Y(top) + 4}" class="tk">${U.f(top, 1)} m</text>`;
    const tt = t < 0 ? 0 : t, by = Y(yAt(tt));
    if (t >= 0) { const vt = v - G * tt; s += U.arrow(160, by, 160, by - vt * 3, '#c2532f', 'v', 16, 0); }
    s += `<circle cx="160" cy="${by}" r="10" fill="var(--acc)" stroke="var(--ink)" stroke-width="2"/>`;
    el.querySelector('#' + k).innerHTML = s;
    el.querySelector('#' + k + 'y').innerHTML = U.plot({ h: 165, x1: T, y0: 0, y1: top * 1.05 + .1, xl: 't (s)', yl: 'y (m)', aria: 'גרף גובה זמן', curves: [{ pts: U.sample(yAt, 0, T) }], marks: [{ x: tt, y: yAt(tt) }] });
    el.querySelector('#' + k + 'vv').innerHTML = U.plot({ h: 165, x1: T, y0: Math.min(0, v - G * T), y1: Math.max(1, v), xl: 't (s)', yl: 'v (m/s)', aria: 'גרף מהירות זמן', curves: [{ pts: [[0, v], [T, v - G * T]], c: '#c2532f' }], marks: [{ x: tt, y: v - G * tt, c: '#c2532f' }] });
    el.querySelector('#' + k + 'r').innerHTML = U.ro('גובה מרבי', U.f(top, 1) + ' m') + U.ro('זמן עד הקרקע', U.f(T) + ' s') + U.ro('מהירות בפגיעה', U.f(Math.abs(v - G * T), 1) + ' m/s');
  }
  el.querySelector('#' + k + 'go').onclick = () => { const { h, v } = get(); const T = (v + Math.sqrt(v * v + 2 * G * h)) / G; loop(p => { t = p * T; draw(); }, Math.max(1200, Math.min(3500, T * 650))); };
  draw();
};

/* ---------- Newton's second law ---------- */
U.W.newton = el => {
  const k = 'n' + (++uid);
  el.innerHTML = `<div class="sim"><div class="stage"><svg viewBox="0 0 640 280" id="${k}" direction="ltr" role="img" aria-label="גוש על משטח חלק ושני כוחות אופקיים"></svg></div>
  <div class="ctl">${U.slider(k + '_m', 'מסה', 1, 10, 1, 4, 'kg')}${U.slider(k + '_a', 'כוח ימינה', 0, 40, 1, 20, 'N')}${U.slider(k + '_b', 'כוח שמאלה', 0, 40, 1, 8, 'N')}<div class="row"><button class="btn" id="${k}go">שחרור הגוש</button></div><div class="ros" id="${k}r"></div><p class="note">משטח חלק (בלי חיכוך). החץ הכתום הוא הכוח השקול.</p></div></div>`;
  let x = 0;
  const get = bindSliders(el, [k + '_m', k + '_a', k + '_b'], ['kg', 'N', 'N'], () => { x = 0; draw(); });
  function draw() {
    const { m, a: F1, b: F2 } = get(), Fn = F1 - F2, acc = Fn / m, bw = 60 + m * 5, cx = 320 + x, top = 160 - bw * .8;
    let s = `<rect y="160" width="640" height="120" fill="var(--paper)"/><line x1="0" x2="640" y1="160" y2="160" stroke="var(--mute)" stroke-width="2"/>`;
    s += `<rect x="${cx - bw / 2}" y="${top}" width="${bw}" height="${bw * .8}" rx="6" fill="var(--brand2)" stroke="var(--ink)" stroke-width="2"/><text x="${cx}" y="${top + bw * .4 + 6}" text-anchor="middle" class="fl" fill="var(--bg)">${m} kg</text>`;
    const my = top + bw * .4;
    s += U.arrow(cx + bw / 2, my, cx + bw / 2 + F1 * 3.4, my, '#2f6fb3', F1 ? 'F₁=' + F1 + 'N' : '', 0, -10);
    s += U.arrow(cx - bw / 2, my, cx - bw / 2 - F2 * 3.4, my, '#c2532f', F2 ? 'F₂=' + F2 + 'N' : '', 0, -10);
    s += U.arrow(cx, top - 4, cx, top - 4 - 46, 'var(--mute)', 'N', 14, 4, 2.4) + U.arrow(cx, 160, cx, 160 + 46, 'var(--mute)', 'mg', 22, 0, 2.4);
    s += U.arrow(cx, 252, cx + Fn * 3.4, 252, 'var(--acc)', Math.abs(Fn) > 0 ? 'ΣF=' + Fn + 'N' : '', 0, -12, 5);
    if (!Fn) s += `<text x="${cx}" y="258" text-anchor="middle" class="fl" fill="var(--acc2)">ΣF = 0</text>`;
    el.querySelector('#' + k).innerHTML = s;
    el.querySelector('#' + k + 'r').innerHTML = U.ro('כוח שקול', U.f(Fn) + ' N') + U.ro('תאוצה', U.f(acc) + ' m/s²') + U.ro('מהירות אחרי 3 s', U.f(acc * 3, 1) + ' m/s');
  }
  el.querySelector('#' + k + 'go').onclick = () => { const { m, a, b } = get(), acc = (a - b) / m; loop(p => { const t = p * 2; x = Math.max(-260, Math.min(260, acc * t * t / 2 * 14)); draw(); }, 2000, () => setTimeout(() => { x = 0; draw(); }, 900)); };
  draw();
};

/* ---------- friction ---------- */
U.W.fric = el => {
  const k = 'r' + (++uid);
  el.innerHTML = `<div class="sim"><div class="stage"><div class="two"><svg viewBox="0 0 340 230" id="${k}" direction="ltr" role="img" aria-label="גוש על רצפה עם כוח דחיפה וחיכוך"></svg><div id="${k}g"></div></div></div>
  <div class="ctl">${U.slider(k + '_m', 'מסה', 1, 10, 1, 5, 'kg')}${U.slider(k + '_F', 'כוח דחיפה', 0, 60, 1, 15, 'N')}${U.slider(k + '_s', 'מקדם חיכוך סטטי', .1, .8, .05, .4, '')}${U.slider(k + '_k', 'מקדם חיכוך קינטי', .05, .8, .05, .25, '')}<div class="ros" id="${k}r"></div><p class="note" id="${k}st"></p></div></div>`;
  const get = bindSliders(el, [k + '_m', k + '_F', k + '_s', k + '_k'], ['kg', 'N', '', ''], draw);
  function draw() {
    let { m, F, s: ms, k: mk } = get(); if (mk > ms) mk = ms;
    const N = m * G, fmax = ms * N, moving = F > fmax + 1e-9, f = moving ? mk * N : F, a = moving ? (F - f) / m : 0;
    let s = `<defs><pattern id="h${k}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="var(--mute)" stroke-width="2"/></pattern></defs><rect y="150" width="340" height="80" fill="var(--paper)"/><rect y="150" width="340" height="12" fill="url(#h${k})" opacity=".5"/><line x1="0" x2="340" y1="150" y2="150" stroke="var(--mute)" stroke-width="2"/>`;
    s += `<rect x="130" y="90" width="80" height="60" rx="5" fill="var(--brand2)" stroke="var(--ink)" stroke-width="2"/><text x="170" y="126" text-anchor="middle" class="fl" fill="var(--bg)">${m} kg</text>`;
    s += U.arrow(210, 120, 210 + F * 1.8, 120, '#2f6fb3', F ? 'F' : '', 6, -10) + U.arrow(130, 148, 130 - f * 1.8, 148, '#c2532f', f ? 'f' : '', -4, -8);
    s += U.arrow(170, 88, 170, 50, 'var(--mute)', 'N', 14, 6, 2.4) + U.arrow(170, 150, 170, 196, 'var(--mute)', 'mg', 22, 0, 2.4);
    el.querySelector('#' + k).innerHTML = s;
    const Fm = 60, pts = [[0, 0], [fmax, fmax], [fmax, mk * N], [Fm, mk * N]];
    el.querySelector('#' + k + 'g').innerHTML = U.plot({ x1: Fm, y0: 0, y1: Math.max(fmax, 10) * 1.1, xl: 'F (N)', yl: 'f (N)', aria: 'גרף כוח חיכוך כתלות בכוח הדחיפה', curves: [{ pts, c: '#c2532f' }], marks: [{ x: F, y: f, c: '#c2532f' }] });
    el.querySelector('#' + k + 'r').innerHTML = U.ro('נורמל', U.f(N) + ' N') + U.ro('חיכוך סטטי מרבי', U.f(fmax) + ' N') + U.ro('כוח החיכוך', U.f(f) + ' N') + U.ro('תאוצה', U.f(a) + ' m/s²');
    el.querySelector('#' + k + 'st').innerHTML = U.M(moving ? `<b>הגוש מחליק.</b> הדחיפה גדולה מהחיכוך הסטטי המרבי, אז פועל חיכוך קינטי $f=\\mu_k N=${U.f(f)}\\,\\text{N}$.` : `<b>הגוש במנוחה.</b> החיכוך הסטטי "מתאים את עצמו" ושווה לדחיפה: $f=F=${U.f(F)}\\,\\text{N}$. הוא יכול לגדול עד ${U.f(fmax)} N.`);
  }
  draw();
};

/* ---------- inclined plane ---------- */
U.W.incl = el => {
  const k = 'i' + (++uid);
  el.innerHTML = `<div class="sim"><div class="stage"><svg viewBox="0 0 640 330" id="${k}" direction="ltr" role="img" aria-label="גוש על מישור משופע ופירוק כוח הכובד"></svg></div>
  <div class="ctl">${U.slider(k + '_t', 'זווית השיפוע', 5, 60, 1, 30, '°')}${U.slider(k + '_u', 'מקדם חיכוך', 0, .8, .05, .2, '')}${U.slider(k + '_m', 'מסה', 1, 10, 1, 4, 'kg')}<div class="ros" id="${k}r"></div><p class="note" id="${k}st"></p></div></div>`;
  const get = bindSliders(el, [k + '_t', k + '_u', k + '_m'], ['°', '', 'kg'], draw);
  function draw() {
    const { t, u, m } = get(), th = U.rad(t), c = Math.cos(th), sn = Math.sin(th);
    const W = m * G, par = W * sn, per = W * c, fmax = u * per, slides = par > fmax + 1e-9, a = slides ? G * (sn - u * c) : 0, f = slides ? fmax : par;
    const x0 = 560, y0 = 300, L = 500, tx = x0 - L * c, ty = y0 - L * sn;
    let s = `<path d="M${x0} ${y0} L${tx} ${ty} L${tx} ${y0} Z" fill="var(--paper)" stroke="var(--mute)" stroke-width="2"/><path d="M${x0 - 60} ${y0} A60 60 0 0 0 ${x0 - 60 * c} ${y0 - 60 * sn}" fill="none" stroke="var(--acc2)" stroke-width="2"/><text x="${x0 - 78}" y="${y0 - 10}" class="fl" fill="var(--acc2)" text-anchor="end">${t}°</text>`;
    const bx = x0 - L * .55 * c, by = y0 - L * .55 * sn, bs = 56;
    s += `<g transform="translate(${bx} ${by}) rotate(${t})"><rect x="${-bs / 2}" y="${-bs}" width="${bs}" height="${bs}" rx="5" fill="var(--brand2)" stroke="var(--ink)" stroke-width="2"/></g>`;
    const cx = bx + sn * bs / 2, cy = by - c * bs / 2, q = Math.min(2.2, 110 / W);
    s += U.arrow(cx, cy, cx, cy + W * q, 'var(--ink)', 'mg', 0, 18);
    s += U.arrow(cx, cy, cx + c * par * q, cy + sn * par * q, '#c2532f', 'mg sinθ', 34, 16, 2.6);
    s += U.arrow(cx, cy, cx - sn * per * q, cy + c * per * q, '#7a5aa6', 'mg cosθ', -44, 10, 2.6);
    s += U.arrow(cx, cy, cx + sn * per * q, cy - c * per * q, '#2f6fb3', 'N', 12, -6, 2.6);
    if (f > 0.01) s += U.arrow(bx - c * bs / 2, by - sn * bs / 2, bx - c * (bs / 2 + f * q), by - sn * (bs / 2 + f * q), '#d08a1f', 'f', -4, 18, 2.6);
    el.querySelector('#' + k).innerHTML = s;
    el.querySelector('#' + k + 'r').innerHTML = U.ro('רכיב במורד', U.f(par, 1) + ' N') + U.ro('נורמל', U.f(per, 1) + ' N') + U.ro('חיכוך מרבי', U.f(fmax, 1) + ' N') + U.ro('תאוצה', U.f(a) + ' m/s²');
    el.querySelector('#' + k + 'st').innerHTML = U.M(slides ? `<b>הגוש מחליק במורד.</b> $a=g(\\sin\\theta-\\mu\\cos\\theta)=${U.f(a)}\\,\\text{m/s}^2$. שימו לב: המסה לא משפיעה על התאוצה.` : `<b>הגוש נשאר במקום.</b> $\\tan\\theta=${U.f(Math.tan(th))}\\le\\mu=${U.f(u)}$, אז החיכוך מספיק כדי להחזיק אותו.`);
  }
  draw();
};
}

/* ===================== math: cartesian plane + widgets ===================== */
{
const f = U.f;
/* o: {x0,x1,y0,y1,w,h,lines:[{m,b,c,dash}],segs:[{p:[[x,y],..],c,dash,w}],pts:[{x,y,c,t,dx,dy}],labels:[{x,y,t,c}],fills} */
U.cart = o => {
  const w = o.w || 340, h = o.h || 340, x0 = o.x0 ?? -6, x1 = o.x1 ?? 6, y0 = o.y0 ?? -6, y1 = o.y1 ?? 6, P = 18;
  const sx = x => P + (x - x0) / (x1 - x0) * (w - 2 * P), sy = y => h - P - (y - y0) / (y1 - y0) * (h - 2 * P);
  const st = Math.max(1, U.nice(Math.max(x1 - x0, y1 - y0)));
  let s = `<svg viewBox="0 0 ${w} ${h}" class="plot cart" direction="ltr" role="img" aria-label="${U.esc(o.aria || 'מערכת צירים')}">`;
  if (!o.bare) for (let x = Math.ceil(x0); x <= x1; x++) s += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${sy(y0)}" y2="${sy(y1)}" stroke="var(--grid)"/>`;
  if (!o.bare) for (let y = Math.ceil(y0); y <= y1; y++) s += `<line y1="${sy(y)}" y2="${sy(y)}" x1="${sx(x0)}" x2="${sx(x1)}" stroke="var(--grid)"/>`;
  if (y0 <= 0 && y1 >= 0) s += U.arrow(sx(x0), sy(0), sx(x1) + 6, sy(0), 'var(--mute)', '', 0, 0, 1.6) + `<text x="${sx(x1) - 2}" y="${sy(0) - 8}" class="al" text-anchor="end">x</text>`;
  if (x0 <= 0 && x1 >= 0) s += U.arrow(sx(0), sy(y0), sx(0), sy(y1) - 6, 'var(--mute)', '', 0, 0, 1.6) + `<text x="${sx(0) + 8}" y="${sy(y1) + 10}" class="al">y</text>`;
  if (!o.bare) for (let x = Math.ceil(x0 / st) * st; x <= x1; x += st) if (x) s += `<text x="${sx(x)}" y="${sy(0) + 14}" class="tk" text-anchor="middle">${x}</text>`;
  if (!o.bare) for (let y = Math.ceil(y0 / st) * st; y <= y1; y += st) if (y) s += `<text x="${sx(0) - 6}" y="${sy(y) + 4}" class="tk" text-anchor="end">${y}</text>`;
  s += `<defs><clipPath id="cp${o.id || 'c'}"><rect x="${sx(x0)}" y="${sy(y1)}" width="${sx(x1) - sx(x0)}" height="${sy(y0) - sy(y1)}"/></clipPath></defs><g clip-path="url(#cp${o.id || 'c'})">`;
  (o.segs || []).forEach(g => s += `<path ${g.k ? `data-k="${g.k}"` : ''} d="${g.p.map((p, i) => (i ? 'L' : 'M') + sx(p[0]).toFixed(1) + ' ' + sy(p[1]).toFixed(1)).join('')}" fill="${g.fill || 'none'}" ${g.fill ? 'fill-opacity=".18"' : ''} stroke="${g.c || 'var(--acc)'}" stroke-width="${g.w || 2.2}" ${g.dash ? 'stroke-dasharray="5 5"' : ''} stroke-linecap="round"/>`);
  (o.lines || []).forEach(l => { const a = [x0 - 1, l.m * (x0 - 1) + l.b], b = [x1 + 1, l.m * (x1 + 1) + l.b]; s += `<line ${l.k ? `data-k="${l.k}"` : ''} x1="${sx(a[0])}" y1="${sy(a[1])}" x2="${sx(b[0])}" y2="${sy(b[1])}" stroke="${l.c || 'var(--brand2)'}" stroke-width="3" ${l.dash ? 'stroke-dasharray="7 6"' : ''}/>`; });
  s += '</g>';
  (o.labels || []).forEach(l => s += `<text ${l.k ? `data-k="${l.k}"` : ''} x="${sx(l.x) + (l.dx || 0)}" y="${sy(l.y) + (l.dy || 0)}" class="fl" text-anchor="${l.a || 'middle'}" fill="${l.c || 'var(--ink)'}">${l.t}</text>`);
  (o.pts || []).forEach(p => s += `<g ${p.k ? `data-k="${p.k}"` : ''}><circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="6" fill="${p.c || 'var(--acc)'}" stroke="var(--card)" stroke-width="2"/>${p.t ? `<text x="${sx(p.x) + (p.dx ?? 10)}" y="${sy(p.y) + (p.dy ?? -10)}" class="fl" fill="${p.c || 'var(--ink)'}" text-anchor="${p.a || 'start'}">${p.t}</text>` : ''}</g>`);
  return s + '</svg>';
};
const P = (x, y) => '(' + f(x) + ', ' + f(y) + ')';
U.P = P;
const sl = (el, ids, units, cb) => { ids.forEach((id, i) => { const s = el.querySelector('#' + id), o = el.querySelector('#' + id + 'o'); s.addEventListener('input', () => { o.textContent = s.value + (units[i] ? ' ' + units[i] : ''); cb(); }); }); return () => Object.fromEntries(ids.map(id => [id.split('_').pop(), +el.querySelector('#' + id).value])); };
let n = 0;
const term = (c, v, first) => { if (!c) return ''; const sg = c < 0 ? '-' : first ? '' : '+'; const a = Math.abs(c); return sg + (v ? (a === 1 ? '' : f(a)) + v : f(a)); };
U.lin = (m, b, v = 'x') => { const s = term(m, v, true) + term(b, '', !m); return s || '0'; };

/* expression machine */
U.W.expr = el => {
  const k = 'e' + (++n), EX = [['3x+2', x => 3 * x + 2, x => `3\\cdot${x < 0 ? '(' + x + ')' : x}+2`], ['x^2-1', x => x * x - 1, x => `(${x})^2-1`], ['2(x-3)', x => 2 * (x - 3), x => `2\\cdot((${x})-3)`], ['-x+4', x => -x + 4, x => `-(${x})+4`]];
  el.innerHTML = `<div class="sim"><div class="stage"><div class="exm" id="${k}"></div></div><div class="ctl"><div class="row seg2" id="${k}b">${EX.map((e, i) => `<button type="button" class="btn soft sm" data-i="${i}" aria-pressed="${!i}">${U.tex(e[0])}</button>`).join('')}</div>${U.slider(k + '_x', 'הערך של x', -5, 5, 1, 2, '')}<p class="note">בוחרים ביטוי ומזיזים את x. שימו לב איך אותו ביטוי נותן תוצאה אחרת לכל ערך.</p></div></div>`;
  let cur = 0; const get = sl(el, [k + '_x'], [''], draw);
  el.querySelectorAll('#' + k + 'b button').forEach(b => b.onclick = () => { cur = +b.dataset.i; el.querySelectorAll('#' + k + 'b button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  function draw() {
    const { x } = get(), e = EX[cur], vals = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(t => [t, e[1](t)]);
    const lo = Math.min(...vals.map(v => v[1])), hi = Math.max(...vals.map(v => v[1]));
    el.querySelector('#' + k).innerHTML = `<div class="exs">${U.tex(e[0].replace(/x/g, '\\textcolor{#ef8a3a}{x}'))}<span class="arr">←</span><span>x = <b dir="ltr">${x}</b></span></div><div class="exs big">${U.tex(e[2](x) + '=' + e[1](x))}</div>` +
      U.plot({ w: 420, h: 190, x0: -5, x1: 5, y0: Math.min(0, lo), y1: Math.max(1, hi), xl: 'x', yl: 'ערך הביטוי', aria: 'ערך הביטוי לכל x', curves: [{ pts: vals, c: 'var(--mute)', w: 1.4, dash: 1 }], marks: vals.map(v => ({ x: v[0], y: v[1], c: v[0] === x ? 'var(--acc)' : 'var(--line)' })) });
  }
  draw();
};

/* balance equation solver */
U.W.eq = el => {
  const k = 'q' + (++n);
  el.innerHTML = `<div class="sim"><div class="stage"><svg viewBox="0 0 640 260" id="${k}" direction="ltr" role="img" aria-label="מאזניים של משוואה"></svg><div class="eqt" id="${k}t"></div></div><div class="ctl"><p class="note" style="margin:0">מה עושים לשני האגפים? כל פעולה מתבצעת על שני הצדדים, והמאזניים נשארים מאוזנים.</p><div class="row" id="${k}ops"></div><div class="fb" id="${k}fb"></div><div class="row"><button type="button" class="btn" id="${k}nw">משוואה חדשה</button></div></div></div>`;
  let L, R, hist;
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const fresh = () => { const a = ri(2, 4), x = ri(1, 5), c = ri(0, 2), b = ri(1, 6); L = { x: a + c, n: b }; R = { x: c, n: (a) * x + b }; hist = []; if (R.x === 0) delete R.x0; draw(); };
  const side = (o, cx) => { let s = '', i = 0; const items = [...Array(Math.max(0, o.x)).fill('x'), ...Array(Math.max(0, o.n)).fill('1')]; items.forEach(t => { const col = i % 6, row = Math.floor(i / 6); const x = cx - 75 + col * 26, y = 112 - row * 26; s += t === 'x' ? `<rect x="${x}" y="${y - 22}" width="24" height="24" rx="5" fill="var(--acc)" stroke="var(--ink)" stroke-width="1.5"/><text x="${x + 12}" y="${y - 5}" text-anchor="middle" class="fl">x</text>` : `<circle cx="${x + 12}" cy="${y - 10}" r="10" fill="var(--brand2)" stroke="var(--ink)" stroke-width="1.5"/>`; i++; }); return s; };
  function draw() {
    let s = `<path d="M320 120 L300 240 L340 240Z" fill="var(--mute)"/><rect x="250" y="236" width="140" height="10" rx="4" fill="var(--mute)"/><line x1="110" x2="530" y1="120" y2="120" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><path d="M60 125 Q160 150 260 125" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/><path d="M380 125 Q480 150 580 125" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>`;
    s += side(L, 160) + side(R, 480);
    el.querySelector('#' + k).innerHTML = s;
    const eq = U.lin(L.x, L.n) + '=' + U.lin(R.x, R.n);
    el.querySelector('#' + k + 't').innerHTML = U.tex(eq);
    const ops = [];
    if (L.n > 0 && R.n >= L.n) ops.push(['n', `להוריד ${L.n} מכל צד`]);
    if (R.x > 0 && L.x >= R.x) ops.push(['x', R.x === 1 ? 'להוריד x מכל צד' : `להוריד ${R.x}x מכל צד`]);
    if (!L.n && !R.x && L.x > 1 && R.n % L.x === 0) ops.push(['d', `לחלק את שני הצדדים ב־${L.x}`]);
    const done = L.x === 1 && !L.n && !R.x;
    el.querySelector('#' + k + 'ops').innerHTML = done ? '' : ops.map(([o, t]) => `<button type="button" class="btn soft" data-o="${o}">${t}</button>`).join('');
    el.querySelectorAll('#' + k + 'ops button').forEach(b => b.onclick = () => { const o = b.dataset.o; if (o === 'n') { R.n -= L.n; L.n = 0; } if (o === 'x') { L.x -= R.x; R.x = 0; } if (o === 'd') { R.n /= L.x; L.x = 1; } draw(); });
    const fb = el.querySelector('#' + k + 'fb'); fb.className = 'fb' + (done ? ' ok' : ''); fb.innerHTML = done ? `<b>פתרתם! ${U.tex('x=' + R.n)}</b><span>בדיקה: מציבים ${R.n} במשוואה המקורית ושני הצדדים יוצאים שווים.</span>` : '';
  }
  el.querySelector('#' + k + 'nw').onclick = fresh;
  fresh();
};

/* draggable point */
U.W.coord = el => {
  const k = 'c' + (++n); let p = { x: 3, y: 2 };
  el.innerHTML = `<div class="sim"><div class="stage"><div id="${k}" class="cartw"></div><p class="hint-drag">גררו את הנקודה</p></div><div class="ctl"><div class="ros" id="${k}r"></div><p class="note" id="${k}q"></p></div></div>`;
  const box = el.querySelector('#' + k);
  const Q = ({ x, y }) => !x && !y ? 'בראשית הצירים' : !x ? 'על ציר y (לא ברביע)' : !y ? 'על ציר x (לא ברביע)' : x > 0 ? (y > 0 ? 'ברביע הראשון' : 'ברביע הרביעי') : (y > 0 ? 'ברביע השני' : 'ברביע השלישי');
  function draw() {
    box.innerHTML = U.cart({ id: k, aria: 'נקודה שאפשר לגרור', segs: [{ p: [[p.x, 0], [p.x, p.y]], c: '#2f6fb3', dash: 1 }, { p: [[0, p.y], [p.x, p.y]], c: '#c2532f', dash: 1 }], pts: [{ x: p.x, y: p.y, t: P(p.x, p.y) }], labels: [{ x: p.x, y: 0, dy: p.y >= 0 ? 16 : -8, t: p.x, c: '#2f6fb3' }, { x: 0, y: p.y, dx: p.x >= 0 ? -12 : 12, dy: 4, t: p.y, c: '#c2532f' }] });
    el.querySelector('#' + k + 'r').innerHTML = U.ro('שיעור x', p.x) + U.ro('שיעור y', p.y) + U.ro('מרחק מהראשית', f(Math.hypot(p.x, p.y)));
    el.querySelector('#' + k + 'q').innerHTML = `הנקודה ${Q(p)}. קודם זזים ${p.x >= 0 ? 'ימינה' : 'שמאלה'} ${Math.abs(p.x)}, ואז ${p.y >= 0 ? 'למעלה' : 'למטה'} ${Math.abs(p.y)}.`;
  }
  let drag = false; box.style.touchAction = 'none';
  const mv = e => { const r = box.querySelector('svg').getBoundingClientRect(), x = Math.round(-6 + ((e.clientX - r.left) / r.width * 340 - 18) / 304 * 12), y = Math.round(6 - ((e.clientY - r.top) / r.height * 340 - 18) / 304 * 12); p = { x: Math.max(-6, Math.min(6, x)), y: Math.max(-6, Math.min(6, y)) }; draw(); };
  box.addEventListener('pointerdown', e => { drag = true; box.setPointerCapture(e.pointerId); mv(e); });
  box.addEventListener('pointermove', e => drag && mv(e)); box.addEventListener('pointerup', () => drag = false);
  box.tabIndex = 0; box.setAttribute('aria-label', 'נקודה: אפשר להזיז עם החצים');
  box.addEventListener('keydown', e => { const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); p = { x: Math.max(-6, Math.min(6, p.x + d[0])), y: Math.max(-6, Math.min(6, p.y + d[1])) }; draw(); });
  draw();
};

/* y = mx + b */
U.W.line = el => {
  const k = 'l' + (++n);
  el.innerHTML = `<div class="sim"><div class="stage"><div id="${k}" class="cartw"></div><div class="eqt" id="${k}t"></div></div><div class="ctl">${U.slider(k + '_m', 'שיפוע m', -4, 4, .5, 2, '')}${U.slider(k + '_b', 'חיתוך עם ציר y, b', -6, 6, 1, -1, '')}<div class="ros" id="${k}r"></div><p class="note" id="${k}q"></p></div></div>`;
  const get = sl(el, [k + '_m', k + '_b'], ['', ''], draw);
  function draw() {
    const { m, b } = get(), xi = m ? -b / m : null, pts = [{ x: 0, y: b, t: P(0, b), c: '#c2532f', dx: -10, a: 'end' }];
    if (m && Math.abs(xi) <= 6) pts.push({ x: xi, y: 0, t: P(xi, 0), c: '#2f6fb3', dy: 18 });
    const ok = t => [t, t + 1].every(x => Math.abs(m * x + b) <= 5.5), ts = [2, 3, -3, 1, -2, 4, -4].find(ok) ?? 1, ya = m * ts + b, yb = m * (ts + 1) + b;
    el.querySelector('#' + k).innerHTML = U.cart({ id: k, aria: 'גרף של ישר', lines: [{ m, b }], segs: m ? [{ p: [[ts, ya], [ts + 1, ya], [ts + 1, yb]], c: 'var(--acc)', dash: 1, w: 2.6 }] : [], pts, labels: m ? [{ x: ts + .5, y: ya, dy: m > 0 ? 18 : -8, t: '1', c: 'var(--acc2)' }, { x: ts + 1, y: (ya + yb) / 2, dx: 12, dy: 5, a: 'start', t: (m > 0 ? '+' : '') + f(m), c: 'var(--acc2)' }] : [] });
    el.querySelector('#' + k + 't').innerHTML = U.tex('y=' + U.lin(m, b));
    el.querySelector('#' + k + 'r').innerHTML = U.ro('שיפוע', f(m)) + U.ro('חיתוך עם ציר y', P(0, b)) + U.ro('חיתוך עם ציר x', m ? P(xi, 0) : b ? 'אין' : 'כל הציר');
    el.querySelector('#' + k + 'q').innerHTML = m > 0 ? `הפונקציה <b>עולה</b>: כל צעד ימינה, הישר עולה ${f(m)}.` : m < 0 ? `הפונקציה <b>יורדת</b>: כל צעד ימינה, הישר יורד ${f(-m)}.` : 'שיפוע 0: הישר <b>אופקי</b>, הפונקציה קבועה.';
  }
  draw();
};

/* two lines */
U.W.sys = el => {
  const k = 's' + (++n);
  el.innerHTML = `<div class="sim"><div class="stage"><div id="${k}" class="cartw"></div><div class="eqt" id="${k}t"></div></div><div class="ctl">${U.slider(k + '_m', 'שיפוע הישר הראשון', -3, 3, .5, 1, '')}${U.slider(k + '_b', 'חיתוך הישר הראשון', -5, 5, 1, 1, '')}${U.slider(k + '_n', 'שיפוע הישר השני', -3, 3, .5, -1, '')}${U.slider(k + '_c', 'חיתוך הישר השני', -5, 5, 1, 5, '')}<div class="fb" id="${k}r"></div></div></div>`;
  const get = sl(el, [k + '_m', k + '_b', k + '_n', k + '_c'], ['', '', '', ''], draw);
  function draw() {
    const { m, b, n: m2, c } = get(), par = m === m2, x = par ? 0 : (c - b) / (m - m2), y = m * x + b;
    el.querySelector('#' + k).innerHTML = U.cart({ id: k, aria: 'שני ישרים ונקודת החיתוך', lines: [{ m, b }, { m: m2, b: c, c: '#c2532f' }], pts: par ? [] : [{ x, y, t: P(x, y), c: 'var(--acc)' }] });
    el.querySelector('#' + k + 't').innerHTML = `<span style="color:var(--brand2)">${U.tex('y=' + U.lin(m, b))}</span> <span style="color:#c2532f">${U.tex('y=' + U.lin(m2, c))}</span>`;
    const r = el.querySelector('#' + k + 'r');
    r.className = 'fb ' + (par ? 'no' : 'ok');
    r.innerHTML = par ? (b === c ? '<b>זה אותו ישר!</b><span>אינסוף פתרונות: כל נקודה על הישר מתאימה לשתי המשוואות.</span>' : '<b>הישרים מקבילים.</b><span>אותו שיפוע, חיתוך שונה: הם לא נפגשים, ולמערכת אין פתרון.</span>') : `<b>פתרון אחד: ${U.tex('x=' + f(x) + ',\\;y=' + f(y))}</b><span>זו הנקודה היחידה שנמצאת על שני הישרים.</span>`;
  }
  draw();
};
}
