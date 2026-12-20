/* מגמת עלייה — מעבדת מעגלים: ready circuits to play with, and a grid board to build your own.
   The circuit is solved exactly (nodal analysis), so every reading is what a real ideal circuit would give. */
{
const f = U.f;
const COLS = 6, ROWS = 4, S = 64, X0 = 34, Y0 = 34;
const nid = (i, j) => j * COLS + i;
const eKey = (a, b) => a < b ? a + '-' + b : b + '-' + a;
const NAMES = { wire: 'חוט', bat: 'סוללה', res: 'נגד', bulb: 'נורה', sw: 'מפסק', amm: 'מד זרם', volt: 'מד מתח', rheo: 'נגד משתנה', fuse: 'נתיך' };
const DEF = { bat: { e: 12, r: 1, dir: 1 }, res: { R: 6 }, bulb: { R: 12 }, sw: { on: true }, amm: {}, volt: {}, rheo: { R: 10 }, fuse: { max: 3, blown: false }, wire: {} };

/* ---------- solving: node voltages with Gaussian elimination ---------- */
function solve(edges) {
  const n = COLS * ROWS, G = [...Array(n)].map(() => new Float64Array(n)), I = new Float64Array(n);
  const addG = (a, b, g) => { G[a][a] += g; G[b][b] += g; G[a][b] -= g; G[b][a] -= g; };
  for (let k = 0; k < n; k++) G[k][k] += 1e-9;
  G[0][0] += 1;
  const R = e => ({ wire: 1e-6, res: e.R, bulb: e.R, rheo: Math.max(e.R, .01), amm: 1e-6, volt: 1e9, sw: e.on ? 1e-6 : null, fuse: e.blown ? null : 1e-6 })[e.t];
  edges.forEach(e => { if (e.t === 'bat') { const r = Math.max(e.r, .01), g = 1 / r, a = e.dir > 0 ? e.a : e.b, b = e.dir > 0 ? e.b : e.a; addG(a, b, g); I[b] += e.e / r; I[a] -= e.e / r; } else { const r = R(e); if (r != null) addG(e.a, e.b, 1 / r); } });
  for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(G[r][c]) > Math.abs(G[p][c])) p = r; [G[c], G[p]] = [G[p], G[c]]; [I[c], I[p]] = [I[p], I[c]]; const d = G[c][c]; if (Math.abs(d) < 1e-15) continue; for (let r = c + 1; r < n; r++) { const m = G[r][c] / d; if (!m) continue; for (let k = c; k < n; k++) G[r][k] -= m * G[c][k]; I[r] -= m * I[c]; } }
  const v = new Float64Array(n); for (let c = n - 1; c >= 0; c--) { let s = I[c]; for (let k = c + 1; k < n; k++) s -= G[c][k] * v[k]; v[c] = Math.abs(G[c][c]) < 1e-15 ? 0 : s / G[c][c]; }
  edges.forEach(e => { if (e.t === 'bat') { const r = Math.max(e.r, .01), a = e.dir > 0 ? e.a : e.b, b = e.dir > 0 ? e.b : e.a; e.I = (e.e - (v[b] - v[a])) / r; e.dI = e.dir > 0 ? e.I : -e.I; e.V = v[b] - v[a]; } else { const r = R(e); e.V = v[e.a] - v[e.b]; e.dI = r == null ? 0 : e.V / r; e.I = Math.abs(e.dI); } });
  return v;
}

