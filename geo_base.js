/* מגמת עלייה — geometry basics: congruence, quadrilaterals, isosceles and right triangles */
{
const f = U.f, K = U.K, Hk = U.hk, R = G.R;
const { ans, ri, pick } = Q.H;
const DD = (() => { try { return D; } catch (e) { return {}; } })();
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const mcOf = (right, wrong) => { const opts = shuffle([right, ...wrong.filter(x => x !== right).slice(0, 4)]); return { opts, c: opts.indexOf(right) }; };

/* ---------- the geometry unit ---------- */
{
  const math = C.subjects.find(s => s.id === 'math'), u = math.units.find(x => x.id === 'geo');
  const done = ['משפטי חפיפה', 'משולשים וסכום זוויות'];
  u.title = 'גיאומטריה: הבסיס'; u.grade = 'ח׳–י׳';
  u.soon = u.soon.filter(x => !done.includes(x));
  u.topics = [];
  u.levels = [{ n: 'בסיסי', d: 'משפט אחד, צעד אחד.' }, { n: 'כיתה ט׳', d: 'שני צעדים, או לזהות איזה משפט מתאים.' }, { n: 'רמת מבחן', d: 'הוכחות מלאות ושילובים.' }];
  for (let i = C.index.length - 1; i >= 0; i--) if (C.index[i].soon && done.includes(C.index[i].title)) C.index.splice(i, 1);
}
const tidy = o => { o.q = Q.tidy(o.q); o.steps = o.steps.map(s => /^<(svg|div)/.test(s) ? s : Q.tidy(s)); o.hint = Q.tidy(o.hint); return o; };

/* ===================== חפיפה ===================== */
/* two triangles: ABC and DEF, corresponding in that order */
const T1 = { A: [96, 61], B: [20, 190], C: [150, 190] }, T2 = { D: [271, 61], E: [195, 190], F: [325, 190] };
const SIDES = { s1: ['AB', 'DE'], s2: ['BC', 'EF'], s3: ['AC', 'DF'] }, ANGS = { a1: ['BAC', 'EDF'], a2: ['ABC', 'DEF'], a3: ['ACB', 'DFE'] };
const pairFig = (have, o = {}) => {
  const tick = [], ang = [], lab = [];
  let ti = 1, ai = 1;
  Object.keys(SIDES).forEach(k => { if (have.includes(k)) { const [x, y] = SIDES[k]; tick.push([x, ti, G.k(x) + ' ' + G.k(y)], [y, ti, G.k(x) + ' ' + G.k(y)]); ti++; } });
  Object.keys(ANGS).forEach(k => { if (have.includes(k)) { const [x, y] = ANGS[k]; const key = 'ang-' + k; ang.push([x, ai, key], [y, ai, key]); ai++; } });
  (o.lab || []).forEach(l => lab.push(l));
  const sk = s => [s, G.k(s) + ' ' + G.k(SIDES[Object.keys(SIDES).find(k => SIDES[k].includes(s))].find(z => z !== s))];
  return G.fig({ P: { ...T1, ...T2 }, aria: 'שני משולשים', s: ['AB', 'BC', 'AC', 'DE', 'EF', 'DF'].map(sk), tick, ang, lab, fill: [['ABC', 't1'], ['DEF', 't2']] });
};
const CONG = { cong1: { n: 'צ.ז.צ', sets: [['s1', 's2', 'a2'], ['s2', 's3', 'a3'], ['s1', 's3', 'a1']] }, cong2: { n: 'ז.צ.ז', sets: [['a1', 'a2', 's1'], ['a2', 'a3', 's2'], ['a1', 'a3', 's3']] }, cong3: { n: 'צ.צ.צ', sets: [['s1', 's2', 's3']] }, cong4: { n: 'צ.צ.ז', sets: [['s1', 's2', 'a3'], ['s1', 's3', 'a3'], ['s2', 's3', 'a2']] } };
/* drawn to scale: AB=15, AC=14, BC=13. Angle C is opposite AB, B opposite AC, A opposite BC */
const WHICH = ['צ.ז.צ (משפט חפיפה 1)', 'ז.צ.ז (משפט חפיפה 2)', 'צ.צ.צ (משפט חפיפה 3)', 'צ.צ.ז (משפט חפיפה 4)', 'אין מספיק נתונים לחפיפה'];
C.T.cong = {
  title: 'משפטי חפיפה', color: '#6a5a9a', sum: 'מתי שני משולשים חופפים: צ.ז.צ, ז.צ.ז, צ.צ.צ, וצ.צ.ז מול הצלע הגדולה.',
  kw: ['חפיפה', 'חופפים', 'משפט חפיפה', 'צ.ז.צ', 'ז.צ.ז', 'צ.צ.צ', 'צ.צ.ז', 'חפיפה 4', 'משולשים', 'גיאומטריה', 'הוכחה'],
  intro: 'שני משולשים <b>חופפים</b> אם אפשר להניח אחד על השני בדיוק: כל הצלעות וכל הזוויות שוות. לא צריך לבדוק את כל השש. מספיק שלושה נתונים מתאימים, לפי אחד מארבעת משפטי החפיפה.',
  blocks: [
    { h: 'מה זה חפיפה', lv: 'בסיסי', p: 'כותבים $\\triangle ABC\\cong\\triangle DEF$. <b>הסדר של האותיות חשוב</b>: $A$ מתאים ל־$D$, $B$ ל־$E$, $C$ ל־$F$. ככה יודעים איזו צלע שווה לאיזו.' },
    { h: 'צ.ז.צ (משפט חפיפה 1)', lv: 'בסיסי', p: 'שתי צלעות <b>והזווית שביניהן</b>. למשל $AB=DE$, $BC=EF$, ו־$\\angle B=\\angle E$ (הזווית שנמצאת בין שתי הצלעות).' },
    { h: 'ז.צ.ז (משפט חפיפה 2)', lv: 'בסיסי', p: 'שתי זוויות <b>והצלע שביניהן</b>. אם יש שתי זוויות וצלע שלא ביניהן, משלימים קודם את הזווית השלישית (סכום הזוויות 180°), ואז זה ז.צ.ז.' },
    { h: 'צ.צ.צ (משפט חפיפה 3)', lv: 'כיתה ט׳', p: 'שלוש צלעות שוות בהתאמה. אין צורך בזוויות בכלל.' },
    { h: 'צ.צ.ז (משפט חפיפה 4)', lv: 'רמת מבחן', p: 'שתי צלעות <b>והזווית שמול הגדולה מביניהן</b>. אם $AC>AB$, ו־$AB=DE$, $AC=DF$, $\\angle B=\\angle E$ (הזווית שמול $AC$), המשולשים חופפים. זווית שמול הצלע ה<b>קטנה</b> לא מספיקה!' },
    { h: 'אחרי החפיפה: מה מקבלים', lv: 'כיתה ט׳', p: 'כשמשולשים חופפים, כל הצלעות והזוויות המתאימות שוות. בהוכחה כותבים: "במשולשים חופפים, צלעות וזוויות מתאימות שוות". ככה מוכיחים ששני קטעים או שתי זוויות שוים.' }
  ],
  formulas: [['\\triangle ABC\\cong\\triangle DEF', 'סימון חפיפה'], ['\\text{SAS}=\\text{צ.ז.צ}', 'שתי צלעות והזווית שביניהן'], ['\\text{ASA}=\\text{ז.צ.ז}', 'שתי זוויות והצלע שביניהן'], ['\\text{SSS}=\\text{צ.צ.צ}', 'שלוש צלעות'], ['\\text{SSA}=\\text{צ.צ.ז}', 'מול הצלע הגדולה']],
  widget: 'cong',
  table: { cap: 'ארבעת משפטי החפיפה', head: ['משפט', 'מה צריך', 'שימו לב'], rows: [['צ.ז.צ', '2 צלעות + זווית', 'הזווית <b>בין</b> הצלעות'], ['ז.צ.ז', '2 זוויות + צלע', 'הצלע <b>בין</b> הזוויות'], ['צ.צ.צ', '3 צלעות', ''], ['צ.צ.ז', '2 צלעות + זווית', 'מול הצלע <b>הגדולה</b>']] },
  traps: ['ז.ז.ז (שלוש זוויות) לא מוכיח חפיפה: משולשים יכולים להיות באותה צורה ובגדלים שונים.', 'ב־צ.ז.צ הזווית חייבת להיות <b>בין</b> שתי הצלעות.', 'ב־צ.צ.ז הזווית חייבת להיות מול הצלע <b>הגדולה</b>.', 'כותבים את המשולשים בסדר מתאים: $\\triangle ABC\\cong\\triangle DEF$, לא $\\triangle ABC\\cong\\triangle EDF$.'],
  exGen: 'congEx', ex: { q: '', steps: [] }
};
C.T.cong.formulas = [['\\triangle ABC\\cong\\triangle DEF', 'סימון חפיפה'], ['AB=DE,\\;\\angle B=\\angle E,\\;BC=EF', 'צ.ז.צ'], ['\\angle A=\\angle D,\\;AB=DE,\\;\\angle B=\\angle E', 'ז.צ.ז'], ['AB=DE,\\;BC=EF,\\;AC=DF', 'צ.צ.צ'], ['BC=EF,\\;AC=DF,\\;\\angle B=\\angle E\\;(AC>BC)', 'צ.צ.ז']];
/* the classic: two segments that bisect each other */
const XP = { A: [40, 40], B: [280, 40], C: [40, 200], D: [280, 200] };
const xFig = () => { const P = { A: [40, 50], D: [290, 200], B: [40, 200], C: [290, 50] }; P.O = G.mid(P.A, P.D); return G.fig({ P, aria: 'שני קטעים שחוצים זה את זה', s: [['AO', 'ao ad'], ['OD', 'od ad'], ['BO', 'bo bc'], ['OC', 'oc bc'], ['AB', 'ab', { c: 'var(--acc)', w: 3 }], ['CD', 'cd', { c: 'var(--acc)', w: 3 }]], tick: [['AO', 1, 'ao'], ['OD', 1, 'od'], ['BO', 2, 'bo'], ['OC', 2, 'oc']], ang: [['AOB', 1, 'ang-o'], ['DOC', 1, 'ang-o']], fill: [['AOB', 't1'], ['DOC', 't2']], dot: ['O'], off: { O: [0, -16] } }); };
const xProof = ab => ({ giv: [{ t: '$O$ אמצע $AD$', k: 'ao od' }, { t: '$O$ אמצע $BC$', k: 'bo oc' }, { t: `$AB=${ab}$`, k: 'ab' }], rows: [
  { c: '$AO=OD$', r: R.midDef, k: 'ao od', from: ['g0'], why: 'אמצע מחלק קטע לשני חלקים שווים.' },
  { c: '$BO=OC$', r: R.midDef, k: 'bo oc', from: ['g1'], why: 'אותו דבר על $BC$.' },
  { c: '$\\angle AOB=\\angle DOC$', r: R.vert, k: 'ang-o', from: [], why: 'שני ישרים שנחתכים יוצרים זוויות קודקודיות, והן שוות.' },
  { c: '$\\triangle AOB\\cong\\triangle DOC$', r: R.cong1, k: 't1 t2', from: [1, 2, 3], why: 'שתי צלעות (שורות 1, 2) והזווית שביניהן (שורה 3): צ.ז.צ.' },
  { c: `$CD=AB=${ab}$`, r: R.corrEl, k: 'ab cd', from: [4, 'g2'], why: '$AB$ ו־$DC$ הן צלעות מתאימות במשולשים החופפים.' }
] });
Q.congEx = () => { const ab = ri(4, 15); return { q: `הקטעים $AD$ ו־$BC$ נחתכים בנקודה $O$, כך ש־${Hk('ao od', '$O$ אמצע $AD$')} ו־${Hk('bo oc', '$O$ אמצע $BC$')}. נתון: ${Hk('ab', `$AB=${ab}$`)}. הוכיחו ש־$\\triangle AOB\\cong\\triangle DOC$, ומצאו את $DC$.`, fig: xFig(), a: [Q.H.choice('לפי איזה משפט חפיפה', ['צ.ז.צ', 'ז.צ.ז', 'צ.צ.צ', 'צ.צ.ז'], 0), ans('DC', '', ab)], hint: 'חפשו שתי צלעות שוות והזווית שביניהן. איזו זווית נוצרת כששני ישרים נחתכים?', steps: ['$AO=OD$ ו־$BO=OC$ (הגדרת אמצע).', '$\\angle AOB=\\angle DOC$ (זוויות קודקודיות).', 'לכן $\\triangle AOB\\cong\\triangle DOC$ לפי צ.ז.צ.', `צלעות מתאימות: $DC=AB=${ab}$`], proof: xProof(ab), hb: 1 }; };
const whichQ = level => () => {
  const key = pick(level ? ['cong1', 'cong2', 'cong3', 'cong4', 'none', 'bad1', 'bad4'] : ['cong1', 'cong2', 'cong3', 'cong1', 'cong2']);
  let have, right;
  if (key === 'none') { have = ['a1', 'a2', 'a3']; right = WHICH[4]; }
  else if (key === 'bad1') { have = ['s1', 's2', 'a1']; right = WHICH[4]; }
  else if (key === 'bad4') { have = ['s1', 's3', 'a2']; right = WHICH[4]; }
  else { have = pick(CONG[key].sets); right = WHICH[['cong1', 'cong2', 'cong3', 'cong4'].indexOf(key)]; }
  const why = { cong1: 'שתי צלעות שוות, והזווית המסומנת נמצאת <b>ביניהן</b>.', cong2: 'שתי זוויות שוות, והצלע המסומנת נמצאת <b>ביניהן</b>.', cong3: 'שלוש הצלעות שוות בהתאמה.', cong4: 'שתי צלעות שוות, והזווית המסומנת לא ביניהן, אבל היא נמצאת מול הגדולה מבין השתיים. זה משפט חפיפה 4.', none: 'שלוש זוויות שוות לא מספיקות: משולשים יכולים להיות באותה צורה ובגודל שונה.', bad1: 'הזווית $\\angle A$ לא נמצאת בין $AB$ ל־$BC$, והיא מול $BC$, הצלע ה<b>קטנה</b> מבין השתיים. אין מספיק נתונים.', bad4: 'הזווית $\\angle B$ לא נמצאת בין $AB$ ל־$AC$, והיא מול $AC$, הצלע ה<b>קטנה</b> מבין השתיים ($AC=14<AB=15$). אין מספיק נתונים.' }[key];
  const mc = mcOf(right, WHICH);
  return { q: `בשרטוט, הסימנים הזהים מראים צלעות שוות וזוויות שוות. ${level ? 'אורכי הצלעות: $AB=15$, $AC=14$, $BC=13$. ' : ''}לפי איזה משפט המשולשים $ABC$ ו־$DEF$ חופפים?`, fig: pairFig(have), mc, a: [], hint: 'ספרו כמה צלעות וכמה זוויות מסומנות, ובדקו איפה הזווית נמצאת ביחס לצלעות.', steps: [why, `התשובה: ${right}.`], hb: key === 'cong4' || key === 'bad4' ? 4 : key === 'cong3' ? 3 : key === 'cong2' ? 2 : 1 };
};
const corrQ = () => { const ab = ri(3, 12), bc = ri(4, 14); let ac; do { ac = ri(4, 14); } while (ac >= ab + bc || ab >= ac + bc || bc >= ab + ac); const ask = pick(['EF', 'DF', 'DE']), v = { EF: bc, DF: ac, DE: ab }[ask]; return { q: `נתון $\\triangle ABC\\cong\\triangle DEF$, ו־$AB=${ab}$, $BC=${bc}$, $AC=${ac}$. מה האורך של $${ask}$?`, fig: pairFig([], { lab: [['AB', ab, 'ab de'], ['BC', bc, 'bc ef'], ['AC', ac, 'ac df']] }), a: [ans(ask, '', v)], hint: 'הסדר של האותיות קובע מה מתאים למה: $A\\leftrightarrow D$, $B\\leftrightarrow E$, $C\\leftrightarrow F$.', steps: [`$${ask}$ מתאימה ל־$${ask.replace('D', 'A').replace('E', 'B').replace('F', 'C')}$ (אות ראשונה לאות ראשונה וכו׳).`, `$${ask}=${v}$`], hb: 0 }; };
const congAlg = () => { const x = ri(2, 9), a = ri(1, 5), b = a + x * ri(1, 2); const k = (b - a) / x + 1; return { q: `נתון $\\triangle ABC\\cong\\triangle DEF$. $AB=${k === 1 ? '' : k}x+${a}$ ו־$DE=x+${b}$. מצאו את $x$ ואת $AB$.`.replace('=1x', '=x'), fig: pairFig(['s1'], { lab: [['AB', `${k === 1 ? '' : k}x+${a}`, 'ab de'], ['DE', `x+${b}`, 'ab de']] }), a: [ans('x', '', x), ans('AB', '', k * x + a)], hint: '$AB$ ו־$DE$ צלעות מתאימות, ולכן שוות. משווים ופותרים.', steps: [`$AB=DE$ (צלעות מתאימות)`, `$${k}x+${a}=x+${b}\\Rightarrow ${k - 1}x=${b - a}\\Rightarrow x=${x}$`.replace(/^\$1x/, '$x').replace('\\Rightarrow 1x', '\\Rightarrow x'), `$AB=${k * x + a}$`], hb: 5 }; };
/* SSA proof: AB=DE, AC=DF, ∠B=∠E with AC > AB */
const ssaProof = () => ({ giv: [{ t: '$BC=EF$', k: 'bc ef' }, { t: '$AC=DF$', k: 'ac df' }, { t: '$\\angle B=\\angle E$', k: 'ang-a2' }, { t: '$AC>BC$', k: 'ac' }], rows: [
  { c: '$BC=EF$, $\\;AC=DF$', r: R.given, k: 'bc ef ac df', from: ['g0', 'g1'], why: 'שתי צלעות שוות, מהנתון.' },
  { c: '$\\angle B=\\angle E$', r: R.given, k: 'ang-a2', from: ['g2'], why: 'הזווית $\\angle B$ לא נמצאת בין $BC$ ל־$AC$: היא מול הצלע $AC$.' },
  { c: '$AC$ הגדולה מבין $AC$ ו־$BC$', r: R.given, k: 'ac', from: ['g3'], why: 'זה מה שמאפשר להשתמש במשפט חפיפה 4: הזווית היא מול הצלע הגדולה.' },
  { c: '$\\triangle ABC\\cong\\triangle DEF$', r: R.cong4, k: 't1 t2', from: [1, 2, 3], why: 'שתי צלעות, והזווית שמול הגדולה מביניהן: צ.צ.ז.' },
  { c: '$AB=DE$', r: R.corrEl, k: 'ab de', from: [4], why: '$AB$ ו־$DE$ צלעות מתאימות.' }
] });
DD.cong = [
  () => ({ cap: 'הסדר קובע', fig: pairFig(['s1', 's2', 's3', 'a1', 'a2', 'a3']), f: '\\triangle ABC\\cong\\triangle DEF', steps: [`$${K('ab de', 'AB')}=${K('ab de', 'DE')}$, $\\;${K('bc ef', 'BC')}=${K('bc ef', 'EF')}$, $\\;${K('ac df', 'AC')}=${K('ac df', 'DF')}$`, `$${K('ang-a1', '\\angle A')}=${K('ang-a1', '\\angle D')}$ וכן הלאה: כל השש שוות.`] }),
  () => ({ cap: 'צ.ז.צ', fig: pairFig(['s1', 's2', 'a2']), f: 'AB=DE,\\;\\angle B=\\angle E,\\;BC=EF', steps: [`$${K('ab de', 'AB=DE')}$, $\\;${K('bc ef', 'BC=EF')}$`, `$${K('ang-a2', '\\angle B=\\angle E')}$: הזווית בין שתי הצלעות.`] }),
  () => ({ cap: 'ז.צ.ז', fig: pairFig(['a1', 'a2', 's1']), f: '\\angle A=\\angle D,\\;AB=DE,\\;\\angle B=\\angle E', steps: [`$${K('ang-a1', '\\angle A=\\angle D')}$, $\\;${K('ang-a2', '\\angle B=\\angle E')}$`, `$${K('ab de', 'AB=DE')}$: הצלע שבין שתי הזוויות.`] }),
  () => ({ cap: 'צ.צ.צ', fig: pairFig(['s1', 's2', 's3']), f: 'AB=DE,\\;BC=EF,\\;AC=DF', steps: [`$${K('ab de', 'AB=DE')}$, $\\;${K('bc ef', 'BC=EF')}$, $\\;${K('ac df', 'AC=DF')}$`] }),
  () => ({ cap: 'צ.צ.ז: מול הגדולה', fig: pairFig(['s2', 's3', 'a2']), f: 'AC>BC', steps: [`$${K('bc ef', 'BC=EF')}$, $\\;${K('ac df', 'AC=DF')}$`, `$${K('ang-a2', '\\angle B=\\angle E')}$ נמצאת מול $${K('ac df', 'AC')}$, הגדולה מבין שתי הצלעות ($14>13$).`, 'אילו הזווית הייתה מול הצלע הקטנה, זה לא היה מספיק.'], proof: ssaProof() }),
  () => { const o = Q.congEx(); return { cap: 'הוכחה: לחצו על כל שורה', fig: o.fig, f: 'AB=DC', steps: ['נתון: $O$ אמצע $AD$ ואמצע $BC$. הוכיחו ש־$AB=DC$.'], proof: o.proof }; }
];
Q.cong = [[whichQ(0), corrQ, () => { const a = ri(30, 80), b = ri(30, 150 - a); return tidy({ q: `נתון $\\triangle ABC\\cong\\triangle DEF$, $\\angle A=${a}°$ ו־$\\angle B=${b}°$. כמה מעלות $\\angle F$?`, fig: pairFig(['a1', 'a2']), a: [ans('∠F', '°', 180 - a - b)], hint: '$\\angle F$ מתאימה ל־$\\angle C$. מוצאים את $\\angle C$ מסכום הזוויות.', steps: [`$\\angle C=180°-${a}°-${b}°=${180 - a - b}°$`, `$\\angle F=\\angle C=${180 - a - b}°$ (זוויות מתאימות)`], hb: 5 }); }], [
  whichQ(1), congAlg,
  () => { const ab = ri(4, 14), pf = xProof(ab); return { q: `הקטעים $AD$ ו־$BC$ נחתכים בנקודה $O$, ו־$O$ אמצע של שניהם. נתון: $AB=${ab}$. השלימו את ההוכחה.`, fig: xFig(), pq: G.quiz(pf, pick([[2, 3], [3, 4], [0, 3]])), proof: pf, a: [], hint: 'איזו זווית נוצרת כששני ישרים נחתכים? ואיזה משפט חפיפה מתאים לשתי צלעות וזווית ביניהן?', steps: ['ההוכחה המלאה מופיעה בטבלה.'], hb: 1 }; }
], [
  Q.congEx,
  () => { const pf = ssaProof(); return { q: 'נתון: $BC=EF$, $AC=DF$, $\\angle B=\\angle E$, ו־$AC>BC$. השלימו את ההוכחה ש־$AB=DE$.', fig: pairFig(['s2', 's3', 'a2']), pq: G.quiz(pf, [3, 4]), proof: pf, a: [], hint: 'הזווית $\\angle B$ נמצאת מול $AC$, הצלע הגדולה. איזה משפט חפיפה מתאים לזה?', steps: ['ההוכחה המלאה מופיעה בטבלה.'], hb: 4 }; },
  () => { const ab = ri(4, 14), pf = xProof(ab); return { q: `$O$ אמצע $AD$ וגם אמצע $BC$. השלימו את הטענה שחסרה בהוכחה.`, fig: xFig(), pq: G.quiz(pf, [3], 'c', ['$\\triangle AOB\\cong\\triangle DOC$', '$\\triangle AOB\\cong\\triangle COD$', '$AB\\parallel AD$', '$AO=BO$']), proof: pf, a: [], hint: 'שימו לב לסדר האותיות: $A$ מתאים ל־$D$, ו־$B$ מתאים ל־$C$.', steps: ['ההוכחה המלאה מופיעה בטבלה.'], hb: 0 }; }
]];
Q.cong = Q.cong.map(l => l.map(t => () => tidy(t())));
U.W.cong = el => {
  const items = [['s1', 'AB=DE'], ['s2', 'BC=EF'], ['s3', 'AC=DF'], ['a1', '∠A=∠D'], ['a2', '∠B=∠E'], ['a3', '∠C=∠F']];
  el.innerHTML = `<div class="sim"><div class="stage"><div class="cartw" id="cgw"></div></div><div class="ctl"><p class="note">סמנו מה ידוע שווה. אורכי הצלעות: AB=15, AC=14, BC=13.</p><div class="cgx">${items.map(([k, t]) => `<label class="chk"><input type="checkbox" data-c="${k}"> <span dir="ltr">${t}</span></label>`).join('')}</div><div class="fb" id="cgr"></div></div></div>`;
  const has = (h, arr) => arr.every(x => h.includes(x));
  const draw = () => {
    const h = [...el.querySelectorAll('input:checked')].map(i => i.dataset.c), sides = h.filter(x => x[0] === 's').length, angs = h.filter(x => x[0] === 'a').length;
    el.querySelector('#cgw').innerHTML = pairFig(h);
    let r = null;
    if (has(h, ['s1', 's2', 's3'])) r = 'צ.צ.צ';
    else if (CONG.cong1.sets.some(s => has(h, s))) r = 'צ.ז.צ';
    else if (CONG.cong2.sets.some(s => has(h, s))) r = 'ז.צ.ז';
    else if (angs >= 2 && sides >= 1) r = 'ז.צ.ז (קודם משלימים את הזווית השלישית ל־180°)';
    /* SSA: angle opposite the larger of the two sides. sides: AB=5 (opp C), BC=7 (opp A), AC=6.5 (opp B) */
    else if (CONG.cong4.sets.some(s => has(h, s))) r = 'צ.צ.ז (הזווית מול הגדולה מבין שתי הצלעות)';
    const box = el.querySelector('#cgr');
    box.className = 'fb ' + (r ? 'ok' : h.length ? 'no' : '');
    box.innerHTML = r ? `<b>המשולשים חופפים: ${r}</b>` : h.length ? `<b>עוד לא מספיק.</b><span>${angs === 3 && !sides ? 'שלוש זוויות לא מספיקות: צריך לפחות צלע אחת.' : sides === 2 && angs === 1 ? 'הזווית לא בין הצלעות, והיא מול הצלע הקטנה מבין השתיים.' : 'צריך שלושה נתונים מתאימים.'}</span>` : '<span>סמנו נתונים כדי לבדוק.</span>';
  };
  el.querySelectorAll('input').forEach(i => i.addEventListener('change', draw));
  draw();
};

/* ===================== מרובעים ===================== */
const QP = {
  par: { A: [80, 40], B: [290, 40], C: [240, 190], D: [30, 190] },
  rect: { A: [40, 40], B: [290, 40], C: [290, 180], D: [40, 180] },
  rhomb: { A: [160, 20], B: [270, 110], C: [160, 200], D: [50, 110] },
  sq: { A: [70, 30], B: [250, 30], C: [250, 210], D: [70, 210] },
  trap: { A: [100, 40], B: [230, 40], C: [300, 190], D: [30, 190] },
  quad: { A: [70, 50], B: [270, 30], C: [300, 190], D: [30, 170] }
};
const qFig = (kind, o = {}) => {
  const P = { ...QP[kind] }; if (o.diag) P.O = G.cross(P.A, P.C, P.B, P.D);
  const s = [['AB', 'ab'], ['BC', 'bc'], ['CD', 'cd'], ['DA', 'ad']];
  if (o.diag) s.push(['AO', 'ao ac', { w: 1.8 }], ['OC', 'oc ac', { w: 1.8 }], ['BO', 'bo bd', { w: 1.8 }], ['OD', 'od bd', { w: 1.8 }]);
  const par = [], tick = [], right = [];
  if (['par', 'rect', 'rhomb', 'sq'].includes(kind)) par.push(['AB', 1, 'ab'], ['DC', 1, 'cd'], ['AD', 2, 'ad'], ['BC', 2, 'bc']);
  if (kind === 'trap') par.push(['AB', 1, 'ab'], ['DC', 1, 'cd']);
  if (kind === 'rhomb' || kind === 'sq') ['AB', 'BC', 'CD', 'DA'].forEach(x => tick.push([x, 1, G.k(x)]));
  if (kind === 'rect' || kind === 'sq') right.push('DAB', 'ABC', 'BCD', 'CDA');
  if (o.diag && (kind === 'rhomb' || kind === 'sq')) right.push('AOB');
  return G.fig(Object.assign({ P, s, par: o.noPar ? [] : par, tick: o.tick || tick, right: o.right || right, dot: o.diag ? ['O'] : [], lab: o.lab || [], off: { O: [12, -10] }, aria: 'מרובע' }, o.extra || {}));
};
const QN = { quad: 'מרובע', trap: 'טרפז', par: 'מקבילית', rect: 'מלבן', rhomb: 'מעוין', sq: 'ריבוע' };
C.T.quad = {
  title: 'הוכחת מרובעים', color: '#9a5a5a', sum: 'מקבילית, מלבן, מעוין, ריבוע וטרפז: התכונות, ואיך מוכיחים כל אחד.',
  kw: ['מרובע', 'מרובעים', 'מקבילית', 'מלבן', 'מעוין', 'ריבוע', 'טרפז', 'הוכחת מקבילית', 'משפטי מקבילית', 'אלכסונים', 'גיאומטריה'],
  intro: 'כל מרובע מיוחד הוא מקבילית עם עוד משהו (חוץ מהטרפז). כדי להוכיח, הולכים בשלבים: קודם מוכיחים שהמרובע הוא מקבילית, ואז מוסיפים תנאי אחד שהופך אותו למלבן, למעוין או לריבוע.',
  blocks: [
    { h: 'מקבילית: התכונות', lv: 'בסיסי', p: 'במקבילית: צלעות נגדיות <b>מקבילות ושוות</b>, זוויות נגדיות שוות, זוויות סמוכות משלימות ל־180°, והאלכסונים <b>חוצים זה את זה</b>.' },
    { h: 'איך מוכיחים שמרובע הוא מקבילית', lv: 'כיתה ט׳', p: 'מספיק <b>אחד</b> מאלה: <br>1. שני זוגות של צלעות נגדיות מקבילות (הגדרה). <br>2. שני זוגות של צלעות נגדיות שוות. <br>3. זוג אחד של צלעות נגדיות שהן <b>גם שוות וגם מקבילות</b>. <br>4. האלכסונים חוצים זה את זה. <br>5. שני זוגות של זוויות נגדיות שוות.' },
    { h: 'מלבן', lv: 'כיתה ט׳', p: 'מקבילית + <b>זווית ישרה אחת</b>, או מקבילית + <b>אלכסונים שווים</b>. במלבן כל הזוויות ישרות, והאלכסונים שווים וחוצים זה את זה.' },
    { h: 'מעוין', lv: 'כיתה ט׳', p: 'מקבילית + <b>שתי צלעות סמוכות שוות</b>, או מקבילית + <b>אלכסונים מאונכים</b>, או מקבילית שבה אלכסון חוצה זווית. וגם: מרובע עם ארבע צלעות שוות הוא מעוין. במעוין האלכסונים מאונכים וחוצים את הזוויות.' },
    { h: 'ריבוע', lv: 'רמת מבחן', p: 'ריבוע הוא גם מלבן וגם מעוין. מוכיחים: מלבן + שתי צלעות סמוכות שוות (או אלכסונים מאונכים), או מעוין + זווית ישרה (או אלכסונים שווים).' },
    { h: 'טרפז', lv: 'כיתה ט׳', p: 'מרובע עם <b>זוג אחד</b> של צלעות מקבילות (הבסיסים). זוויות שליד אותה שוק משלימות ל־180°. ב<b>טרפז שווה שוקיים</b>: זוויות הבסיס שוות, והאלכסונים שווים.' }
  ],
  formulas: [['\\angle A+\\angle B=180°', 'זוויות סמוכות במקבילית'], ['AO=OC,\\;BO=OD', 'אלכסוני מקבילית'], ['AC=BD', 'אלכסוני מלבן'], ['AC\\perp BD', 'אלכסוני מעוין']],
  widget: 'quad',
  table: { cap: 'מי מקבל מה', head: ['', 'מקבילית', 'מלבן', 'מעוין', 'ריבוע'], rows: [['אלכסונים חוצים זה את זה', '✓', '✓', '✓', '✓'], ['אלכסונים שווים', '', '✓', '', '✓'], ['אלכסונים מאונכים', '', '', '✓', '✓'], ['כל הזוויות ישרות', '', '✓', '', '✓'], ['כל הצלעות שוות', '', '', '✓', '✓']] },
  traps: ['זוג צלעות שוות וזוג <b>אחר</b> של צלעות מקבילות לא מספיק למקבילית. צריך שאותו זוג יהיה גם שווה וגם מקביל.', 'אלכסונים שווים לבד לא מוכיחים מלבן. קודם מקבילית.', 'מעוין הוא לא ריבוע, אלא אם יש לו זווית ישרה.'],
  exGen: 'quadEx', ex: { q: '', steps: [] }
};
const midParProof = (ab) => ({ giv: [{ t: '$ABCD$ מקבילית', k: 'ab cd ad bc' }, { t: '$E$ אמצע $AB$', k: 'ae eb' }, { t: '$F$ אמצע $DC$', k: 'df fc' }], rows: [
  { c: '$AB\\parallel DC$, $\\;AB=DC$', r: R.parSides, rr: R.parSides, k: 'ab cd', from: ['g0'], why: 'במקבילית צלעות נגדיות מקבילות ושוות.' },
  { c: `$AE=\\frac{AB}{2}$, $\\;FC=\\frac{DC}{2}$`, r: R.midDef, k: 'ae fc', from: ['g1', 'g2'], why: 'כל אחת היא חצי מצלע.' },
  { c: '$AE=FC$', r: 'חצאים של קטעים שווים שווים', rr: 'חצאים של קטעים שווים שווים', k: 'ae fc', from: [1, 2], why: 'חצי של $AB$ שווה לחצי של $DC$, כי $AB=DC$.' },
  { c: '$AE\\parallel FC$', r: 'חלקים של ישרים מקבילים', rr: 'חלקים של ישרים מקבילים', k: 'ae fc', from: [1], why: '$AE$ נמצא על $AB$, ו־$FC$ על $DC$, והם מקבילים.' },
  { c: '$AECF$ מקבילית', r: 'מרובע עם זוג צלעות נגדיות שוות ומקבילות הוא מקבילית', rr: 'מרובע עם זוג צלעות נגדיות שוות ומקבילות הוא מקבילית', k: 'ae fc ce af', from: [3, 4], why: 'זוג אחד של צלעות נגדיות ($AE$ ו־$FC$) שהן גם שוות וגם מקבילות. זה מספיק.' }
] });
const midParFig = () => { const P = { ...QP.par, E: G.mid(QP.par.A, QP.par.B), F: G.mid(QP.par.D, QP.par.C) }; return G.fig({ P, s: [['AE', 'ae ab'], ['EB', 'eb ab'], 'BC', ['CF', 'fc cd'], ['FD', 'df cd'], 'DA', ['EC', 'ce', { c: 'var(--acc)', w: 3 }], ['AF', 'af', { c: 'var(--acc)', w: 3 }]], tick: [['AE', 1, 'ae'], ['EB', 1, 'eb'], ['DF', 2, 'df'], ['FC', 2, 'fc']], par: [['AD', 1], ['BC', 1]], fill: [['AECF', 'aecf']], off: { E: [0, -14], F: [0, 18] } }); };
Q.quadEx = () => { const pf = midParProof(); return { q: `${Hk('ab cd ad bc', '$ABCD$ מקבילית')}. ${Hk('ae eb', '$E$ אמצע $AB$')} ו־${Hk('df fc', '$F$ אמצע $DC$')}. הוכיחו ש־$AECF$ מקבילית.`, fig: midParFig(), a: [], pq: null, proof: pf, hint: 'חפשו זוג צלעות נגדיות שהן גם שוות וגם מקבילות.', steps: ['$AB\\parallel DC$ ו־$AB=DC$ (מקבילית).', '$AE=FC$ (חצאים של צלעות שוות), ו־$AE\\parallel FC$.', 'מרובע עם זוג צלעות נגדיות שוות ומקבילות הוא מקבילית.'], hb: 1 }; };
const quadMc = () => { const qs = [
  ['מקבילית שבה האלכסונים שווים היא:', 'מלבן'], ['מקבילית שבה האלכסונים מאונכים היא:', 'מעוין'], ['מקבילית עם זווית ישרה היא:', 'מלבן'], ['מקבילית עם שתי צלעות סמוכות שוות היא:', 'מעוין'], ['מלבן עם שתי צלעות סמוכות שוות הוא:', 'ריבוע'], ['מעוין עם זווית ישרה הוא:', 'ריבוע'], ['מרובע עם זוג אחד בלבד של צלעות מקבילות הוא:', 'טרפז'], ['מרובע שהאלכסונים שלו חוצים זה את זה הוא:', 'מקבילית'], ['מרובע עם ארבע צלעות שוות הוא:', 'מעוין']], [t, r] = pick(qs); const mc = mcOf(r, ['מקבילית', 'מלבן', 'מעוין', 'ריבוע', 'טרפז']); return { q: t, mc, a: [], hint: 'חשבו: מה המרובע הבסיסי, ומה התנאי הנוסף מוסיף לו?', steps: [`${t} <b>${r}</b>.`], hb: r === 'מלבן' ? 2 : r === 'מעוין' ? 3 : r === 'ריבוע' ? 4 : r === 'טרפז' ? 5 : 1 }; };
const parMc = () => { const ok = pick(['זוג אחד של צלעות נגדיות שהן שוות ומקבילות', 'האלכסונים חוצים זה את זה', 'שני זוגות של צלעות נגדיות שוות', 'שני זוגות של זוויות נגדיות שוות']); const bad = ['זוג אחד של צלעות שוות וזוג אחר של צלעות מקבילות', 'האלכסונים שווים', 'זוג אחד של צלעות נגדיות שוות', 'האלכסונים מאונכים', 'זוג אחד של זוויות נגדיות שוות']; const mc = mcOf(ok, shuffle(bad)); return { q: 'איזה מהנתונים הבאים <b>מספיק</b> כדי להוכיח שמרובע הוא מקבילית?', mc, a: [], hint: 'יש חמש דרכים להוכיח מקבילית. רק אחת מהאפשרויות היא אחת מהן.', steps: [`<b>${ok}</b> מספיק כדי להוכיח מקבילית.`, 'שאר האפשרויות לא מספיקות: אפשר לצייר מרובע שמקיים אותן ואינו מקבילית (למשל טרפז שווה שוקיים, עם אלכסונים שווים).'], hb: 1 }; };
DD.quad = [
  () => { const a = ri(50, 80); return { cap: 'תכונות המקבילית', fig: qFig('par', { diag: 1 }), f: '\\angle A+\\angle B=180°', steps: [`$${K('ab cd', 'AB\\parallel DC')}$, $\\;${K('ad bc', 'AD\\parallel BC')}$`, `$${K('ao oc', 'AO=OC')}$, $\\;${K('bo od', 'BO=OD')}$: האלכסונים חוצים זה את זה.`, `אם $\\angle D=${a}°$ אז $\\angle A=${180 - a}°$, $\\;\\angle B=${a}°$`] }; },
  () => ({ cap: 'חמש דרכים', fig: qFig('par', { diag: 1 }), f: 'AO=OC,\\;BO=OD', steps: ['שני זוגות מקבילות, או שני זוגות שוות.', '<b>זוג אחד שווה וגם מקביל.</b>', 'אלכסונים חוצים זה את זה, או שני זוגות זוויות נגדיות שוות.'] }),
  () => { const ab = ri(5, 12), bc = ri(3, 8); return { cap: 'מלבן', fig: qFig('rect', { diag: 1, lab: [['AB', ab, 'ab'], ['BC', bc, 'bc']] }), f: 'AC=BD', steps: ['כל הזוויות ישרות.', `$${K('ac', 'AC')}=${K('bd', 'BD')}$: האלכסונים שווים, וגם חוצים זה את זה.`, `לכן $AO=BO=CO=DO$.`] }; },
  () => ({ cap: 'מעוין', fig: qFig('rhomb', { diag: 1 }), f: 'AC\\perp BD', steps: ['ארבע צלעות שוות.', `$${K('ac bd', 'AC\\perp BD')}$: האלכסונים מאונכים.`, 'כל אלכסון חוצה את הזוויות שבקצוות שלו.'] }),
  () => ({ cap: 'ריבוע = מלבן + מעוין', fig: qFig('sq', { diag: 1 }), f: 'AC=BD,\\;AC\\perp BD', steps: ['כל הזוויות ישרות (כמו מלבן).', 'כל הצלעות שוות (כמו מעוין).', 'אלכסונים שווים, מאונכים וחוצים זה את זה.'] }),
  () => { const a = ri(50, 80); return { cap: 'טרפז', fig: qFig('trap'), f: '\\angle A+\\angle D=180°', steps: [`$${K('ab cd', 'AB\\parallel DC')}$: זוג אחד של צלעות מקבילות.`, `אם $\\angle D=${a}°$ אז $\\angle A=${180 - a}°$ (זוויות ליד אותה שוק).`] }; }
];
Q.quad = [[
  quadMc,
  () => { const a = ri(40, 85); return { q: `ב${Hk('ab cd ad bc', 'מקבילית $ABCD$')}, $\\angle A=${a}°$. כמה מעלות $\\angle B$ וכמה $\\angle C$?`, fig: qFig('par'), a: [ans('∠B', '°', 180 - a), ans('∠C', '°', a)], hint: 'זוויות סמוכות משלימות ל־180°, וזוויות נגדיות שוות.', steps: [`$\\angle B=180°-${a}°=${180 - a}°$ (זוויות סמוכות)`, `$\\angle C=\\angle A=${a}°$ (זוויות נגדיות)`], hb: 0 }; },
  () => { const ac = 2 * ri(4, 15), bd = 2 * ri(3, 12); return { q: `ב${Hk('ab cd ad bc', 'מקבילית $ABCD$')} האלכסונים נחתכים ב־$O$. נתון: $AC=${ac}$, $BD=${bd}$. מצאו את $AO$ ואת $OD$.`, fig: qFig('par', { diag: 1 }), a: [ans('AO', '', ac / 2), ans('OD', '', bd / 2)], hint: 'במקבילית האלכסונים חוצים זה את זה.', steps: [`$AO=\\frac{${ac}}{2}=${ac / 2}$`, `$OD=\\frac{${bd}}{2}=${bd / 2}$`], hb: 0 }; }
], [
  parMc,
  () => { const x = ri(2, 9), a = ri(1, 6); const k = pick([2, 3]); const c = (k - 1) * x - a; if (c <= 0) return Q.quad[1][1](); return { q: `ב${Hk('ab bc cd ad', 'מלבן $ABCD$')}: $AC=${k}x-${c}$, $BD=x+${a}$. מצאו את $x$ ואת $AC$.`, fig: qFig('rect', { diag: 1 }), a: [ans('x', '', x), ans('AC', '', x + a)], hint: 'במלבן האלכסונים שווים.', steps: ['$AC=BD$ (אלכסוני מלבן).', `$${k}x-${c}=x+${a}\\Rightarrow ${k - 1}x=${a + c}\\Rightarrow x=${x}$`.replace('\\Rightarrow 1x', '\\Rightarrow x'), `$AC=${x}+${a}=${x + a}$`], hb: 2 }; },
  () => { const b = ri(20, 70); return { q: `ב${Hk('ab bc cd ad', 'מעוין $ABCD$')}, $\\angle BAC=${b}°$. כמה מעלות $\\angle BAD$ וכמה $\\angle ABC$?`, fig: qFig('rhomb', { diag: 1 }), a: [ans('∠BAD', '°', 2 * b), ans('∠ABC', '°', 180 - 2 * b)], hint: 'במעוין האלכסון חוצה את הזווית. וזוויות סמוכות משלימות ל־180°.', steps: [`$AC$ חוצה את $\\angle A$: $\\angle BAD=2\\cdot${b}°=${2 * b}°$`, `$\\angle ABC=180°-${2 * b}°=${180 - 2 * b}°$`], hb: 3 }; }
], [
  () => { const pf = midParProof(); return { q: `${Hk('ab cd ad bc', '$ABCD$ מקבילית')}. ${Hk('ae eb', '$E$ אמצע $AB$')} ו־${Hk('df fc', '$F$ אמצע $DC$')}. השלימו את ההוכחה ש־$AECF$ מקבילית.`, fig: midParFig(), pq: G.quiz(pf, pick([[0, 4], [0, 2, 4], [1, 4]])), proof: pf, a: [], hint: 'איזה מחמשת התנאים למקבילית מתקיים כאן?', steps: ['ההוכחה המלאה מופיעה בטבלה.'], hb: 1 }; },
  () => { const ac = ri(6, 20); const pf = { giv: [{ t: '$ABCD$ מקבילית', k: 'ab cd ad bc' }, { t: `$AC=BD=${ac}$`, k: 'ac bd' }], rows: [
    { c: '$ABCD$ מקבילית', r: R.given, k: 'ab cd ad bc', from: ['g0'], why: 'מהנתון.' },
    { c: '$AC=BD$', r: R.given, k: 'ac bd', from: ['g1'], why: 'האלכסונים שווים.' },
    { c: '$ABCD$ מלבן', r: 'מקבילית עם אלכסונים שווים היא מלבן', rr: 'מקבילית עם אלכסונים שווים היא מלבן', k: 'ab bc cd ad', from: [1, 2], why: 'מקבילית + אלכסונים שווים = מלבן.' },
    { c: `$AO=BO=\\frac{${ac}}{2}=${f(ac / 2)}$`, r: R.parDiag, k: 'ao bo', from: [2, 3], why: 'האלכסונים חוצים זה את זה ושווים, אז כל ארבעת החצאים שווים.' }
  ] }; return { q: `ב${Hk('ab cd ad bc', 'מקבילית $ABCD$')} האלכסונים שווים: $AC=BD=${ac}$. השלימו את ההוכחה ש־$ABCD$ מלבן, ואת החישוב של $BO$.`, fig: qFig('rect', { diag: 1, right: [] }), pq: G.quiz(pf, [2, 3]), proof: pf, a: [], hint: 'מה הופך מקבילית למלבן?', steps: ['ההוכחה המלאה מופיעה בטבלה.'], hb: 2 }; },
  () => { const pf = midParProof(); return { q: `${Hk('ab cd ad bc', '$ABCD$ מקבילית')}. ${Hk('ae eb', '$E$ אמצע $AB$')} ו־${Hk('df fc', '$F$ אמצע $DC$')}. השלימו את הטענה שחסרה.`, fig: midParFig(), pq: G.quiz(pf, [2], 'c', ['$AE=FC$', '$AE=EB$', '$AF=EC$', '$AE\\perp FC$']), proof: pf, a: [], hint: 'מה צריך להראות על $AE$ ו־$FC$, חוץ מזה שהם מקבילים?', steps: ['ההוכחה המלאה מופיעה בטבלה.'], hb: 1 }; }
]];
/* more quadrilateral question types */
Q.quad[0].push(
  () => { const ac = 2 * ri(3, 60); return { q: `ב${Hk('ab bc cd ad', 'מלבן $ABCD$')} האלכסונים נחתכים בנקודה $O$, ו־${Hk('ac', `$AC=${ac}$`)}. מה האורך של $BO$?`, fig: qFig('rect', { diag: 1 }), a: [ans('BO', '', ac / 2)], hint: 'במלבן האלכסונים שווים, וגם חוצים זה את זה.', steps: [`$BD=AC=${ac}$ (אלכסוני מלבן שווים)`, `$BO=\\frac{${ac}}{2}=${ac / 2}$ (האלכסונים חוצים זה את זה)`], hb: 2 }; },
  () => { const d = ri(35, 145), c = ri(35, 145); return { q: `ב${Hk('ab cd', 'טרפז $ABCD$')} ($AB\\parallel DC$): $\\angle D=${d}°$ ו־$\\angle C=${c}°$. כמה מעלות $\\angle A$ וכמה $\\angle B$?`, fig: qFig('trap'), a: [ans('∠A', '°', 180 - d), ans('∠B', '°', 180 - c)], hint: 'בטרפז, שתי הזוויות שליד אותה שוק משלימות ל־180°.', steps: [`$\\angle A+\\angle D=180°\\Rightarrow\\angle A=${180 - d}°$`, `$\\angle B+\\angle C=180°\\Rightarrow\\angle B=${180 - c}°$`], hb: 5 }; },
  () => { const ab = ri(4, 40), bc = ri(3, 35), back = Math.random() < .5; return back ? { q: `ההיקף של ${Hk('ab cd ad bc', 'מקבילית $ABCD$')} הוא $${2 * (ab + bc)}$, ו־$AB=${ab}$. מה האורך של $BC$?`, fig: qFig('par'), a: [ans('BC', '', bc)], hint: 'במקבילית צלעות נגדיות שוות, אז ההיקף הוא $2(AB+BC)$.', steps: [`$2(${ab}+BC)=${2 * (ab + bc)}$`, `$${ab}+BC=${ab + bc}\\Rightarrow BC=${bc}$`], hb: 0 } : { q: `ב${Hk('ab cd ad bc', 'מקבילית $ABCD$')}: $AB=${ab}$, $BC=${bc}$. מה ההיקף?`, fig: qFig('par'), a: [ans('ההיקף', '', 2 * (ab + bc))], hint: 'צלעות נגדיות שוות: יש שתי צלעות של כל אורך.', steps: [`$2\\cdot${ab}+2\\cdot${bc}=${2 * (ab + bc)}$`], hb: 0 }; }
);
Q.quad[1].push(
  () => { let x, A, k, m; do { x = ri(5, 30); k = ri(2, 5); m = ri(1, 4); A = ri(40, 140); } while (A - k * x < -40 || 180 - A - m * x < -40); const c = A - k * x, d = 180 - A - m * x, t = (cc, kk) => `${kk === 1 ? '' : kk}x${cc ? (cc > 0 ? '+' : '-') + Math.abs(cc) : ''}`; return { q: `ב${Hk('ab cd ad bc', 'מקבילית $ABCD$')}: $\\angle A=${t(c, k)}$ ו־$\\angle B=${t(d, m)}$ (במעלות). מצאו את $x$ ואת $\\angle A$.`, fig: qFig('par'), a: [ans('x', '', x), ans('∠A', '°', A)], hint: 'זוויות סמוכות במקבילית משלימות ל־180°. מחברים ומשווים ל־180.', steps: [`$${t(c, k)}+${t(d, m)}=180$`, `$${k + m}x${c + d ? (c + d > 0 ? '+' : '-') + Math.abs(c + d) : ''}=180\\Rightarrow x=${x}$`, `$\\angle A=${k}\\cdot${x}${c ? (c > 0 ? '+' : '-') + Math.abs(c) : ''}=${A}°$`], hb: 0 }; },
  () => { const [p, q, h] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25], [9, 12, 15]]), k = ri(1, 4); return { q: `האלכסונים של ${Hk('ab bc cd ad', 'מעוין $ABCD$')} הם $AC=${2 * p * k}$ ו־$BD=${2 * q * k}$. מה אורך הצלע, ומה ההיקף?`, fig: qFig('rhomb', { diag: 1 }), a: [ans('הצלע', '', h * k), ans('ההיקף', '', 4 * h * k)], hint: 'במעוין האלכסונים מאונכים וחוצים זה את זה. במשולש $AOB$ יש זווית ישרה: פיתגורס.', steps: [`$AO=${p * k}$, $\\;BO=${q * k}$, ו־$\\angle AOB=90°$`, `$AB=\\sqrt{${p * k}^2+${q * k}^2}=${h * k}$`, `ההיקף: $4\\cdot${h * k}=${4 * h * k}$`], hb: 3 }; },
  () => { const d = ri(40, 85); return { q: `ב${Hk('ab cd', 'טרפז שווה שוקיים $ABCD$')} ($AB\\parallel DC$, $AD=BC$): $\\angle D=${d}°$. כמה מעלות $\\angle C$ וכמה $\\angle B$?`, fig: qFig('trap', { tick: [['AD', 1, 'ad'], ['BC', 1, 'bc']] }), a: [ans('∠C', '°', d), ans('∠B', '°', 180 - d)], hint: 'בטרפז שווה שוקיים זוויות הבסיס שוות. וזוויות ליד אותה שוק משלימות ל־180°.', steps: [`$\\angle C=\\angle D=${d}°$ (זוויות בסיס בטרפז שווה שוקיים)`, `$\\angle B=180°-${d}°=${180 - d}°$`], hb: 5 }; }
);
Q.quad[2].push(
  () => { const a = 2 * ri(15, 80); return { q: `ב${Hk('ab bc cd ad', 'מלבן $ABCD$')} האלכסונים נחתכים בנקודה $O$, ו־$\\angle AOB=${a}°$. כמה מעלות $\\angle OAB$ וכמה $\\angle OBC$?`, fig: qFig('rect', { diag: 1 }), a: [ans('∠OAB', '°', (180 - a) / 2), ans('∠OBC', '°', a / 2)], hint: 'במלבן $AO=BO$ (חצאים של אלכסונים שווים), אז המשולש $AOB$ שווה שוקיים.', steps: ['$AO=BO$: האלכסונים שווים וחוצים זה את זה.', `$\\angle OAB=\\angle OBA=\\frac{180°-${a}°}{2}=${(180 - a) / 2}°$`, `$\\angle OBC=90°-${(180 - a) / 2}°=${a / 2}°$`], hb: 2 }; },
  () => { const pf = { giv: [{ t: '$ABCD$ מקבילית', k: 'ab cd ad bc' }, { t: '$AC\\perp BD$', k: 'ac bd' }], rows: [
    { c: '$AO=OC$', r: R.parDiag, k: 'ao oc', from: ['g0'], why: 'במקבילית האלכסונים חוצים זה את זה.' },
    { c: '$\\angle AOB=\\angle COB=90°$', r: R.given, k: 'ac bd', from: ['g1'], why: 'האלכסונים מאונכים.' },
    { c: '$BO=BO$', r: R.common, k: 'bo', from: [], why: 'צלע ששייכת לשני המשולשים.' },
    { c: '$\\triangle AOB\\cong\\triangle COB$', r: R.cong1, k: 'ao oc bo', from: [1, 2, 3], why: 'שתי צלעות והזווית שביניהן.' },
    { c: '$AB=CB$', r: R.corrEl, k: 'ab bc', from: [4], why: 'צלעות מתאימות.' },
    { c: '$ABCD$ מעוין', r: 'מקבילית עם שתי צלעות סמוכות שוות היא מעוין', rr: 'מקבילית עם שתי צלעות סמוכות שוות היא מעוין', k: 'ab bc cd ad', from: ['g0', 5], why: 'מקבילית + שתי צלעות סמוכות שוות = מעוין.' }
  ] }; return { q: `${Hk('ab cd ad bc', '$ABCD$ מקבילית')} ש${Hk('ac bd', 'האלכסונים שלה מאונכים')}. השלימו את ההוכחה ש־$ABCD$ מעוין.`, fig: qFig('rhomb', { diag: 1 }), pq: G.quiz(pf, pick([[0, 3, 5], [2, 4, 5], [0, 3, 4]])), proof: pf, a: [], hint: 'מראים ששתי צלעות סמוכות שוות, בעזרת חפיפת המשולשים $AOB$ ו־$COB$.', steps: ['ההוכחה המלאה מופיעה בטבלה.'], hb: 3 }; }
);
Q.quad = Q.quad.map(l => l.map(t => () => tidy(t())));
U.W.quad = el => {
  const items = [['p1', 'AB∥DC'], ['p2', 'AD∥BC'], ['e1', 'AB=DC'], ['e2', 'AD=BC'], ['adj', 'AB=AD'], ['r', '∠A=90°'], ['db', 'האלכסונים חוצים זה את זה'], ['de', 'האלכסונים שווים'], ['dp', 'האלכסונים מאונכים']];
  el.innerHTML = `<div class="sim"><div class="stage"><div class="cartw" id="qdw"></div></div><div class="ctl"><p class="note">סמנו מה ידוע על המרובע ABCD:</p><div class="cgx">${items.map(([k, t]) => `<label class="chk"><input type="checkbox" data-c="${k}"> <span>${t}</span></label>`).join('')}</div><div class="fb ok" id="qdr"></div></div></div>`;
  const draw = () => {
    const h = new Set([...el.querySelectorAll('input:checked')].map(i => i.dataset.c)), x = k => h.has(k);
    const four = x('e1') && x('e2') && x('adj');
    const par = (x('p1') && x('p2')) || (x('e1') && x('e2')) || (x('p1') && x('e1')) || (x('p2') && x('e2')) || x('db') || four;
    let kind = 'quad', why = 'אין מספיק נתונים: זה יכול להיות כל מרובע.';
    if (par) { const rect = x('r') || x('de'), rh = x('adj') || x('dp') || four; kind = rect && rh ? 'sq' : rect ? 'rect' : rh ? 'rhomb' : 'par'; why = { par: 'מקבילית. כדי לקבל יותר צריך זווית ישרה, אלכסונים שווים, או צלעות סמוכות שוות.', rect: 'מלבן: מקבילית עם ' + (x('r') ? 'זווית ישרה.' : 'אלכסונים שווים.'), rhomb: 'מעוין: ' + (four ? 'ארבע צלעות שוות.' : 'מקבילית עם ' + (x('adj') ? 'צלעות סמוכות שוות.' : 'אלכסונים מאונכים.')), sq: 'ריבוע: גם מלבן וגם מעוין.' }[kind]; }
    else if (x('p1') || x('p2')) { kind = 'trap'; why = 'טרפז: זוג אחד של צלעות מקבילות. ' + ((x('e1') && x('p2')) || (x('e2') && x('p1')) ? 'שימו לב: צלעות שוות וצלעות מקבילות מזוגות <b>שונים</b> לא מספיקות למקבילית.' : ''); }
    el.querySelector('#qdw').innerHTML = qFig(kind, { diag: x('db') || x('de') || x('dp') });
    el.querySelector('#qdr').innerHTML = `<b>${QN[kind]}</b><div>${why}</div>`;
  };
  el.querySelectorAll('input').forEach(i => i.addEventListener('change', draw));
  draw();
};

