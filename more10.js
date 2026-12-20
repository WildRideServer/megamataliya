/* מגמת עלייה — extra templates for existing grade-10 topics, following the book's lessons:
   linear and double inequalities (quadf), a suspicious point that is not an extremum (deriv),
   extremum on a closed interval and absolute extremum (opt), the rectangle with an altitude to the diagonal (sim). */
{
const f = U.f, E = Q.E;
const { ans, ri, pick, nz, choice, shuffleMC } = Q.H;
const { tidy, frT, sg, P, xm } = Q.K;
const r = v => +(+v).toFixed(3);
const add = (id, lv, list) => { list.forEach(t => Q[id][lv].push(() => tidy(t()))); Q.sample[id] = Q[id].map(l => l.map(t => { const o = t(); return o.q + ' ' + o.hint; })); };

/* quadf: inequalities of the first degree (book intro chapter) */
add('quadf', 0, [
  () => { const a = nz(-6, 6), c = pick([-3, -2, -1, 1, 2, 3, 4].filter(v => v !== a)), x0 = ri(-8, 8), b = ri(-9, 9), d = (a - c) * x0 + b, lt = pick([1, 0]), k = a - c, dir = (lt ? k > 0 : k < 0) ? '<' : '>'; return { q: `פתרו את האי־שוויון $${P([b, a])}${lt ? '<' : '>'}${P([d, c])}$.`, a: [{ l: 'x', u: '', v: x0, dir }], hint: 'מעבירים את x לצד אחד. ואם מחלקים במספר שלילי, הופכים את הסימן!', steps: [E(`${P([0, k])}${lt ? '<' : '>'}${d - b}`, '', 'מעבירים אגפים'), `מחלקים ב־$${k}$${k < 0 ? ' (שלילי, ולכן הופכים סימן)' : ''}: $x${dir}${x0}$`] }; }
]);
add('quadf', 1, [
  () => { const a = pick([2, 3, 4, 5]), b = ri(-9, 9), lo = ri(-6, 2), hi = lo + ri(1, 6); return { q: `פתרו: $${a * lo + b}<${P([b, a])}\\le${a * hi + b}$. מה הקצה הקטן ומה הגדול?`, a: [ans('קצה קטן', '', lo), ans('קצה גדול', '', hi)], hint: 'אי־שוויון כפול: עושים את אותה פעולה בשלושת החלקים.', steps: [`מחסירים $${b}$: $${a * lo}<${a}x\\le${a * hi}$`, `מחלקים ב־$${a}$: $${lo}<x\\le${hi}$`] }; }
]);
/* deriv: a suspicious point that is not an extremum (lesson 14) */
add('deriv', 1, [
  () => { const a = nz(-4, 4), b = ri(-6, 6), s = pick([1, -1]); return { q: `ל־$f(x)=${s < 0 ? '-' : ''}(${xm(a)})^3${b ? (b > 0 ? '+' : '') + b : ''}$ יש $f'(${a})=0$. האם $x=${a}$ היא נקודת קיצון?`, mc: shuffleMC(['לא, זו נקודה חשודה שאינה קיצון', 'כן, מקסימום', 'כן, מינימום'], 0), hint: 'בודקים את הסימן של f\' משני הצדדים.', steps: [`$f'(x)=${s < 0 ? '-' : ''}3(${xm(a)})^2$: ${s > 0 ? 'חיובית' : 'שלילית'} משני הצדדים של $${a}$.`, 'הסימן לא מתחלף, ולכן <b>אין קיצון</b>. הנגזרת מתאפסת, אבל הפונקציה רק "נחה" לרגע וממשיכה באותו כיוון.'] }; }
]);
/* opt: extremum on a closed interval, absolute extremum (lessons 31-34) */
const cubI = () => { const k = ri(1, 4), K = 3 * k * k, lo = -ri(k + 1, k + 3), hi = ri(k + 1, k + 4), F = x => x ** 3 - K * x; return { k, K, lo, hi, F }; };
add('opt', 1, [
  () => { const { k, K, lo, hi, F } = cubI(), cand = [lo, -k, k, hi], vals = cand.map(F), mx = Math.max(...vals), mn = Math.min(...vals); return { q: `מצאו את הערך הגדול ביותר ואת הערך הקטן ביותר של $f(x)=x^3-${K}x$ בקטע $${lo}\\le x\\le${hi}$.`, a: [ans('הגדול ביותר', '', mx), ans('הקטן ביותר', '', mn)], hint: 'מועמדים: נקודות הקיצון שבתוך הקטע, ושני הקצוות.', steps: [`$f'(x)=3x^2-${K}=0\\Rightarrow x=\\pm${k}$ (שתיהן בקטע)`, cand.map((x, i) => `$f(${x})=${vals[i]}$`).join(', '), `הגדול ביותר: $${mx}$. הקטן ביותר: $${mn}$.`] }; }
]);
add('opt', 2, [
  () => { const { k, K, lo, hi, F } = cubI(), lo2 = 0, cand = [0, k, hi], vals = cand.map(F), mx = Math.max(...vals), mn = Math.min(...vals), at = cand[vals.indexOf(mx)]; return { q: `בקטע $0\\le x\\le${hi}$, מה המקסימום המוחלט של $f(x)=x^3-${K}x$, ובאיזה $x$ הוא מתקבל?`, a: [ans('ערך', '', mx), ans('x', '', at)], hint: 'מקסימום מוחלט: הערך הכי גבוה בקטע. לפעמים הוא בקצה!', steps: [`$f'(x)=0\\Rightarrow x=${k}$ בקטע (מינימום מקומי)`, `$f(0)=0$, $f(${k})=${F(k)}$, $f(${hi})=${F(hi)}$`, `המקסימום המוחלט: $${mx}$, ב־$x=${at}$${at === hi ? ' (בקצה!)' : ''}.`] }; }
]);
/* sim: rectangle ABCD, AE ⊥ BD (from the book's homework) */
const recFig = (a, b, ea) => { const W = 240, H = W * b / a, A = [20, 20], B = [20 + W, 20], C = [20 + W, 20 + H], Dd = [20, 20 + H], t = (a * a) / (a * a + b * b), Ep = [B[0] + (Dd[0] - B[0]) * t, B[1] + (Dd[1] - B[1]) * t]; const L = (p, q, c = 'var(--ink)', w = 2.4, d = '') => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" ${d}/>`, T = (p, s, dx, dy) => `<text x="${p[0] + dx}" y="${p[1] + dy}" class="fl" text-anchor="middle">${s}</text>`; return `<svg viewBox="0 0 280 ${H + 40}" class="plot" role="img" aria-label="מלבן עם אלכסון וגובה" style="direction:ltr;max-width:340px">${L(A, B)}${L(B, C)}${L(C, Dd)}${L(Dd, A)}${L(B, Dd, 'var(--brand2)')}${L(A, Ep, '#d9772b', 2.4, 'stroke-dasharray="5 4"')}${T(A, 'A', -10, -4)}${T(B, 'B', 10, -4)}${T(C, 'C', 10, 14)}${T(Dd, 'D', -10, 14)}${(() => { const vx = A[0] - Ep[0], vy = A[1] - Ep[1], n = Math.hypot(vx, vy) || 1; return T(Ep, 'E', -16 * vx / n, -16 * vy / n + 5); })()}${T([(A[0] + B[0]) / 2, 20], f(a), 0, -6)}${T([B[0], (B[1] + C[1]) / 2], f(b), 14, 4)}</svg>`; };
add('sim', 1, [
  () => { const t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15], [12, 5, 13], [8, 15, 17], [12, 16, 20], [4, 3, 5], [15, 8, 17]]), [a, b, d] = t, AE = a * b / d; return { q: `$ABCD$ מלבן, $AB=${a}$, $BC=${b}$. מהקודקוד $A$ הורידו גובה $AE$ לאלכסון $BD$.<br>א. מה אורך האלכסון $BD$?<br>ב. מה אורך הגובה $AE$?`, fig: recFig(a, b), a: [ans('BD', '', d), ans('AE', '', r(AE))], hint: 'פיתגורס לאלכסון. ואת השטח של המשולש ABD מחשבים בשתי דרכים.', steps: [`$BD=\\sqrt{${a}^2+${b}^2}=${d}$`, `$S_{ABD}=\\frac{${a}\\cdot${b}}2=${a * b / 2}$, וגם $S_{ABD}=\\frac{${d}\\cdot AE}2$`, `$AE=\\frac{${a}\\cdot${b}}{${d}}=${frT(AE)}$`], alt: { n: 'בעזרת דמיון', steps: ['$\\triangle ABD\\sim\\triangle EBA$ (זווית ישרה וזווית $B$ משותפת)', `$\\frac{AE}{AD}=\\frac{AB}{BD}\\Rightarrow AE=\\frac{${b}\\cdot${a}}{${d}}$`] } }; }
]);
add('sim', 2, [
  () => { const t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [4, 3, 5], [8, 6, 10]]), [a, b, d] = t, BE = a * a / d, ED = d - BE; return { q: `$ABCD$ מלבן, $AB=${a}$, $BC=${b}$, ו־$AE\\perp BD$. הוכיחו ש־$\\triangle ABD\\sim\\triangle EBA$, ומצאו את $BE$ ואת $ED$.`, fig: recFig(a, b), a: [ans('BE', '', r(BE)), ans('ED', '', r(ED))], hint: 'מהדמיון: AB/BD = BE/AB.', steps: ['$\\angle BAD=\\angle BEA=90^\\circ$, ו־$\\angle B$ משותפת: דמיון לפי ז.ז.', `$\\frac{BE}{AB}=\\frac{AB}{BD}\\Rightarrow BE=\\frac{${a}^2}{${d}}=${frT(BE)}$`, `$ED=${d}-${frT(BE)}=${frT(ED)}$`] }; }
]);
}