/* ---------- presets ---------- */
const H = (i, j) => [nid(i, j), nid(i + 1, j)], Vv = (i, j) => [nid(i, j), nid(i, j + 1)];
const P = (t, ab, o = {}) => Object.assign({ t, a: ab[0], b: ab[1] }, JSON.parse(JSON.stringify(DEF[t])), o);
const loop = (i0, j0, i1, j1, skip) => { const out = []; for (let i = i0; i < i1; i++) { if (!skip.has('h' + i + ',' + j0)) out.push(P('wire', H(i, j0))); if (!skip.has('h' + i + ',' + j1)) out.push(P('wire', H(i, j1))); } for (let j = j0; j < j1; j++) { if (!skip.has('v' + i0 + ',' + j)) out.push(P('wire', Vv(i0, j))); if (!skip.has('v' + i1 + ',' + j)) out.push(P('wire', Vv(i1, j))); } return out; };
const PRESETS = [
  { n: 'נורה אחת', d: 'הכי פשוט: סוללה, מפסק ונורה. סגרו ופתחו את המפסק.', mk: () => [P('bat', Vv(0, 1), { e: 6 }), P('sw', H(2, 0)), P('bulb', Vv(4, 1)), P('amm', H(2, 3)), ...loop(0, 0, 4, 3, new Set(['v0,1', 'h2,0', 'v4,1', 'h2,3']))] },
  { n: 'בטור', d: 'שתי נורות בטור: אותו זרם בשתיהן, והמתח מתחלק. מד המתח מודד את הנורה הימנית.', mk: () => [P('bat', Vv(0, 1)), P('bulb', H(1, 0), { R: 6 }), P('bulb', H(3, 0), { R: 6 }), P('amm', H(2, 3)), P('wire', Vv(3, 0)), P('volt', H(3, 1)), ...loop(0, 0, 4, 3, new Set(['v0,1', 'h1,0', 'h3,0', 'h2,3']))] },
  { n: 'במקביל', d: 'שתי נורות במקביל: אותו מתח על שתיהן, והזרמים מתחברים.', mk: () => [P('bat', Vv(0, 1)), P('wire', Vv(0, 0)), P('wire', Vv(0, 2)), P('wire', H(0, 0)), P('wire', H(1, 0)), P('wire', H(2, 0)), P('wire', H(3, 0)), P('wire', H(0, 3)), P('amm', H(1, 3)), P('wire', H(2, 3)), P('wire', H(3, 3)), P('wire', Vv(2, 0)), P('bulb', Vv(2, 1), { R: 12 }), P('wire', Vv(2, 2)), P('wire', Vv(4, 0)), P('bulb', Vv(4, 1), { R: 6 }), P('wire', Vv(4, 2))] },
  { n: 'משולב', d: 'שני נגדים במקביל ועוד אחד בטור. איפה הזרם הכי גדול?', mk: () => [P('bat', Vv(0, 1)), P('wire', Vv(0, 0)), P('wire', Vv(0, 2)), P('res', H(0, 0), { R: 4 }), P('wire', H(1, 0)), P('wire', Vv(2, 0)), P('wire', Vv(2, 2)), P('res', Vv(2, 1), { R: 6 }), P('wire', H(2, 0)), P('wire', H(3, 0)), P('wire', Vv(4, 0)), P('res', Vv(4, 1), { R: 12 }), P('wire', Vv(4, 2)), P('wire', H(0, 3)), P('wire', H(1, 3)), P('amm', H(2, 3)), P('wire', H(3, 3))] },
  { n: 'מדידות', d: 'מד זרם מחובר בטור, ומד מתח במקביל לנגד המשתנה. הגדילו את ההתנגדות הפנימית וראו את מתח ההדקים יורד.', mk: () => [P('bat', Vv(0, 1), { e: 9, r: 2 }), P('amm', H(0, 0)), P('rheo', H(2, 0), { R: 8 }), P('wire', Vv(2, 0)), P('wire', Vv(3, 0)), P('volt', H(2, 1)), ...loop(0, 0, 4, 3, new Set(['v0,1', 'h0,0', 'h2,0']))] },
  { n: 'נתיך', d: 'נתיך מגן על המעגל: אם הזרם גדול מדי, הוא נשרף ופותח את המעגל. הקטינו את הנגד המשתנה.', mk: () => [P('bat', Vv(0, 1), { e: 12, r: .5 }), P('wire', Vv(0, 0)), P('wire', Vv(0, 2)), P('fuse', H(0, 0), { max: 3 }), P('wire', H(1, 0)), P('wire', H(2, 0)), P('wire', H(3, 0)), P('wire', Vv(4, 0)), P('rheo', Vv(4, 1), { R: 8 }), P('wire', Vv(4, 2)), P('wire', H(0, 3)), P('wire', H(1, 3)), P('amm', H(2, 3)), P('wire', H(3, 3))] }
];

