/* מגמת עלייה — 10th grade: the quadratic function and quadratic inequalities.
   Method as taught in Israeli classrooms: roots with נוסחת השורשים, a quick sketch (סקיצה), and reading the answer off the sketch. */
{
const f = U.f, K = U.K, Hk = U.hk, E = Q.E;
const { ans, ri, pick, nz, opD, choice, shuffleMC } = Q.H;
const DD = (() => { try { return D; } catch (e) { return {}; } })();
const sg = v => v < 0 ? `(${f(v)})` : f(v);
const co = (c, v, first) => { if (!c) return ''; const s = c < 0 ? '-' : first ? '' : '+', a = Math.abs(c); return s + (v ? (a === 1 ? '' : f(a)) + v : f(a)); };
const poly = (a, b, c) => (co(a, 'x^2', true) + co(b, 'x', !a) + co(c, '', !a && !b)) || '0';
const tidy = o => { o.q = Q.tidy(o.q); o.steps = o.steps.map(s => /^<(svg|div)/.test(s) ? s : Q.tidy(s)); o.hint = Q.tidy(o.hint); if (o.alt) o.alt.steps = o.alt.steps.map(Q.tidy); return o; };
const reg = (id, lv) => { Q[id] = lv.map(l => l.map(t => () => tidy(t()))); Q.sample[id] = Q[id].map(l => l.map(t => { const o = t(); return o.q + ' ' + o.hint; })); };
const curve = (fn, x0, x1) => { const p = []; for (let i = 0; i <= 120; i++) { const x = x0 + (x1 - x0) * i / 120; p.push([x, fn(x)]); } return p; };
let cid = 0;
const GREEN = '#1f9a63', ORANGE = '#d9772b';
const BETWEEN = 'בין שתי הנקודות', OUTSIDE = 'משמאל לקטנה או מימין לגדולה';
const WHERE = [BETWEEN, OUTSIDE];

/* the sketch: parabola, roots, and the part of the x axis where the condition holds */
function sketch(a, r1, r2, want, o = {}) {
  const fn = x => a * (x - r1) * (x - r2), span = Math.max(4, (r2 - r1) / 2 + 3), mid = (r1 + r2) / 2, x0 = Math.floor(mid - span), x1 = Math.ceil(mid + span);
  const vy = fn(mid), sc = vy ? 4 / Math.abs(vy) : 1, y0 = -6, y1 = 6;
  const segs = [{ p: curve(x => fn(x) * sc, x0, x1), c: 'var(--brand2)', w: 3, k: 'par' }];
  const pos = x => fn(x) > 0, hold = x => want === '>' ? pos(x) : !pos(x) && fn(x) !== 0;
  const parts = [[x0, r1], [r1, r2], [r2, x1]].filter(([l, r]) => hold((l + r) / 2));
  parts.forEach(([l, r]) => segs.push({ p: [[l, 0], [r, 0]], c: want === '>' ? GREEN : ORANGE, w: 7, k: 'sol' }));
    return U.cart({ id: 'qs' + (++cid), w: 280, h: 200, x0, x1, y0, y1, bare: 1, aria: 'סקיצה של הפרבולה', segs: o.raw || segs, pts: [{ x: r1, y: 0, c: '#2f6fb3', t: f(r1), dy: 22, dx: -5, k: 'root' }, { x: r2, y: 0, c: '#2f6fb3', t: f(r2), dy: 22, dx: -5, k: 'root' }] });
}
const fig = svg => `<div class="qsk">${svg}</div>`;
/* the roots, by נוסחת השורשים, as steps */
function rootSteps(a, b, c, r1, r2) {
  const Dl = b * b - 4 * a * c, sq = Math.sqrt(Dl);
  return [`נוסחת השורשים: $x_{1,2}=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$, עם $a=${a}$, $b=${b}$, $c=${c}$:`,
    `$x_{1,2}=\\frac{${-b}\\pm\\sqrt{${sg(b)}^2-4\\cdot${sg(a)}\\cdot${sg(c)}}}{2\\cdot${sg(a)}}=\\frac{${-b}\\pm\\sqrt{${Dl}}}{${2 * a}}=\\frac{${-b}\\pm${f(sq)}}{${2 * a}}$`,
    `$x_1=\\frac{${-b}-${f(sq)}}{${2 * a}}=${f((-b - sq) / (2 * a))}$, $\\;x_2=\\frac{${-b}+${f(sq)}}{${2 * a}}=${f((-b + sq) / (2 * a))}$`];
}
const range = (r1, r2, between, incl) => between ? `$${f(r1)}${incl ? '\\le ' : '<'}x${incl ? '\\le ' : '<'}${f(r2)}$` : `$x${incl ? '\\le ' : '<'}${f(r1)}$ או $x${incl ? '\\ge ' : '>'}${f(r2)}$`;
const say = (a, want) => (a > 0) === (want === '>') ? 'outside' : 'between';
const roots = () => { const r1 = ri(-9, 6); return [r1, r1 + ri(1, 9)]; };
const ineqAns = (r1, r2, between) => [ans('הנקודה הקטנה', '', r1), ans('הנקודה הגדולה', '', r2), choice('איפה הפתרון', WHERE, between ? 0 : 1)];
const readStep = (a, want, r1, r2, incl) => { const between = say(a, want) === 'between'; return `<b>שלב 3, קוראים מהסקיצה:</b> ${want === '>' ? 'גדול מ־0 = <b>מעל</b> ציר $x$' : 'קטן מ־0 = <b>מתחת</b> לציר $x$'}. הפרבולה ${a > 0 ? 'מחייכת' : 'עצובה'}, ולכן זה ${between ? '<b>בין</b> השורשים' : '<b>מחוץ</b> לשורשים'}: ${range(r1, r2, between, incl)}`; };

/* ---------- the lesson ---------- */
C.T.quadf = {
  title: 'פונקציה ריבועית ואי־שוויונים', color: '#c9682e', sum: 'הפרבולה $y=ax^2+bx+c$: חיתוך עם הצירים, קודקוד, עלייה וירידה, ופתרון אי־שוויון ריבועי בעזרת סקיצה.',
  kw: ['פונקציה ריבועית', 'פרבולה', 'אי שוויון', 'אי שוויון ריבועי', 'אי־שוויון', 'נוסחת השורשים', 'שורשים', 'חיתוך עם הצירים', 'תחום חיוביות', 'תחום שליליות', 'סקיצה', 'קודקוד', 'עלייה וירידה', 'דיסקרימיננטה', 'טרינום'],
  intro: 'פונקציה ריבועית היא פונקציה עם $x^2$, והגרף שלה הוא <b>פרבולה</b>. כמעט כל שאלה עליה נפתרת עם שלושה כלים: <b>נוסחת השורשים</b> (איפה היא חותכת את ציר $x$), <b>הקודקוד</b> (הנקודה הכי נמוכה או הכי גבוהה), ו<b>סקיצה</b>: ציור קטן ביד שמראה איפה הגרף מעל הציר ואיפה מתחת. עם הסקיצה פותרים גם אי־שוויונים, בלי לנחש.',
  blocks: [
    { h: 'מחייכת או עצובה', lv: 'בסיסי', p: 'הפונקציה $y=ax^2+bx+c$ (עם $a\\ne0$). מסתכלים קודם על $a$, המספר שליד $x^2$: אם $a>0$ הפרבולה <b>מחייכת</b> (פתוחה למעלה, כמו ∪). אם $a<0$ היא <b>עצובה</b> (פתוחה למטה, כמו ∩). זה הדבר הראשון שכותבים בכל שאלה.' },
    { h: 'חיתוך עם הצירים', lv: 'בסיסי', p: '<b>עם ציר $y$:</b> מציבים $x=0$. תמיד יוצא $y=c$, כלומר הנקודה $(0,c)$. <b>עם ציר $x$:</b> מציבים $y=0$ ופותרים $ax^2+bx+c=0$ בנוסחת השורשים: $x_{1,2}=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$. הפתרונות נקראים <b>שורשים</b>.' },
    { h: 'הקודקוד', lv: 'כיתה י׳', p: 'שיעור ה־$x$ של הקודקוד: $x=\\frac{-b}{2a}$. את ה־$y$ מוצאים כשמציבים את ה־$x$ הזה בפונקציה. טיפ לבדיקה: הקודקוד נמצא בדיוק <b>באמצע</b> בין שני השורשים, כי הפרבולה סימטרית.' },
    { h: 'עלייה וירידה', lv: 'כיתה י׳', p: 'פרבולה מחייכת <b>יורדת</b> עד הקודקוד ו<b>עולה</b> אחריו: יורדת ב־$x<x_v$, עולה ב־$x>x_v$. בעצובה זה הפוך: עולה עד הקודקוד ויורדת אחריו. מדמיינים נמלה שהולכת על הגרף משמאל לימין: מטפסת או יורדת?' },
    { h: 'חיוביות ושליליות', lv: 'כיתה י׳', p: '<b>תחום חיוביות</b>: איפה הגרף <b>מעל</b> ציר $x$, כלומר $f(x)>0$. <b>תחום שליליות</b>: איפה הוא <b>מתחת</b>, $f(x)<0$. הגבולות הם תמיד השורשים. בפרבולה מחייכת: שלילית <b>בין</b> השורשים, וחיובית <b>מחוץ</b> להם.' },
    { h: 'אי־שוויון ריבועי בשלושה שלבים', lv: 'כיתה י׳', p: '<b>שלב 1:</b> מעבירים הכול לאגף אחד, כך שבצד השני יש $0$ (למשל $x^2-2x-8<0$). <b>שלב 2:</b> פותרים את המשוואה $=0$ ומוצאים את השורשים. <b>שלב 3:</b> משרטטים סקיצה: ציר $x$, השורשים, ופרבולה מחייכת או עצובה. $>0$ זה החלק <b>מעל</b> הציר, $<0$ זה החלק <b>מתחת</b>. קוראים את התשובה מהציור.' },
    { h: 'כשאין שורשים, וכשיש ≤', lv: 'רמת מבחן', p: 'אם $\\Delta=b^2-4ac<0$, הפרבולה לא נוגעת בציר $x$: היא כולה מעליו (מחייכת) או כולה מתחתיו (עצובה). אז התשובה היא <b>"כל $x$"</b> או <b>"אין פתרון"</b>. עם $\\le$ או $\\ge$ השורשים עצמם <b>נכללים</b> בפתרון. ואם מחלקים במספר שלילי, <b>הופכים</b> את כיוון אי־השוויון.' }
  ],
  formulas: [['y=ax^2+bx+c,\\;a\\ne0', 'פונקציה ריבועית'], ['x_{1,2}=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}', 'נוסחת השורשים'], ['x_v=\\frac{-b}{2a}', 'קודקוד'], ['a>0:\\;\\;f<0\\iff x_1<x<x_2', 'מחייכת: שלילית בין השורשים'], ['a>0:\\;\\;f>0\\iff x<x_1\\;\\text{or}\\;x>x_2', 'מחייכת: חיובית מחוץ לשורשים']],
  widget: 'quadf',
  table: { cap: 'איפה הפתרון של אי־שוויון ריבועי (כשיש שני שורשים)', head: ['', 'מחייכת ($a>0$)', 'עצובה ($a<0$)'], rows: [['$f(x)>0$ (מעל הציר)', 'מחוץ לשורשים', 'בין השורשים'], ['$f(x)<0$ (מתחת לציר)', 'בין השורשים', 'מחוץ לשורשים']] },
  exGen: 'quadfEx', ex: { q: '', steps: [] },
  traps: ['שוכחים להעביר הכול לאגף אחד לפני שמוצאים שורשים. $x^2<9$ זה $x^2-9<0$.', 'כותבים $x>-2$ <b>וגם</b> $x>4$ במקום "$x<-2$ <b>או</b> $x>4$". מחוץ לשורשים זה תמיד "או".', 'מחלקים במספר שלילי ולא הופכים את הסימן.', 'כש־$\\Delta<0$ לא כותבים "אין פתרון" אוטומטית: בודקים אם הפרבולה כולה מעל או כולה מתחת.']
};

Q.quadfEx = () => {
  const [r1, r2] = roots(), want = pick(['<', '>']), b = -(r1 + r2), c = r1 * r2, between = want === '<';
  return { q: `פתרו את אי־השוויון: $${poly(1, b, c)}${want}0$`, a: ineqAns(r1, r2, between), hint: 'שורשים, סקיצה, ואז מעל או מתחת לציר.',
    steps: [`<b>שלב 1:</b> בצד אחד כבר יש $0$, אז אפשר להתחיל.`, `<b>שלב 2, השורשים:</b> פותרים $${poly(1, b, c)}=0$.`, ...rootSteps(1, b, c, r1, r2), `<b>שלב 3, סקיצה:</b> $a=1>0$, הפרבולה מחייכת וחותכת את ציר $x$ ב־$${r1}$ וב־$${r2}$.`, fig(sketch(1, r1, r2, want)), readStep(1, want, r1, r2)] };
};

/* ---------- practice ---------- */
reg('quadf', [[
  () => { const a = pick([1, 2, 3, -1, -2, -3, 4, -4, 5, -5]), b = ri(-12, 12), c = nz(-20, 20); return { q: `נתונה הפונקציה $f(x)=${poly(a, b, c)}$. לאן הפרבולה פתוחה, ומה שיעור ה־$y$ של נקודת החיתוך שלה עם ציר $y$?`, a: [choice('לאן פתוחה', ['למעלה (מחייכת)', 'למטה (עצובה)'], a > 0 ? 0 : 1), ans('y של החיתוך עם ציר y', '', c)], hint: 'הכיוון לפי הסימן של המספר שליד $x^2$. בחיתוך עם ציר y מציבים $x=0$.', steps: [`המקדם של $x^2$ הוא $a=${a}$, ${a > 0 ? 'חיובי, ולכן הפרבולה <b>מחייכת</b> (פתוחה למעלה)' : 'שלילי, ולכן הפרבולה <b>עצובה</b> (פתוחה למטה)'}.`, `חיתוך עם ציר $y$: מציבים $x=0$: $\\;f(0)=${a}\\cdot0^2${b >= 0 ? '+' : ''}${b}\\cdot0${c > 0 ? '+' : ''}${c}=${c}$`, `הנקודה: $(0,${c})$. תמיד יוצא בדיוק $c$, המספר הבודד.`], hb: 0 }; },
  () => { const [r1, r2] = roots(), b = -(r1 + r2), c = r1 * r2; return { q: `מצאו את נקודות החיתוך של $f(x)=${poly(1, b, c)}$ עם ציר $x$.`, a: [ans('x הקטן', '', r1), ans('x הגדול', '', r2)], hint: 'עם ציר x מציבים $y=0$ ופותרים בנוסחת השורשים.', steps: [`חיתוך עם ציר $x$: $y=0$, כלומר $${poly(1, b, c)}=0$.`, ...rootSteps(1, b, c, r1, r2), `הנקודות: $(${r1},0)$ ו־$(${r2},0)$.`], alt: { n: 'פירוק לגורמים (סכום ומכפלה)', steps: [`מחפשים שני מספרים שסכומם $${-b}$ ומכפלתם $${c}$: אלה $${r1}$ ו־$${r2}$.`, `$${poly(1, b, c)}=(x${co(-r1, '', false) || ''})(x${co(-r2, '', false) || ''})=0$`, `$x=${r1}$ או $x=${r2}$`] }, hb: 1 }; },
  () => { const a = pick([1, -1, 2, -2, 3, -3]), p = nz(-7, 7), k = ri(-12, 12), b = -2 * a * p, c = a * p * p + k; return { q: `מצאו את הקודקוד של הפרבולה $f(x)=${poly(a, b, c)}$.`, a: [ans('x של הקודקוד', '', p), ans('y של הקודקוד', '', k)], hint: 'קודם $x=\\frac{-b}{2a}$, ואז מציבים את ה־$x$ בפונקציה.', steps: [`$a=${a}$, $\\;b=${b}$`, `$x_v=\\frac{-b}{2a}=\\frac{${-b}}{2\\cdot${sg(a)}}=\\frac{${-b}}{${2 * a}}=${p}$`, `מציבים: $f(${p})=${a === 1 ? '' : a === -1 ? '-' : a + '\\cdot'}${sg(p)}^2${b >= 0 ? '+' : ''}${b}\\cdot${sg(p)}${c >= 0 ? '+' : ''}${c}=${k}$`, `הקודקוד: $(${p},${k})$`], hb: 2 }; },
  () => { const r1 = ri(-6, 2), r2 = r1 + ri(2, 7), a = pick([1, -1]), want = pick(['>', '<']), sc = (r2 - r1) > 5 ? .5 : 1, between = say(a, want) === 'between'; return { q: `בשרטוט: הגרף של $f(x)$. לפי הגרף, באיזה תחום ${want === '>' ? '$f(x)>0$ (הפונקציה <b>חיובית</b>)' : '$f(x)<0$ (הפונקציה <b>שלילית</b>)'}?`, fig: U.cart({ id: 'qr' + (++cid), w: 300, h: 260, x0: Math.min(-2, r1 - 2), x1: Math.max(2, r2 + 2), y0: -8, y1: 8, aria: 'פרבולה', segs: [{ p: curve(x => a * sc * (x - r1) * (x - r2), Math.min(-2, r1 - 2), Math.max(2, r2 + 2)), c: 'var(--brand2)', w: 3 }], pts: [{ x: r1, y: 0, c: '#2f6fb3', t: f(r1), dy: 18, dx: -4 }, { x: r2, y: 0, c: '#2f6fb3', t: f(r2), dy: 18, dx: -4 }] }), a: ineqAns(r1, r2, between), hint: want === '>' ? 'חיובית = הגרף מעל ציר x.' : 'שלילית = הגרף מתחת לציר x.', steps: [`${want === '>' ? 'חיובית: מחפשים איפה הגרף <b>מעל</b> ציר $x$.' : 'שלילית: מחפשים איפה הגרף <b>מתחת</b> לציר $x$.'}`, `הגרף חותך את ציר $x$ ב־$${r1}$ וב־$${r2}$, והוא ${a > 0 ? 'מחייך' : 'עצוב'}.`, `${between ? 'בין שתי הנקודות' : 'משמאל ל־' + r1 + ' ומימין ל־' + r2} הגרף ${want === '>' ? 'מעל' : 'מתחת ל'}ציר: ${range(r1, r2, between)}`], hb: 4 }; }
], [
  () => { const [r1, r2] = roots(), want = pick(['<', '>']), b = -(r1 + r2), c = r1 * r2, between = want === '<'; return { q: `פתרו את אי־השוויון: $${poly(1, b, c)}${want}0$`, a: ineqAns(r1, r2, between), hint: 'שלושה שלבים: שורשים, סקיצה, ואז מעל או מתחת לציר.', steps: [`<b>שלב 1:</b> בצד ימין כבר $0$.`, `<b>שלב 2, השורשים:</b> פותרים $${poly(1, b, c)}=0$.`, ...rootSteps(1, b, c, r1, r2), `<b>סקיצה:</b> $a=1>0$, מחייכת, עם שורשים $${r1}$ ו־$${r2}$:`, fig(sketch(1, r1, r2, want)), readStep(1, want, r1, r2)], hb: 5 }; },
  () => { const a = pick([1, -1, 2, -2, 3, -3]), p = nz(-8, 8), k = ri(-12, 12), b = -2 * a * p, c = a * p * p + k, up = pick([true, false]), dir = (a > 0) === up ? '>' : '<'; return { q: `באיזה תחום הפונקציה $f(x)=${poly(a, b, c)}$ <b>${up ? 'עולה' : 'יורדת'}</b>?`, a: [{ l: 'x', u: '', v: p, dir }], hint: 'מוצאים את הקודקוד. מחייכת: יורדת לפניו ועולה אחריו. עצובה: הפוך.', steps: [`$x_v=\\frac{-b}{2a}=\\frac{${-b}}{${2 * a}}=${p}$`, `$a=${a}${a > 0 ? '>0$: מחייכת, יורדת עד הקודקוד ועולה אחריו.' : '<0$: עצובה, עולה עד הקודקוד ויורדת אחריו.'}`, `${up ? 'עולה' : 'יורדת'}: $x${dir}${p}$`], hb: 3 }; },
  () => { const [r1, r2] = roots(), want = pick(['<', '>']), b = r1 + r2, c = -r1 * r2, between = want === '>'; return { q: `פתרו את אי־השוויון: $${poly(-1, b, c)}${want}0$`, a: ineqAns(r1, r2, between), hint: 'כאן $a=-1$: הפרבולה עצובה. השורשים לא משתנים, אבל הסקיצה הפוכה.', steps: [`<b>שלב 2, השורשים:</b> $${poly(-1, b, c)}=0$.`, ...rootSteps(-1, b, c, r1, r2), `<b>סקיצה:</b> $a=-1<0$, <b>עצובה</b>, עם שורשים $${r1}$ ו־$${r2}$:`, fig(sketch(-1, r1, r2, want)), readStep(-1, want, r1, r2)], alt: { n: 'כופלים במינוס 1', steps: [`כופלים ב־$-1$ <b>והופכים את הסימן</b>: $${poly(1, -b, -c)}${want === '<' ? '>' : '<'}0$`, `עכשיו $a=1$, מחייכת, ופותרים כרגיל: ${range(r1, r2, between)}`] }, hb: 5 }; },
  () => { const [r1, r2] = roots(), want = pick(['<', '>']), p = r1 + r2, q = -r1 * r2, between = want === '<'; if (!p && !q) return Q.quadf[1][0](); return { q: `פתרו את אי־השוויון: $x^2${want}${poly(0, p, q)}$`, a: ineqAns(r1, r2, between), hint: 'שלב 1: מעבירים הכול לאגף שמאל, כך שבצד ימין יישאר $0$.', steps: [E(`x^2${want}${poly(0, p, q)}`, `/\\,{${co(-p, 'x', true) || ''}${co(-q, '', !p) || ''}}`, '<b>שלב 1:</b> מעבירים אגף ומשנים סימן'), E(`${poly(1, -p, -q)}${want}0`), `<b>שלב 2, השורשים:</b>`, ...rootSteps(1, -p, -q, r1, r2), fig(sketch(1, r1, r2, want)), readStep(1, want, r1, r2)], hb: 5 }; }
], [
  () => { const b = 2 * ri(-6, 6), c = b * b / 4 + ri(1, 15), a = pick([1, -1]), want = pick(['>', '<']), A = a * 1, B = a * b, Cc = a * c, Dl = B * B - 4 * A * Cc, all = (a > 0) === (want === '>'); const opts = ['כל x', 'אין פתרון', BETWEEN]; return { q: `נתון אי־השוויון $${poly(A, B, Cc)}${want}0$.<br>א. חשבו את הדיסקרימיננטה $\\Delta$. &nbsp;ב. מה הפתרון של אי־השוויון?`, a: [ans('Δ', '', Dl), choice('הפתרון', opts, all ? 0 : 1)], hint: 'אם $\\Delta<0$ הפרבולה לא נוגעת בציר x. בודקים אם היא כולה מעליו או כולה מתחתיו.', steps: [`$\\Delta=b^2-4ac=${sg(B)}^2-4\\cdot${sg(A)}\\cdot${sg(Cc)}=${Dl}$`, `$\\Delta<0$: אין שורשים, הפרבולה <b>לא נוגעת</b> בציר $x$.`, `$a=${A}$: ${a > 0 ? 'מחייכת, ולכן כולה <b>מעל</b> הציר: תמיד חיובית.' : 'עצובה, ולכן כולה <b>מתחת</b> לציר: תמיד שלילית.'}`, fig(U.cart({ id: 'qd' + (++cid), w: 260, h: 220, x0: -b / 2 - 5, x1: -b / 2 + 5, y0: a > 0 ? -3 : -(c - b * b / 4) - 8, y1: a > 0 ? (c - b * b / 4) + 8 : 3, aria: 'פרבולה שלא נוגעת בציר', segs: [{ p: curve(x => a * (x * x + b * x + c), -b / 2 - 5, -b / 2 + 5), c: 'var(--brand2)', w: 3 }] })), `${want === '>' ? 'שואלים מתי חיובית' : 'שואלים מתי שלילית'}: <b>${all ? 'כל $x$' : 'אין פתרון'}</b>.`], hb: 6 }; },
  () => { const [r1, r2] = roots(), a = pick([1, -1, 2, -2]), b = -a * (r1 + r2), c = a * r1 * r2, xv = (r1 + r2) / 2, yv = a * (xv - r1) * (xv - r2), neg = a > 0; return { q: `נתונה הפונקציה $f(x)=${poly(a, b, c)}$.<br>א. מצאו את נקודות החיתוך עם ציר $x$. &nbsp;ב. מצאו את הקודקוד. &nbsp;ג. באיזה תחום הפונקציה <b>שלילית</b>?`, a: [ans('x הקטן', '', r1), ans('x הגדול', '', r2), ans('x של הקודקוד', '', xv), ans('y של הקודקוד', '', yv), choice('איפה שלילית', WHERE, neg ? 0 : 1)], hint: 'א. נוסחת השורשים. ב. הקודקוד באמצע בין השורשים. ג. שלילית = מתחת לציר, בעזרת סקיצה.', steps: [`<b>א.</b> $${poly(a, b, c)}=0$`, ...rootSteps(a, b, c, r1, r2), `<b>ב.</b> $x_v=\\frac{-b}{2a}=\\frac{${-b}}{${2 * a}}=${f(xv)}$ (בדיוק באמצע בין $${r1}$ ל־$${r2}$).`, `$y_v=f(${f(xv)})=${f(yv)}$, הקודקוד $(${f(xv)},${f(yv)})$.`, `<b>ג.</b> $a=${a}$, ${a > 0 ? 'מחייכת' : 'עצובה'}:`, fig(sketch(a, r1, r2, '<')), `שלילית = מתחת לציר: ${range(r1, r2, neg)}`], hb: 4 }; },
  () => { const [r1, r2] = roots(), a = pick([2, 3, -2, -3, 4, -4, 5, -5]), want = pick(['\\le', '\\ge']), b = -a * (r1 + r2), c = a * r1 * r2, w2 = a > 0 ? want : (want === '\\le' ? '\\ge' : '\\le'), between = w2 === '\\le'; return { q: `פתרו את אי־השוויון: $${poly(a, b, c)}${want}0$`, a: ineqAns(r1, r2, between), hint: `קודם מחלקים את כל אי־השוויון ב־$${a}$.${a < 0 ? ' זה מספר שלילי, אז הופכים את הסימן.' : ''} עם ≤ או ≥ השורשים נכללים.`, steps: [E(`${poly(a, b, c)}${want}0`, opD(a), a < 0 ? 'מחלקים במספר שלילי: <b>הופכים את הסימן</b>' : 'מחלקים ב־' + a), E(`${poly(1, -(r1 + r2), r1 * r2)}${w2}0`), ...rootSteps(1, -(r1 + r2), r1 * r2, r1, r2), fig(sketch(1, r1, r2, w2 === '\\le' ? '<' : '>')), `${w2 === '\\le' ? 'מתחת לציר <b>או עליו</b>' : 'מעל הציר <b>או עליו</b>'}, ולכן השורשים נכללים: ${range(r1, r2, between, true)}`], hb: 6 }; },
  () => { const [r1, r2] = roots(), m = nz(-4, 4), n = ri(-8, 8), b = m - (r1 + r2), c = n + r1 * r2; return { q: `נתונות הפונקציות $f(x)=${poly(1, b, c)}$ ו־$g(x)=${poly(0, m, n)}$. לאילו ערכי $x$ הגרף של $f$ נמצא <b>מתחת</b> לגרף של $g$?`, a: ineqAns(r1, r2, true), hint: '"מתחת" פירושו $f(x)<g(x)$. מעבירים הכול לאגף אחד ופותרים אי־שוויון ריבועי.', steps: [`$f$ מתחת ל־$g$: $\\;${poly(1, b, c)}<${poly(0, m, n)}$`, E(`${poly(1, b - m, c - n)}<0`, '', 'מעבירים הכול לאגף שמאל'), ...rootSteps(1, b - m, c - n, r1, r2), `אלה בדיוק שיעורי ה־$x$ של נקודות החיתוך בין הגרפים. הפרבולה מחייכת, ומתחת לציר זה בין השורשים:`, fig(sketch(1, r1, r2, '<')), `$f$ מתחת ל־$g$ כאשר ${range(r1, r2, true)}`], hb: 5 }; },
  () => { const b = nz(-12, 12), neg = Math.random() < .5, v = b * b / 4; return { q: neg ? `לאילו ערכים של $m$ הביטוי $${poly(-1, b, 0)}+m$ <b>שלילי לכל</b> $x$?` : `לאילו ערכים של $m$ הביטוי $${poly(1, b, 0)}+m$ <b>חיובי לכל</b> $x$?`, a: [{ l: 'm', u: '', v: neg ? -v : v, dir: neg ? '<' : '>' }], hint: neg ? 'עצובה ושלילית לכל x: כולה מתחת לציר, כלומר אין שורשים, $\\Delta<0$.' : 'מחייכת וחיובית לכל x: כולה מעל הציר, כלומר אין שורשים, $\\Delta<0$.', steps: [`${neg ? 'הפרבולה עצובה. כדי שתהיה כולה מתחת לציר' : 'הפרבולה מחייכת. כדי שתהיה כולה מעל הציר'}, אסור שתיגע בו: $\\Delta<0$.`, `$\\Delta=${sg(b)}^2-4\\cdot${neg ? '(-1)' : '1'}\\cdot m=${b * b}${neg ? '+' : '-'}4m$`, E(`${b * b}${neg ? '+' : '-'}4m<0`, neg ? `/\\,{-${b * b}}` : `/\\,{+4m}`, 'מעבירים אגף'), neg ? E(`4m<${-b * b}`, '/\\,{:4}', 'מחלקים ב־4') : E(`${b * b}<4m`, '/\\,{:4}', 'מחלקים ב־4'), `$m${neg ? '<' : '>'}${f(neg ? -v : v)}$`], hb: 6 }; }
]]);

/* ---------- live examples ---------- */
DD.quadf = [
  () => { const a = pick([1, 2, .5]); return { cap: 'מחייכת או עצובה', fig: U.cart({ id: 'qv' + (++cid), w: 320, h: 300, x0: -6, x1: 6, y0: -8, y1: 8, segs: [{ p: curve(x => a * x * x - 2, -6, 6), c: GREEN, w: 3.2, k: 'up' }, { p: curve(x => -a * x * x + 2, -6, 6), c: ORANGE, w: 3.2, k: 'dn' }] }), f: 'y=ax^2+bx+c', steps: [Hk('up', `$a=${a}>0$: ${K('up', 'מחייכת')}, פתוחה למעלה.`), Hk('dn', `$a=-${a}<0$: ${K('dn', 'עצובה')}, פתוחה למטה.`), 'רק הסימן של $a$ קובע את הכיוון.'] }; },
  () => { const [r1, r2] = [ri(-5, -1), ri(1, 5)], c = r1 * r2; return { cap: 'שלוש נקודות על הצירים', fig: U.cart({ id: 'qv' + (++cid), w: 320, h: 300, x0: -7, x1: 7, y0: Math.min(-8, c - 2), y1: 8, segs: [{ p: curve(x => (x - r1) * (x - r2), -7, 7), c: 'var(--brand2)', w: 3.2 }], pts: [{ x: 0, y: c, k: 'cy', t: `(0, ${c})`, c: ORANGE }, { x: r1, y: 0, k: 'rx', c: '#2f6fb3', t: f(r1), dy: -10 }, { x: r2, y: 0, k: 'rx', c: '#2f6fb3', t: f(r2), dy: -10 }] }), f: `y=${poly(1, -(r1 + r2), c)}`, steps: [Hk('cy', `ציר $y$: $x=0\\Rightarrow y=${c}$`), Hk('rx', `ציר $x$: $y=0\\Rightarrow x=${r1}$ או $x=${r2}$`)] }; },
  () => { const r1 = ri(-6, -1), r2 = r1 + 2 * ri(2, 5), xv = (r1 + r2) / 2, yv = (xv - r1) * (xv - r2); return { cap: 'הקודקוד באמצע', fig: U.cart({ id: 'qv' + (++cid), w: 320, h: 300, x0: r1 - 2, x1: r2 + 2, y0: yv - 2, y1: Math.max(4, -yv / 2), segs: [{ p: curve(x => (x - r1) * (x - r2), r1 - 2, r2 + 2), c: 'var(--brand2)', w: 3.2 }, { p: [[xv, yv - 2], [xv, 50]], c: 'var(--mute)', dash: 1, w: 2, k: 'ax' }], pts: [{ x: r1, y: 0, c: '#2f6fb3', k: 'r' }, { x: r2, y: 0, c: '#2f6fb3', k: 'r' }, { x: xv, y: yv, t: `(${f(xv)}, ${f(yv)})`, k: 'v', c: ORANGE }] }), f: 'x_v=\\frac{x_1+x_2}{2}=\\frac{-b}{2a}', steps: [Hk('r', `השורשים: $${r1}$ ו־$${r2}$`), Hk('ax', `ציר הסימטריה באמצע: $x=\\frac{${r1}+${r2}}{2}=${f(xv)}$`), Hk('v', `הקודקוד: $(${f(xv)},${f(yv)})$`)] }; },
  () => { const p = ri(-3, 3), k = ri(-6, -1), up = Math.random() < .6, a = up ? 1 : -1, kk = up ? k : -k; return { cap: 'יורדת, קודקוד, עולה', fig: U.cart({ id: 'qv' + (++cid), w: 320, h: 300, x0: -7, x1: 7, y0: -9, y1: 9, segs: [{ p: curve(x => a * (x - p) ** 2 + kk, -7, p), c: up ? ORANGE : GREEN, w: 3.6, k: 'l' }, { p: curve(x => a * (x - p) ** 2 + kk, p, 7), c: up ? GREEN : ORANGE, w: 3.6, k: 'r' }], pts: [{ x: p, y: kk, t: `(${p}, ${kk})`, c: 'var(--ink)', k: 'v', dy: up ? 20 : -12 }] }), f: 'x_v=\\frac{-b}{2a}', steps: [Hk('v', `הקודקוד ב־$x=${p}$.`), Hk('l', `משמאל לקודקוד, $x<${p}$: ${up ? 'יורדת' : 'עולה'}.`), Hk('r', `מימין לקודקוד, $x>${p}$: ${up ? 'עולה' : 'יורדת'}.`)] }; },
  () => { const [r1, r2] = [ri(-5, -1), ri(1, 5)]; return { cap: 'מעל הציר ומתחת לציר', fig: U.cart({ id: 'qv' + (++cid), w: 320, h: 300, x0: -7, x1: 7, y0: -10, y1: 10, segs: [{ p: curve(x => .6 * (x - r1) * (x - r2), -7, 7), c: 'var(--brand2)', w: 3 }, { p: [[-7, 0], [r1, 0]], c: GREEN, w: 7, k: 'pos' }, { p: [[r2, 0], [7, 0]], c: GREEN, w: 7, k: 'pos' }, { p: [[r1, 0], [r2, 0]], c: ORANGE, w: 7, k: 'neg' }] }), f: 'f(x)>0\\;\\;\\;f(x)<0', steps: [Hk('pos', `ירוק, מעל הציר: $f(x)>0$ כאשר $x<${r1}$ או $x>${r2}$`), Hk('neg', `כתום, מתחת לציר: $f(x)<0$ כאשר $${r1}<x<${r2}$`)] }; },
  () => { const r1 = ri(-4, -1), r2 = ri(1, 5), b = -(r1 + r2), c = r1 * r2; return { cap: 'שלושה שלבים', fig: fig(sketch(1, r1, r2, '<')), f: `${poly(1, b, c)}<0`, steps: ['<b>1.</b> בצד ימין כבר $0$.', Hk('root', `<b>2.</b> שורשים: $x=${r1}$, $x=${r2}$`), Hk('par', '<b>3.</b> סקיצה: $a=1$, מחייכת.'), Hk('sol', `מתחת לציר: $${r1}<x<${r2}$`)] }; },
  () => { const b = 2 * ri(-2, 2), c = b * b / 4 + ri(1, 4); return { cap: 'Δ שלילית: לא נוגעת', fig: U.cart({ id: 'qv' + (++cid), w: 320, h: 300, x0: -6, x1: 6, y0: -3, y1: 10, segs: [{ p: curve(x => x * x + b * x + c, -6, 6), c: GREEN, w: 3.2, k: 'p' }] }), f: `${poly(1, b, c)}>0`, steps: [`$\\Delta=${b * b}-4\\cdot${c}=${b * b - 4 * c}<0$: אין שורשים.`, Hk('p', 'מחייכת ולא נוגעת בציר: כולה מעליו.'), `לכן $${poly(1, b, c)}>0$ <b>לכל $x$</b>, ו־$${poly(1, b, c)}<0$ אין פתרון.`] }; }
];

/* ---------- the widget: move a, b, c and watch where f is positive and negative ---------- */
U.W.quadf = el => {
  const k = 'qw' + (++cid);
  el.innerHTML = `<div class="sim"><div class="stage"><div id="${k}" class="cartw"></div><div class="eqt" id="${k}t"></div></div><div class="ctl">${U.slider(k + '_a', 'a (ליד x²)', -3, 3, .5, 1, '')}${U.slider(k + '_b', 'b (ליד x)', -8, 8, 1, -2, '')}${U.slider(k + '_c', 'c (המספר הבודד)', -10, 10, 1, -8, '')}<div class="fb" id="${k}r"></div><p class="note">ירוק על הציר: שם $f(x)>0$. כתום: שם $f(x)<0$.</p></div></div>`;
  el.querySelector('.note').innerHTML = U.M(el.querySelector('.note').textContent);
  const g = id => +el.querySelector('#' + k + '_' + id).value;
  const draw = () => {
    let a = g('a'); const b = g('b'), c = g('c'); if (!a) a = .5;
    const Dl = b * b - 4 * a * c, fn = x => a * x * x + b * x + c, xv = -b / (2 * a), yv = fn(xv), segs = [{ p: curve(fn, -10, 10), c: 'var(--brand2)', w: 3.2 }], pts = [{ x: xv, y: yv, c: 'var(--ink)', t: 'קודקוד', dy: a > 0 ? 20 : -12 }];
    let rs = [];
    if (Dl >= 0) { const s = Math.sqrt(Dl); rs = [...new Set([(-b - s) / (2 * a), (-b + s) / (2 * a)].map(v => +v.toFixed(4)))].sort((p, q) => p - q); }
    const cuts = [-10, ...rs, 10];
    for (let i = 0; i < cuts.length - 1; i++) { const m = (cuts[i] + cuts[i + 1]) / 2, v = fn(m); if (Math.abs(v) > 1e-9) segs.push({ p: [[cuts[i], 0], [cuts[i + 1], 0]], c: v > 0 ? GREEN : ORANGE, w: 7 }); }
    rs.forEach(x => pts.push({ x, y: 0, c: '#2f6fb3', t: f(x, 2), dy: 20, dx: -6 }));
    el.querySelector('#' + k).innerHTML = U.cart({ id: k, x0: -10, x1: 10, y0: -12, y1: 12, aria: 'פרבולה ותחומי סימן', segs, pts });
    el.querySelector('#' + k + 't').innerHTML = U.tex(`f(x)=${poly(a, b, c)}`);
    const R = el.querySelector('#' + k + 'r'), up = a > 0;
    let pos, neg;
    if (rs.length === 2) { const [x1, x2] = rs.map(v => f(v, 2)); const out = `x<${x1}$ או $x>${x2}`, bet = `${x1}<x<${x2}`; pos = up ? out : bet; neg = up ? bet : out; }
    else if (rs.length === 1) { const x1 = f(rs[0], 2); pos = up ? `x\\ne${x1}` : null; neg = up ? null : `x\\ne${x1}`; }
    else { pos = up ? 'כל' : null; neg = up ? null : 'כל'; }
    const show = v => v === null ? 'אין' : v === 'כל' ? 'לכל $x$' : `$${v}$`;
    R.className = 'fb ok';
    R.innerHTML = U.M(`<b>$\\Delta=${f(Dl, 2)}$ · ${up ? 'מחייכת' : 'עצובה'} · ${rs.length === 2 ? 'שני שורשים' : rs.length === 1 ? 'שורש אחד (משיקה)' : 'אין שורשים'}</b><span>חיובית: ${show(pos)}. &nbsp;שלילית: ${show(neg)}.</span>`);
  };
  el.querySelectorAll('input').forEach(i => i.addEventListener('input', () => { el.querySelector('#' + i.id + 'o').textContent = i.value; draw(); }));
  draw();
};

G.addTopics('m5a', ['quadf'], 'shift');
}
