/* מגמת עלייה — grade 10, 5 units, the book's intro chapter (algebra):
   equations solved by substitution, irrational equations (with checking), equations and inequalities with parameters.
   Also sets up Q.K, small helpers shared with func10.js. */
{
const f = U.f, E = Q.E;
const { ans, ri, pick, nz, choice, shuffleMC } = Q.H;
const DD = (() => { try { return D; } catch (e) { return {}; } })();
const tidy = o => { o.q = Q.tidy(o.q); o.steps = o.steps.map(s => /^<(svg|div)/.test(s) ? s : Q.tidy(s)); o.hint = Q.tidy(o.hint); if (o.mc) o.mc.opts = o.mc.opts.map(Q.tidy); if (o.alt) o.alt.steps = o.alt.steps.map(Q.tidy); return o; };
const reg = (id, lv) => { Q[id] = lv.map(l => l.map(t => () => tidy(t()))); Q.sample[id] = Q[id].map(l => l.map(t => { const o = t(); return o.q + ' ' + o.hint; })); };
const frT = v => { if (Number.isInteger(v)) return String(v); for (let d = 2; d <= 30; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) return `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`; } return f(v, 3); };
const sg = v => v < 0 ? `(${frT(v)})` : frT(v);
/* a polynomial from coefficients, lowest power first: [c, b, a] → ax^2+bx+c */
const P = (c, v = 'x') => { let s = ''; for (let k = c.length - 1; k >= 0; k--) { const a = c[k]; if (!a) continue; const ab = Math.abs(a), pw = k === 0 ? '' : k === 1 ? v : `${v}^{${k}}`; s += (a < 0 ? '-' : s ? '+' : '') + (k && ab === 1 ? '' : frT(ab)) + pw; } return s || '0'; };
const xm = (v, x = 'x') => v === 0 ? x : `${x}${v > 0 ? '-' : '+'}${frT(Math.abs(v))}`;
const curve = (fn, x0, x1, n = 200) => { const p = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = fn(x); if (isFinite(y)) p.push([x, y]); } return p; };
const signRow = (cuts, signs, lab = "f(x)") => { cuts = cuts.map(String); return `<div class="scroll"><table class="sgn"><tr><th>${U.tex('x')}</th>${cuts.map(c => `<td></td><td>${U.tex(c.replace(/^!/, ''))}</td>`).join('')}<td></td></tr><tr><th>${U.tex(lab)}</th>${signs.map((g, i) => `<td>${g === '+' ? '<b class="pos">+</b>' : g === '-' ? '<b class="neg">−</b>' : g}</td>${i < cuts.length ? `<td>${cuts[i][0] === '!' ? '×' : '0'}</td>` : ''}`).join('')}</tr></table></div>`; };
const r = v => +(+v).toFixed(3);
const lst = a => [...new Set(a)].sort((x, y) => x - y);
const solsT = a => a.length ? a.map(v => `$x=${frT(v)}$`).join(', ') : 'אין פתרון';
Q.K = { tidy, reg, frT, sg, P, xm, curve, signRow, lst, solsT };
const sl = (el, ids, cb) => { ids.forEach(id => { const s = el.querySelector('#' + id); s.addEventListener('input', () => { el.querySelector('#' + id + 'o').textContent = s.value; cb(); }); }); };
Q.K.sl = sl;

