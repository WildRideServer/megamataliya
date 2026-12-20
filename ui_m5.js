/* מגמת עלייה — widgets for 10th grade: shifts, parameter family, Thales triangle */
{
const f = U.f, K = U.K, P = U.P;
let n = 0;
const bind = (el, ids, cb) => { ids.forEach(id => { const s = el.querySelector('#' + id), o = el.querySelector('#' + id + 'o'); s.addEventListener('input', () => { o.textContent = s.value; cb(); }); }); return () => Object.fromEntries(ids.map(id => [id.split('_').pop(), +el.querySelector('#' + id).value])); };
const curve = (fn, x0, x1) => { const p = []; for (let i = 0; i <= 120; i++) { const x = x0 + (x1 - x0) * i / 120; p.push([x, fn(x)]); } return p; };

/* y = a·f(x - p) + k with f(x) = x² */
U.W.shift = el => {
  const k = 'h' + (++n);
  el.innerHTML = `<div class="sim"><div class="stage"><div id="${k}" class="cartw"></div><div class="eqt" id="${k}t"></div></div><div class="ctl">${U.slider(k + '_a', 'מתיחה a (שלילי = הפוך)', -3, 3, .5, 1, '')}${U.slider(k + '_p', 'הזזה ימינה p', -5, 5, 1, 2, '')}${U.slider(k + '_k', 'הזזה למעלה k', -6, 6, 1, -3, '')}<div class="fb ok" id="${k}r"></div><p class="note">הקו המקווקו הוא $y=x^2$ המקורי.</p></div></div>`;
  el.querySelector('.note').innerHTML = U.M(el.querySelector('.note').textContent);
  const get = bind(el, [k + '_a', k + '_p', k + '_k'], draw);
  function draw() {
    let { a, p, k: kk } = get(); if (!a) a = .5;
    el.querySelector('#' + k).innerHTML = U.cart({ id: k, x0: -8, x1: 8, y0: -8, y1: 8, aria: 'פרבולה מוזזת', segs: [{ p: curve(x => x * x, -4, 4), c: 'var(--mute)', dash: 1, w: 2 }, { p: curve(x => a * (x - p) ** 2 + kk, -8, 8), c: 'var(--brand2)', w: 3.2 }, { p: [[0, 0], [p, 0]], c: 'var(--acc)', w: 3, k: 'p' }, { p: [[p, 0], [p, kk]], c: '#2f6fb3', w: 3, dash: 1, k: 'k' }], pts: [{ x: 0, y: 0, c: 'var(--mute)' }, { x: p, y: kk, t: P(p, kk), k: 'v' }] });
    const inner = p ? `x${p > 0 ? '-' : '+'}${Math.abs(p)}` : 'x';
    el.querySelector('#' + k + 't').innerHTML = U.tex(`y=${a === 1 ? '' : a === -1 ? '-' : f(a) + '\\cdot '}f(${K('p', inner)})${kk ? (kk > 0 ? '+' : '-') + K('k', Math.abs(kk)) : ''}`) + ' ' + U.tex(`=${a === 1 ? '' : a === -1 ? '-' : f(a)}(${inner})^2${kk ? (kk > 0 ? '+' : '') + kk : ''}`);
    el.querySelector('#' + k + 'r').innerHTML = `<b>קודקוד ${U.tex(P(p, kk))}</b><span>${p ? `${U.tex('f(' + inner + ')')} זז ${Math.abs(p)} ${p > 0 ? 'ימינה' : '<b>שמאלה</b>'}. ` : ''}${kk ? `${kk > 0 ? 'עולה' : 'יורד'} ${Math.abs(kk)}. ` : ''}${a < 0 ? 'מינוס לפני: הפרבולה הפוכה. ' : ''}${Math.abs(a) > 1 ? 'צרה יותר (מתיחה). ' : Math.abs(a) < 1 ? 'רחבה יותר. ' : ''}</span>`;
  }
  draw();
};

/* y = x² + bx + m: number of x-intercepts by the discriminant */
U.W.param = el => {
  const k = 'r' + (++n);
  el.innerHTML = `<div class="sim"><div class="stage"><div id="${k}" class="cartw"></div><div class="eqt" id="${k}t"></div></div><div class="ctl">${U.slider(k + '_b', 'המקדם b', -6, 6, 1, -4, '')}${U.slider(k + '_m', 'הפרמטר m', -6, 8, 1, 2, '')}<div class="fb" id="${k}r"></div><p class="note">מזיזים את $m$: כל ערך נותן פרבולה אחרת מאותה משפחה. שימו לב מתי היא מפסיקה לגעת בציר x.</p></div></div>`;
  el.querySelector('.note').innerHTML = U.M(el.querySelector('.note').textContent);
  const get = bind(el, [k + '_b', k + '_m'], draw);
  function draw() {
    const { b, m } = get(), D = b * b - 4 * m, xv = -b / 2, yv = m - b * b / 4, pts = [{ x: xv, y: yv, t: P(xv, yv), k: 'v', c: 'var(--acc)' }];
    if (D >= 0) { const r = Math.sqrt(D); [(-b - r) / 2, (-b + r) / 2].filter((x, i, a) => i === 0 || x !== a[0]).forEach(x => pts.push({ x, y: 0, c: '#2f6fb3', k: 'root' })); }
    el.querySelector('#' + k).innerHTML = U.cart({ id: k, x0: -8, x1: 8, y0: -8, y1: 8, aria: 'פרבולה עם פרמטר', segs: [{ p: curve(x => x * x + b * x + m, -8, 8), c: 'var(--brand2)', w: 3.2 }], pts });
    el.querySelector('#' + k + 't').innerHTML = U.tex(`y=x^2${b ? (b > 0 ? '+' : '') + b + 'x' : ''}${m ? (m > 0 ? '+' : '') + K('m', m) : ''}`);
    const r = el.querySelector('#' + k + 'r'); r.className = 'fb ' + (D < 0 ? 'no' : 'ok');
    r.innerHTML = `<b>${U.tex(`\\Delta=${b}^2-4\\cdot${m < 0 ? '(' + m + ')' : m}=${D}`)}</b><span>${D > 0 ? 'Δ חיובית: שתי נקודות חיתוך עם ציר x.' : D === 0 ? 'Δ שווה 0: הפרבולה משיקה לציר x בנקודה אחת.' : 'Δ שלילית: הפרבולה לא נוגעת בציר x.'}</span>`;
  }
  draw();
};

/* y = x⁴ + b x² + c, with t = x² */
U.W.biquad = el => {
  const k = 'q' + (++n);
  el.innerHTML = `<div class="sim"><div class="stage"><div id="${k}" class="cartw"></div><div class="eqt" id="${k}t"></div></div><div class="ctl">${U.slider(k + '_b', 'המקדם של x²', -10, 6, 1, -5, '')}${U.slider(k + '_c', 'המספר החופשי', -10, 10, 1, 4, '')}<div class="fb ok" id="${k}r"></div></div></div>`;
  const get = bind(el, [k + '_b', k + '_c'], draw);
  function draw() {
    const { b, c } = get(), D = b * b - 4 * c, ts = D < 0 ? [] : [...new Set([(-b - Math.sqrt(D)) / 2, (-b + Math.sqrt(D)) / 2])], xs = [];
    ts.forEach(t => { if (t > 1e-9) xs.push(-Math.sqrt(t), Math.sqrt(t)); else if (Math.abs(t) < 1e-9) xs.push(0); });
    el.querySelector('#' + k).innerHTML = U.cart({ id: k, x0: -5, x1: 5, y0: -10, y1: 12, aria: 'גרף של משוואה ממעלה רביעית', segs: [{ p: curve(x => x ** 4 + b * x * x + c, -5, 5), c: 'var(--brand2)', w: 3.2 }], pts: xs.map(x => ({ x, y: 0, c: '#2f6fb3', t: f(x), dy: 18 })) });
    el.querySelector('#' + k + 't').innerHTML = U.tex(`x^4${b ? (b > 0 ? '+' : '') + b + 'x^2' : ''}${c ? (c > 0 ? '+' : '') + c : ''}=0`);
    const r = el.querySelector('#' + k + 'r'); r.className = 'fb ' + (xs.length ? 'ok' : 'no');
    r.innerHTML = `<b>${U.tex('t=x^2:\\;' + (ts.length ? ts.map(t => 't=' + f(t)).join(',\\;') : '\\text{no } t'))}</b>${ts.map(t => t > 1e-9 ? `${U.tex('t=' + f(t))} נותן ${U.tex('x=\\pm' + f(Math.sqrt(t)))}` : Math.abs(t) < 1e-9 ? `${U.tex('t=0')} נותן ${U.tex('x=0')}` : `${U.tex('t=' + f(t))} שלילי, נפסל`).map(x => `<div>${x}</div>`).join('') || '<div>אין פתרון ל־t</div>'}<div><b>סך הכול ${xs.length} פתרונות ל־x</b></div>`;
  }
  draw();
};

/* triangle with a movable parallel segment DE */
U.W.thales = el => {
  const k = 't' + (++n), A = [170, 24], B = [30, 268], Cc = [318, 268], AB = 10, AC = 8, BC = 12;
  el.innerHTML = `<div class="sim"><div class="stage"><svg viewBox="0 0 350 290" id="${k}" class="fig" direction="ltr" role="img" aria-label="משולש עם קטע מקביל לבסיס"></svg></div><div class="ctl">${U.slider(k + '_t', 'איפה הקו המקביל', .15, .85, .05, .4, '')}<div class="ros" id="${k}r"></div><div class="fb ok" id="${k}q"></div></div></div>`;
  const get = bind(el, [k + '_t'], draw);
  const L = (p, q, c, w, key) => `<line ${key ? `data-k="${key}"` : ''} x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const T = (p, s, dx, dy, c, key) => `<text ${key ? `data-k="${key}"` : ''} x="${p[0] + dx}" y="${p[1] + dy}" class="fl" fill="${c || 'var(--ink)'}" text-anchor="middle">${s}</text>`;
  function draw() {
    const { t } = get(), D = [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])], E = [A[0] + t * (Cc[0] - A[0]), A[1] + t * (Cc[1] - A[1])];
    const AD = AB * t, DB = AB - AD, AE = AC * t, EC = AC - AE, DE = BC * t;
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    let s = `<path d="M${A}L${B}L${Cc}Z" fill="color-mix(in srgb,var(--brand2) 10%,transparent)" stroke="none"/>`;
    s += L(A, D, '#2f6fb3', 4, 'ad') + L(D, B, '#7ab0e6', 4, 'db') + L(A, E, '#c2532f', 4, 'ae') + L(E, Cc, '#e8a184', 4, 'ec') + L(B, Cc, 'var(--ink)', 3, 'bc') + L(D, E, 'var(--acc)', 4, 'de');
    s += T(A, 'A', 0, -6) + T(B, 'B', -12, 14) + T(Cc, 'C', 12, 14) + T(D, 'D', -14, 4) + T(E, 'E', 14, 4);
    s += T(mid(A, D), f(AD, 1), -22, 0, '#2f6fb3', 'ad') + T(mid(D, B), f(DB, 1), -22, 0, '#2f6fb3', 'db') + T(mid(A, E), f(AE, 1), 22, 0, '#c2532f', 'ae') + T(mid(E, Cc), f(EC, 1), 24, 0, '#c2532f', 'ec') + T(mid(D, E), f(DE, 1), 0, -8, 'var(--acc2)', 'de') + T(mid(B, Cc), BC, 0, 18, 'var(--ink)', 'bc');
    el.querySelector('#' + k).innerHTML = s;
    el.querySelector('#' + k + 'r').innerHTML = U.ro('AD : DB', f(AD / DB)) + U.ro('AE : EC', f(AE / EC)) + U.ro('DE : BC', f(DE / BC)) + U.ro('AD : AB', f(t));
    el.querySelector('#' + k + 'q').innerHTML = `<b>${U.tex(`\\frac{${K('ad', 'AD')}}{${K('db', 'DB')}}=\\frac{${K('ae', 'AE')}}{${K('ec', 'EC')}}=${f(AD / DB)}`)}</b><span>תאלס: היחסים שווים בכל מקום של הקו, כל עוד ${U.tex(K('de', 'DE') + '\\parallel ' + K('bc', 'BC'))}.</span>`;
  }
  draw();
};
}