/* ---------- drawing ---------- */
const pos = id => [X0 + (id % COLS) * S, Y0 + Math.floor(id / COLS) * S];
function sym(e, sel) {
  const [x1, y1] = pos(e.a), [x2, y2] = pos(e.b), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, vert = x1 === x2, rot = vert ? 90 : 0, hl = sel ? ' class="lsel"' : '', ink = 'var(--ink)';
  const lead = (L) => `<line x1="${-S / 2}" y1="0" x2="${-L}" y2="0" stroke="${ink}" stroke-width="2.6"/><line x1="${L}" y1="0" x2="${S / 2}" y2="0" stroke="${ink}" stroke-width="2.6"/>`;
  let g = '', lab = '';
  const glow = e.t === 'bulb' ? Math.min(1, (e.I || 0) ** 2 * e.R / 25) : 0;
  switch (e.t) {
    case 'wire': g = `<line x1="${-S / 2}" y1="0" x2="${S / 2}" y2="0" stroke="${ink}" stroke-width="2.6"/>`; break;
    case 'res': case 'rheo': g = lead(17) + `<rect x="-17" y="-8" width="34" height="16" rx="2" fill="var(--card)" stroke="${ink}" stroke-width="2.4"/>` + (e.t === 'rheo' ? `<path d="M-14 12L14 -12" stroke="#d9772b" stroke-width="2.4"/><path d="M14 -12l-7 1 4 5z" fill="#d9772b"/>` : ''); lab = `${f(e.R)}Ω`; break;
    case 'bulb': g = lead(12) + `<circle r="${14 + 10 * glow}" fill="#f5c518" opacity="${glow ? .2 + .55 * glow : 0}"/><circle r="12" fill="var(--card)" stroke="${ink}" stroke-width="2.4"/><path d="M-8 -8L8 8M8 -8L-8 8" stroke="${ink}" stroke-width="2"/>`; lab = `${f(e.R)}Ω`; break;
    case 'bat': { const s = e.dir; g = `<line x1="${-S / 2}" y1="0" x2="-5" y2="0" stroke="${ink}" stroke-width="2.6"/><line x1="5" y1="0" x2="${S / 2}" y2="0" stroke="${ink}" stroke-width="2.6"/><line x1="${-5 * s}" y1="-15" x2="${-5 * s}" y2="15" stroke="${ink}" stroke-width="2.4"/><line x1="${5 * s}" y1="-8" x2="${5 * s}" y2="8" stroke="${ink}" stroke-width="5"/><text x="${-5 * s}" y="-22" class="fl" text-anchor="middle" dominant-baseline="central" font-size="14" transform="rotate(${-rot} ${-5 * s} -22)">+</text>`; lab = `${f(e.e)}V`; if (e.r) lab += ` r=${f(e.r)}`; break; }
    case 'sw': g = lead(14) + `<circle cx="-14" r="3" fill="${ink}"/><circle cx="14" r="3" fill="${ink}"/>` + (e.on ? `<line x1="-14" y1="0" x2="14" y2="0" stroke="${ink}" stroke-width="2.6"/>` : `<line x1="-14" y1="0" x2="10" y2="-14" stroke="${ink}" stroke-width="2.6"/>`); lab = e.on ? 'סגור' : 'פתוח'; break;
    case 'amm': case 'volt': g = lead(13) + `<circle r="13" fill="var(--card)" stroke="${e.t === 'amm' ? '#2f6fb3' : '#8a4aa6'}" stroke-width="2.6"/><text class="fl" text-anchor="middle" dominant-baseline="central" font-size="14" transform="rotate(${-rot})" fill="${e.t === 'amm' ? '#2f6fb3' : '#8a4aa6'}">${e.t === 'amm' ? 'A' : 'V'}</text>`; lab = e.t === 'amm' ? `${f(Math.abs(e.dI || 0), 2)}A` : `${f(Math.abs(e.V || 0), 2)}V`; break;
    case 'fuse': g = lead(15) + `<rect x="-15" y="-6" width="30" height="12" rx="6" fill="var(--card)" stroke="${ink}" stroke-width="2.2"/>` + (e.blown ? `<path d="M-6 -4L-1 3M6 -4L1 3" stroke="#c2532f" stroke-width="2.4"/>` : `<line x1="-12" y1="0" x2="12" y2="0" stroke="${ink}" stroke-width="1.4"/>`); lab = e.blown ? 'נשרף!' : `${f(e.max)}A`; break;
  }
  const flow = (e.t !== 'volt' && Math.abs(e.dI || 0) > 1e-4 && U.motion()) ? `<line x1="${-S / 2}" y1="0" x2="${S / 2}" y2="0" class="lflow" style="animation-duration:${Math.max(.25, Math.min(4, 1.2 / Math.abs(e.dI)))}s;${(e.dI > 0) === true ? '' : 'animation-direction:reverse;'}"/>` : '';
  const lx = vert ? (e.t === 'bat' ? 30 : 22) : 0, ly = vert ? 5 : -18, anchor = vert ? 'start' : 'middle';
  return `<g transform="translate(${mx} ${my}) rotate(${rot})"${hl}>${g}${flow}</g>${lab ? `<text x="${mx + lx}" y="${my + ly}" class="fl llab" text-anchor="${anchor}" font-size="12.5">${lab}</text>` : ''}`;
}