/* ================= 1. substitution ================= */
C.T.subst = {
  title: 'משוואות בהצבה', color: '#4f5fb0', sum: 'כשאותו ביטוי חוזר שוב ושוב, מציבים במקומו אות אחת ($t$), פותרים משוואה ריבועית רגילה, וחוזרים ל־$x$.',
  kw: ['הצבה', 'משוואה בהצבה', 'משוואות מיוחדות', 'משוואה ממעלה רביעית', 'החלפת משתנה', 'משוואה דו ריבועית', 'ביטוי חוזר', 'משוואה ממעלה שנייה', 'אלגברה', 'כיתה י'],
  intro: 'יש משוואות שנראות מפחידות, ממעלה רביעית או שישית, או עם סוגריים בריבוע. אבל אם מסתכלים טוב, אותו ביטוי מופיע בהן שוב ושוב. הטריק: <b>קוראים לביטוי הזה $t$</b>. פתאום יש משוואה ריבועית רגילה. פותרים אותה, ואז <b>חוזרים</b> ומוצאים את $x$ מכל ערך של $t$.',
  blocks: [
    { h: 'מזהים ביטוי חוזר', lv: 'בסיסי', p: 'ב־$x^6+9x^3+8=0$ הביטוי $x^3$ חוזר: $(x^3)^2+9x^3+8=0$. מסמנים $t=x^3$ ומקבלים $t^2+9t+8=0$. כך גם ב־$(x-1)^2-5(x-1)-6=0$: מסמנים $t=x-1$.' },
    { h: 'פותרים ב־$t$, וחוזרים ל־$x$', lv: 'בסיסי', p: 'מ־$t^2+9t+8=0$ יוצא $t=-1$ או $t=-8$. עכשיו <b>חוזרים</b>: $x^3=-1\\Rightarrow x=-1$, ו־$x^3=-8\\Rightarrow x=-2$. הטעות הכי נפוצה: לעצור ב־$t$ ולכתוב אותו כתשובה.' },
    { h: 'ביטוי ריבועי חוזר', lv: 'כיתה י׳', p: '$(x^2+x)^2-8(x^2+x)+12=0$: מסמנים $t=x^2+x$, ומקבלים $t=2$ או $t=6$. כל אחד נותן משוואה ריבועית: $x^2+x=2$ ו־$x^2+x=6$. כך אפשר לקבל עד <b>4</b> פתרונות. לפעמים הביטוי "מוסתר": $-2x^2-2x=-2(x^2+x)$.' },
    { h: 'הצבה עם שבר', lv: 'רמת מבחן', p: 'ב־$t+\\frac{8}{t}=6$ כופלים ב־$t$ (ובודקים ש־$t\\ne0$): $t^2-6t+8=0$, כלומר $t=2$ או $t=4$. אם $t=x-3$, אז $x=5$ או $x=7$. כשהמכנה הוא $t^2$, כופלים ב־$t^2$.' }
  ],
  formulas: [['t=\\text{expr}', 'מסמנים'], ['at^2+bt+c=0', 'פותרים'], ['\\text{expr}=t_1,\\;\\text{expr}=t_2', 'חוזרים ל־x']],
  table: { cap: 'מה מציבים?', head: ['המשוואה', 'ההצבה'], rows: [['$x^6+9x^3+8=0$', '$t=x^3$'], ['$(x-1)^2-5(x-1)-6=0$', '$t=x-1$'], ['$(x^2+x)^2-8(x^2+x)+12=0$', '$t=x^2+x$'], ['$t+\\frac8t=6$', 'כופלים ב־$t$']] },
  widget: 'subst', exGen: 'substEx', ex: { q: '', steps: [] },
  traps: ['עוצרים ב־$t$ ושוכחים לחזור ל־$x$.', 'מ־$t=x^2$ שלילי כותבים פתרון. אין $x$ שבריבוע נותן מספר שלילי!', 'מפספסים ביטוי מוסתר כמו $-2x^2-2x$.']
};
/* (x^2+bx)^2 + A(x^2+bx) + B = 0 built from two "seeds" m: t = m(m+b) */
const quartic = () => { for (let k = 0; k < 60; k++) { const b = nz(-5, 5), m1 = ri(-6, 6), m2 = ri(-6, 6), t1 = m1 * (m1 + b), t2 = m2 * (m2 + b); if (t1 === t2) continue; const A = -(t1 + t2), B = t1 * t2; if (Math.abs(B) > 200) continue; const xs = lst([m1, -b - m1, m2, -b - m2]); return { b, t1, t2, A, B, xs }; } return { b: 1, t1: 2, t2: 6, A: -8, B: 12, xs: [-3, -2, 1, 2] }; };
Q.substEx = () => { const { b, t1, t2, A, B, xs } = quartic(), e = P([0, b, 1]); return { q: `פתרו: $(${e})^2${A ? (A > 0 ? '+' : '-') + Math.abs(A) + `(${e})` : ''}${B ? (B > 0 ? '+' : '') + B : ''}=0$. מהו הפתרון <b>הגדול</b> ומהו הפתרון <b>הקטן</b>?`, a: [ans('הגדול', '', xs[xs.length - 1]), ans('הקטן', '', xs[0])], hint: `מסמנים $t=${e}$.`, steps: [`$t=${e}$: $\\;${P([B, A, 1], 't')}=0\\Rightarrow t=${t1}$ או $t=${t2}$`, `$${e}=${t1}$ וגם $${e}=${t2}$: כל אחת משוואה ריבועית.`, `הפתרונות: ${solsT(xs)}`] }; };
reg('subst', [[
  () => { const c = nz(-6, 6), r1 = ri(-6, 6), r2 = ri(-6, 6), S = r1 + r2, Pp = r1 * r2, xs = lst([r1 + c, r2 + c]), t = xm(c); return { q: `פתרו בעזרת הצבה: $(${t})^2${S ? (-S > 0 ? '+' : '-') + Math.abs(S) + `(${t})` : ''}${Pp ? (Pp > 0 ? '+' : '') + Pp : ''}=0$. מהו הפתרון ${xs.length > 1 ? 'הגדול' : 'היחיד'}?`, a: [ans('x', '', xs[xs.length - 1])], hint: `מסמנים $t=${t}$.`, steps: [`$t=${t}$: $\\;${P([Pp, -S, 1], 't')}=0\\Rightarrow t=${r1}$ או $t=${r2}$`, `חוזרים: $x=t${c > 0 ? '+' : '-'}${Math.abs(c)}$`, `הפתרונות: ${solsT(xs)}`], hb: 0 }; },
  () => { const cubes = [-27, -8, -1, 1, 8, 27, 64, -64]; let t1, t2; do { t1 = pick(cubes); t2 = pick(cubes); } while (t1 === t2); const A = -(t1 + t2), B = t1 * t2, xs = lst([Math.cbrt(t1), Math.cbrt(t2)].map(Math.round)); return { q: `פתרו: $x^6${A ? (A > 0 ? '+' : '-') + Math.abs(A) + 'x^3' : ''}${B > 0 ? '+' : '-'}${Math.abs(B)}=0$. מה הפתרון הקטן?`, a: [ans('x', '', xs[0])], hint: 'x⁶ = (x³)². מסמנים t = x³.', steps: [`$t=x^3$: $\\;${P([B, A, 1], 't')}=0\\Rightarrow t=${t1}$ או $t=${t2}$`, `$x^3=${t1}\\Rightarrow x=${Math.round(Math.cbrt(t1))}$, $\\;x^3=${t2}\\Rightarrow x=${Math.round(Math.cbrt(t2))}$`], hb: 0 }; },
  () => { const k = pick([[`x^6+9x^3+8=0`, 't=x^3'], [`x^4-5x^2+4=0`, 't=x^2'], [`(x-2)^2-3(x-2)-4=0`, 't=x-2'], [`(x^2+x)^2-8(x^2+x)+12=0`, 't=x^2+x'], [`x^{10}+x^5-2=0`, 't=x^5'], [`(2x+1)^2+(2x+1)-6=0`, 't=2x+1']]); const opts = ['t=x^3', 't=x^2', 't=x-2', 't=x^2+x', 't=x^5', 't=2x+1'].filter(o => o !== k[1]); return { q: `איזו הצבה הופכת את $${k[0]}$ למשוואה ריבועית?`, mc: shuffleMC([`$${k[1]}$`, ...opts.slice(0, 3).map(o => `$${o}$`)], 0), hint: 'מחפשים ביטוי שמופיע פעם בריבוע ופעם לבד.', steps: [`הביטוי שחוזר: $${k[1].slice(2)}$. לכן $${k[1]}$.`], hb: 2 }; }
], [
  () => Q.substEx(),
  () => { for (;;) { const c = nz(-5, 5), t1 = nz(-6, 6), t2 = nz(-6, 6); if (t1 === t2) continue; const S = t1 + t2, Pp = t1 * t2, t = xm(c), xs = lst([t1 + c, t2 + c]); return { q: `פתרו: $(${t})+\\frac{${Pp}}{${t}}=${S}$. מהו הפתרון הגדול?`, a: [ans('x', '', xs[1])], hint: `מסמנים $t=${t}$ וכופלים ב־$t$.`, steps: [`$t+\\frac{${Pp}}{t}=${S}\\;\\big/\\cdot t\\;\\Rightarrow\\;${P([Pp, -S, 1], 't')}=0$`, `$t=${t1}$ או $t=${t2}$ (שניהם שונים מ־0, ולכן מותרים)`, `$x=t${c > 0 ? '+' : '-'}${Math.abs(c)}$: ${solsT(xs)}`], hb: 2 }; } },
  () => { const s = pick([[1, 4], [1, 9], [4, 9], [1, 16], [4, 16], [9, 16], [1, 25], [4, 25], [9, 25], [16, 25], [1, 36], [4, 36], [9, 36]]), a = ri(1, 4), A = -a * (s[0] + s[1]), B = a * s[0] * s[1], xs = lst([-Math.sqrt(s[1]), -Math.sqrt(s[0]), Math.sqrt(s[0]), Math.sqrt(s[1])]); return { q: `פתרו: $${a === 1 ? '' : a}x^4${A > 0 ? '+' : '-'}${Math.abs(A)}x^2+${B}=0$. כמה פתרונות יש, ומהו הגדול?`, a: [ans('מספר פתרונות', '', 4), ans('הגדול', '', xs[3])], hint: 't = x², ושני ערכי t חיוביים נותנים ארבעה פתרונות.', steps: [`$t=x^2$: $\\;${P([B, A, a], 't')}=0\\Rightarrow t=${s[0]}$ או $t=${s[1]}$`, `$x^2=${s[0]}\\Rightarrow x=\\pm${Math.sqrt(s[0])}$, $\\;x^2=${s[1]}\\Rightarrow x=\\pm${Math.sqrt(s[1])}$`], hb: 2 }; }
], [
  () => { const { b, t1, t2, A, B, xs } = quartic(), e = P([0, b, 1]), m = pick([1, 2, 3].filter(v => v !== -A)) * pick([1, -1]); const rest = A - m; /* write A·t as m·t + (A−m)·t with (A−m)t expanded */ return { q: `פתרו: $(${e})^2${m > 0 ? '+' : '-'}${Math.abs(m) === 1 ? '' : Math.abs(m)}(${e})${rest ? (rest > 0 ? '+' : '') + P([0, rest * b, rest]).replace(/^\+/, '') : ''}${B ? (B > 0 ? '+' : '') + B : ''}=0$.<br>מהו הפתרון הגדול ומהו הקטן?`, a: [ans('הגדול', '', xs[xs.length - 1]), ans('הקטן', '', xs[0])], hint: `יש כאן ביטוי מוסתר: מוציאים גורם משותף ממה שנשאר ומקבלים עוד $(${e})$.`, steps: [rest ? `$${P([0, rest * b, rest])}=${rest}(${e})$, ולכן הכול ביחד: $(${e})^2${A > 0 ? '+' : '-'}${Math.abs(A)}(${e})${B ? (B > 0 ? '+' : '') + B : ''}=0$` : 'אין חלק מוסתר.', `$t=${e}$: $\\;t=${t1}$ או $t=${t2}$`, `הפתרונות: ${solsT(xs)}`], hb: 2 }; },
  () => { for (;;) { const b = nz(-5, 5), p = nz(-6, 6), q = nz(-6, 6), m1 = ri(-5, 5), m2 = ri(-5, 5), t1 = m1 * (m1 + b), t2 = m2 * (m2 + b); if (t1 === t2 || p === q) continue; /* (t+p)(t+q)=R must have roots t1,t2: t^2+(p+q)t+pq-R, sum = -(p+q) */ if (t1 + t2 !== -(p + q)) { const pp = -(t1 + t2) - q; if (pp === q || !pp) continue; const R = pp * q - t1 * t2, e = P([0, b, 1]), xs = lst([m1, -b - m1, m2, -b - m2]); return { q: `פתרו: $(${e}${pp > 0 ? '+' : '-'}${Math.abs(pp)})(${e}${q > 0 ? '+' : '-'}${Math.abs(q)})=${R}$. מהו הפתרון הגדול?`, a: [ans('x', '', xs[xs.length - 1])], hint: `מסמנים $t=${e}$, ופותחים סוגריים.`, steps: [`$(t${pp > 0 ? '+' : '-'}${Math.abs(pp)})(t${q > 0 ? '+' : '-'}${Math.abs(q)})=${R}\\Rightarrow ${P([pp * q - R, pp + q, 1], 't')}=0$`, `$t=${t1}$ או $t=${t2}$`, `הפתרונות: ${solsT(xs)}`], hb: 2 }; } } },
  () => { const s = pick([1, 2, 3, 4]), u = s * s, A = pick([1, 2, 3]), c = A * u + 0; /* a^2 - k/a^2 ... : 3 + 4/a^2 - a^2 = 0 → a^4 - 3a^2 - 4 = 0 */ const t1 = u, t2 = -pick([1, 2, 3, 4, 5]), S = t1 + t2, Pp = t1 * t2; return { q: `פתרו: $${S}${-Pp > 0 ? '+' : '-'}\\frac{${Math.abs(Pp)}}{a^2}-a^2=0$. מה הפתרון החיובי?`, a: [ans('a', '', s)], hint: 'כופלים ב־a², ואז t = a².', steps: [`$\\cdot a^2:\\;${S}a^2${-Pp > 0 ? '+' : '-'}${Math.abs(Pp)}-a^4=0\\Rightarrow a^4${S > 0 ? '-' : '+'}${Math.abs(S) === 1 ? '' : Math.abs(S)}a^2${Pp > 0 ? '+' : '-'}${Math.abs(Pp)}=0$`.replace(/[+-]0a\^2/, ''), `$t=a^2$: $t=${t1}$ או $t=${t2}$ (שלילי, נפסל)`, `$a^2=${u}\\Rightarrow a=\\pm${s}$. החיובי: $${s}$`], hb: 3 }; }
]]);
DD.subst = [
  () => ({ cap: 'ביטוי חוזר', fig: `<div class="bigm sm">${U.tex('x^6+9x^3+8=0\\;\\to\\;t^2+9t+8=0')}</div>`, f: 't=x^3', steps: ['$x^6=(x^3)^2$.', 'אז $x^3$ מופיע פעמיים.'] }),
  () => ({ cap: 'חוזרים ל־x', fig: `<div class="bigm sm">${U.tex('t=-1,-8\\;\\to\\;x=-1,-2')}</div>`, f: 'x^3=t', steps: ['פותרים ב־$t$.', 'מכל $t$ מוצאים $x$.'] }),
  () => ({ cap: 'עד 4 פתרונות', fig: `<div class="bigm sm">${U.tex('x^2+x=2\\;\\text{or}\\;x^2+x=6')}</div>`, f: 't=x^2+x', steps: ['$x^2+x=2$: $x=1,-2$.', '$x^2+x=6$: $x=2,-3$.'] }),
  () => ({ cap: 'שבר', fig: `<div class="bigm sm">${U.tex('t+\\frac8t=6\\;\\Rightarrow\\;t^2-6t+8=0')}</div>`, f: '\\cdot t', steps: ['כופלים ב־$t$.', 'בודקים ש־$t\\ne0$.'] })
];
U.W.subst = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="sbw"></div></div><div class="ctl">${U.slider('sb_b', 'b בתוך t = x² + bx', -4, 4, 1, 1, '')}${U.slider('sb_1', 't₁', -6, 12, 1, 2, '')}${U.slider('sb_2', 't₂', -6, 12, 1, 6, '')}<div class="fb ok" id="sbr"></div></div></div>`;
  const draw = () => { const b = +el.querySelector('#sb_b').value, T = [+el.querySelector('#sb_1').value, +el.querySelector('#sb_2').value], fn = x => x * x + b * x, xs = [], cols = ['#d9772b', '#7a4aa6'];
    T.forEach(t => { const D = b * b + 4 * t; if (D >= 0) [(-b - Math.sqrt(D)) / 2, (-b + Math.sqrt(D)) / 2].forEach(x => xs.push([x, t])); });
    el.querySelector('#sbw').innerHTML = U.cart({ id: 'sbc', w: 340, h: 300, x0: -7, x1: 7, y0: -8, y1: 14, segs: [{ p: curve(fn, -7, 7), c: 'var(--brand2)', w: 3 }, ...T.map((t, i) => ({ p: [[-7, t], [7, t]], c: cols[i], w: 2, dash: 1 }))], pts: xs.map(p => ({ x: p[0], y: p[1], c: cols[T.indexOf(p[1])] })) });
    const u = lst(xs.map(p => Math.round(p[0] * 100) / 100)); el.querySelector('#sbr').innerHTML = U.M(`<b>${u.length} פתרונות ל־x</b><span>הפרבולה היא $t=${P([0, b, 1])}$. כל קו אופקי הוא ערך של $t$, וכל חיתוך שלו עם הפרבולה הוא פתרון ל־$x$. ${T.some(t => b * b + 4 * t < 0) ? 'קו שמתחת לקודקוד לא חותך: מה־$t$ הזה אין פתרון.' : ''}</span>`); };
  sl(el, ['sb_b', 'sb_1', 'sb_2'], draw); draw();
};

/* ================= 2. irrational equations ================= */
C.T.irr = {
  title: 'משוואות אי־רציונליות', color: '#3f6aa8', sum: 'משוואה עם $x$ מתחת לשורש: מבודדים את השורש, מעלים בריבוע, פותרים, ו<b>חובה לבדוק</b>, כי העלאה בריבוע מוסיפה פתרונות זרים.',
  kw: ['משוואה אי רציונלית', 'משוואות עם שורש', 'שורש', 'העלאה בריבוע', 'פתרון זר', 'בדיקה', 'משוואות אי־רציונליות', 'אלגברה', 'כיתה י'],
  intro: 'משוואה <b>אי־רציונלית</b> היא משוואה שבה $x$ נמצא מתחת לשורש. הדרך: משאירים את השורש לבד בצד אחד, מעלים את שני הצדדים בריבוע, ופותרים. אבל יש מלכודת: ההעלאה בריבוע יכולה "להמציא" פתרונות שלא באמת עובדים. לכן <b>תמיד מציבים בחזרה ובודקים</b>.',
  blocks: [
    { h: 'שורש שווה למספר', lv: 'בסיסי', p: '$\\sqrt{2x+3}=5$: מעלים בריבוע: $2x+3=25$, ולכן $x=11$. בדיקה: $\\sqrt{25}=5$ ✓. ואם $\\sqrt{2x+3}=-5$? <b>אין פתרון</b>, כי שורש אף פעם לא שלילי.' },
    { h: 'למה צריך לבדוק', lv: 'בסיסי', p: '$\\sqrt{x+2}=x$ → $x+2=x^2$ → $x=2$ או $x=-1$. בודקים: $\\sqrt4=2$ ✓, אבל $\\sqrt1=1\\ne-1$ ✗. הפתרון $x=-1$ הוא <b>פתרון זר</b>: הוא פותר את $x+2=x^2$, אבל לא את המשוואה המקורית.' },
    { h: 'שורש שווה לביטוי', lv: 'כיתה י׳', p: 'כשבצד השני יש ביטוי עם $x$, מעלים בריבוע את כל הביטוי: $(x+1)^2=x^2+2x+1$. בדיקה מהירה: צד ימין חייב לצאת <b>לא שלילי</b> בפתרון. אם הוא שלילי, הפתרון זר.' },
    { h: 'הצבה עם שורש', lv: 'רמת מבחן', p: 'ב־$x-5\\sqrt x+6=0$ מסמנים $t=\\sqrt x$ (ולכן $x=t^2$): $t^2-5t+6=0$, $t=2$ או $t=3$, ואז $x=4$ או $x=9$. אם יוצא $t$ שלילי, פוסלים אותו, כי $\\sqrt x\\ge0$.' }
  ],
  formulas: [['\\sqrt{A}=B\\Rightarrow A=B^2', 'מעלים בריבוע'], ['B\\ge0', 'תנאי לפתרון'], ['(a+b)^2=a^2+2ab+b^2', 'פתיחת ריבוע']],
  table: { cap: 'סדר העבודה', head: ['שלב', 'מה עושים'], rows: [['1', 'מבודדים את השורש'], ['2', 'מעלים בריבוע'], ['3', 'פותרים'], ['4', 'מציבים במקורית ובודקים']] },
  widget: 'irr', exGen: 'irrEx', ex: { q: '', steps: [] },
  traps: ['שוכחים לבדוק ומשאירים פתרון זר.', 'מעלים בריבוע בלי לבודד את השורש קודם.', '$(x+3)^2$ זה לא $x^2+9$. שוכחים את האיבר האמצעי.']
};
/* √(ax+b) = x + d with one good root r (r+d ≥ 0) and one extraneous root s (s+d < 0) */
const irrLin = () => { for (;;) { const d = ri(-4, 4), r = ri(-d, -d + 7), s = ri(-d - 7, -d - 1), a = 2 * d + r + s, b = d * d - r * s; if (!a || r === s) continue; return { a, b, d, r, s }; } };
const rad = (a, b) => P([b, a]);
Q.irrEx = () => { const { a, b, d, r, s } = irrLin(); return { q: `פתרו את המשוואה $\\sqrt{${rad(a, b)}}=${P([d, 1])}$.`, a: [ans('x', '', r)], hint: 'מעלים בריבוע, פותרים, ובודקים את שני הפתרונות.', steps: [`$${rad(a, b)}=(${P([d, 1])})^2=${P([d * d, 2 * d, 1])}$`, `$${P([d * d - b, 2 * d - a, 1])}=0\\Rightarrow x=${r}$ או $x=${s}$`, `בדיקה: $x=${r}$: $\\sqrt{${a * r + b}}=${r + d}$ ✓. $\\;x=${s}$: צד ימין $${s + d}<0$ ✗ (זר).`, `הפתרון: $x=${r}$`] }; };
reg('irr', [[
  () => { const a = pick([1, 2, 3, 4, 5]), c = ri(1, 9), x = ri(-8, 12), b = c * c - a * x; return { q: `פתרו: $\\sqrt{${rad(a, b)}}=${c}$.`, a: [ans('x', '', x)], hint: 'מעלים את שני הצדדים בריבוע.', steps: [E(`${rad(a, b)}=${c * c}`, '', 'בריבוע'), `$x=${x}$. בדיקה: $\\sqrt{${c * c}}=${c}$ ✓`], hb: 0 }; },
  () => { const c = ri(1, 9), a = ri(1, 5); return { q: `כמה פתרונות יש למשוואה $\\sqrt{${a === 1 ? '' : a}x+${ri(1, 20)}}=-${c}$?`, mc: shuffleMC(['אין פתרון', 'פתרון אחד', 'שני פתרונות', 'אינסוף פתרונות'], 0), hint: 'מה הסימן של שורש?', steps: ['שורש (ריבועי) הוא תמיד $\\ge0$, ולכן לא יכול להיות שווה למספר שלילי.', '<b>אין פתרון</b>.'], hb: 1 }; },
  () => { const m = ri(1, 12), k = ri(-20, m * m - 1); return { q: `פתרו: $\\sqrt{x^2${k ? (k > 0 ? '+' : '') + k : ''}}=${m}$. מה הפתרון החיובי?`, a: [ans('x', '', r(Math.sqrt(m * m - k)))], hint: 'בריבוע: x² + k = m².', steps: [`$x^2${k ? (k > 0 ? '+' : '') + k : ''}=${m * m}\\Rightarrow x^2=${m * m - k}$`, `$x=\\pm${Number.isInteger(Math.sqrt(m * m - k)) ? Math.sqrt(m * m - k) : `\\sqrt{${m * m - k}}`}$. שני הפתרונות עובדים (צד ימין חיובי).`], hb: 0 }; },
  () => { const x = ri(-3, 10), a = ri(1, 5), c = pick([1, 2, 3, 4, 5, 6].filter(v => v !== a)), V = ri(0, 25), b = V - a * x, B = V - c * x; return { q: `פתרו: $\\sqrt{${rad(a, b)}}=\\sqrt{${rad(c, B)}}$.`, a: [ans('x', '', x)], hint: 'בריבוע: מה שבתוך השורשים שווה.', steps: [E(`${rad(a, b)}=${rad(c, B)}`, '', 'בריבוע'), `$x=${x}$. בדיקה: בשני הצדדים $\\sqrt{${V}}$ ✓`], hb: 0 }; },
], [
  () => Q.irrEx(),
  () => { for (;;) { const t1 = ri(1, 9), t2 = ri(-6, 9); if (t1 === t2) continue; const S = t1 + t2, Pp = t1 * t2, xs = [t1, t2].filter(t => t >= 0).map(t => t * t).sort((a, b) => a - b); return { q: `פתרו: $x${S ? (-S > 0 ? '+' : '-') + (Math.abs(S) === 1 ? '' : Math.abs(S)) + '\\sqrt x' : ''}${Pp ? (Pp > 0 ? '+' : '') + Pp : ''}=0$. מהו הפתרון הגדול?`, a: [ans('x', '', xs[xs.length - 1])], hint: 't = √x, ואז x = t².', steps: [`$t=\\sqrt x$: $\\;${P([Pp, -S, 1], 't')}=0\\Rightarrow t=${t1}$ או $t=${t2}$`, `${[t1, t2].filter(t => t < 0).length ? `$t=${Math.min(t1, t2)}<0$ נפסל, כי $\\sqrt x\\ge0$. ` : ''}$x=t^2$: ${xs.map(v => `$x=${v}$`).join(', ')}`], hb: 2 }; } },
  () => { const { a, b, d, r, s } = irrLin(); return { q: `כמה פתרונות יש למשוואה $\\sqrt{${rad(a, b)}}=${P([d, 1])}$?`, a: [ans('מספר פתרונות', '', 1), ans('הפתרון', '', r)], hint: 'אחרי העלאה בריבוע יוצאים שני מועמדים. בודקים כל אחד.', steps: [`$${P([d * d - b, 2 * d - a, 1])}=0\\Rightarrow x=${r}$ או $x=${s}$`, `$x=${s}$: $${P([d, 1])}=${s + d}<0$, ולכן זר. נשאר פתרון אחד: $x=${r}$.`], hb: 2 }; }
], [
  () => { for (;;) { const m = ri(1, 3), x = ri(0, 8), k = ri(1, 30), c = ri(1, 12), rhs = c; /* √(x²+k) + m x = c →  √(x²+k) = c − m x */ const L = Math.sqrt(x * x + k); if (!Number.isInteger(L) || c - m * x !== L) { const xx = ri(0, 6), kk = pick([7, 9, 16, 20, 33, 36, 45, 48, 64]); const LL = Math.sqrt(xx * xx + kk); if (!Number.isInteger(LL)) continue; const cc = LL + m * xx; /* other root of (cc − m x)^2 = x² + kk */ const A = m * m - 1, B = -2 * cc * m, C0 = cc * cc - kk; let other = null; if (A) { const D = B * B - 4 * A * C0; if (D >= 0) other = [(-B - Math.sqrt(D)) / (2 * A), (-B + Math.sqrt(D)) / (2 * A)].find(v => Math.abs(v - xx) > 1e-6); } return { q: `פתרו: $\\sqrt{x^2+${kk}}${m === 1 ? '+' : '+' + m}x=${cc}$.`, a: [ans('x', '', xx)], hint: 'מבודדים את השורש: √(x² + k) = c − mx, ואז מעלים בריבוע.', steps: [`$\\sqrt{x^2+${kk}}=${cc}-${m === 1 ? '' : m}x$`, `בריבוע: $x^2+${kk}=${P([cc * cc, -2 * cc * m, m * m])}$ → ${A ? `$${P([C0, B, A])}=0$` : `$${B}x+${C0}=0$`}`, `${other != null ? `שני מועמדים: $x=${xx}$ ו־$x=${f(other, 3)}$. ` : ''}בודקים: $x=${xx}$: $\\sqrt{${xx * xx + kk}}=${LL}=${cc}-${m * xx}$ ✓${other != null ? (cc - m * other >= 0 ? `, וגם $x=${f(other, 3)}$ עובד` : `. $x=${f(other, 3)}$: צד ימין שלילי, זר.`) : ''}`], hb: 2 }; } } },
  () => { const t1 = ri(2, 8), x2 = t1 * t1; /* √x = x/(4√x−1)-type: build x − a√x ... */ const a = ri(1, 4), k = t1 - a; const t2 = -pick([1, 2, 3]); const S = t1 + t2, Pp = t1 * t2; return { q: `פתרו: $\\sqrt{x}${Pp > 0 ? '+' : '-'}\\frac{${Math.abs(Pp)}}{\\sqrt x}=${S}$.`, a: [ans('x', '', x2)], hint: 'כופלים ב־√x (ושימו לב ש־x > 0).', steps: [`$\\cdot\\sqrt x:\\;x${Pp > 0 ? '+' : '-'}${Math.abs(Pp)}=${S}\\sqrt x$. מסמנים $t=\\sqrt x$: $\\;${P([Pp, -S, 1], 't')}=0$`, `$t=${t1}$ או $t=${t2}$ (שלילי, נפסל)`, `$\\sqrt x=${t1}\\Rightarrow x=${x2}$`], hb: 3 }; },
  () => { const { a, b, d, r, s } = irrLin(); const kk = ri(1, 3); return { q: `נתונה המשוואה $\\sqrt{${rad(a, b)}}=${P([d, 1])}$. סטודנט קיבל $x=${r}$ ו־$x=${s}$. מה נכון?`, mc: shuffleMC([`רק $x=${r}$ פתרון; $x=${s}$ זר`, `שניהם פתרונות`, `רק $x=${s}$ פתרון`, 'אין פתרונות בכלל'], 0), hint: 'מציבים כל אחד במשוואה המקורית.', steps: [`$x=${r}$: $\\sqrt{${a * r + b}}=${Math.round(Math.sqrt(a * r + b))}$, וצד ימין $${r + d}$ ✓`, `$x=${s}$: צד ימין $${s + d}$ שלילי, ושורש לא יכול להיות שלילי ✗`], hb: 1 }; }
]]);
DD.irr = [
  () => ({ cap: 'מספר בצד השני', fig: `<div class="bigm sm">${U.tex('\\sqrt{2x+3}=5\\;\\Rightarrow\\;2x+3=25\\;\\Rightarrow\\;x=11')}</div>`, f: '\\sqrt A=B', steps: ['מעלים בריבוע.', 'בודקים: $\\sqrt{25}=5$.'] }),
  () => ({ cap: 'פתרון זר', fig: `<div class="bigm sm">${U.tex('\\sqrt{x+2}=x:\\;x=2\\;\\checkmark,\\;x=-1\\;\\times')}</div>`, f: 'B\\ge0', steps: ['$x=-1$: צד ימין $-1$.', 'שורש לא שלילי, אז הוא זר.'] }),
  () => ({ cap: 'ביטוי בריבוע', fig: `<div class="bigm sm">${U.tex('\\sqrt{x+7}=x+1\\;\\Rightarrow\\;x+7=x^2+2x+1')}</div>`, f: '(x+1)^2', steps: ['$x^2+x-6=0$: $x=2$ או $x=-3$.', '$x=-3$: $x+1=-2<0$, זר.'] }),
  () => ({ cap: 'הצבה', fig: `<div class="bigm sm">${U.tex('x-5\\sqrt x+6=0\\;\\to\\;t^2-5t+6=0')}</div>`, f: 't=\\sqrt x', steps: ['$t=2,3$.', '$x=4,9$.'] })
];
U.W.irr = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="irw"></div></div><div class="ctl">${U.slider('ir_d', 'd בצד ימין: x + d', -4, 4, 1, 1, '')}<div class="fb ok" id="irr2"></div><p class="note">המשוואה $\\sqrt{x+7}=x+d$. כחול: $y=\\sqrt{x+7}$. כתום: $y=x+d$. מקווקו: $y=-\\sqrt{x+7}$, ה"צד השני" שנוצר כשמעלים בריבוע.</p></div></div>`;
  el.querySelector('.note').innerHTML = U.M(el.querySelector('.note').textContent);
  const draw = () => { const d = +el.querySelector('#ir_d').value, A = 1, B = 2 * d - 1, Cc = d * d - 7, D = B * B - 4 * Cc, roots = D >= 0 ? [(-B - Math.sqrt(D)) / 2, (-B + Math.sqrt(D)) / 2] : [], good = roots.filter(x => x + d >= -1e-9 && x >= -7), bad = roots.filter(x => x + d < -1e-9 && x >= -7);
    el.querySelector('#irw').innerHTML = U.cart({ id: 'irc', w: 340, h: 300, x0: -8, x1: 7, y0: -6, y1: 8, segs: [{ p: curve(x => Math.sqrt(x + 7), -7, 7), c: 'var(--brand2)', w: 3 }, { p: curve(x => -Math.sqrt(x + 7), -7, 7), c: 'var(--brand2)', w: 2, dash: 1 }, { p: [[-8, -8 + d], [7, 7 + d]], c: '#d9772b', w: 2.6 }], pts: [...good.map(x => ({ x, y: x + d, c: '#1f9a63' })), ...bad.map(x => ({ x, y: x + d, c: '#c2532f' }))] });
    el.querySelector('#irr2').innerHTML = U.M(`<b>${good.length ? 'פתרון: ' + good.map(x => '$x=' + f(x, 2) + '$').join(', ') : 'אין פתרון'}</b><span>${bad.length ? `האדומה ($x=${bad.map(x => f(x, 2)).join(', ')}$) נמצאת על המקווקו: זה הפתרון הזר שהבדיקה פוסלת.` : 'אין כאן פתרון זר.'}</span>`); };
  sl(el, ['ir_d'], draw); draw();
};

