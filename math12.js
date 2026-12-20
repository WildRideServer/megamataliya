/* מגמת עלייה — more math: asymptotes (5 units, grade 11), sequences and series (4 units),
   exponential and logarithmic functions including ln (4 units, grades 11–12). */
{
const f = U.f, E = Q.E;
const { ans, ri, pick, nz, choice, shuffleMC } = Q.H;
const { reg, frT, P, xm, curve, sl } = Q.K;
const DD = (() => { try { return D; } catch (e) { return {}; } })();
const r = v => +(+v).toPrecision(5), F = v => frT(r(v));
const ln = Math.log;

/* ================= 1. asymptotes ================= */
C.T.asym = {
  title: 'אסימפטוטות', color: '#1f6a52', sum: 'אסימפטוטה אנכית (המכנה מתאפס) ואופקית (מה קורה כש־$x$ גדל מאוד), בפונקציות מנה ושורש, ושרטוט סקיצה.',
  kw: ['אסימפטוטה', 'אסימפטוטות', 'אסימפטוטה אנכית', 'אסימפטוטה אופקית', 'פונקציית מנה', 'פונקציה רציונלית', 'גבול', 'חקירה', 'סקיצה', 'כיתה יא'],
  intro: '<b>אסימפטוטה</b> היא ישר שהגרף מתקרב אליו יותר ויותר, בלי להגיע (או כמעט בלי). בפונקציית מנה יש שני סוגים: <b>אנכית</b>, איפה שהמכנה מתאפס והגרף "בורח" לאינסוף, ו<b>אופקית</b>, הגובה שהגרף מתייצב בו כש־$x$ ענק.',
  blocks: [
    { h: 'אנכית', lv: 'בסיסי', p: 'ב־$f(x)=\\frac{2x+1}{x-3}$ המכנה מתאפס ב־$x=3$ (והמונה לא): זו אסימפטוטה אנכית $x=3$. ליד $3$ הערכים עצומים, חיוביים או שליליים. אם גם המונה מתאפס שם, צריך לבדוק: אולי זה רק "חור" בגרף.' },
    { h: 'אופקית', lv: 'בסיסי', p: 'מסתכלים על החזקות הכי גבוהות. אותה מעלה במונה ובמכנה: $y=$ היחס בין המקדמים. $\\frac{2x+1}{x-3}\\to y=2$. מעלה גבוהה יותר במכנה: $y=0$. מעלה גבוהה יותר במונה: אין אסימפטוטה אופקית.' },
    { h: 'איך מוצאים', lv: 'כיתה י״א', p: 'מחלקים מונה ומכנה בחזקה הגבוהה של $x$: $\\frac{2x+1}{x-3}=\\frac{2+\\frac1x}{1-\\frac3x}\\to\\frac{2+0}{1-0}=2$, כי $\\frac1x\\to0$ כש־$x\\to\\pm\\infty$.' },
    { h: 'בחקירה ובסקיצה', lv: 'רמת מבחן', p: 'בחקירת פונקציה בבגרות: תחום הגדרה → אסימפטוטות → חיתוך עם הצירים → קיצון → סקיצה. האסימפטוטות הן ה"שלד" של הציור: משרטטים אותן במקווקו קודם, והגרף נצמד אליהן.' }
  ],
  formulas: [['x=a\\;\\;(\\text{denominator}=0)', 'אנכית'], ['y=\\frac{a_n}{b_n}', 'אופקית, אותה מעלה'], ['y=0', 'מעלה גבוהה במכנה'], ['\\frac1x\\to0', 'כש־$x\\to\\infty$']],
  table: { cap: 'אסימפטוטה אופקית לפי המעלות', head: ['המונה מול המכנה', 'אופקית'], rows: [['מעלה שווה', 'יחס המקדמים'], ['המכנה גבוה יותר', '$y=0$'], ['המונה גבוה יותר', 'אין']] },
  widget: 'asym', exGen: 'asymEx', ex: { q: '', steps: [] },
  traps: ['מחפשים אסימפטוטה אנכית במונה במקום במכנה.', 'שוכחים לבדוק שהמונה לא מתאפס באותה נקודה.', 'במעלות שוות כותבים $y=0$ במקום יחס המקדמים.']
};
Q.asymEx = () => { const a = nz(-6, 6), b = ri(-9, 9), c = nz(-4, 4), d = ri(-8, 8); if (a * d === b * c || d % c) return Q.asymEx(); return { q: `מצאו את האסימפטוטות של $f(x)=\\frac{${P([b, a])}}{${P([d, c])}}$.`, a: [ans('אנכית x', '', -d / c), ans('אופקית y', '', r(a / c))], hint: 'אנכית: המכנה = 0. אופקית: יחס המקדמים של x.', steps: [`$${P([d, c])}=0\\Rightarrow x=${F(-d / c)}$ (המונה שם $${F(a * (-d / c) + b)}\\ne0$)`, `אותה מעלה: $y=\\frac{${a}}{${c}}=${F(a / c)}$`] }; };
reg('asym', [[
  () => { const p = nz(-9, 9), k = nz(-9, 9); return { q: `מהי האסימפטוטה האנכית של $f(x)=\\frac{${k}}{${xm(p)}}$?`, a: [ans('x', '', p)], hint: 'איפה המכנה מתאפס?', steps: [`$${xm(p)}=0\\Rightarrow x=${p}$`] }; },
  () => Q.asymEx(),
  () => { const t = ri(0, 2), a = nz(-5, 5), c = nz(-5, 5), Ns = [`${a}x+${ri(1, 9)}`, `${a}x^2+1`, `${a}x^3-x`][t], Ds = [`${c}x^2-${ri(1, 9)}`, `${c}x^2+x`, `${c}x+2`][t]; return { q: `מה האסימפטוטה האופקית של $f(x)=\\frac{${Ns}}{${Ds}}$?`, mc: shuffleMC(t === 0 ? ['$y=0$', `$y=${F(a / c)}$`, 'אין', `$y=${a}$`] : t === 1 ? [`$y=${F(a / c)}$`, '$y=0$', 'אין', `$y=${a}$`] : ['אין', '$y=0$', `$y=${F(a / c)}$`, `$y=${c}$`], 0), hint: 'משווים את החזקה הגבוהה במונה ובמכנה.', steps: [['המכנה ממעלה גבוהה יותר: $y=0$.', `מעלה שווה: $y=\\frac{${a}}{${c}}$.`, 'המונה ממעלה גבוהה יותר: אין אסימפטוטה אופקית.'][t]] }; }
], [
  () => { const p = ri(-6, 6), q = p + ri(1, 6), a = nz(-4, 4), k = ri(1, 9); return { q: `מצאו את האסימפטוטות האנכיות של $f(x)=\\frac{${a}x+${k}}{(${xm(p)})(${xm(q)})}$ ואת האופקית.`, a: [ans('x קטן', '', p), ans('x גדול', '', q), ans('אופקית y', '', 0)], hint: 'שתי נקודות שבהן המכנה מתאפס. ומעלה 1 מול 2.', steps: [`$x=${p}$ ו־$x=${q}$`, 'מעלה גבוהה יותר במכנה: $y=0$'] }; },
  () => { const p = nz(-6, 6), b = nz(-6, 6); if (p === -b) return Q.asym[1][1](); return { q: `ל־$f(x)=\\frac{x^2-${p * p}}{(${xm(p)})(${xm(-b)})}$ נראה שיש שתי נקודות אי־הגדרה. באיזו מהן יש באמת אסימפטוטה אנכית, ומה קורה בשנייה?`, a: [ans('אסימפטוטה x', '', -b)], hint: 'מפרקים את המונה: x² − ' + p * p + ' = (x − ' + p + ')(x + ' + p + ').', steps: [`$f(x)=\\frac{(${xm(p)})(${xm(-p)})}{(${xm(p)})(${xm(-b)})}=\\frac{${xm(-p)}}{${xm(-b)}}$ (כש־$x\\ne${p}$)`, `ב־$x=${p}$ יש "חור" בגרף, לא אסימפטוטה. האסימפטוטה: $x=${-b}$`] }; },
  () => { const a = nz(-4, 4), c = nz(-3, 3), d = ri(-6, 6), e = ri(-9, 9); return { q: `לפונקציה $f(x)=\\frac{ax+${e}}{${P([d, c])}}$ יש אסימפטוטה אופקית $y=${F(a / c)}$. מצאו את $a$.`, a: [ans('a', '', a)], hint: 'y = a/' + c + '.', steps: [`$\\frac a{${c}}=${F(a / c)}\\Rightarrow a=${a}$`] }; }
], [
  () => { const p = nz(-5, 5), k = nz(-6, 6), q2 = ri(-5, 5); return { q: `נתונה $f(x)=\\frac{${k}}{${xm(p)}}${q2 ? (q2 > 0 ? '+' : '') + q2 : ''}$. מה האסימפטוטות, ובאיזו נקודה הגרף חותך את ציר $y$?`, a: [ans('אנכית x', '', p), ans('אופקית y', '', q2), ans('חיתוך y', '', r(k / -p + q2))], hint: 'זו היפרבולה k/x מוזזת.', steps: [`הזזה של $\\frac{${k}}x$: ימינה $${p}$ ולמעלה $${q2}$.`, `אסימפטוטות: $x=${p}$, $y=${q2}$`, `$f(0)=\\frac{${k}}{${-p}}${q2 ? (q2 > 0 ? '+' : '') + q2 : ''}=${F(k / -p + q2)}$`] }; },
  () => { const c = pick([1, 4, 9, 16]), s = Math.sqrt(c), a = nz(-4, 4); return { q: `מצאו את האסימפטוטות האנכיות והאופקית של $f(x)=\\frac{${a}x^2}{x^2-${c}}$.`, a: [ans('x חיובי', '', s), ans('אופקית y', '', a)], hint: 'x² − ' + c + ' = 0, ומעלה 2 מול 2.', steps: [`$x=\\pm${s}$`, `$y=\\frac{${a}}1=${a}$`] }; },
  () => { const t = ri(1, 9); return { q: `מה האסימפטוטה האופקית של $f(x)=\\frac{${t}x}{\\sqrt{x^2+1}}$ כש־$x\\to+\\infty$?`, a: [ans('y', '', t)], hint: 'כש־x גדול, √(x² + 1) ≈ x.', steps: [`$\\frac{${t}x}{\\sqrt{x^2+1}}=\\frac{${t}}{\\sqrt{1+\\frac1{x^2}}}\\to${t}$`, `(וכש־$x\\to-\\infty$: $y=-${t}$)`] }; }
]]);
DD.asym = [
  () => ({ cap: 'אנכית', fig: U.cart({ id: 'as1', w: 300, h: 220, x0: -4, x1: 8, y0: -10, y1: 14, segs: [{ p: curve(x => (2 * x + 1) / (x - 3), -4, 2.6), c: 'var(--brand2)', w: 3 }, { p: curve(x => (2 * x + 1) / (x - 3), 3.4, 8), c: 'var(--brand2)', w: 3 }, { p: [[3, -10], [3, 14]], c: '#d9772b', w: 2, dash: 1 }, { p: [[-4, 2], [8, 2]], c: '#d9772b', w: 2, dash: 1 }] }), f: 'x=3', steps: ['המכנה אפס ב־3.', 'הגרף בורח לאינסוף.'] }),
  () => ({ cap: 'אופקית', fig: `<div class="bigm sm">${U.tex('\\frac{2x+1}{x-3}\\to\\frac21=2')}</div>`, f: 'y=2', steps: ['אותה מעלה.', 'יחס המקדמים.'] }),
  () => ({ cap: 'מחלקים ב־x', fig: `<div class="bigm sm">${U.tex('\\frac{2+\\frac1x}{1-\\frac3x}\\xrightarrow{x\\to\\infty}2')}</div>`, f: '\\frac1x\\to0', steps: ['כל $\\frac1x$ הולך לאפס.', 'נשאר היחס.'] }),
  () => ({ cap: 'השלד', fig: `<div class="bigm sm">${U.tex('x=3,\\;y=2\\;\\to\\;\\text{sketch}')}</div>`, f: '\\text{dashed}', steps: ['קודם האסימפטוטות.', 'אחר כך הגרף.'] })
];
U.W.asym = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="asw"></div></div><div class="ctl">${U.slider('as_a', 'מקדם במונה a', -4, 4, 1, 2, '')}${U.slider('as_p', 'אפס המכנה p', -5, 5, 1, 2, '')}<div class="fb ok" id="asr"></div><p class="note">$f(x)=\\frac{ax+1}{x-p}$</p></div></div>`;
  el.querySelector('.note').innerHTML = U.M(el.querySelector('.note').textContent);
  const draw = () => { const a = +el.querySelector('#as_a').value, p = +el.querySelector('#as_p').value, fn = x => (a * x + 1) / (x - p), hole = a * p + 1 === 0;
    el.querySelector('#asw').innerHTML = U.cart({ id: 'asc', w: 340, h: 280, x0: -10, x1: 10, y0: -10, y1: 10, segs: [{ p: curve(fn, -10, p - .15), c: 'var(--brand2)', w: 3 }, { p: curve(fn, p + .15, 10), c: 'var(--brand2)', w: 3 }, ...(hole ? [] : [{ p: [[p, -10], [p, 10]], c: '#d9772b', w: 2, dash: 1 }]), { p: [[-10, a], [10, a]], c: '#d9772b', w: 2, dash: 1 }] });
    el.querySelector('#asr').innerHTML = U.M(hole ? `<b>אין אסימפטוטה אנכית!</b><span>המונה מתאפס גם ב־$x=${p}$: יש רק חור, והגרף הוא קו ישר $y=${a}$.</span>` : `<b>$x=${p}$, $\\;y=${a}$</b><span>הגרף מתקרב לשני הקווים המקווקווים ולא נוגע בהם.</span>`); };
  sl(el, ['as_a', 'as_p'], draw); draw();
};

/* ================= 2. sequences and series ================= */
C.T.seq = {
  title: 'סדרות חשבוניות והנדסיות', color: '#3a6a9a', sum: 'סדרה חשבונית (מוסיפים $d$) והנדסית (כופלים ב־$q$): איבר כללי, סכום, וטור הנדסי אינסופי.',
  kw: ['סדרה', 'סדרות', 'סדרה חשבונית', 'סדרה הנדסית', 'הפרש', 'מנה', 'סכום סדרה', 'טור הנדסי', 'טור אינסופי', 'איבר כללי', '4 יחידות'],
  intro: 'סדרה היא רשימת מספרים לפי חוק. ב<b>סדרה חשבונית</b> מוסיפים כל פעם אותו מספר $d$: $3,7,11,15,\\dots$. ב<b>הנדסית</b> כופלים כל פעם באותו מספר $q$: $3,6,12,24,\\dots$. לשתיהן יש נוסחה לאיבר ה־$n$ ולסכום, כדי לא לכתוב את כל הרשימה.',
  blocks: [
    { h: 'סדרה חשבונית', lv: 'בסיסי', p: 'איבר כללי: $a_n=a_1+(n-1)d$. סכום $n$ איברים: $S_n=\\frac{n(a_1+a_n)}{2}=\\frac n2\\big(2a_1+(n-1)d\\big)$. הטריק של גאוס: $1+2+\\dots+100=\\frac{100\\cdot101}2=5050$.' },
    { h: 'סדרה הנדסית', lv: 'בסיסי', p: 'איבר כללי: $a_n=a_1q^{n-1}$. סכום: $S_n=\\frac{a_1(q^n-1)}{q-1}$ (כש־$q\\ne1$). $3,6,12,\\dots$: $a_6=3\\cdot2^5=96$.' },
    { h: 'מוצאים את הסדרה', lv: 'כיתה י״א', p: 'נתונים שני איברים? כותבים לכל אחד משוואה. חשבונית: $a_3=10$, $a_7=22$ → $4d=12$, $d=3$. הנדסית: $a_2=6$, $a_5=48$ → $q^3=8$, $q=2$.' },
    { h: 'טור הנדסי אינסופי', lv: 'רמת מבחן', p: 'אם $|q|<1$, האיברים קטנים לאפס, והסכום של <b>כל</b> האיברים סופי: $S=\\frac{a_1}{1-q}$. $1+\\frac12+\\frac14+\\dots=\\frac1{1-\\frac12}=2$.' }
  ],
  formulas: [['a_n=a_1+(n-1)d', 'חשבונית'], ['S_n=\\frac{n(a_1+a_n)}2', 'סכום חשבונית'], ['a_n=a_1q^{n-1}', 'הנדסית'], ['S_n=\\frac{a_1(q^n-1)}{q-1}', 'סכום הנדסית'], ['S=\\frac{a_1}{1-q},\\;|q|<1', 'טור אינסופי']],
  table: { cap: 'השוואה', head: ['', 'חשבונית', 'הנדסית'], rows: [['פעולה', '$+d$', '$\\times q$'], ['$a_n$', '$a_1+(n-1)d$', '$a_1q^{n-1}$'], ['דוגמה', '$2,5,8,11$', '$2,6,18,54$']] },
  widget: 'seq', exGen: 'seqEx', ex: { q: '', steps: [] },
  traps: ['כותבים $a_1+nd$ במקום $a_1+(n-1)d$.', 'בהנדסית מחלקים הפרשים במקום לחלק איברים.', 'משתמשים בטור אינסופי כש־$|q|\\ge1$.']
};
Q.seqEx = () => { const a1 = ri(-10, 20), d = nz(-6, 9), n = ri(8, 40), an = a1 + (n - 1) * d; return { q: `בסדרה חשבונית $a_1=${a1}$ ו־$d=${d}$. מה $a_{${n}}$, ומה סכום $${n}$ האיברים הראשונים?`, a: [ans(`a${n}`, '', an), ans(`S${n}`, '', n * (a1 + an) / 2)], hint: 'aₙ = a₁ + (n − 1)d, Sₙ = n(a₁ + aₙ)/2.', steps: [`$a_{${n}}=${a1}+${n - 1}\\cdot${d < 0 ? `(${d})` : d}=${an}$`, `$S_{${n}}=\\frac{${n}(${a1}+${an})}{2}=${n * (a1 + an) / 2}$`] }; };
reg('seq', [[
  () => { const a1 = ri(-10, 20), d = nz(-7, 9), n = ri(5, 60); return { q: `בסדרה חשבונית האיבר הראשון $${a1}$ וההפרש $${d}$. מה האיבר ה־$${n}$?`, a: [ans('aₙ', '', a1 + (n - 1) * d)], hint: 'aₙ = a₁ + (n − 1)d.', steps: [`$${a1}+${n - 1}\\cdot${d < 0 ? `(${d})` : d}=${a1 + (n - 1) * d}$`] }; },
  () => { const a1 = nz(-6, 6), q = pick([2, 3, -2, -3, 4]), n = ri(3, 7); return { q: `בסדרה הנדסית $a_1=${a1}$ ו־$q=${q}$. מה $a_{${n}}$?`, a: [ans('aₙ', '', a1 * q ** (n - 1))], hint: 'aₙ = a₁·qⁿ⁻¹.', steps: [`$${a1}\\cdot${q < 0 ? `(${q})` : q}^{${n - 1}}=${a1 * q ** (n - 1)}$`] }; },
  () => { const t = pick([0, 1]), a = ri(1, 9), k = t ? pick([2, 3, -2]) : nz(-5, 7), s = t ? [a, a * k, a * k * k, a * k ** 3] : [a, a + k, a + 2 * k, a + 3 * k]; return { q: `הסדרה $${s.join(',\\;')},\\dots$ היא חשבונית או הנדסית? ומה האיבר הבא?`, a: [choice('סוג', ['חשבונית', 'הנדסית'], t), ans('הבא', '', t ? a * k ** 4 : a + 4 * k)], hint: 'בודקים הפרש קבוע או מנה קבועה.', steps: [t ? `מנה קבועה $q=${k}$: הנדסית. הבא: $${a * k ** 4}$` : `הפרש קבוע $d=${k}$: חשבונית. הבא: $${a + 4 * k}$`] }; }
], [
  () => Q.seqEx(),
  () => { const a1 = ri(-10, 15), d = nz(-6, 8), i = ri(2, 5), j = i + ri(2, 8), ai = a1 + (i - 1) * d, aj = a1 + (j - 1) * d; return { q: `בסדרה חשבונית $a_{${i}}=${ai}$ ו־$a_{${j}}=${aj}$. מצאו את $d$ ואת $a_1$.`, a: [ans('d', '', d), ans('a₁', '', a1)], hint: 'מחסרים את שתי המשוואות.', steps: [`$a_{${j}}-a_{${i}}=${j - i}d=${aj - ai}\\Rightarrow d=${d}$`, `$a_1=${ai}-${i - 1}\\cdot${d < 0 ? `(${d})` : d}=${a1}$`] }; },
  () => { const a1 = nz(-5, 5), q = pick([2, 3, -2]), n = ri(4, 9), S = a1 * (q ** n - 1) / (q - 1); return { q: `מה סכום $${n}$ האיברים הראשונים בסדרה הנדסית עם $a_1=${a1}$ ו־$q=${q}$?`, a: [ans('Sₙ', '', S)], hint: 'Sₙ = a₁(qⁿ − 1)/(q − 1).', steps: [`$S_{${n}}=\\frac{${a1}(${q < 0 ? `(${q})` : q}^{${n}}-1)}{${q}-1}=${S}$`] }; }
], [
  () => { const a1 = ri(1, 40), q = pick([.5, .25, .2, .1, -.5, 1 / 3, .75, .8]); return { q: `מה סכום הטור ההנדסי האינסופי $${a1}+${F(a1 * q)}+${F(a1 * q * q)}+\\dots$?`, a: [ans('S', '', r(a1 / (1 - q)))], hint: '|q| < 1, ולכן S = a₁/(1 − q).', steps: [`$q=${F(q)}$`, `$S=\\frac{${a1}}{1-${F(q)}}=${F(a1 / (1 - q))}$`] }; },
  () => { const q = pick([2, 3]), a1 = ri(1, 6), n = ri(3, 6), a2 = a1 * q, an = a1 * q ** (n + 1); return { q: `בסדרה הנדסית חיובית $a_2=${a2}$ ו־$a_{${n + 2}}=${an}$. מצאו את $q$ ואת $a_1$.`, a: [ans('q', '', q), ans('a₁', '', a1)], hint: 'מחלקים: aₙ₊₂ / a₂ = qⁿ.', steps: [`$q^{${n}}=\\frac{${an}}{${a2}}=${q ** n}\\Rightarrow q=${q}$`, `$a_1=\\frac{${a2}}{${q}}=${a1}$`] }; },
  () => { const S0 = 1000 * ri(1, 20), p = pick([2, 3, 4, 5, 10]), n = ri(2, 6), V = S0 * (1 + p / 100) ** n; return { q: `הפקידו $${S0}$ ₪ בריבית דריבית של $${p}\\%$ לשנה. כמה יהיה בחיסכון אחרי $${n}$ שנים?`, a: [ans('סכום', '₪', r(V))], hint: 'כל שנה כופלים ב־' + (1 + p / 100) + ': סדרה הנדסית.', steps: [`$q=1+\\frac{${p}}{100}=${1 + p / 100}$`, `$${S0}\\cdot${1 + p / 100}^{${n}}=${f(V, 2)}$`] }; }
]]);
DD.seq = [
  () => ({ cap: 'מוסיפים', fig: `<div class="bigm sm">${U.tex('3,7,11,15:\\;a_n=3+(n-1)\\cdot4')}</div>`, f: '+d', steps: ['$d=4$.', '$a_{10}=39$.'] }),
  () => ({ cap: 'כופלים', fig: `<div class="bigm sm">${U.tex('3,6,12,24:\\;a_n=3\\cdot2^{n-1}')}</div>`, f: '\\times q', steps: ['$q=2$.', '$a_6=96$.'] }),
  () => ({ cap: 'שני איברים', fig: `<div class="bigm sm">${U.tex('a_7-a_3=4d=12\\Rightarrow d=3')}</div>`, f: 'a_j-a_i', steps: ['מחסרים.', 'נשאר רק $d$.'] }),
  () => ({ cap: 'אינסופי', fig: `<div class="bigm sm">${U.tex('1+\\frac12+\\frac14+\\dots=2')}</div>`, f: '\\frac{a_1}{1-q}', steps: ['$|q|<1$.', 'הסכום מתייצב.'] })
];
U.W.seq = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="sqw"></div></div><div class="ctl"><div class="row seg2" id="sq_t"><button type="button" class="btn soft sm" data-t="a" aria-pressed="true">חשבונית</button><button type="button" class="btn soft sm" data-t="g" aria-pressed="false">הנדסית</button></div>${U.slider('sq_a', 'a₁', 1, 10, 1, 2, '')}${U.slider('sq_d', 'd או q', -3, 3, .25, 1.5, '')}<div class="fb ok" id="sqr"></div></div></div>`;
  let t = 'a'; el.querySelectorAll('#sq_t button').forEach(b => b.onclick = () => { t = b.dataset.t; el.querySelectorAll('#sq_t button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  const draw = () => { const a = +el.querySelector('#sq_a').value, d = +el.querySelector('#sq_d').value, v = [...Array(10).keys()].map(i => t === 'a' ? a + i * d : a * d ** i), mx = Math.max(1, ...v.map(Math.abs)), S = v.reduce((s, x) => s + x, 0);
    el.querySelector('#sqw').innerHTML = `<svg viewBox="0 0 340 200" class="plot" role="img" aria-label="איברי הסדרה" style="direction:ltr"><line x1="10" y1="100" x2="330" y2="100" stroke="var(--mute)"/>${v.map((x, i) => { const h = 88 * x / mx; return `<rect x="${16 + i * 32}" y="${h > 0 ? 100 - h : 100}" width="24" height="${Math.abs(h)}" rx="3" fill="${t === 'a' ? 'var(--brand2)' : '#d9772b'}"/><text x="${28 + i * 32}" y="196" class="fl" text-anchor="middle" font-size="10">${i + 1}</text>`; }).join('')}</svg>`;
    el.querySelector('#sqr').innerHTML = U.M(`<b>${v.slice(0, 5).map(x => f(x, 2)).join(', ')}, ...</b><span>סכום 10 האיברים: $${f(S, 2)}$. ${t === 'g' && Math.abs(d) < 1 ? `$|q|<1$: הטור האינסופי מתכנס ל־$${f(a / (1 - d), 2)}$.` : t === 'g' && Math.abs(d) >= 1 ? 'הנדסית עם $|q|\\ge1$: האיברים לא קטנים, ואין סכום אינסופי.' : 'חשבונית: עמודות עולות (או יורדות) בקו ישר.'}</span>`); };
  sl(el, ['sq_a', 'sq_d'], draw); draw();
};

/* ================= 3. exponential and logarithmic functions ================= */
C.T.expl = {
  title: 'פונקציה מעריכית ולוגריתמית', color: '#7a3a8a', sum: '$a^x$ ו־$e^x$, לוגריתם כפעולה הפוכה, חוקי לוגריתמים, משוואות מעריכיות, ופונקציית $\\ln x$ עם הנגזרת שלה.',
  kw: ['פונקציה מעריכית', 'לוגריתם', 'לוגריתמים', 'ln', 'e', 'משוואה מעריכית', 'חוקי לוגריתמים', 'נגזרת של ln', 'גדילה ודעיכה', '4 יחידות', 'כיתה יב'],
  intro: 'בפונקציה <b>מעריכית</b> $y=a^x$ המשתנה נמצא <b>במעריך</b>, והיא גדלה מהר מאוד. ה<b>לוגריתם</b> הוא הפעולה ההפוכה: $\\log_2 8=3$ כי $2^3=8$. השאלה ש־$\\log$ עונה עליה: "באיזו חזקה צריך להעלות את הבסיס?". ו־$\\ln$ הוא לוגריתם בבסיס $e\\approx2.718$.',
  blocks: [
    { h: 'פונקציה מעריכית', lv: 'בסיסי', p: '$y=a^x$ ($a>0$, $a\\ne1$). תמיד חיובית, ועוברת ב־$(0,1)$. $a>1$: עולה (גדילה). $0<a<1$: יורדת (דעיכה). ציר $x$ הוא אסימפטוטה אופקית.' },
    { h: 'לוגריתם', lv: 'בסיסי', p: '$\\log_a b=c\\iff a^c=b$. $\\log_3 81=4$, $\\log_{10}1000=3$, $\\log_a1=0$. חוקים: $\\log(xy)=\\log x+\\log y$, $\\log\\frac xy=\\log x-\\log y$, $\\log x^n=n\\log x$.' },
    { h: 'משוואות', lv: 'כיתה י״א', p: '$2^{x+1}=32=2^5\\Rightarrow x=4$: משווים בסיסים. כשאי אפשר: $3^x=20\\Rightarrow x=\\log_3 20=\\frac{\\ln20}{\\ln3}\\approx2.73$. ובהצבה: $4^x-5\\cdot2^x+4=0$, מסמנים $t=2^x$.' },
    { h: 'הפונקציה $\\ln x$', lv: 'רמת מבחן', p: 'מוגדרת רק ל־$x>0$, עוברת ב־$(1,0)$, וציר $y$ אסימפטוטה אנכית. הנגזרת: $(\\ln x)\'=\\frac1x$, ובשרשרת $(\\ln u)\'=\\frac{u\'}{u}$. וגם $(e^x)\'=e^x$.' }
  ],
  formulas: [['\\log_ab=c\\iff a^c=b', 'הגדרה'], ['\\log(xy)=\\log x+\\log y', 'מכפלה'], ['\\log x^n=n\\log x', 'חזקה'], ['\\log_ab=\\frac{\\ln b}{\\ln a}', 'מעבר בסיס'], ["(\\ln x)'=\\frac1x,\\;(e^x)'=e^x", 'נגזרות']],
  table: { cap: 'ערכים שכדאי לזכור', head: ['', ''], rows: [['$\\log_a1$', '$0$'], ['$\\log_aa$', '$1$'], ['$\\ln e$', '$1$'], ['$e^0$', '$1$'], ['$\\ln1$', '$0$']] },
  widget: 'expl', exGen: 'explEx', ex: { q: '', steps: [] },
  traps: ['$\\log(x+y)\\ne\\log x+\\log y$.', 'שוכחים ש־$\\ln x$ מוגדר רק ל־$x>0$.', 'בהצבה $t=2^x$ משאירים $t$ שלילי. $2^x$ תמיד חיובי!']
};
Q.explEx = () => { const b = pick([2, 3, 5]), k = ri(1, b === 2 ? 7 : 4), s = ri(-3, 4), x = k - s; return { q: `פתרו: $${b}^{x${s ? (s > 0 ? '+' : '') + s : ''}}=${b ** k}$.`, a: [ans('x', '', x)], hint: 'כותבים את ' + b ** k + ' כחזקה של ' + b + '.', steps: [`$${b ** k}=${b}^{${k}}$`, `$x${s ? (s > 0 ? '+' : '') + s : ''}=${k}\\Rightarrow x=${x}$`] }; };
reg('expl', [[
  () => { const b = pick([2, 3, 4, 5, 10]), k = ri(0, b === 10 ? 5 : b === 2 ? 9 : 4); return { q: `חשבו: $\\log_{${b}}${b ** k}$.`, a: [ans('log', '', k)], hint: 'באיזו חזקה צריך להעלות את ' + b + '?', steps: [`$${b}^{${k}}=${b ** k}$, ולכן $\\log_{${b}}${b ** k}=${k}$`] }; },
  () => Q.explEx(),
  () => { const a = pick([2, 3, .5, 1.5, .2]), x = ri(-3, 4); return { q: `נתונה $f(x)=${a}^x$. ${a > 1 ? 'האם הפונקציה עולה או יורדת?' : 'האם הפונקציה עולה או יורדת?'} ומה $f(${x})$?`, a: [choice('מגמה', ['עולה', 'יורדת'], a > 1 ? 0 : 1), ans(`f(${x})`, '', r(a ** x))], hint: 'בסיס גדול מ־1: עולה.', steps: [a > 1 ? `$${a}>1$: עולה.` : `$0<${a}<1$: יורדת.`, `$${a}^{${x}}=${F(a ** x)}$`] }; }
], [
  () => { const a = pick([2, 3, 5, 10]), m = ri(1, 9), n = ri(1, 9); return { q: `ידוע ש־$\\log_{${a}}x=${m}$ ו־$\\log_{${a}}y=${n}$. חשבו את $\\log_{${a}}(x^2y)$ ואת $\\log_{${a}}\\frac xy$.`, a: [ans('log(x²y)', '', 2 * m + n), ans('log(x/y)', '', m - n)], hint: 'חוקי לוגריתמים.', steps: [`$\\log(x^2y)=2\\log x+\\log y=${2 * m + n}$`, `$\\log\\frac xy=\\log x-\\log y=${m - n}$`] }; },
  () => { let t1, t2; do { t1 = pick([1, 2, 4, 8, 16]); t2 = pick([1, 2, 4, 8, 16, 32]); } while (t1 === t2); const S = t1 + t2, Pp = t1 * t2, xs = [Math.log2(t1), Math.log2(t2)].sort((a, b) => a - b); return { q: `פתרו: $4^x-${S}\\cdot2^x+${Pp}=0$. מה הפתרון הגדול?`, a: [ans('x', '', xs[1])], hint: '4ˣ = (2ˣ)². מסמנים t = 2ˣ.', steps: [`$t^2-${S}t+${Pp}=0\\Rightarrow t=${t1}$ או $t=${t2}$`, `$2^x=${t1}\\Rightarrow x=${Math.log2(t1)}$, $\\;2^x=${t2}\\Rightarrow x=${Math.log2(t2)}$`] }; },
  () => { const b = pick([2, 3, 5, 10]), c = ri(2, 99); if (Number.isInteger(Math.log(c) / Math.log(b))) return Q.expl[1][2](); const x = ln(c) / ln(b); return { q: `פתרו: $${b}^x=${c}$ (עגלו ל־3 ספרות אחרי הנקודה).`, a: [ans('x', '', r(x))], hint: 'x = ln ' + c + ' / ln ' + b + '.', steps: [`$x=\\log_{${b}}${c}=\\frac{\\ln${c}}{\\ln${b}}\\approx${f(x, 3)}$`] }; }
], [
  () => { const a = ri(1, 6), b = ri(-5, 5), x0 = ri(1, 5); if (a * x0 + b <= 0) return Q.expl[2][0](); const v = a / (a * x0 + b); return { q: `נתונה $f(x)=\\ln(${P([b, a])})$. מה תחום ההגדרה, ומה $f'(${x0})$?`, a: [{ l: 'x', u: '', v: r(-b / a), dir: '>' }, ans(`f'(${x0})`, '', r(v))], hint: 'ln מוגדר רק לחיובי. (ln u)′ = u′/u.', steps: [`$${P([b, a])}>0\\Rightarrow x>${F(-b / a)}$`, `$f'(x)=\\frac{${a}}{${P([b, a])}}$, $\\;f'(${x0})=\\frac{${a}}{${a * x0 + b}}=${F(v)}$`] }; },
  () => { const k = ri(1, 5); return { q: `מצאו את נקודת המינימום של $f(x)=x-${k === 1 ? '' : k}\\ln x$ (בתחום $x>0$). מה ה־$x$ שלה, ומה $f$ שם (מעוגל)?`, a: [ans('x', '', k), ans('y', '', r(k - k * ln(k)))], hint: "f'(x) = 1 − k/x = 0.", steps: [`$f'(x)=1-\\frac{${k}}x=0\\Rightarrow x=${k}$`, `לפני: $f'<0$, אחרי: $f'>0$. מינימום: $f(${k})=${k}-${k}\\ln${k}\\approx${f(k - k * ln(k), 3)}$`] }; },
  () => { const N0 = 100 * ri(1, 50), p = pick([2, 3, 5, 10]), T = pick([1, 2, 5, 10]), t = T * ri(1, 4), N = N0 * p ** (t / T); return { q: `אוכלוסיית חיידקים גדלה פי $${p}$ כל $${T}$ שעות. בהתחלה יש $${N0}$ חיידקים. כמה יהיו אחרי $${t}$ שעות?`, a: [ans('N', '', r(N))], hint: 'N = N₀·' + p + '^(t/' + T + ').', steps: [`$N=${N0}\\cdot${p}^{${t}/${T}}=${N0}\\cdot${p}^{${t / T}}=${f(N, 0)}$`] }; }
]]);
DD.expl = [
  () => ({ cap: 'גדילה ודעיכה', fig: U.cart({ id: 'ex1', w: 300, h: 220, x0: -3, x1: 3, y0: 0, y1: 8, segs: [{ p: curve(x => 2 ** x, -3, 3), c: 'var(--brand2)', w: 3 }, { p: curve(x => .5 ** x, -3, 3), c: '#d9772b', w: 3 }], pts: [{ x: 0, y: 1 }] }), f: 'a^x', steps: ['כחול: $2^x$, עולה.', 'כתום: $0.5^x$, יורדת.'] }),
  () => ({ cap: 'הפוך', fig: `<div class="bigm sm">${U.tex('\\log_2 8=3\\iff2^3=8')}</div>`, f: '\\log_ab=c', steps: ['באיזו חזקה?', 'זה הלוגריתם.'] }),
  () => ({ cap: 'בסיסים שווים', fig: `<div class="bigm sm">${U.tex('2^{x+1}=2^5\\Rightarrow x=4')}</div>`, f: 'a^u=a^v', steps: ['אותו בסיס.', 'משווים מעריכים.'] }),
  () => ({ cap: 'ln', fig: U.cart({ id: 'ex4', w: 300, h: 220, x0: -1, x1: 8, y0: -3, y1: 3, segs: [{ p: curve(x => ln(x), .05, 8), c: '#7a3a8a', w: 3 }], pts: [{ x: 1, y: 0 }] }), f: "(\\ln x)'=\\frac1x", steps: ['רק $x>0$.', 'עובר ב־$(1,0)$.'] })
];
U.W.expl = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="elw"></div></div><div class="ctl">${U.slider('el_a', 'בסיס a', .2, 4, .1, 2, '')}<div class="fb ok" id="elr"></div><p class="note">כחול: $y=a^x$. סגול: $y=\\log_a x$. הן הפוכות: סימטריות לישר $y=x$ (מקווקו).</p></div></div>`;
  el.querySelector('.note').innerHTML = U.M(el.querySelector('.note').textContent);
  const draw = () => { let a = +el.querySelector('#el_a').value; if (Math.abs(a - 1) < .05) a = 1.1;
    el.querySelector('#elw').innerHTML = U.cart({ id: 'elc', w: 340, h: 300, x0: -4, x1: 6, y0: -4, y1: 6, segs: [{ p: curve(x => a ** x, -4, 6), c: 'var(--brand2)', w: 3 }, { p: curve(x => ln(x) / ln(a), .02, 6), c: '#7a3a8a', w: 3 }, { p: [[-4, -4], [6, 6]], c: 'var(--mute)', w: 1.5, dash: 1 }], pts: [{ x: 0, y: 1 }, { x: 1, y: 0, c: '#7a3a8a' }] });
    el.querySelector('#elr').innerHTML = U.M(`<b>$a=${f(a, 2)}$: ${a > 1 ? 'גדילה' : 'דעיכה'}</b><span>$${f(a, 2)}^x$ עוברת ב־$(0,1)$, ו־$\\log_{${f(a, 2)}}x$ עוברת ב־$(1,0)$.</span>`); };
  sl(el, ['el_a'], draw); draw();
};

G.addTopics('m5b', ['asym']);
{ const math = C.subjects.find(s => s.id === 'math'), u = math.units.find(x => x.id === 'm4'); G.addTopics('m4', ['seq', 'expl']); u.soon = (u.soon || []).filter(n => !['סדרות', 'פונקציה מעריכית ולוגריתמית', 'פונקציות מעריכיות ולוגריתמיות'].includes(n)); for (let i = C.index.length - 1; i >= 0; i--) if (C.index[i].href.startsWith('#s-m4-')) C.index.splice(i, 1); u.soon.forEach((n, i) => C.index.push({ id: 'm4' + i, href: '#s-m4-' + i, title: n, sub: math.title + ' · ' + u.title + ' · בקרוב', kw: u.title + ' ' + (C.syn[n] || ''), color: 'var(--line)', soon: true })); }
}