/* ---------- the widget ---------- */
U.W.lab = (el, opt = {}) => {
  let edges = PRESETS[opt.preset || 0].mk(), tool = 'pick', sel = null, mode = opt.build ? 'build' : 'ready', fuseOn = true, short = false, presetI = opt.preset || 0;
  el.innerHTML = `<div class="lab"><div class="lab-top"><div class="seg" role="group" aria-label="מצב"><button data-mode="ready">מעגלים מוכנים</button><button data-mode="build">בונים לבד</button></div><div class="lab-pre" role="group" aria-label="מעגלים מוכנים"></div><div class="lab-tools" role="group" aria-label="רכיבים"></div></div>
    <div class="lab-main"><div class="lab-board"></div><aside class="lab-side"><div class="lab-desc"></div><div class="lab-prop"></div><div class="lab-bat"></div><p class="lab-warn" role="status" hidden></p></aside></div></div>`;
  const $l = s => el.querySelector(s);
  const TOOLS = ['pick', 'wire', 'bat', 'res', 'bulb', 'sw', 'amm', 'volt', 'rheo', 'fuse', 'del'], TN = Object.assign({ pick: 'בחירה', del: 'מחיקה' }, NAMES);
  function draw() {
    edges.forEach(e => { if (e.t === 'fuse' && !fuseOn) e.blown = false; });
    solve(edges);
    let again = false; edges.forEach(e => { if (e.t === 'fuse' && fuseOn && !e.blown && e.I > e.max) { e.blown = true; again = true; } }); if (again) solve(edges);
    const bats = edges.filter(e => e.t === 'bat'); short = bats.some(b => Math.abs(b.I) > 30);
    let s = `<svg viewBox="0 0 ${X0 * 2 + S * (COLS - 1)} ${Y0 * 2 + S * (ROWS - 1)}" class="plot lab-svg" role="img" aria-label="לוח המעגל" style="direction:ltr">`;
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) s += `<circle cx="${X0 + i * S}" cy="${Y0 + j * S}" r="2.6" fill="var(--line)"/>`;
    edges.forEach(e => { s += sym(e, sel === e); });
    if (mode === 'build') { for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) { if (i < COLS - 1) s += `<line class="lhit" data-a="${nid(i, j)}" data-b="${nid(i + 1, j)}" x1="${X0 + i * S + 6}" y1="${Y0 + j * S}" x2="${X0 + (i + 1) * S - 6}" y2="${Y0 + j * S}"/>`; if (j < ROWS - 1) s += `<line class="lhit" data-a="${nid(i, j)}" data-b="${nid(i, j + 1)}" x1="${X0 + i * S}" y1="${Y0 + j * S + 6}" x2="${X0 + i * S}" y2="${Y0 + (j + 1) * S - 6}"/>`; } }
    else edges.forEach(e => { if (e.t !== 'wire') { const [x1, y1] = pos(e.a), [x2, y2] = pos(e.b); s += `<line class="lhit" data-a="${e.a}" data-b="${e.b}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; } });
    $l('.lab-board').innerHTML = s + '</svg>';
    /* side panel */
    $l('.lab-desc').innerHTML = mode === 'ready' ? `<b>${PRESETS[presetI].n}</b><p>${PRESETS[presetI].d}</p><p class="lab-tip">לוחצים על רכיב כדי לשנות אותו.</p>` : '<b>בונים לבד</b><p>בוחרים רכיב למעלה ולוחצים על קו בין שתי נקודות בלוח. עם "בחירה" לוחצים על רכיב כדי לשנות אותו.</p>';
    const bat = sel && sel.t === 'bat' ? sel : bats[0];
    $l('.lab-bat').innerHTML = bat ? U.M(`<div class="lab-card"><b>הסוללה</b><span>כא״מ $\\varepsilon=${f(bat.e)}\\,\\text{V}$</span><span>זרם $I=${f(Math.abs(bat.I), 2)}\\,\\text{A}$</span><span>מתח הדקים $V=\\varepsilon-Ir=${f(Math.abs(bat.V), 2)}\\,\\text{V}$</span><span>הספק שהסוללה נותנת $P=\\varepsilon I=${f(Math.abs(bat.e * bat.I), 2)}\\,\\text{W}$</span><span>מתבזבז בתוכה $I^2r=${f(bat.I * bat.I * bat.r, 2)}\\,\\text{W}$</span><span>בכל דקה: $${f(Math.abs(bat.e * bat.I) * 60, 1)}\\,\\text{J}$</span></div>`) : '<p>אין סוללה במעגל.</p>';
    drawProp();
    const w = $l('.lab-warn'), blown = edges.some(e => e.t === 'fuse' && e.blown);
    w.hidden = !(short || blown); w.innerHTML = short ? '⚠ <b>קצר!</b> הזרם ענק כי כמעט אין התנגדות במעגל. בסוללה אמיתית זה מסוכן.' : blown ? '🔥 הנתיך נשרף, והמעגל נפתח. לחצו עליו כדי להחליף אותו.' : '';
    $l('.lab-tools').hidden = mode !== 'build'; $l('.lab-pre').hidden = mode !== 'ready';
    el.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
    el.querySelectorAll('[data-tool]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tool === tool));
    el.querySelectorAll('[data-pre]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.pre === presetI));
  }
  const sl = (k, label, min, max, step, v, unit) => `<label class="lab-sl"><span>${label}: <b>${f(v)}${unit}</b></span><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
  function drawProp() {
    const P2 = $l('.lab-prop'); if (!sel) { P2.innerHTML = ''; return; }
    const e = sel; let h = `<div class="lab-card"><b>${NAMES[e.t]}</b>`;
    if (e.t === 'bat') h += sl('e', 'כא״מ', 1, 24, .5, e.e, ' V') + sl('r', 'התנגדות פנימית r', 0, 5, .1, e.r, ' Ω') + `<button class="btn soft lab-b" data-act="flip">להפוך כיוון</button>`;
    if (e.t === 'res' || e.t === 'bulb' || e.t === 'rheo') h += sl('R', 'התנגדות', e.t === 'rheo' ? 0 : 1, e.t === 'rheo' ? 30 : 60, e.t === 'rheo' ? .5 : 1, e.R, ' Ω') + U.M(`<span>זרם: $${f(e.I, 2)}\\,\\text{A}$ · מתח: $${f(Math.abs(e.V), 2)}\\,\\text{V}$ · הספק: $${f(e.I * e.I * e.R, 2)}\\,\\text{W}$</span>`);
    if (e.t === 'sw') h += `<button class="btn lab-b" data-act="toggle">${e.on ? 'לפתוח את המפסק' : 'לסגור את המפסק'}</button>`;
    if (e.t === 'fuse') h += sl('max', 'נשרף מעל', .5, 10, .5, e.max, ' A') + (e.blown ? `<button class="btn lab-b" data-act="fix">להחליף נתיך</button>` : '') + `<label class="lab-chk"><input type="checkbox" data-act="fuseon" ${fuseOn ? 'checked' : ''}> הנתיך פעיל</label>`;
    if (e.t === 'amm') h += U.M(`<span>מד זרם אידיאלי (התנגדות $0$). מחברים <b>בטור</b>. מראה: $${f(Math.abs(e.dI), 2)}\\,\\text{A}$</span>`);
    if (e.t === 'volt') h += U.M(`<span>מד מתח אידיאלי (התנגדות אינסופית). מחברים <b>במקביל</b>. מראה: $${f(Math.abs(e.V), 2)}\\,\\text{V}$</span>`);
    if (mode === 'build') h += `<button class="btn soft lab-b" data-act="del">למחוק</button>`;
    P2.innerHTML = h + '</div>';
  }
  $l('.lab-pre').innerHTML = PRESETS.map((p, i) => `<button class="chip lab-chip" data-pre="${i}">${p.n}</button>`).join('');
  $l('.lab-tools').innerHTML = TOOLS.map(t => `<button class="chip lab-chip" data-tool="${t}">${TN[t]}</button>`).join('') + `<button class="chip lab-chip" data-act="clear">לנקות הכול</button>`;
  el.addEventListener('click', ev => {
    const b = ev.target.closest('button,[data-a],input[type=checkbox]'); if (!b || !el.contains(b)) return;
    if (b.dataset.mode) { mode = b.dataset.mode; sel = null; tool = 'pick'; if (mode === 'ready') edges = PRESETS[presetI].mk(); draw(); return; }
    if (b.dataset.pre) { presetI = +b.dataset.pre; edges = PRESETS[presetI].mk(); sel = edges.find(e => e.t === 'bat') || null; draw(); return; }
    if (b.dataset.tool) { tool = b.dataset.tool; draw(); return; }
    if (b.dataset.act) { const a = b.dataset.act; if (a === 'clear') { edges = []; sel = null; } if (a === 'flip' && sel) sel.dir *= -1; if (a === 'toggle' && sel) sel.on = !sel.on; if (a === 'fix' && sel) sel.blown = false; if (a === 'fuseon') { fuseOn = b.checked; } if (a === 'del' && sel) { edges = edges.filter(e => e !== sel); sel = null; } draw(); return; }
    if (b.dataset.a) { const A = +b.dataset.a, B = +b.dataset.b, k = eKey(A, B), cur = edges.find(e => eKey(e.a, e.b) === k);
      if (mode === 'ready' || tool === 'pick') { sel = cur && cur.t !== 'wire' ? cur : null; if (cur && cur.t === 'sw') cur.on = !cur.on; if (cur && cur.t === 'fuse' && cur.blown) cur.blown = false; draw(); return; }
      if (tool === 'del') { edges = edges.filter(e => e !== cur); if (sel === cur) sel = null; draw(); return; }
      if (cur && cur.t === tool) { if (tool === 'bat') cur.dir *= -1; else if (tool === 'sw') cur.on = !cur.on; sel = cur.t === 'wire' ? null : cur; draw(); return; }
      if (cur) edges = edges.filter(e => e !== cur);
      const ne = Object.assign({ t: tool, a: A, b: B }, JSON.parse(JSON.stringify(DEF[tool]))); edges.push(ne); sel = tool === 'wire' ? null : ne; draw(); }
  });
  el.addEventListener('input', ev => { const i = ev.target; if (!i.dataset.k || !sel) return; sel[i.dataset.k] = +i.value; const sp = i.closest('label').querySelector('b'); if (sp) sp.textContent = f(+i.value) + (i.dataset.k === 'e' ? ' V' : i.dataset.k === 'max' ? ' A' : ' Ω'); const keep = i.dataset.k; draw(); const ni = $l(`.lab-prop input[data-k="${keep}"]`); ni && ni.focus(); });
  sel = edges.find(e => e.t === 'bat') || null;
  draw();
};
U.lab = { solve, PRESETS };
}