/* ================= 3. equations and inequalities with parameters ================= */
C.T.eqpar = {
  title: 'משוואות ואי־שוויונות עם פרמטרים', color: '#5a4fa8', sum: 'משוואה ממעלה ראשונה ושנייה שיש בה אות נוספת ($m$). מתי יש פתרון אחד, שניים או אף אחד? ואיך מוצאים את הפרמטר מתוך פתרון ידוע.',
  kw: ['פרמטר', 'פרמטרים', 'משוואה עם פרמטר', 'אי שוויון עם פרמטר', 'דיסקרימיננטה', 'מספר פתרונות', 'אין פתרון', 'פתרון כפול', 'אלגברה', 'כיתה י'],
  intro: '<b>פרמטר</b> הוא אות שעומדת במקום מספר קבוע, שעוד לא יודעים מהו (בדרך כלל $m$, $a$ או $k$). השאלות שואלות: לאיזה ערך של הפרמטר יש למשוואה פתרון מסוים, או מספר מסוים של פתרונות. המפתח במשוואה ריבועית הוא ה<b>דיסקרימיננטה</b> $\\Delta=b^2-4ac$.',
  blocks: [
    { h: 'מציבים פתרון ידוע', lv: 'בסיסי', p: 'אם ידוע ש־$x=2$ הוא פתרון של $mx+3=11$, מציבים: $2m+3=11$, ולכן $m=4$. אותו דבר במשוואה ריבועית: מציבים את $x$ ופותרים בשביל הפרמטר.' },
    { h: 'מעלה ראשונה: מתי אין פתרון', lv: 'בסיסי', p: 'מסדרים לצורה $(\\dots)x=\\dots$. ב־$(m-2)x=5$: אם $m=2$ יוצא $0=5$, <b>אין פתרון</b>. אם גם צד ימין 0 ($0=0$), יש <b>אינסוף</b> פתרונות. אחרת: פתרון אחד, $x=\\frac{5}{m-2}$.' },
    { h: 'מעלה שנייה: הדיסקרימיננטה', lv: 'כיתה י׳', p: '$\\Delta>0$: שני פתרונות. $\\Delta=0$: פתרון אחד (כפול). $\\Delta<0$: אין פתרון. ב־$x^2+6x+m=0$: $\\Delta=36-4m$. פתרון אחד כש־$m=9$, שניים כש־$m<9$, אף אחד כש־$m>9$. אם יש $m$ ליד $x^2$, בודקים גם מה קורה כש־$m=0$!' },
    { h: 'אי־שוויון עם פרמטר', lv: 'רמת מבחן', p: 'פותרים כרגיל, ומשאירים את הפרמטר כאות: $3x-m<x+5\\Rightarrow x<\\frac{5+m}{2}$. אם ידוע שהפתרון הוא $x<4$, אז $\\frac{5+m}{2}=4$, כלומר $m=3$. כשמחלקים בביטוי עם פרמטר, צריך לדעת את הסימן שלו.' }
  ],
  formulas: [['\\Delta=b^2-4ac', 'דיסקרימיננטה'], ['\\Delta>0,\\;=0,\\;<0', '2, 1, 0 פתרונות'], ['ax=b,\\;a=0', 'אין / אינסוף פתרונות']],
  table: { cap: 'מספר הפתרונות', head: ['', 'מעלה ראשונה $ax=b$', 'מעלה שנייה'], rows: [['פתרון אחד', '$a\\ne0$', '$\\Delta=0$'], ['שני פתרונות', 'אין', '$\\Delta>0$'], ['אין פתרון', '$a=0,\\;b\\ne0$', '$\\Delta<0$'], ['אינסוף', '$a=0,\\;b=0$', 'אין']] },
  widget: 'eqpar', exGen: 'eqparEx', ex: { q: '', steps: [] },
  traps: ['שוכחים לבדוק מה קורה כשהמקדם של $x^2$ מתאפס.', 'מתבלבלים בכיוון: $\\Delta<0$ זה אין פתרון.', 'במשוואה עם $m$ גם ב־$b$ וגם ב־$c$ שוכחים להכניס את כולם ל־$\\Delta$.']
};
Q.eqparEx = () => { const b = 2 * nz(-6, 6), m0 = b * b / 4; return { q: `נתונה המשוואה $x^2${b > 0 ? '+' : '-'}${Math.abs(b)}x+m=0$.<br>א. לאיזה $m$ יש לה פתרון אחד בלבד?<br>ב. לאילו ערכי $m$ יש לה שני פתרונות?`, a: [ans('m (פתרון אחד)', '', m0), { l: 'm (שני פתרונות)', u: '', v: m0, dir: '<' }], hint: 'Δ = b² − 4ac, עם a = 1, c = m.', steps: [`$\\Delta=${b * b}-4m$`, `פתרון אחד: $\\Delta=0\\Rightarrow m=${m0}$`, `שני פתרונות: $\\Delta>0\\Rightarrow ${b * b}>4m\\Rightarrow m<${m0}$`] }; };
reg('eqpar', [[
  () => { const r = nz(-6, 6), m = nz(-6, 6), b = ri(-9, 9), c = m * r + b; return { q: `ידוע ש־$x=${r}$ הוא פתרון של המשוואה $mx${b ? (b > 0 ? '+' : '') + b : ''}=${c}$. מצאו את $m$.`, a: [ans('m', '', m)], hint: 'מציבים x במשוואה.', steps: [E(`${r}m${b ? (b > 0 ? '+' : '') + b : ''}=${c}`, '', 'מציבים'), `$m=${m}$`], hb: 0 }; },
  () => { const k = ri(-8, 8), c = nz(-9, 9); return { q: `לאיזה ערך של $m$ אין פתרון למשוואה $(m${k ? (k > 0 ? '-' : '+') + Math.abs(k) : ''})x=${c}$?`, a: [ans('m', '', k)], hint: 'מתי המקדם של x מתאפס?', steps: [`כש־$m=${k}$: $0\\cdot x=${c}$, וזה בלתי אפשרי. <b>אין פתרון</b>.`], hb: 1 }; },
  () => { const r = nz(-6, 6), s = ri(-6, 6), c = r * s, m = -(r + s); return { q: `$x=${r}$ הוא פתרון של $x^2+mx${c ? (c > 0 ? '+' : '') + c : ''}=0$. מצאו את $m$ ואת הפתרון השני.`, a: [ans('m', '', m), ans('הפתרון השני', '', s)], hint: 'מציבים x, מוצאים m, ואז פותרים את המשוואה.', steps: [`$${r * r}${r < 0 ? '' : '+'}${r}m${c ? (c > 0 ? '+' : '') + c : ''}=0\\Rightarrow m=${m}$`, `$${P([c, m, 1])}=0\\Rightarrow x=${r}$ או $x=${s}$`], hb: 0 }; }
], [
  () => Q.eqparEx(),
  () => { const a = pick([2, 3, 4, 5]), q = ri(-9, 9), c = ri(1, 8), r = ri(-6, 8), m = (a - 1) * r - c; /* ax − m < x + c → (a−1)x < c + m → x < (c+m)/(a−1) = r */ return { q: `מצאו את $m$, אם ידוע שהפתרון של האי־שוויון $${a}x-m<x+${c}$ הוא $x<${r}$.`, a: [ans('m', '', m)], hint: 'פותרים בשביל x ומשאירים את m.', steps: [`$${a - 1}x<${c}+m\\Rightarrow x<\\frac{${c}+m}{${a - 1}}$`, `$\\frac{${c}+m}{${a - 1}}=${r}\\Rightarrow m=${m}$`], hb: 3 }; },
  () => { const b = nz(-8, 8), c = ri(1, 6), mc = b * b / (4 * c); return { q: `לאילו ערכים של $m$ אין פתרון למשוואה $mx^2${b > 0 ? '+' : '-'}${Math.abs(b)}x+${c}=0$?`, a: [{ l: 'm', u: '', v: r(mc), dir: '>' }], hint: 'Δ < 0. ושימו לב: מה קורה כש־m = 0?', steps: [`$\\Delta=${b * b}-${4 * c}m<0\\Rightarrow m>${frT(mc)}$`, `ובדיקה: $m=0$ נותן משוואה ממעלה ראשונה עם פתרון, אבל $0$ ממילא לא בתחום.`], hb: 2 }; }
], [
  () => { let m1, m2; do { m1 = ri(-6, 8); m2 = ri(-6, 8); } while (m1 >= m2); const p = m1 + m2, q = -m1 * m2; return { q: `לאילו ערכים של $m$ יש למשוואה $x^2+2mx${p ? (p > 0 ? '+' : '') + (p === 1 ? '' : p === -1 ? '-' : p) + 'm' : ''}${q ? (q > 0 ? '+' : '') + q : ''}=0$ פתרון אחד בלבד?`, a: [ans('m הקטן', '', m1), ans('m הגדול', '', m2)], hint: 'Δ = 0. כאן b = 2m, וגם c תלוי ב־m.', steps: [`$\\Delta=(2m)^2-4(${P([q, p], 'm')})=0$`, `$:4\\;\\Rightarrow\\;${P([-q, -p, 1], 'm')}=0$`, `$m=${m1}$ או $m=${m2}$`], hb: 2 }; },
  () => { const r = ri(1, 6), a = pick([1, 2, 3]), k = ri(1, 9), m = a * r * r + k; /* for which m does x² ... : m − a x² ≥ k has solution set −r ≤ x ≤ r */ return { q: `מצאו את $m$, אם ידוע שהפתרון של האי־שוויון $${a === 1 ? '' : a}x^2+${k}\\le m$ הוא $-${r}\\le x\\le${r}$.`, a: [ans('m', '', m)], hint: 'הקצוות של הפתרון הם השורשים: מציבים x = r.', steps: [`$${a === 1 ? '' : a}x^2\\le m-${k}$. הקצה $x=${r}$ מקיים שוויון.`, `$${a * r * r}+${k}=m\\Rightarrow m=${m}$`], hb: 2 }; },
  () => { const m = nz(-5, 5), c = ri(-9, 9); return { q: `לאיזה ערך של $m$ יש למשוואה $${m < 0 ? '' : ''}(m^2-${m * m})x=m${-m > 0 ? '+' : '-'}${Math.abs(m)}$ אינסוף פתרונות?`, a: [ans('m', '', m)], hint: 'אינסוף פתרונות: גם המקדם של x וגם צד ימין שווים 0.', steps: [`מקדם: $m^2=${m * m}\\Rightarrow m=\\pm${Math.abs(m)}$`, `צד ימין: $m${-m > 0 ? '+' : '-'}${Math.abs(m)}=0\\Rightarrow m=${m}$`, `רק $m=${m}$ מאפס את שניהם: $0=0$, אינסוף פתרונות. (ב־$m=${-m}$ אין פתרון.)`], hb: 3 }; }
]]);
DD.eqpar = [
  () => ({ cap: 'מציבים', fig: `<div class="bigm sm">${U.tex('x=2:\\;2m+3=11\\;\\Rightarrow\\;m=4')}</div>`, f: 'x=2', steps: ['מה שידוע, מציבים.', 'ופותרים בשביל $m$.'] }),
  () => ({ cap: 'מקדם אפס', fig: `<div class="bigm sm">${U.tex('(m-2)x=5,\\;m=2:\\;0=5')}</div>`, f: 'a=0', steps: ['כש־$m=2$ אין פתרון.', 'בכל $m$ אחר יש פתרון אחד.'] }),
  () => ({ cap: 'דיסקרימיננטה', fig: `<div class="bigm sm">${U.tex('x^2+6x+m:\\;\\Delta=36-4m')}</div>`, f: '\\Delta', steps: ['$m=9$: פתרון אחד.', '$m<9$: שניים. $m>9$: אף אחד.'] }),
  () => ({ cap: 'אי־שוויון', fig: `<div class="bigm sm">${U.tex('x<\\frac{5+m}{2}=4\\;\\Rightarrow\\;m=3')}</div>`, f: 'x<\\dots', steps: ['פותרים כרגיל.', 'משווים את הקצה.'] })
];
U.W.eqpar = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="epw"></div></div><div class="ctl">${U.slider('ep_m', 'הפרמטר m', -6, 16, .5, 5, '')}<div class="fb ok" id="epr"></div><p class="note">$y=x^2+6x+m$. הזיזו את $m$ וראו מתי הפרבולה חותכת את ציר $x$ פעמיים, נוגעת בו, או לא מגיעה אליו.</p></div></div>`;
  el.querySelector('.note').innerHTML = U.M(el.querySelector('.note').textContent);
  const draw = () => { const m = +el.querySelector('#ep_m').value, D = 36 - 4 * m, fn = x => x * x + 6 * x + m, rt = D >= 0 ? [(-6 - Math.sqrt(D)) / 2, (-6 + Math.sqrt(D)) / 2] : [];
    el.querySelector('#epw').innerHTML = U.cart({ id: 'epc', w: 340, h: 280, x0: -8, x1: 3, y0: -10, y1: 12, segs: [{ p: curve(fn, -8, 3), c: 'var(--brand2)', w: 3 }], pts: lst(rt.map(v => +v.toFixed(6))).map(x => ({ x, y: 0, c: '#d9772b' })) });
    el.querySelector('#epr').innerHTML = U.M(`<b>$\\Delta=36-4\\cdot${f(m)}=${f(D)}$</b><span>${D > 0 ? 'חיובית: שני פתרונות.' : D === 0 ? 'אפס: פתרון אחד (הפרבולה נוגעת בציר).' : 'שלילית: אין פתרון.'}</span>`); };
  sl(el, ['ep_m'], draw); draw();
};

G.addTopics('m5a', ['subst', 'irr', 'eqpar']);
{ const u = C.subjects.find(s => s.id === 'math').units.find(x => x.id === 'm4'); ['subst', 'irr', 'eqpar'].forEach(id => u.topics.push(id)); }
}
