/* מגמת עלייה — derivative and polynomial investigation (5 units, grade 10) */
{
const f = U.f, K = U.K, Hk = U.hk;
const { ans, ri, pick, nz } = Q.H, E = Q.E;
const ine = (l, v, dir) => ({ l, u: '', v, dir });
let n = 0;

/* ---------- polynomial helpers: c[k] is the coefficient of x^k ---------- */
const clean = v => Math.abs(v) < 1e-9 ? 0 : +v.toFixed(9);
const fr = x => { x = clean(x); if (Number.isInteger(x)) return String(x); if (!Number.isInteger(x * 2) && Number.isInteger(+(x * 3).toFixed(9))) return `\\frac{${Math.round(x * 3)}}{3}`; if (!Number.isInteger(x * 2) && Number.isInteger(+(x * 4).toFixed(9)) && Math.abs(x) < 1) return `\\frac{${Math.round(x * 4)}}{4}`; return f(x, 4); };
const frc = fr;
const tp = (c, v = 'x') => {
  let s = '';
  for (let k = c.length - 1; k >= 0; k--) {
    const a = clean(c[k] || 0); if (!a) continue;
    const ab = Math.abs(a), co = ab === 1 && k ? '' : frc(ab), pw = k === 0 ? '' : k === 1 ? v : `${v}^{${k}}`;
    s += (a < 0 ? (s ? '-' : '-') : (s ? '+' : '')) + co + pw;
  }
  return s || '0';
};
const ev = (c, x) => c.reduce((s, a, k) => s + (a || 0) * x ** k, 0);
const der = c => c.slice(1).map((v, i) => clean(v * (i + 1)));
const fmtP = (x, y) => `(${f(clean(x), 3)},\\;${f(clean(y), 3)})`;
const sg = v => v < 0 ? `(${f(v, 3)})` : f(v, 3);
/* term-by-term derivative, each term keyed so hovering links it to its derivative */
const derSteps = c => { const parts = []; for (let k = c.length - 1; k >= 1; k--) { const a = clean(c[k] || 0); if (!a) continue; parts.push(`(${tp(Object.assign(Array(k + 1).fill(0), { [k]: a }))})'=${tp(Object.assign(Array(k).fill(0), { [k - 1]: a * k }))}`); } return parts.join(',\\quad '); };

/* sign table of f' around its zeros, in exam style */
const signTable = (d, xs) => {
  xs = [...new Set(xs.map(clean))].sort((a, b) => a - b);
  const cols = [], sgn = x => ev(d, x) > 1e-9 ? '+' : ev(d, x) < -1e-9 ? '-' : '0';
  const mids = [xs[0] - 1, ...xs.slice(1).map((x, i) => (x + xs[i]) / 2), xs[xs.length - 1] + 1];
  mids.forEach((m, i) => {
    const lo = i ? f(xs[i - 1], 3) : null, hi = i < xs.length ? f(xs[i], 3) : null;
    cols.push({ x: lo == null ? `x<${hi}` : hi == null ? `x>${lo}` : `${lo}<x<${hi}`, s: sgn(m), up: sgn(m) === '+' });
    if (i < xs.length) cols.push({ x: `${f(xs[i], 3)}`, s: '0', pt: true, i });
  });
  cols.forEach((c, j) => { if (c.pt) { const a = cols[j - 1].s, b = cols[j + 1].s; c.t = a === '+' && b === '-' ? 'מקס׳' : a === '-' && b === '+' ? 'מינ׳' : 'פיתול'; } });
  return `<div class="scroll"><table class="stbl" dir="ltr"><tr><th>$x$</th>${cols.map(c => `<td>$${c.x}$</td>`).join('')}</tr><tr><th>$f'(x)$</th>${cols.map(c => `<td class="${c.s === '+' ? 'pos' : c.s === '-' ? 'neg' : ''}">${c.s}</td>`).join('')}</tr><tr><th>$f(x)$</th>${cols.map(c => `<td>${c.pt ? `<b>${c.t}</b>` : c.up ? '↗' : '↘'}</td>`).join('')}</tr></table></div>`;
};

/* exam-style sketch: axes, curve and labelled points, no grid */
const sketch = (fn, pts, o = {}) => {
  const W = 300, Hh = 220, xsv = pts.map(p => p[0]), lo = Math.min(...xsv, 0), hi = Math.max(...xsv, 0), sp = Math.max(hi - lo, 2);
  const x0 = o.x0 ?? lo - sp * .35, x1 = o.x1 ?? hi + sp * .35;
  const ys = pts.map(p => p[1]).concat([0]), ylo = Math.min(...ys), yhi = Math.max(...ys), ysp = Math.max(yhi - ylo, 2), y0 = ylo - ysp * .3, y1 = yhi + ysp * .3;
  const sx = x => 14 + (x - x0) / (x1 - x0) * (W - 28), sy = y => Hh - 14 - (y - y0) / (y1 - y0) * (Hh - 28);
  let d = ''; for (let i = 0; i <= 160; i++) { const x = x0 + (x1 - x0) * i / 160, y = fn(x); d += (i ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + Math.max(-400, Math.min(Hh + 400, sy(y))).toFixed(1); }
  const id = 'sk' + Math.random().toString(36).slice(2, 7);
  let s = `<svg viewBox="0 0 ${W} ${Hh}" class="fig sk" direction="ltr" role="img" aria-label="סקיצה של הגרף"><defs><clipPath id="${id}"><rect x="0" y="0" width="${W}" height="${Hh}"/></clipPath></defs>`;
  s += U.arrow(sx(x0), sy(0), sx(x1) + 4, sy(0), 'var(--mute)', '', 0, 0, 1.6) + U.arrow(sx(0), sy(y0), sx(0), sy(y1) - 4, 'var(--mute)', '', 0, 0, 1.6);
  s += `<text x="${W - 6}" y="${sy(0) - 6}" class="al" text-anchor="end">x</text><text x="${sx(0) + 6}" y="12" class="al">y</text>`;
  (o.extra || []).forEach(e => { s += `<path d="${(() => { let p = ''; for (let i = 0; i <= 160; i++) { const x = x0 + (x1 - x0) * i / 160; p += (i ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + Math.max(-400, Math.min(Hh + 400, sy(e.fn(x)))).toFixed(1); } return p; })()}" fill="none" stroke="${e.c || 'var(--mute)'}" stroke-width="2" ${e.dash ? 'stroke-dasharray="6 5"' : ''} clip-path="url(#${id})" ${e.k ? `data-k="${e.k}"` : ''}/>`; });
  (o.hl || []).forEach(h => { s += `<line x1="0" x2="${W}" y1="${sy(h.y)}" y2="${sy(h.y)}" stroke="${h.c || 'var(--acc2)'}" stroke-width="2" stroke-dasharray="5 4" ${h.k ? `data-k="${h.k}"` : ''}/>`; });
  s += `<path d="${d}" fill="none" stroke="var(--brand2)" stroke-width="3" clip-path="url(#${id})" ${o.k ? `data-k="${o.k}"` : ''}/>`;
  pts.forEach(p => { const up = p[2] !== 'min'; s += `<g ${p[3] ? `data-k="${p[3]}"` : ''}><circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="5" fill="var(--acc)" stroke="var(--card)" stroke-width="2"/><text x="${sx(p[0])}" y="${sy(p[1]) + (up ? -11 : 20)}" class="fl" text-anchor="middle">(${f(clean(p[0]), 2)}, ${f(clean(p[1]), 2)})</text></g>`; });
  return s + '</svg>';
};
Q.dx = { tp, ev, der, signTable, sketch, fr };

/* ---------- lesson content ---------- */
C.T.deriv = {
  title: 'נגזרת וחקירת פולינום', color: '#7a5aa8', sum: 'שיפוע, משיק, קיצון, עלייה וירידה, וחקירה מלאה עם פרמטרים.',
  kw: ['נגזרת', 'גזירה', 'משיק', 'קיצון', 'מקסימום', 'מינימום', 'חקירה', 'חקירת פונקציה', 'פולינום', 'עלייה וירידה', 'נקודת פיתול', 'דיפרנציאלי', 'זוגית', 'אי זוגית', 'פרמטר', 'סקיצה'],
  intro: 'הנגזרת $f\'(x)$ מספרת כמה הגרף תלול בכל נקודה. איפה שהיא חיובית הגרף עולה, איפה שהיא שלילית הוא יורד, ואיפה שהיא אפס יש משיק אופקי: שם מחפשים מקסימום ומינימום. עם זה חוקרים כל פולינום, גם כשיש בו פרמטר.',
  blocks: [
    { h: 'מה זה נגזרת', lv: 'בסיסי', p: 'בכל נקודה על הגרף אפשר לשרטט <b>משיק</b>: ישר שנוגע בגרף בדיוק שם. השיפוע של המשיק הוא <b>הנגזרת</b> באותה נקודה, $f\'(x_0)$. אם $f\'(x_0)>0$ הגרף עולה שם, אם $f\'(x_0)<0$ הוא יורד, ואם $f\'(x_0)=0$ המשיק אופקי.' },
    { h: 'כללי גזירה של פולינום', lv: 'בסיסי', p: 'מורידים את החזקה לפני, ומחסירים ממנה 1: $(x^n)\'=n\\cdot x^{n-1}$. מספר שכופל נשאר: $(5x^3)\'=15x^2$. מספר לבד נעלם: $(7)\'=0$. ובסכום גוזרים כל איבר בנפרד.' },
    { h: 'משוואת משיק', lv: 'כיתה י׳', p: 'שיפוע המשיק ב־$x_0$ הוא $m=f\'(x_0)$, והנקודה היא $(x_0,f(x_0))$. מציבים ב־$y-y_0=m(x-x_0)$. משיק <b>מקביל לציר x</b> פירושו $f\'(x_0)=0$. משיק מקביל לישר $y=mx+b$ פירושו $f\'(x_0)=m$.' },
    { h: 'קיצון, עלייה וירידה', lv: 'כיתה י׳', p: '<b>1.</b> גוזרים ומשווים לאפס: $f\'(x)=0$. אלה הנקודות ה<b>חשודות</b> לקיצון.<br><b>2.</b> בונים טבלה ובודקים את הסימן של $f\'$ בכל תחום.<br><b>3.</b> מ־$+$ ל־$-$: מקסימום. מ־$-$ ל־$+$: מינימום. אם הסימן לא מתחלף, זו <b>נקודת פיתול</b> ולא קיצון.<br><b>4.</b> מציבים ב־$f$ (ולא ב־$f\'$) כדי למצוא את שיעור ה־y.' },
    { h: 'חקירה מלאה וסקיצה', lv: 'כיתה י׳', p: 'סדר החקירה: תחום הגדרה (בפולינום: כל x), נקודות חיתוך עם הצירים ($x=0$ נותן את החיתוך עם ציר y, ו־$f(x)=0$ את החיתוכים עם ציר x), נקודות קיצון וסוגן, תחומי עלייה וירידה. בסוף משרטטים סקיצה שעוברת דרך כל הנקודות שמצאנו, לפי הטבלה.' },
    { h: 'חקירה עם פרמטר', lv: 'רמת מבחן', p: 'כשיש פרמטר, כל נתון הופך למשוואה. "יש קיצון ב־$x=4$" או "המשיק ב־$x=4$ מקביל לציר x" פירושו $f\'(4)=0$. "הגרף עובר בנקודה $(1,3)$" פירושו $f(1)=3$. גוזרים, מציבים, מוצאים את הפרמטר, ורק אז ממשיכים לחקור.' },
    { h: 'פונקציה זוגית ואי־זוגית', lv: 'כיתה י׳', p: '<b>זוגית</b>: $f(-x)=f(x)$, הגרף סימטרי לציר y. <b>אי־זוגית</b>: $f(-x)=-f(x)$, הגרף סימטרי לראשית. בפולינום: רק חזקות זוגיות (כולל מספר חופשי) נותנות פונקציה זוגית. רק חזקות אי־זוגיות, בלי מספר חופשי, נותנות אי־זוגית. ערבוב: לא זה ולא זה.' },
    { h: 'הזזות ושינויים, ומספר פתרונות', lv: 'רמת מבחן', p: '$f(x+a)$: הגרף זז $a$ <b>שמאלה</b>, ה־x של כל נקודה קטן ב־$a$ וה־y לא משתנה. $f(x)+c$: הגרף זז $c$ למעלה. $-f(x)$: היפוך, מקסימום הופך למינימום. $k\\cdot f(x)$ עם $k>0$: ה־y מוכפל, והסוג לא משתנה. מספר הפתרונות של $f(x)=k$ הוא מספר הפעמים שהישר $y=k$ חותך את הגרף.' },
    { h: 'ערך מוחלט: $|f(x)+c|$', lv: 'רמת מבחן', p: 'בערך מוחלט, כל מה שמתחת לציר x מתהפך למעלה. לכן מקסימום של $f+c$ שנמצא <b>מעל</b> הציר נשאר מקסימום, ומינימום שנמצא <b>מתחת</b> לציר הופך למקסימום. נקודות החיתוך עם ציר x הופכות לנקודות מינימום, עם $y=0$.' }
  ],
  formulas: [['(x^n)\'=n\\cdot x^{n-1}', 'כלל הגזירה'], ['(c)\'=0,\\;\\;(a\\cdot x^n)\'=a\\cdot n\\cdot x^{n-1}', 'מספר, ומספר שכופל'], ['m=f\'(x_0)', 'שיפוע המשיק'], ['y-y_0=m(x-x_0)', 'משוואת המשיק'], ['f\'(x)=0', 'נקודות חשודות לקיצון'], ['f(-x)=f(x)', 'זוגית'], ['f(-x)=-f(x)', 'אי־זוגית']],
  widget: 'deriv',
  table: { cap: 'מה אומר הסימן של הנגזרת', head: ['הנגזרת', 'הגרף של f'], rows: [['$f\'(x)>0$', 'עולה'], ['$f\'(x)<0$', 'יורדת'], ['$f\'=0$, מ־$+$ ל־$-$', 'מקסימום'], ['$f\'=0$, מ־$-$ ל־$+$', 'מינימום'], ['$f\'=0$ בלי החלפת סימן', 'נקודת פיתול']] },
  exGen: 'derivEx',
  ex: { q: '', steps: [] },
  traps: ['מציבים ב־$f\'$ במקום ב־$f$ כשמחפשים את ה־y של נקודת הקיצון.', '$f\'(x)=0$ לא תמיד קיצון: צריך לבדוק שהסימן מתחלף.', 'ב־$f(x+a)$ עם $a>0$ הגרף זז <b>שמאלה</b>, לא ימינה.', 'תחומי עלייה וירידה הם תחומים של x, לא של y.']
};
{
  const math = C.subjects.find(s => s.id === 'math'), unit = math.units.find(u => u.id === 'm5a');
  unit.topics.splice(unit.topics.indexOf('thales'), 0, 'deriv');
  const t = C.T.deriv; C.index.push({ id: 'deriv', href: '#t-deriv', title: t.title, sub: math.title + ' · ' + unit.title, kw: t.kw.join(' ') + ' ' + t.sum, color: t.color });
}

/* ---------- widget: cubic with its derivative and a movable tangent ---------- */
U.W.deriv = el => {
  const k = 'dv' + (++n);
  el.innerHTML = `<div class="sim"><div class="stage"><div id="${k}" class="cartw"></div><div class="eqt" id="${k}t"></div></div><div class="ctl">${U.slider(k + '_a', 'המקדם של x³', -1, 1, .5, 1, '')}${U.slider(k + '_b', 'המקדם של x²', -4, 4, 1, -3, '')}${U.slider(k + '_c', 'המקדם של x', -6, 6, 1, 0, '')}${U.slider(k + '_d', 'המספר החופשי', -6, 6, 1, 2, '')}${U.slider(k + '_x', 'נקודת המשיק x₀', -4, 4, .5, -1, '')}<label class="chk"><input type="checkbox" id="${k}_s" checked> להראות את גרף הנגזרת</label><div class="fb ok" id="${k}r"></div></div></div>`;
  const ids = ['a', 'b', 'c', 'd', 'x'].map(s => k + '_' + s);
  ids.forEach(id => { const s = el.querySelector('#' + id), o = el.querySelector('#' + id + 'o'); s.addEventListener('input', () => { o.textContent = s.value; draw(); }); });
  el.querySelector('#' + k + '_s').addEventListener('change', draw);
  function draw() {
    const [a, b, c, d, x0] = ids.map(id => +el.querySelector('#' + id).value), P = [d, c, b, a], D = der(P), m = ev(D, x0), y0 = ev(P, x0), showD = el.querySelector('#' + k + '_s').checked;
    /* zeros of f' = 3a x² + 2b x + c */
    let zs = []; if (a) { const A = 3 * a, B = 2 * b, Dd = B * B - 4 * A * c; if (Dd > 1e-9) zs = [(-B - Math.sqrt(Dd)) / (2 * A), (-B + Math.sqrt(Dd)) / (2 * A)]; else if (Math.abs(Dd) < 1e-9) zs = [-B / (2 * A)]; } else if (b) zs = [-c / (2 * b)];
    zs.sort((p, q) => p - q);
    const kinds = zs.map(z => { const l = ev(D, z - .01), r = ev(D, z + .01); return l > 0 && r < 0 ? 'max' : l < 0 && r > 0 ? 'min' : 'inf'; });
    const cv = (fn, w, col, dash, kk) => { const p = []; for (let i = 0; i <= 160; i++) { const x = -5 + 10 * i / 160; p.push([x, fn(x)]); } return { p, c: col, w, dash, k: kk }; };
    const segs = [cv(x => ev(P, x), 3.2, 'var(--brand2)', 0, 'f')]; if (showD) segs.unshift(cv(x => ev(D, x), 2, 'var(--acc2)', 1, 'd'));
    el.querySelector('#' + k).innerHTML = U.cart({ id: k, x0: -5, x1: 5, y0: -12, y1: 12, aria: 'גרף פולינום ומשיק', segs, lines: [{ m, b: y0 - m * x0, c: 'var(--acc)', k: 'm' }], pts: [{ x: x0, y: y0, c: 'var(--acc)', k: 'm' }, ...zs.map((z, i) => ({ x: z, y: ev(P, z), c: kinds[i] === 'inf' ? 'var(--mute)' : '#2f6fb3', t: kinds[i] === 'max' ? 'מקס׳' : kinds[i] === 'min' ? 'מינ׳' : 'פיתול', dy: kinds[i] === 'min' ? 20 : -10 }))] });
    el.querySelector('#' + k + 't').innerHTML = U.tex(`${K('f', 'f(x)=' + tp(P))}`) + '<br>' + U.tex(`${K('d', "f'(x)=" + tp(D))}`);
    el.querySelector('#' + k + 'r').innerHTML = `<b>${U.tex(K('m', `f'(${f(x0)})=${f(m, 2)}`))}</b><div>${Math.abs(m) < 1e-9 ? 'המשיק אופקי: נקודה חשודה לקיצון.' : m > 0 ? 'השיפוע חיובי: הגרף עולה כאן.' : 'השיפוע שלילי: הגרף יורד כאן.'}</div><div>${zs.length ? zs.map((z, i) => `${kinds[i] === 'max' ? 'מקסימום' : kinds[i] === 'min' ? 'מינימום' : 'נקודת פיתול'} ב־${U.tex('x=' + f(z, 2))}`).join('<br>') : 'אין נקודות קיצון: הנגזרת לא מתאפסת עם החלפת סימן.'}</div>`;
  }
  draw();
};

/* ---------- families with nice numbers ---------- */
/* f'(x) = k(x-p)(x-q), k = ±3 → f = ±(x³ − 1.5(p+q)x² + 3pq·x) + d */
const fam = () => { let p, q; p = ri(-4, 3); q = p + pick([2, 4]); const s = pick([1, -1]), d = ri(-9, 9), c = [d, 3 * p * q * s, -1.5 * (p + q) * s, s], D = der(c), yp = ev(c, p), yq = ev(c, q); return { c, D, p, q, s, d, max: s > 0 ? [p, yp] : [q, yq], min: s > 0 ? [q, yq] : [p, yp] }; };

/* ---------- live demos, one per block ---------- */
(typeof D === 'object' ? D : {}).deriv = [
  () => { const b = ri(-4, 4), x0 = pick([-2, -1, 0, 1, 2].filter(v => 2 * v + b)), P = [0, b, 1], m = ev(der(P), x0), y0 = ev(P, x0); return { cap: 'הנגזרת היא שיפוע המשיק', fig: U.cart({ id: 'dd' + Math.random().toString(36).slice(2, 6), w: 300, h: 300, x0: -6, x1: 6, y0: -6, y1: 10, segs: [{ p: [...Array(121)].map((_, i) => { const x = -6 + i / 10; return [x, ev(P, x)]; }), c: 'var(--brand2)', w: 3 }], lines: [{ m, b: y0 - m * x0, c: 'var(--acc)', k: 'm' }], pts: [{ x: x0, y: y0, k: 'p', t: fmtP(x0, y0).replace(/\\;/g, ' ') }] }), f: `f(x)=${tp(P)}`, steps: [`$f'(x)=${tp(der(P))}$`, `בנקודה $${K('p', 'x=' + x0)}$: $\\;${K('m', `f'(${x0})=${m}`)}$`, m > 0 ? 'השיפוע חיובי: הגרף עולה בנקודה הזו.' : 'השיפוע שלילי: הגרף יורד בנקודה הזו.'] }; },
  () => { const c = [ri(-9, 9), nz(-6, 6), nz(-5, 5), nz(-3, 3), pick([0, 0, 1, 2])], D = der(c); const parts = []; for (let k = c.length - 1; k >= 0; k--) if (c[k]) parts.push(k); return { cap: 'גוזרים כל איבר לחוד', fig: `<div class="bigm sm">${U.tex('f(x)=' + parts.map((k, i) => K('t' + k, (i && c[k] > 0 ? '+' : '') + tp(Object.assign(Array(k + 1).fill(0), { [k]: c[k] })))).join(''))}</div>`, f: "(x^n)'=n\\cdot x^{n-1}", steps: [...parts.filter(k => k).map(k => `$${K('t' + k, `(${tp(Object.assign(Array(k + 1).fill(0), { [k]: c[k] }))})'=${c[k]}\\cdot${k}x^{${k - 1}}=${tp(Object.assign(Array(k).fill(0), { [k - 1]: c[k] * k }))}`)}$`), c[0] ? `$${K('t0', `(${c[0]})'=0`)}$: מספר לבד נעלם.` : '', `$f'(x)=${tp(D)}$`].filter(Boolean) }; },
  () => { const c = [ri(-3, 3), ri(-3, 3), ri(-2, 2), pick([1, -1])], x0 = ri(-2, 2), y0 = ev(c, x0), m = ev(der(c), x0), nn = y0 - m * x0; return { cap: 'משוואת משיק', fig: U.cart({ id: 'dt' + Math.random().toString(36).slice(2, 6), w: 300, h: 300, x0: -5, x1: 5, y0: -10, y1: 10, segs: [{ p: [...Array(101)].map((_, i) => { const x = -5 + i / 10; return [x, ev(c, x)]; }), c: 'var(--brand2)', w: 3 }], lines: [{ m, b: nn, c: 'var(--acc)', k: 'm' }], pts: [{ x: x0, y: y0, k: 'y0' }] }), f: 'y-y_0=m(x-x_0)', steps: [`$f(x)=${tp(c)}$, $\\;f'(x)=${tp(der(c))}$`, `$${K('y0', `y_0=f(${x0})=${y0}`)}$, $\\;${K('m', `m=f'(${x0})=${m}`)}$`, `$y-${sg(y0)}=${m}(x-${sg(x0)})\\Rightarrow y=${tp([nn, m])}$`] }; },
  () => { const F = fam(); return { cap: 'טבלת עלייה וירידה', fig: sketch(x => ev(F.c, x), [[...F.max, 'max', 'mx'], [...F.min, 'min', 'mn']]), f: "f'(x)=0", steps: [`$f(x)=${tp(F.c)}$`, `$f'(x)=${tp(F.D)}=0\\Rightarrow x=${F.p}$ או $x=${F.q}$`, signTable(F.D, [F.p, F.q]), `${Hk('mx', `מקסימום $${fmtP(...F.max)}$`)}, ${Hk('mn', `מינימום $${fmtP(...F.min)}$`)}`] }; },
  () => { const kk = pick([1, 2]), s = pick([1, -1]), c = [0, 0, -3 * kk * s, s], mn = [2 * kk, ev(c, 2 * kk)]; return { cap: 'חקירה מלאה', fig: sketch(x => ev(c, x), [[0, 0, s > 0 ? 'max' : 'min', 'o'], [2 * kk, mn[1], s > 0 ? 'min' : 'max', 'e'], [3 * kk, 0, 'min', 'r']]), f: `f(x)=${tp(c)}`, steps: ['תחום הגדרה: כל $x$.', `חיתוך עם הצירים: $x^2(x-${3 * kk})=0\\Rightarrow ${Hk('o', '$(0,0)$')}$, ${Hk('r', `$(${3 * kk},0)$`)}`, `$f'(x)=${tp(der(c))}=${s > 0 ? '' : '-'}3x(x-${2 * kk})=0\\Rightarrow x=0,\\;x=${2 * kk}$`, signTable(der(c), [0, 2 * kk]), `${Hk('o', `${s > 0 ? 'מקסימום' : 'מינימום'} $(0,0)$`)}, ${Hk('e', `${s > 0 ? 'מינימום' : 'מקסימום'} $${fmtP(...mn)}$`)}`] }; },
  () => { const x0 = pick([1, 2, 3, -1, -2]), c3 = pick([1, 2]), c1 = ri(-6, 6); const b = -(3 * c3 * x0 * x0 + c1) / (2 * x0); return { cap: 'נתון הופך למשוואה', fig: `<div class="bigm sm">${U.tex(`f(x)=${c3 === 1 ? '' : c3}x^3+${K('b', 'b')}x^2${c1 ? (c1 > 0 ? '+' : '') + c1 + 'x' : ''}`)}</div>`, f: `f'(${x0})=0`, steps: [`"המשיק ב־$x=${x0}$ מקביל לציר x", ולכן $f'(${x0})=0$.`, `$f'(x)=${3 * c3}x^2+2${K('b', 'b')}x${c1 ? (c1 > 0 ? '+' : '') + c1 : ''}$`, `$${3 * c3}\\cdot${sg(x0 * x0)}+2${K('b', 'b')}\\cdot${sg(x0)}${c1 ? (c1 > 0 ? '+' : '') + c1 : ''}=0\\Rightarrow ${K('b', 'b=' + f(b, 3))}$`] }; },
  () => { const ty = pick(['e', 'o', 'n']), c = ty === 'e' ? [ri(-6, 6), 0, nz(-4, 4), 0, pick([1, -1, 2])] : ty === 'o' ? [0, nz(-6, 6), 0, pick([1, -1, 2])] : [nz(-5, 5), nz(-4, 4), 0, pick([1, -1])], m = c.map((a, k) => a * (k % 2 ? -1 : 1)); return { cap: 'מציבים $-x$', fig: sketch(x => ev(c, x), [], { x0: -3, x1: 3 }), f: ty === 'e' ? 'f(-x)=f(x)' : ty === 'o' ? 'f(-x)=-f(x)' : 'f(-x)\\neq\\pm f(x)', steps: [`$f(x)=${tp(c)}$`, `$f(-x)=${tp(m)}$`, ty === 'e' ? 'יצא בדיוק $f(x)$: הפונקציה <b>זוגית</b>, סימטרית לציר y.' : ty === 'o' ? 'יצא בדיוק $-f(x)$: הפונקציה <b>אי־זוגית</b>, סימטרית לראשית.' : 'לא יצא $f(x)$ וגם לא $-f(x)$: <b>לא זוגית ולא אי־זוגית</b>.'] }; },
  () => { const kk = 1, c = [0, 0, -3, 1], a = pick([1, 2, -1]), cc = pick([2, -2, 3]), g = x => ev(c, x + a) + cc; return { cap: 'הזזה של הגרף', fig: sketch(g, [[-a, cc, 'max', 'gm'], [2 - a, -4 + cc, 'min', 'gn']], { extra: [{ fn: x => ev(c, x), dash: 1, k: 'f' }] }), f: `g(x)=f(x${a > 0 ? '+' : ''}${a})${cc > 0 ? '+' : ''}${cc}`, steps: [`$${K('f', 'f(x)=x^3-3x^2')}$: מקסימום $(0,0)$, מינימום $(2,-4)$`, `$x${a > 0 ? '+' : ''}${a}$: כל נקודה זזה ${Math.abs(a)} ${a > 0 ? '<b>שמאלה</b>' : 'ימינה'}. $${cc > 0 ? '+' : ''}${cc}$: ${Math.abs(cc)} ${cc > 0 ? 'למעלה' : 'למטה'}.`, `${Hk('gm', `מקסימום $(${-a},${cc})$`)}, ${Hk('gn', `מינימום $(${2 - a},${-4 + cc})$`)}`] }; },
  () => { const s = pick([1, 2]), M = 2 * s ** 3, c = pick([-M + 1, 0, M - 1, M + 2, -M - 2].filter(v => v)), fx = x => x ** 3 - 3 * s * x * x + 2 * s ** 3, ok1 = M + c > 0, ok2 = -M + c < 0; return { cap: 'מתי מקבלים שני מקסימום', fig: sketch(x => Math.abs(fx(x) + c), [[0, Math.abs(M + c), 'max', 'a'], [2 * s, Math.abs(-M + c), ok2 ? 'max' : 'min', 'b']], { extra: [{ fn: x => fx(x) + c, dash: 1 }] }), f: `h(x)=|f(x)${c > 0 ? '+' : ''}${c}|`, steps: [`$f(x)=${tp([2 * s ** 3, 0, -3 * s, 1])}$: מקסימום $(0,${M})$, מינימום $(${2 * s},${-M})$`, Hk('a', `המקסימום של $f+c$ ב־$y=${M + c}$: ${ok1 ? 'מעל הציר, נשאר מקסימום.' : 'מתחת לציר, הופך למינימום.'}`), Hk('b', `המינימום של $f+c$ ב־$y=${-M + c}$: ${ok2 ? 'מתחת לציר, מתהפך והופך למקסימום.' : 'מעל הציר, נשאר מינימום.'}`), `שני מקסימום רק כש־$${-M}<c<${M}$.`] }; }
];

/* ---------- practice generators ---------- */
const derivEx = () => {
  /* exam style: parameter from a horizontal tangent, full investigation, odd shift, |f+c| */
  const s = pick([1, 2, 3]), x0 = 2 * s, b = 3 * s, d = 2 * s ** 3, c = [d, 0, -b, 1], D = der(c), M = d, m = -d;
  return {
    q: `נתונה הפונקציה $f(x)=x^3-bx^2+${d}$. נתון שהמשיק לגרף ב־$x=${x0}$ מקביל לציר x.<br>א. מצאו את $b$. &nbsp;ב. מצאו את נקודת המינימום של $f$.<br>ג. נתון ש־$(${s},0)$ היא נקודת חיתוך של הגרף עם ציר x. מגדירים $g(x)=f(x+a)$. מה צריך להיות $a$ כדי ש־$g$ תהיה אי־זוגית?<br>ד. לאילו ערכים של $c$ יש לפונקציה $h(x)=|f(x)+c|$ שתי נקודות מקסימום?`,
    a: [ans('b', '', b), ans('x של המינימום', '', x0), ans('y של המינימום', '', m), ans('a', '', s), ine('c', -M, '>'), ine('c', M, '<')],
    hint: `המשיק מקביל לציר x, ולכן $f'(${x0})=0$. גוזרים ומציבים.`,
    hb: 5,
    steps: [
      `<b>א.</b> המשיק מקביל לציר x, ולכן $f'(${x0})=0$. $\\;f'(x)=3x^2-2bx$`,
      `$3\\cdot${x0 * x0}-2b\\cdot${x0}=0\\Rightarrow ${3 * x0 * x0}=${2 * x0}b\\Rightarrow b=${b}$`,
      `<b>ב.</b> $f(x)=${tp(c)}$, $\\;f'(x)=${tp(D)}=3x(x-${x0})=0\\Rightarrow x=0$ או $x=${x0}$`,
      signTable(D, [0, x0]),
      `$f(0)=${M}\\Rightarrow$ מקסימום $(0,${M})$. $\\;f(${x0})=${x0 ** 3}-${b * x0 * x0}+${d}=${m}\\Rightarrow$ מינימום $(${x0},${m})$`,
      sketch(x => ev(c, x), [[0, M, 'max'], [x0, m, 'min'], [s, 0, 'min']]),
      `<b>ג.</b> הנקודה $(${s},0)$ נמצאת בדיוק באמצע בין המקסימום למינימום (ב־x: $\\frac{0+${x0}}{2}=${s}$, ב־y: $\\frac{${M}+(${m})}{2}=0$), והגרף סימטרי סביבה. מזיזים אותה לראשית: $f(x+a)$ מזיז ${s} שמאלה כש־$a=${s}$.`,
      `<b>ד.</b> ב־$|f(x)+c|$: המקסימום של $f+c$ (בגובה $${M}+c$) נשאר מקסימום אם $${M}+c>0$, והמינימום (בגובה $${m}+c$) הופך למקסימום אם $${m}+c<0$.`,
      `שני התנאים יחד: $${-M}<c<${M}$`
    ]
  };
};
Q.derivEx = derivEx;

Q.deriv = [[
  /* f'(x0) of a cubic */
  () => { const c = [ri(-9, 9), ri(-6, 6), ri(-5, 5), nz(-3, 3)], x0 = ri(-3, 3), D = der(c), v = ev(D, x0); return { q: `נתונה $f(x)=${tp(c)}$. מצאו את $f'(${x0})$.`, a: [ans(`f'(${x0})`, '', v)], hint: 'גוזרים כל איבר לחוד: מורידים את החזקה לפני ומחסירים ממנה 1. אחר כך מציבים.', hb: 1, steps: [derSteps(c) ? `$${derSteps(c)}$` : '', `$f'(x)=${tp(D)}$`, `מציבים $x=${x0}$: $\\;f'(${x0})=${v}$`].filter(Boolean) }; },
  /* tangent line */
  () => { const c = pick([[ri(-5, 5), ri(-4, 4), nz(-2, 2)], [ri(-4, 4), ri(-3, 3), ri(-2, 2), pick([1, -1])]]), x0 = ri(-2, 2), y0 = ev(c, x0), m = ev(der(c), x0), nn = y0 - m * x0; return { q: `מצאו את משוואת המשיק לגרף $f(x)=${tp(c)}$ בנקודה שבה $x=${x0}$. כתבו אותה בצורה $y=mx+n$.`, a: [ans('m', '', m), ans('n', '', nn)], hint: 'שיפוע המשיק הוא $f\'(x_0)$, והנקודה היא $(x_0,f(x_0))$.', hb: 2, steps: [`הנקודה: $y_0=f(${x0})=${y0}$`, `$f'(x)=${tp(der(c))}\\Rightarrow m=f'(${x0})=${m}$`, `$y-${sg(y0)}=${m}(x-${sg(x0)})$`, `$y=${tp([nn, m])}$, כלומר $m=${m}$, $\\;n=${nn}$`] }; },
  /* horizontal tangent of a parabola */
  () => { const a = nz(-3, 3), p = ri(-4, 4), b = -2 * a * p, cc = ri(-8, 8), c = [cc, b, a], y = ev(c, p); return { q: `באיזו נקודה המשיק לגרף $f(x)=${tp(c)}$ מקביל לציר x?`, a: [ans('x', '', p), ans('y', '', y)], hint: 'משיק מקביל לציר x פירושו שיפוע 0: $f\'(x)=0$.', hb: 2, steps: [`$f'(x)=${tp(der(c))}$`, `$${tp(der(c))}=0\\Rightarrow x=${p}$`, `מציבים ב־$f$ (לא ב־$f'$): $f(${p})=${y}$`, `הנקודה: $(${p},${y})$`] }; }
], [
  /* extrema of a cubic */
  () => { const F = fam(); return { q: `נתונה $f(x)=${tp(F.c)}$. מצאו את נקודות הקיצון של הפונקציה וקבעו את סוגן.`, a: [ans('x של המקסימום', '', F.max[0]), ans('y של המקסימום', '', F.max[1]), ans('x של המינימום', '', F.min[0]), ans('y של המינימום', '', F.min[1])], hint: 'גוזרים, משווים לאפס, ובונים טבלת סימנים של $f\'$.', hb: 3, steps: [`$f'(x)=${tp(F.D)}=0$`, `מחלקים ב־${F.s > 0 ? '3' : '(-3)'}: $x^2${tp([F.p * F.q, -(F.p + F.q)]).replace(/^(?!-)/, '+')}=0\\Rightarrow x=${F.p}$ או $x=${F.q}$`, signTable(F.D, [F.p, F.q]), `מציבים ב־$f$: מקסימום $${fmtP(...F.max)}$, מינימום $${fmtP(...F.min)}$`, sketch(x => ev(F.c, x), [[...F.max, 'max'], [...F.min, 'min']])] }; },
  /* interval between the extrema */
  () => { const F = fam(), up = F.s < 0; return { q: `נתונה $f(x)=${tp(F.c)}$. הפונקציה ${up ? 'עולה' : 'יורדת'} בתחום $a<x<b$. מצאו את $a$ ואת $b$.`, a: [ans('a', '', F.p), ans('b', '', F.q)], hint: 'מוצאים את הנקודות שבהן $f\'(x)=0$, ובודקים את הסימן של $f\'$ ביניהן.', hb: 3, steps: [`$f'(x)=${tp(F.D)}=0\\Rightarrow x=${F.p}$ או $x=${F.q}$`, signTable(F.D, [F.p, F.q]), `${up ? 'עולה' : 'יורדת'}: $${F.p}<x<${F.q}$. ${up ? 'יורדת' : 'עולה'}: $x<${F.p}$ או $x>${F.q}$`] }; },
  /* even / odd */
  () => { const ty = pick(['e', 'o', 'n']), c = ty === 'e' ? [ri(-6, 6), 0, nz(-5, 5), 0, nz(-3, 3)] : ty === 'o' ? [0, nz(-6, 6), 0, nz(-4, 4), pick([0, 0])].slice(0, 4).concat(pick([[], [0, nz(-2, 2)]])) : pick([[nz(-5, 5), nz(-4, 4), 0, nz(-2, 2)], [0, nz(-5, 5), nz(-3, 3), 0, pick([1, -1])], [nz(-6, 6), 0, 0, nz(-3, 3)]]), mx = c.map((a, k) => a * (k % 2 ? -1 : 1)), opts = ['זוגית', 'אי־זוגית', 'לא זוגית ולא אי־זוגית']; return { q: `האם הפונקציה $f(x)=${tp(c)}$ זוגית, אי־זוגית, או לא זה ולא זה?`, mc: { opts, c: { e: 0, o: 1, n: 2 }[ty] }, a: [], hint: 'מציבים $-x$ במקום $x$, ובודקים אם יוצא $f(x)$ או $-f(x)$.', hb: 6, steps: [`$f(-x)=${tp(mx)}$`, ty === 'e' ? 'יצא בדיוק $f(x)$, ולכן הפונקציה זוגית. בפולינום: רק חזקות זוגיות.' : ty === 'o' ? 'יצא בדיוק $-f(x)$, ולכן הפונקציה אי־זוגית. בפולינום: רק חזקות אי־זוגיות, בלי מספר חופשי.' : 'לא יצא $f(x)$ וגם לא $-f(x)$: יש ערבוב של חזקות זוגיות ואי־זוגיות.'] }; },
  /* number of solutions of f(x)=k */
  () => { const F = fam(), M = F.max[1], m = F.min[1], k = pick([M + ri(1, 5), M, m + 1 + ri(0, M - m - 2), m + 1 + ri(0, M - m - 2), m, m - ri(1, 5)]), cnt = k > m && k < M ? 3 : k === m || k === M ? 2 : 1; return { q: `נתונה $f(x)=${tp(F.c)}$. כמה פתרונות יש למשוואה $f(x)=${k}$?`, a: [ans('מספר הפתרונות', '', cnt)], hint: 'מוצאים את נקודות הקיצון ובודקים כמה פעמים הישר האופקי $y=k$ חותך את הגרף.', hb: 7, steps: [`נקודות הקיצון: מקסימום $${fmtP(...F.max)}$, מינימום $${fmtP(...F.min)}$`, sketch(x => ev(F.c, x), [[...F.max, 'max'], [...F.min, 'min']], { hl: [{ y: k }] }), cnt === 3 ? `$${m}<${k}<${M}$: הישר $y=${k}$ חותך את הגרף 3 פעמים.` : cnt === 2 ? `הישר $y=${k}$ עובר בדיוק דרך נקודת קיצון: נוגע בה וחותך פעם נוספת. 2 פתרונות.` : `הישר $y=${k}$ ${k > M ? 'מעל המקסימום' : 'מתחת למינימום'}: חותך פעם אחת בלבד.`] }; }
], [
  derivEx,
  /* x⁵ + b x⁴ + c x³ with a given extremum */
  () => {
    let o; for (let t = 0; t < 400 && !o; t++) { const p = pick([-4, -3, -2, 2, 3, 4]), r = ri(-30, 30) / 5; if (!r || Math.abs(r - p) < 1 || Math.abs(r) < .6) continue; const b = -5 * (p + r) / 4, c = 5 * p * r / 3; if (Math.abs(b - Math.round(b)) < 1e-9 && Math.abs(c - Math.round(c)) < 1e-9 && Math.abs(b) <= 12 && Math.abs(c) <= 40 && c) o = { p, r, b: Math.round(b), c: Math.round(c) }; }
    const { p, r, b, c } = o, P = [0, 0, 0, c, b, 1], D = der(P);
    return { q: `נתונה $f(x)=x^5+bx^4${c > 0 ? '+' : ''}${c}x^3$. אחת מנקודות הקיצון של הפונקציה היא ב־$x=${p}$.<br>א. מצאו את $b$. &nbsp;ב. מצאו את שיעור ה־x של נקודת הקיצון השנייה. &nbsp;ג. מה יש ב־$x=0$?`, a: [ans('b', '', b), ans('x של הקיצון השני', '', r), Q.H.choice('מה יש ב־x=0', ['מקסימום', 'מינימום', 'נקודת פיתול'], 2)], hint: `נקודת קיצון ב־$x=${p}$ פירושה $f'(${p})=0$. גוזרים ומוציאים $x^2$ כגורם משותף.`, hb: 5,
      steps: [`$f'(x)=5x^4+4bx^3${3 * c > 0 ? '+' : ''}${3 * c}x^2=x^2(5x^2+4bx${3 * c > 0 ? '+' : ''}${3 * c})$`, `$f'(${p})=0$: $\\;5\\cdot${p * p}+4b\\cdot${sg(p)}${3 * c > 0 ? '+' : ''}${3 * c}=0\\Rightarrow b=${b}$`, `$f'(x)=x^2(${tp([3 * c, 4 * b, 5])})=0\\Rightarrow x=0$, $\\;x=${p}$, $\\;x=${f(r, 3)}$`, signTable(D, [0, p, r]), `<b>ג.</b> ב־$x=0$ הנגזרת מתאפסת אבל הסימן לא מתחלף ($x^2$ תמיד חיובי): זו <b>נקודת פיתול</b> ולא קיצון.`] };
  },
  /* a·x⁴ + (a+k)·x² with a horizontal tangent at x0 = ±1 */
  () => { const k = pick([3, 6, -3, -6, 9]), a = -k / 3, x0 = pick([1, -1]), y = 2 * a + k, yc = pick([2, 3, 5, -1]); return { q: `נתונה $f(x)=ax^4+(a${k > 0 ? '+' : ''}${k})x^2$. המשיק לגרף בנקודה שבה $x=${x0}$ מקביל לישר $y=${yc}$.<br>א. מצאו את $a$. &nbsp;ב. מצאו את שיעור ה־y של נקודת ההשקה. &nbsp;ג. כמה נקודות קיצון יש לפונקציה?`, a: [ans('a', '', a), ans('y של נקודת ההשקה', '', y), ans('מספר נקודות הקיצון', '', 3)], hint: `הישר $y=${yc}$ אופקי, אז השיפוע שלו 0. לכן $f'(${x0})=0$.`, hb: 5, steps: [`$y=${yc}$ ישר אופקי עם שיפוע 0, ולכן $f'(${x0})=0$.`, `$f'(x)=4ax^3+2(a${k > 0 ? '+' : ''}${k})x$`, `$4a\\cdot${sg(x0)}^3+2(a${k > 0 ? '+' : ''}${k})\\cdot${sg(x0)}=0\\Rightarrow 6a${k > 0 ? '+' : ''}${2 * k}=0\\Rightarrow a=${a}$`, `$f(x)=${tp([0, 0, a + k, 0, a])}$, $\\;f(${x0})=${y}$. נקודת ההשקה: $(${x0},${y})$`, `$f'(x)=${tp([0, 2 * (a + k), 0, 4 * a])}=${4 * a}x(x^2-1)=0\\Rightarrow x=0,\\;\\pm1$. הפונקציה זוגית, ולכן הגרף סימטרי: 3 נקודות קיצון.`, sketch(x => ev([0, 0, a + k, 0, a], x), [[-1, y, a < 0 ? 'max' : 'min'], [0, 0, a < 0 ? 'min' : 'max'], [1, y, a < 0 ? 'max' : 'min']])] }; },
  /* g(x) = −f(x) + c */
  () => { const F = fam(), cc = ri(-6, 6), gM = [F.min[0], -F.min[1] + cc], gm = [F.max[0], -F.max[1] + cc]; return { q: `נתונה $f(x)=${tp(F.c)}$. מגדירים $g(x)=-f(x)${cc ? (cc > 0 ? '+' : '') + cc : ''}$. מצאו את נקודת המקסימום של $g$.`, a: [ans('x של המקסימום', '', gM[0]), ans('y של המקסימום', '', gM[1])], hint: 'קודם מוצאים את נקודות הקיצון של $f$. המינוס הופך מקסימום למינימום, והמספר מזיז למעלה או למטה.', hb: 7, steps: [`$f'(x)=${tp(F.D)}=0\\Rightarrow x=${F.p},\\;${F.q}$`, `של $f$: מקסימום $${fmtP(...F.max)}$, מינימום $${fmtP(...F.min)}$`, `$-f(x)$ הופך את הגרף: המינימום של $f$ הופך למקסימום של $g$, באותו x.`, `$g(${gM[0]})=-(${F.min[1]})${cc ? (cc > 0 ? '+' : '') + cc : ''}=${gM[1]}$. המקסימום של $g$: $${fmtP(...gM)}$`] }; },
  /* p·x³ + q·x² − a·x + 1 with an extremum at x0; k-range for three solutions */
  () => {
    let o; for (let t = 0; t < 400 && !o; t++) { const p = pick([2, 4, -2]), x0 = ri(-6, 6) / 2, x1 = ri(-8, 8) / 2; if (!x0 || x1 === x0 || Math.abs(x1 - x0) < 1.5) continue; const q = -3 * p * (x0 + x1) / 2, a = -3 * p * x0 * x1; if (Number.isInteger(q) && Number.isInteger(a) && a && q) o = { p, x0, x1, q, a }; }
    const { p, x0, x1, q, a } = o, c = [1, -a, q, p], D = der(c), v0 = ev(c, x0), v1 = ev(c, x1), M = Math.max(v0, v1), m = Math.min(v0, v1);
    return { q: `נתונה $f(x)=${p === 1 ? '' : p}x^3${q > 0 ? '+' : ''}${q}x^2-ax+1$. אחת מנקודות הקיצון של הפונקציה נמצאת ב־$x=${f(x0)}$.<br>א. מצאו את $a$. &nbsp;ב. מצאו את שיעור ה־x של נקודת הקיצון השנייה. &nbsp;ג. לאילו ערכים של $k$ יש למשוואה $f(x)=k$ שלושה פתרונות?`, a: [ans('a', '', a), ans('x של הקיצון השני', '', x1), ine('k', m, '>'), ine('k', M, '<')], hint: `קיצון ב־$x=${f(x0)}$ פירושו $f'(${f(x0)})=0$. אחר כך: שלושה פתרונות כשהישר $y=k$ עובר בין המינימום למקסימום.`, hb: 5,
      steps: [`$f'(x)=${3 * p}x^2${2 * q > 0 ? '+' : ''}${2 * q}x-a$`, `$f'(${f(x0)})=0$: $\\;${3 * p}\\cdot${sg(x0 * x0)}${2 * q > 0 ? '+' : ''}${2 * q}\\cdot${sg(x0)}-a=0\\Rightarrow a=${a}$`, `$f'(x)=${tp(D)}=0\\Rightarrow x=${f(x0)}$ או $x=${f(x1)}$`, signTable(D, [x0, x1]), `מקסימום ב־$y=${f(M, 3)}$, מינימום ב־$y=${f(m, 3)}$`, sketch(x => ev(c, x), [[x0, v0, v0 > v1 ? 'max' : 'min'], [x1, v1, v1 > v0 ? 'max' : 'min']]), `<b>ג.</b> הישר $y=k$ חותך 3 פעמים כשהוא בין המינימום למקסימום: $${f(m, 3)}<k<${f(M, 3)}$`] };
  }
]];
/* more templates, from the 4- and 5-unit question sheets */
Q.deriv[0].push(
  /* power rule */
  () => { const n = pick([4, 5, 6, 7]), a = pick([1, 2, 3, -1, -2, 4]), x0 = pick([1, -1, 2, -2]), v = a * n * x0 ** (n - 1); return { q: `גזרו את $y=${tp(Object.assign(Array(n + 1).fill(0), { [n]: a }))}$ וחשבו את שיפוע המשיק בנקודה שבה $x=${x0}$.`, a: [ans('שיפוע', '', v)], hint: 'החזקה יורדת למטה כמקדם, ומהחזקה מורידים 1.', steps: [`$y'=${tp(Object.assign(Array(n).fill(0), { [n - 1]: a * n }))}$`, `$y'(${x0})=${a * n}\\cdot${sg(x0)}^{${n - 1}}=${v}$`] }; },
  /* intersection with the x axis by taking x² out */
  () => { const a = pick([.5, 1, 2, -1, -.5]), r = pick([1, 2, 3, 4, -2, -3, 6]), c = [0, 0, -a * r, a]; return { q: `מצאו את נקודות החיתוך של הגרף $f(x)=${tp(c)}$ עם ציר ה־x.`, a: [ans('x שונה מ־0', '', r)], hint: 'מוציאים x² כגורם משותף.', steps: [E(`${tp(c)}=0`, '', 'משווים ל־0'), E(`x^2(${tp([-a * r, a])})=0`, '', 'מוציאים x² מחוץ לסוגריים'), `$x^2=0\\Rightarrow x=0$, או $${tp([-a * r, a])}=0\\Rightarrow x=${r}$`, `נקודות החיתוך: $(0,0)$ ו־$(${r},0)$.`] }; }
);
Q.deriv[1].push(
  /* y = k cuts the graph in exactly two points */
  () => { const F = fam(), M = F.max[1], m = F.min[1]; return { q: `נתונה $f(x)=${tp(F.c)}$. נקודות הקיצון שלה הן $${fmtP(F.max[0], M)}$ ו־$${fmtP(F.min[0], m)}$. לאילו ערכים של $k$ הישר $y=k$ חותך את גרף הפונקציה ב<b>בדיוק שתי</b> נקודות?`, a: [ans('k הגדול', '', M), ans('k הקטן', '', m)], hint: 'ישר אופקי חותך בשתי נקודות רק כשהוא עובר בדיוק דרך נקודת קיצון (שם הוא משיק).', steps: [`מסרטטים סקיצה: מקסימום ב־$y=${f(clean(M), 3)}$, מינימום ב־$y=${f(clean(m), 3)}$.`, `מעל המקסימום או מתחת למינימום: נקודה אחת. בין שניהם: 3 נקודות.`, `בדיוק בגובה של נקודת קיצון: הישר משיק שם, וחותך עוד פעם אחת. כלומר 2 נקודות: $k=${f(clean(M), 3)}$ או $k=${f(clean(m), 3)}$.`] }; }
);
Q.deriv = Q.deriv.map(l => l.map(t => () => { const o = t(); o.q = Q.tidy(o.q); o.steps = o.steps.map(s => /^<div class="scroll"|^<svg/.test(s) ? s : Q.tidy(s)); o.hint = Q.tidy(o.hint); if (o.mc) o.mc.opts = o.mc.opts.map(Q.tidy); return o; }));
Q.sample.deriv = Q.deriv.map(l => l.map(t => { const o = t(); return o.q + ' ' + o.hint; }));
}