/* ===================== משולש שווה שוקיים ===================== */
const ISO = { A: [160, 20], B: [50, 200], C: [270, 200] };
const isoFig = (o = {}) => { const P = { ...ISO }; const s = [['AB', 'ab'], ['AC', 'ac'], ['BC', 'bc']]; if (o.med) { P.M = G.mid(P.B, P.C); s.splice(2, 1, ['BM', 'bm bc'], ['MC', 'mc bc']); s.push(['AM', 'am', { c: 'var(--acc)', w: 3 }]); } return G.fig({ P, s, tick: [['AB', 1, 'ab'], ['AC', 1, 'ac']].concat(o.med ? [['BM', 2, 'bm'], ['MC', 2, 'mc']] : []), ang: o.noAng ? [] : [['ABC', 1, 'ang-b'], ['BCA', 1, 'ang-c']].concat(o.head ? [['BAC', 2, 'ang-a']] : []), right: o.med ? ['AMC'] : [], lab: o.lab || [], off: { M: [0, 18] }, aria: 'משולש שווה שוקיים' }); };
C.T.isos = {
  title: 'משולש שווה שוקיים', color: '#4a8a7a', sum: 'שתי שוקיים שוות, זוויות הבסיס שוות, והתיכון לבסיס הוא גם גובה וגם חוצה זווית.',
  kw: ['שווה שוקיים', 'שוקיים', 'זוויות בסיס', 'זווית ראש', 'משולש', 'גיאומטריה'],
  intro: 'במשולש שווה שוקיים שתי צלעות שוות (השוקיים), והשלישית היא הבסיס. מזה יוצאות כמה תכונות שמשתמשים בהן כל הזמן בהוכחות.',
  blocks: [
    { h: 'שוקיים, בסיס וזווית ראש', lv: 'בסיסי', p: 'אם $AB=AC$, אז $AB$ ו־$AC$ הן <b>השוקיים</b>, $BC$ הוא <b>הבסיס</b>, ו־$\\angle A$ היא <b>זווית הראש</b>.' },
    { h: 'זוויות הבסיס שוות', lv: 'בסיסי', p: 'במשולש שווה שוקיים, הזוויות שליד הבסיס שוות: $\\angle B=\\angle C$. לכן $\\angle B=\\frac{180°-\\angle A}{2}$.' },
    { h: 'המשפט ההפוך', lv: 'כיתה ט׳', p: 'אם במשולש יש שתי זוויות שוות, הצלעות שמולן שוות, והמשולש שווה שוקיים.' },
    { h: 'התיכון לבסיס', lv: 'רמת מבחן', p: 'במשולש שווה שוקיים, התיכון לבסיס הוא גם <b>הגובה</b> לבסיס וגם <b>חוצה את זווית הראש</b>. ולהפך: כל אחד מהשלושה הוא גם השניים האחרים.' }
  ],
  formulas: [['\\angle B=\\angle C', 'זוויות הבסיס'], ['\\angle B=\\frac{180°-\\angle A}{2}', 'מזווית הראש'], ['\\angle A=180°-2\\angle B', 'מזווית בסיס']],
  widget: 'isos',
  table: { cap: 'זווית ראש וזוויות בסיס', head: ['זווית הראש', 'כל זווית בסיס'], rows: [['$40°$', '$70°$'], ['$60°$', '$60°$ (שווה צלעות)'], ['$90°$', '$45°$'], ['$120°$', '$30°$']] },
  traps: ['זוויות הבסיס הן ליד ה<b>בסיס</b>, לא ליד השוקיים.', 'התיכון לבסיס הוא גובה רק במשולש שווה שוקיים.', 'זווית ראש יכולה להיות גדולה מ־$90°$, אבל זווית בסיס תמיד קטנה מ־$90°$.'],
  exGen: 'isoEx', ex: { q: '', steps: [] }
};
const isoProof = () => ({ giv: [{ t: '$AB=AC$', k: 'ab ac' }, { t: '$M$ אמצע $BC$', k: 'bm mc' }], rows: [
  { c: '$AB=AC$', r: R.given, k: 'ab ac', from: ['g0'], why: 'שוקיים.' },
  { c: '$BM=MC$', r: R.midDef, k: 'bm mc', from: ['g1'], why: 'אמצע מחלק לשני חלקים שווים.' },
  { c: '$AM=AM$', r: R.common, k: 'am', from: [], why: 'הצלע $AM$ שייכת לשני המשולשים.' },
  { c: '$\\triangle ABM\\cong\\triangle ACM$', r: R.cong3, k: 'ab ac bm mc am', from: [1, 2, 3], why: 'שלוש צלעות שוות: צ.צ.צ.' },
  { c: '$\\angle AMB=\\angle AMC=90°$', r: R.corrEl, k: 'am', from: [4], why: 'הזוויות מתאימות ושוות, וביחד הן $180°$, אז כל אחת $90°$: $AM$ גובה.' }
] });
Q.isoEx = () => { const pf = isoProof(); return { q: `במשולש $ABC$, ${Hk('ab ac', '$AB=AC$')}, ו־${Hk('bm mc', '$M$ אמצע $BC$')}. הוכיחו ש־$AM\\perp BC$.`, fig: isoFig({ med: 1, noAng: 1 }), a: [], proof: pf, hint: 'חפשו שני משולשים חופפים שהצלע $AM$ משותפת להם.', steps: ['$\\triangle ABM\\cong\\triangle ACM$ לפי צ.צ.צ ($AB=AC$, $BM=MC$, $AM$ משותפת).', '$\\angle AMB=\\angle AMC$, וביחד $180°$: כל אחת $90°$.'], hb: 3 }; };
DD.isos = [
  () => ({ cap: 'השמות', fig: isoFig({ noAng: 1, head: 1, lab: [['BC', 'בסיס', 'bc']] }), f: 'AB=AC', steps: [`$${K('ab', 'AB')}$ ו־$${K('ac', 'AC')}$: השוקיים.`, `$${K('bc', 'BC')}$: הבסיס.`] }),
  () => { const a = 2 * ri(10, 60); return { cap: 'זוויות הבסיס', fig: isoFig({ head: 1 }), f: '\\angle B=\\frac{180°-\\angle A}{2}', steps: [`$${K('ang-a', '\\angle A')}=${a}°$`, `$${K('ang-b', '\\angle B')}=${K('ang-c', '\\angle C')}=\\frac{180°-${a}°}{2}=${(180 - a) / 2}°$`] }; },
  () => { const b = ri(30, 80); return { cap: 'זוויות שוות → צלעות שוות', fig: isoFig({ noAng: 0 }), f: '\\angle B=\\angle C\\Rightarrow AB=AC', steps: [`$${K('ang-b', '\\angle B')}=${K('ang-c', '\\angle C')}=${b}°$`, `לכן $${K('ab', 'AB')}=${K('ac', 'AC')}$ (הצלעות שמול הזוויות השוות).`] }; },
  () => ({ cap: 'תיכון = גובה = חוצה זווית', fig: isoFig({ med: 1, noAng: 1 }), f: 'AM\\perp BC', steps: ['$M$ אמצע $BC$, ולכן $AM$ תיכון.', `$${K('am', 'AM')}$ גם מאונך ל־$BC$ וגם חוצה את $\\angle A$.`], proof: isoProof() })
];
Q.isos = [[
  () => { const a = 2 * ri(10, 75); return { q: `במשולש שווה שוקיים זווית הראש היא $${a}°$. כמה מעלות כל זווית בסיס?`, fig: isoFig({ head: 1 }), a: [ans('זווית בסיס', '°', (180 - a) / 2)], hint: 'זוויות הבסיס שוות. מה שנשאר מ־180° מתחלק לשתיים.', steps: [`$\\frac{180°-${a}°}{2}=${(180 - a) / 2}°$`], hb: 1 }; },
  () => { const b = ri(20, 85); return { q: `במשולש שווה שוקיים זווית הבסיס היא $${b}°$. כמה מעלות זווית הראש?`, fig: isoFig({ head: 1 }), a: [ans('זווית הראש', '°', 180 - 2 * b)], hint: 'יש שתי זוויות בסיס שוות.', steps: [`$180°-2\\cdot${b}°=${180 - 2 * b}°$`], hb: 1 }; }
], [
  () => { const x = ri(2, 10), a = ri(1, 6), k = pick([2, 3]), c = (k - 1) * x - a; if (c <= 0) return Q.isos[1][0](); return { q: `במשולש $ABC$, $AB=AC$. נתון: $AB=${k}x-${c}$, $AC=x+${a}$, $BC=${x}$. מצאו את $x$ ואת ההיקף.`, fig: isoFig({ noAng: 1 }), a: [ans('x', '', x), ans('ההיקף', '', 2 * (x + a) + x)], hint: 'השוקיים שוות: משווים ופותרים.', steps: [`$${k}x-${c}=x+${a}\\Rightarrow ${k - 1}x=${a + c}\\Rightarrow x=${x}$`.replace('\\Rightarrow 1x', '\\Rightarrow x'), `$AB=AC=${x + a}$, $\\;BC=${x}$`, `היקף: $2\\cdot${x + a}+${x}=${2 * (x + a) + x}$`], hb: 0 }; },
  () => { const b = ri(25, 75), r = pick([0, 1]); const mc = mcOf(r ? 'כן, כי זוויות הבסיס שוות' : 'לא, הזוויות לא שוות', ['כן, כי זוויות הבסיס שוות', 'לא, הזוויות לא שוות', 'כן, כי סכום הזוויות 180°', 'אי אפשר לדעת בלי אורכים']); const c2 = r ? b : 180 - b - ri(20, 60); return { q: `במשולש $ABC$: $\\angle B=${b}°$ ו־$\\angle A=${180 - b - c2}°$. האם המשולש שווה שוקיים עם $AB=AC$?`, fig: isoFig(), mc, a: [], hint: 'מוצאים את $\\angle C$, ובודקים אם $\\angle B=\\angle C$.', steps: [`$\\angle C=180°-${b}°-${180 - b - c2}°=${c2}°$`, r ? 'שתי זוויות שוות, ולכן הצלעות שמולן שוות: $AB=AC$.' : '$\\angle B\\neq\\angle C$, ולכן $AB\\neq AC$.'], hb: 2 }; }
], [
  () => { const pf = isoProof(); return { q: `במשולש $ABC$, ${Hk('ab ac', '$AB=AC$')}, ו־${Hk('bm mc', '$M$ אמצע $BC$')}. השלימו את ההוכחה ש־$AM\\perp BC$.`, fig: isoFig({ med: 1, noAng: 1 }), pq: G.quiz(pf, pick([[2, 3], [3, 4], [1, 3]])), proof: pf, a: [], hint: 'איזו צלע שייכת לשני המשולשים? ואיזה משפט חפיפה מתאים לשלוש צלעות?', steps: ['ההוכחה המלאה מופיעה בטבלה.'], hb: 3 }; },
  () => { const a = 2 * ri(15, 60); return { q: `במשולש $ABC$, $AB=AC$ ו־$\\angle BAC=${a}°$. $AM$ הוא התיכון לבסיס. כמה מעלות $\\angle BAM$, וכמה $\\angle AMB$?`, fig: isoFig({ med: 1, head: 1 }), a: [ans('∠BAM', '°', a / 2), ans('∠AMB', '°', 90)], hint: 'במשולש שווה שוקיים התיכון לבסיס הוא גם חוצה זווית וגם גובה.', steps: [`$AM$ חוצה את זווית הראש: $\\angle BAM=\\frac{${a}°}{2}=${a / 2}°$`, '$AM$ גם גובה: $\\angle AMB=90°$'], hb: 3 }; }
]];
Q.isos = Q.isos.map(l => l.map(t => () => tidy(t())));
U.W.isos = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div class="cartw" id="isw"></div></div><div class="ctl">${U.slider('is_a', 'זווית הראש', 10, 170, 2, 40, '°')}<div class="fb ok" id="isr"></div></div></div>`;
  const draw = () => { const a = +el.querySelector('#is_a').value, r = a * Math.PI / 360, L = 180, A = [160, 20], B = [160 - L * Math.sin(r), 20 + L * Math.cos(r)], Cc = [160 + L * Math.sin(r), 20 + L * Math.cos(r)], P = { A, B, C: Cc }; el.querySelector('#isw').innerHTML = G.fig({ P, s: [['AB', 'ab'], ['AC', 'ac'], ['BC', 'bc']], tick: [['AB', 1], ['AC', 1]], ang: [['ABC', 1, 'ang-b'], ['BCA', 1, 'ang-c'], ['BAC', 2, 'ang-a']] }); el.querySelector('#isr').innerHTML = `<b>${U.tex(`\\angle B=\\angle C=\\frac{180°-${a}°}{2}=${f((180 - a) / 2)}°`)}</b>`; };
  el.querySelector('#is_a').addEventListener('input', () => { el.querySelector('#is_ao').textContent = el.querySelector('#is_a').value + ' °'; draw(); });
  draw();
};

/* ===================== משולש ישר זווית ===================== */
const RT = { C: [40, 200], A: [40, 30], B: [300, 200] };
const rtFig = (o = {}) => { const P = { ...RT, M: G.mid(RT.A, RT.B) }; const s = [['CA', 'ac'], ['CB', 'bc'], ['AM', 'am ab'], ['MB', 'mb ab']]; if (o.med) s.push(['CM', 'cm', { c: 'var(--acc)', w: 3 }]); else delete P.M, s.splice(2, 2, ['AB', 'ab']); return G.fig({ P, s, right: ['ACB'], tick: o.med ? [['AM', 1, 'am'], ['MB', 1, 'mb'], ['CM', 1, 'cm']] : [], ang: o.ang30 ? [['ABC', 1, 'ang-b']] : [], lab: o.lab || [], off: { M: [4, 24] }, aria: 'משולש ישר זווית' }); };
C.T.right = {
  title: 'משולש ישר זווית', color: '#7a7a3a', sum: 'התיכון ליתר שווה לחצי היתר, והניצב מול זווית של 30° שווה לחצי היתר.',
  kw: ['ישר זווית', 'יתר', 'ניצב', 'ניצבים', 'תיכון ליתר', '30 מעלות', 'משולש', 'גיאומטריה'],
  intro: 'במשולש ישר זווית יש זווית של $90°$. הצלע שמולה היא <b>היתר</b> (הצלע הארוכה), ושתי האחרות הן <b>הניצבים</b>. יש שני משפטים שחוזרים כל הזמן בשאלות.',
  blocks: [
    { h: 'יתר וניצבים', lv: 'בסיסי', p: 'אם $\\angle C=90°$, אז $AB$ (מול הזווית הישרה) הוא היתר, ו־$AC$, $BC$ הם הניצבים. שתי הזוויות החדות משלימות ל־$90°$.' },
    { h: 'התיכון ליתר', lv: 'כיתה ט׳', p: 'במשולש ישר זווית, התיכון ליתר שווה לחצי היתר: $CM=\\frac{AB}{2}$. לכן $CM=AM=MB$, ונוצרים שני משולשים שווי שוקיים.' },
    { h: 'זווית של 30°', lv: 'כיתה ט׳', p: 'במשולש ישר זווית, הניצב שמול זווית של $30°$ שווה לחצי היתר. אם $\\angle B=30°$ אז $AC=\\frac{AB}{2}$.' },
    { h: 'המשפטים ההפוכים', lv: 'רמת מבחן', p: 'אם במשולש התיכון לצלע שווה לחצי הצלע, המשולש ישר זווית. ואם במשולש ישר זווית ניצב שווה לחצי היתר, הזווית שמולו היא $30°$.' }
  ],
  formulas: [['CM=\\frac{AB}{2}', 'התיכון ליתר'], ['AC=\\frac{AB}{2}\\;(\\angle B=30°)', 'מול 30°'], ['\\angle A+\\angle B=90°', 'הזוויות החדות']],
  widget: 'right',
  table: { cap: 'שני המשפטים', head: ['מה ידוע', 'מה מקבלים'], rows: [['$CM$ תיכון ליתר', '$CM=AM=MB=\\frac{AB}{2}$'], ['$\\angle B=30°$', '$AC=\\frac{AB}{2}$']] },
  traps: ['התיכון ליתר הוא מהזווית הישרה, לא מזווית חדה.', 'הניצב <b>מול</b> 30° הוא חצי היתר, לא הניצב שליד ה־30°.', 'המשפט על 30° עובד רק במשולש ישר זווית.'],
  exGen: 'rtEx', ex: { q: '', steps: [] }
};
Q.rtEx = () => { const b = ri(20, 70), ab = 2 * ri(4, 15); return { q: `במשולש $ABC$, $\\angle C=90°$, ו־$CM$ הוא התיכון ליתר. נתון: $AB=${ab}$ ו־$\\angle B=${b}°$. מצאו את $CM$ ואת $\\angle MCB$.`, fig: rtFig({ med: 1, lab: [['AB', ab, 'ab']] }), a: [ans('CM', '', ab / 2), ans('∠MCB', '°', b)], hint: 'התיכון ליתר שווה לחצי היתר. אז $CM=MB$, והמשולש $MCB$ שווה שוקיים.', steps: [`$CM=\\frac{${ab}}{2}=${ab / 2}$ (תיכון ליתר)`, `$CM=MB$, ולכן $\\triangle MCB$ שווה שוקיים: $\\angle MCB=\\angle B=${b}°$`], proof: { giv: [{ t: '$\\angle C=90°$', k: 'ac bc' }, { t: '$M$ אמצע $AB$', k: 'am mb' }, { t: `$\\angle B=${b}°$`, k: 'ang-b' }], rows: [
  { c: `$CM=\\frac{AB}{2}=${ab / 2}$`, r: R.rightMed, k: 'cm', from: ['g0', 'g1'], why: 'התיכון ליתר במשולש ישר זווית שווה לחצי היתר.' },
  { c: '$MB=\\frac{AB}{2}$', r: R.midDef, k: 'mb', from: ['g1'], why: '$M$ אמצע היתר.' },
  { c: '$CM=MB$', r: 'כלל המעבר', rr: 'כלל המעבר', k: 'cm mb', from: [1, 2], why: 'שניהם שווים לחצי $AB$.' },
  { c: `$\\angle MCB=\\angle B=${b}°$`, r: R.isosBase, k: 'cm mb', from: [3, 'g2'], why: 'במשולש $MCB$ יש שתי צלעות שוות, ולכן הזוויות שמולן שוות.' }
] }, hb: 1 }; };
DD.right = [
  () => ({ cap: 'מי היתר', fig: rtFig({ lab: [['AB', 'יתר', 'ab']] }), f: '\\angle C=90°', steps: [`$${K('ab', 'AB')}$ מול הזווית הישרה: היתר.`, `$${K('ac', 'AC')}$ ו־$${K('bc', 'BC')}$: הניצבים.`] }),
  () => { const ab = 2 * ri(4, 15); return { cap: 'חצי היתר', fig: rtFig({ med: 1, lab: [['AB', ab, 'ab']] }), f: 'CM=\\frac{AB}{2}', steps: [`$${K('cm', 'CM')}=\\frac{${ab}}{2}=${ab / 2}$`, `ולכן $${K('am', 'AM')}=${K('mb', 'MB')}=${K('cm', 'CM')}=${ab / 2}$`] }; },
  () => { const ab = 2 * ri(4, 15); const P = { A: [40, 30], C: [40, 200], B: [40 + 170 * Math.sqrt(3), 200] }; return { cap: 'מול 30°', fig: G.fig({ P: { A: [40, 30], C: [40, 130], B: [213, 130] }, s: [['AC', 'ac', { c: 'var(--acc)', w: 3 }], ['CB', 'bc'], ['AB', 'ab']], right: ['ACB'], ang: [['ABC', 1, 'ang-b']], lab: [['AB', ab, 'ab'], ['AC', '?', 'ac']] }), f: 'AC=\\frac{AB}{2}', steps: [`$${K('ang-b', '\\angle B=30°')}$`, `הניצב שמול הזווית: $${K('ac', 'AC')}=\\frac{${ab}}{2}=${ab / 2}$`], _p: P }; },
  () => ({ cap: 'הפוך: חצי צלע → ישר זווית', fig: rtFig({ med: 1 }), f: 'CM=\\frac{AB}{2}\\Rightarrow\\angle C=90°', steps: ['אם $CM=AM=MB$ (התיכון שווה לחצי הצלע),', 'אז $\\angle ACB=90°$.'] })
];
Q.right = [[
  () => { const ab = 2 * ri(3, 20); return { q: `במשולש $ABC$, $\\angle C=90°$ ו־$AB=${ab}$. מה האורך של התיכון ליתר?`, fig: rtFig({ med: 1, lab: [['AB', ab, 'ab']] }), a: [ans('CM', '', ab / 2)], hint: 'התיכון ליתר שווה לחצי היתר.', steps: [`$CM=\\frac{${ab}}{2}=${ab / 2}$`], hb: 1 }; },
  () => { const ab = 2 * ri(3, 20); return { q: `במשולש $ABC$, $\\angle C=90°$, $\\angle B=30°$ ו־$AB=${ab}$. מה האורך של $AC$?`, a: [ans('AC', '', ab / 2)], hint: 'הניצב שמול זווית של 30° שווה לחצי היתר.', steps: ['$AC$ נמצא מול $\\angle B=30°$.', `$AC=\\frac{${ab}}{2}=${ab / 2}$`], hb: 2 }; },
  () => { const a = ri(15, 75); return { q: `במשולש $ABC$, $\\angle C=90°$ ו־$\\angle A=${a}°$. כמה מעלות $\\angle B$?`, fig: rtFig(), a: [ans('∠B', '°', 90 - a)], hint: 'שתי הזוויות החדות משלימות ל־90°.', steps: [`$\\angle B=90°-${a}°=${90 - a}°$`], hb: 0 }; }
], [
  () => { const cm = ri(3, 15); return { q: `במשולש $ABC$, $\\angle C=90°$, ו־$CM$ התיכון ליתר. נתון: $CM=${cm}$. מה האורך של היתר $AB$?`, fig: rtFig({ med: 1 }), a: [ans('AB', '', 2 * cm)], hint: 'התיכון הוא חצי היתר, אז היתר פי 2.', steps: [`$AB=2\\cdot${cm}=${2 * cm}$`], hb: 1 }; },
  () => { const ac = ri(3, 15); return { q: `במשולש $ABC$, $\\angle C=90°$ ו־$\\angle A=60°$. נתון: $AC=${ac}$. מה האורך של היתר $AB$?`, a: [ans('AB', '', 2 * ac)], hint: 'קודם מוצאים את $\\angle B$. מול איזו זווית נמצא $AC$?', steps: ['$\\angle B=90°-60°=30°$', '$AC$ מול $\\angle B=30°$, ולכן $AC=\\frac{AB}{2}$.', `$AB=2\\cdot${ac}=${2 * ac}$`], hb: 2 }; },
  () => { const x = ri(2, 9), a = ri(1, 5), k = pick([3, 4]); const ab = 2 * (x + a), c = k * x - ab; if (c === 0) return Q.right[1][0](); return { q: `במשולש $ABC$, $\\angle C=90°$ ו־$CM$ התיכון ליתר. נתון: $CM=x+${a}$, $AB=${k}x${c > 0 ? '-' + c : '+' + (-c)}$. מצאו את $x$.`, fig: rtFig({ med: 1 }), a: [ans('x', '', x)], hint: 'מציבים ב־$AB=2\\cdot CM$.', steps: [`$${k}x${c > 0 ? '-' + c : '+' + (-c)}=2(x+${a})$`, `$${k - 2 === 1 ? '' : k - 2}x=${2 * a + c}\\Rightarrow x=${x}$`], hb: 1 }; }
], [
  Q.rtEx,
  () => { const o = Q.rtEx(); return Object.assign(o, { q: o.q.replace('מצאו את $CM$ ואת $\\angle MCB$.', 'השלימו את ההוכחה.'), pq: G.quiz(o.proof, pick([[0, 3], [0, 2, 3], [1, 3]])), a: [] }); },
  () => { const b = ri(20, 70); return { q: `במשולש $ABC$, $\\angle C=90°$, $CM$ התיכון ליתר, ו־$\\angle B=${b}°$. כמה מעלות $\\angle AMC$?`, fig: rtFig({ med: 1 }), a: [ans('∠AMC', '°', 2 * b)], hint: '$\\angle AMC$ היא זווית חיצונית למשולש $MCB$. או: $\\angle MCB=\\angle B$, ואז סכום זוויות.', steps: [`$CM=MB$ (תיכון ליתר), ולכן $\\angle MCB=\\angle B=${b}°$`, `$\\angle CMB=180°-2\\cdot${b}°=${180 - 2 * b}°$`, `$\\angle AMC=180°-${180 - 2 * b}°=${2 * b}°$`], hb: 1 }; }
]];
Q.right = Q.right.map(l => l.map(t => () => tidy(t())));
U.W.right = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div class="cartw" id="rtw"></div></div><div class="ctl">${U.slider('rt_b', 'הזווית B', 10, 80, 5, 30, '°')}<div class="fb ok" id="rtr"></div></div></div>`;
  const draw = () => { const b = +el.querySelector('#rt_b').value * Math.PI / 180, ab = 260, C = [40, 200], B = [40 + ab * Math.cos(b) * Math.cos(b), 200], A = [40, 200 - ab * Math.cos(b) * Math.sin(b)], P = { A, B, C, M: G.mid(A, B) }; const acL = Math.sin(b) * 20, cmL = 10; el.querySelector('#rtw').innerHTML = G.fig({ P, s: [['CA', 'ac', { c: Math.abs(b - Math.PI / 6) < .01 ? 'var(--acc)' : 'var(--ink)', w: 3 }], ['CB', 'bc'], ['AM', 'am'], ['MB', 'mb'], ['CM', 'cm', { c: 'var(--acc2)', w: 3 }]], right: ['ACB'], tick: [['AM', 1], ['MB', 1], ['CM', 1]], ang: [['ABC', 1, 'ang-b']], off: { M: [12, -10] } }); el.querySelector('#rtr').innerHTML = `<b>${U.tex(`AB=20,\\;CM=${cmL},\\;AC=${f(acL, 2)}`)}</b><div>התיכון ליתר תמיד ${cmL}, חצי מהיתר. ${Math.abs(b - Math.PI / 6) < .01 ? 'ועכשיו ∠B=30°: גם AC הוא חצי היתר!' : 'נסו ∠B=30° ותראו מה קורה ל־AC.'}</div>`; };
  el.querySelector('#rt_b').addEventListener('input', () => { el.querySelector('#rt_bo').textContent = el.querySelector('#rt_b').value + ' °'; draw(); });
  draw();
};

/* register */
['cong', 'quad', 'isos', 'right'].forEach(id => { Q.sample[id] = Q[id].map(l => l.map(t => { const o = t(); return o.q + ' ' + o.hint; })); });
G.addTopics('geo', ['cong', 'isos', 'right', 'quad']);
}
