/* מגמת עלייה — physics, grades 10–11 (5 units): work and energy, impulse and momentum, capacitors. g = 10 m/s².
   Answers stay in moderate numbers (J, kJ, μF, μC, mJ), since the answer box takes no scientific notation. */
{
const g = 10, f = U.f, sq = Math.sqrt;
const { ans, ri, pick, nz, choice, shuffleMC } = Q.H;
const { reg, curve, sl } = Q.K;
const DD = (() => { try { return D; } catch (e) { return {}; } })();
const MS = '\\,\\text{m/s}', M = '\\,\\text{m}', S = '\\,\\text{s}', N = '\\,\\text{N}', KG = '\\,\\text{kg}', J = '\\,\\text{J}', W = '\\,\\text{W}', NS = '\\,\\text{N}\\cdot\\text{s}', KGMS = '\\,\\text{kg}\\cdot\\text{m/s}';
const r = v => +(+v).toPrecision(4), F = v => f(r(v), 3);
const COS = { 0: 1, 37: .8, 53: .6, 60: .5, 90: 0, 180: -1 };
const bar = (items, max) => `<svg viewBox="0 0 320 ${30 + items.length * 34}" class="plot" role="img" aria-label="עמודות אנרגיה" style="direction:ltr">${items.map(([lab, v, c], i) => { const w = Math.max(0, 160 * v / (max || 1)); return `<text x="96" y="${34 + i * 34}" class="fl" text-anchor="end">${lab}</text><rect x="104" y="${18 + i * 34}" width="${w}" height="22" rx="5" fill="${c}"/><text x="${110 + w}" y="${34 + i * 34}" class="fl">${f(v, 1)}</text>`; }).join('')}</svg>`;

/* ================= 1. work and energy ================= */
C.T.wen = {
  title: 'עבודה ואנרגיה', color: '#b0703a', sum: 'עבודה $W=Fd\\cos\\theta$, אנרגיה קינטית ופוטנציאלית, משפט עבודה־אנרגיה, שימור אנרגיה מכנית, הפסדי חיכוך, הספק, ואנרגיה בקפיץ.',
  kw: ['עבודה', 'אנרגיה', 'אנרגיה קינטית', 'אנרגיה פוטנציאלית', 'שימור אנרגיה', 'משפט עבודה אנרגיה', 'הספק', 'קפיץ', 'חיכוך', 'אנרגיה מכנית', "ג'אול"],
  intro: 'עד עכשיו פתרנו בעזרת כוחות ותאוצות. <b>אנרגיה</b> היא דרך אחרת, ולפעמים הרבה יותר קצרה: לא צריך לדעת מה קרה בכל רגע, רק מה היה בהתחלה ומה בסוף. הרעיון: אנרגיה לא נעלמת, היא רק עוברת מצורה לצורה (תנועה, גובה, קפיץ, חום).',
  blocks: [
    { h: 'עבודה', lv: 'בסיסי', p: 'כוח שמזיז גוף לאורך דרך עושה <b>עבודה</b>: $W=F\\cdot d\\cdot\\cos\\theta$, כאשר $\\theta$ הזווית בין הכוח לתזוזה. כוח בכיוון התנועה: עבודה חיובית. נגד התנועה (חיכוך): שלילית. ניצב לתנועה (נורמל, כובד בתנועה אופקית): אפס. יחידה: ג׳אול, $\\text{J}=\\text{N}\\cdot\\text{m}$.' },
    { h: 'קינטית ופוטנציאלית', lv: 'בסיסי', p: '<b>אנרגיה קינטית</b> (של תנועה): $E_k=\\frac12mv^2$. מהירות כפולה → אנרגיה פי 4. <b>אנרגיה פוטנציאלית כובדית</b> (של גובה): $E_p=mgh$, מגובה שבוחרים כ־0.' },
    { h: 'משפט עבודה־אנרגיה ושימור', lv: 'כיתה י׳', p: 'העבודה של <b>כל</b> הכוחות שווה לשינוי באנרגיה הקינטית: $W_{\\text{total}}=\\Delta E_k$. אם רק כובד (וקפיץ) עושים עבודה, ה<b>אנרגיה המכנית נשמרת</b>: $E_k+E_p=\\text{const}$. כדור שנופל מ־$h$: $v=\\sqrt{2gh}$, בלי תלות במסה!' },
    { h: 'חיכוך, הספק וקפיץ', lv: 'רמת מבחן', p: 'עם חיכוך: $E_{\\text{start}}=E_{\\text{end}}+|W_f|$, והאנרגיה "החסרה" הפכה לחום. <b>הספק</b> הוא קצב העבודה: $P=\\frac Wt=Fv$, ביחידות ואט. קפיץ שמכווץ ב־$x$ אוגר $E=\\frac12kx^2$.' }
  ],
  formulas: [['W=Fd\\cos\\theta', 'עבודה'], ['E_k=\\frac12mv^2', 'אנרגיה קינטית'], ['E_p=mgh', 'אנרגיה פוטנציאלית'], ['W_{\\text{total}}=\\Delta E_k', 'משפט עבודה־אנרגיה'], ['P=\\frac Wt=Fv', 'הספק'], ['E=\\frac12kx^2', 'קפיץ']],
  table: { cap: 'עבודה של כוחות נפוצים', head: ['הכוח', 'העבודה'], rows: [['בכיוון התנועה', 'חיובית, $Fd$'], ['חיכוך', 'שלילית, $-fd$'], ['נורמל (על משטח)', 'אפס'], ['כובד, גוף יורד $h$', '$+mgh$'], ['כובד, גוף עולה $h$', '$-mgh$']] },
  widget: 'wen', exGen: 'wenEx', ex: { q: '', steps: [] },
  traps: ['שוכחים את $\\cos\\theta$ כשמושכים בזווית.', 'מעלים בריבוע את המסה במקום את המהירות.', 'משתמשים בשימור אנרגיה כשיש חיכוך, בלי להוריד את העבודה שלו.']
};
Q.wenEx = () => { const h = ri(2, 45), m = ri(1, 10), v = sq(2 * g * h); return { q: `כדור במסה $${m}${KG}$ מחליק ממנוחה מראש מגלשה חלקה בגובה $${h}${M}$. מה מהירותו בתחתית? ומה האנרגיה הקינטית שלו שם?`, a: [ans('v', 'm/s', r(v)), ans('Eₖ', 'J', m * g * h)], hint: 'שימור אנרגיה: mgh = ½mv². המסה מצטמצמת.', steps: [`$mgh=\\frac12mv^2\\Rightarrow v=\\sqrt{2gh}=\\sqrt{20\\cdot${h}}=${F(v)}${MS}$`, `$E_k=mgh=${m}\\cdot10\\cdot${h}=${m * g * h}${J}$`] }; };
reg('wen', [[
  () => { const Fv = ri(5, 200), d = ri(1, 40), th = pick([0, 0, 37, 53, 60]), Wk = Fv * d * COS[th]; return { q: `מושכים ארגז בכוח $${Fv}${N}$${th ? ` בזווית $${th}^\\circ$ מעל האופק` : ' בכיוון התנועה'}, לאורך $${d}${M}$. כמה עבודה עושה הכוח?`, a: [ans('W', 'J', r(Wk))], hint: 'W = F·d·cosθ.', steps: [`$W=${Fv}\\cdot${d}\\cdot\\cos${th}^\\circ=${F(Wk)}${J}$`] }; },
  () => { const m = ri(1, 20) / 2, v = ri(1, 30); return { q: `מה האנרגיה הקינטית של גוף במסה $${m}${KG}$ שנע במהירות $${v}${MS}$?`, a: [ans('Eₖ', 'J', r(m * v * v / 2))], hint: '½mv².', steps: [`$E_k=\\frac12\\cdot${m}\\cdot${v}^2=${F(m * v * v / 2)}${J}$`] }; },
  () => { const k = pick([0, 1, 2, 3]), Qs = ['מה העבודה של כוח הנורמל על גוף שנע על רצפה אופקית?', 'מה קורה לאנרגיה הקינטית אם המהירות מוכפלת?', 'מה הסימן של העבודה של כוח החיכוך?', 'כדור קל וכדור כבד נופלים מאותו גובה (בלי התנגדות). איזה מהם מגיע לקרקע מהר יותר?'], O = [['אפס', 'חיובית', 'שלילית', 'תלוי במהירות'], ['גדלה פי 4', 'גדלה פי 2', 'לא משתנה', 'גדלה פי 8'], ['שלילית', 'חיובית', 'אפס', 'תלוי בכיוון'], ['באותה מהירות', 'הכבד', 'הקל', 'תלוי בגובה']], E = ['הנורמל ניצב לתזוזה: $\\cos90^\\circ=0$.', '$\\frac12m(2v)^2=4\\cdot\\frac12mv^2$.', 'החיכוך נגד התנועה: $\\cos180^\\circ=-1$.', '$v=\\sqrt{2gh}$: אין בכלל $m$.']; return { q: Qs[k], mc: shuffleMC(O[k], 0), hint: 'W = Fd·cosθ, Eₖ = ½mv².', steps: [E[k]] }; },
  () => { const m = ri(1, 80), h = ri(1, 50); return { q: `ספר במסה $${m / 10}${KG}$ מורם לגובה $${h}${M}$. בכמה גדלה האנרגיה הפוטנציאלית שלו?`, a: [ans('ΔEₚ', 'J', r(m / 10 * g * h))], hint: 'mgh.', steps: [`$\\Delta E_p=${m / 10}\\cdot10\\cdot${h}=${F(m / 10 * g * h)}${J}$`] }; }
], [
  () => Q.wenEx(),
  () => { const m = ri(1, 20), v0 = ri(2, 20), mu = ri(1, 6) / 10, d = v0 * v0 / (2 * mu * g); return { q: `קופסה במסה $${m}${KG}$ מחליקה במהירות $${v0}${MS}$ ונעצרת בגלל חיכוך (מקדם $${mu}$). פתרו בעזרת עבודה ואנרגיה: מה מרחק העצירה? וכמה אנרגיה הפכה לחום?`, a: [ans('d', 'm', r(d)), ans('חום', 'J', r(m * v0 * v0 / 2))], hint: 'עבודת החיכוך = השינוי באנרגיה הקינטית: −μmg·d = 0 − ½mv₀².', steps: [`$\\mu mg\\,d=\\frac12mv_0^2\\Rightarrow d=\\frac{v_0^2}{2\\mu g}=${F(d)}${M}$`, `כל האנרגיה הקינטית הפכה לחום: $\\frac12\\cdot${m}\\cdot${v0}^2=${F(m * v0 * v0 / 2)}${J}$`] }; },
  () => { const m = ri(40, 120) * 10, h = ri(2, 30), t = ri(2, 30), P = m * g * h / t; return { q: `מנוף מרים משא במסה $${m}${KG}$ לגובה $${h}${M}$ במהירות קבועה, במשך $${t}${S}$. מה ההספק של המנוף?`, a: [ans('P', 'W', r(P))], hint: 'P = W/t, ו־W = mgh.', steps: [`$W=${m}\\cdot10\\cdot${h}=${m * g * h}${J}$`, `$P=\\frac{${m * g * h}}{${t}}=${F(P)}${W}$`] }; },
  () => { const h1 = ri(10, 40), h2 = ri(0, h1 - 2), v = sq(2 * g * (h1 - h2)); return { q: `רכבת הרים מתחילה ממנוחה בגובה $${h1}${M}$ (בלי חיכוך). מה מהירותה בנקודה בגובה $${h2}${M}$?`, a: [ans('v', 'm/s', r(v))], hint: 'רק הפרש הגבהים חשוב.', steps: [`$\\frac12v^2=g(h_1-h_2)\\Rightarrow v=\\sqrt{20\\cdot${h1 - h2}}=${F(v)}${MS}$`] }; }
], [
  () => { const k = 100 * ri(1, 20), x = ri(2, 20) / 100, m = ri(1, 10) / 10, v = sq(k * x * x / m); return { q: `קפיץ עם קבוע $${k}\\,\\text{N/m}$ מכווץ ב־$${x}${M}$, ומשגר גוש במסה $${m}${KG}$ על משטח חלק. באיזו מהירות הגוש עוזב את הקפיץ?`, a: [ans('v', 'm/s', r(v))], hint: '½kx² = ½mv².', steps: [`$E=\\frac12\\cdot${k}\\cdot${x}^2=${F(k * x * x / 2)}${J}$`, `$v=\\sqrt{\\frac{kx^2}m}=${F(v)}${MS}$`] }; },
  () => { const h = ri(5, 30), m = ri(1, 10), vEnd = ri(1, Math.floor(sq(2 * g * h)) - 1), loss = m * g * h - m * vEnd * vEnd / 2; return { q: `ילד במסה $${m * 5}${KG}$ מחליק ממנוחה ממגלשה בגובה $${h}${M}$, ומגיע לתחתית במהירות $${vEnd}${MS}$. כמה אנרגיה הלכה לחיכוך?`, a: [ans('הפסד', 'J', r(5 * loss))], hint: 'אנרגיה התחלתית פחות סופית.', steps: [`התחלה: $${m * 5}\\cdot10\\cdot${h}=${m * 5 * g * h}${J}$`, `סוף: $\\frac12\\cdot${m * 5}\\cdot${vEnd}^2=${F(m * 5 * vEnd * vEnd / 2)}${J}$`, `חיכוך: $${F(5 * loss)}${J}$`] }; },
  () => { const P = 100 * ri(5, 300), v = ri(5, 40), Fv = P / v; return { q: `מנוע של מכונית מפיק הספק $${P / 1000}\\,\\text{kW}$ כשהיא נוסעת במהירות קבועה $${v}${MS}$. מה גודל כוח ההתנגדות (האוויר והחיכוך) שפועל עליה?`, a: [ans('F', 'N', r(Fv))], hint: 'P = F·v, ובמהירות קבועה כוח המנוע שווה להתנגדות.', steps: [`$F=\\frac Pv=\\frac{${P}}{${v}}=${F(Fv)}${N}$`] }; },
  () => { const th = pick([30, 37, 53]), s = { 30: .5, 37: .6, 53: .8 }[th], L = ri(2, 20), mu = ri(0, 3) / 10, c = { 30: sq(3) / 2, 37: .8, 53: .6 }[th], v = sq(2 * g * L * (s - mu * c)); if (s - mu * c <= 0) return Q.wen[2][3](); return { q: `גוש מחליק ממנוחה לאורך $${L}${M}$ במורד מדרון בזווית $${th}^\\circ$, עם מקדם חיכוך $${mu}$. בעזרת אנרגיה: מה המהירות בסוף?`, a: [ans('v', 'm/s', r(v))], hint: 'גובה שירד: L·sinθ. עבודת החיכוך: μmg·cosθ·L.', steps: [`$mgL\\sin\\theta-\\mu mg\\cos\\theta\\,L=\\frac12mv^2$`, `$v=\\sqrt{2\\cdot10\\cdot${L}(${f(s, 3)}-${mu}\\cdot${f(c, 3)})}=${F(v)}${MS}$`] }; }
]]);
DD.wen = [
  () => ({ cap: 'עבודה בזווית', fig: `<div class="bigm sm">${U.tex('W=50\\cdot10\\cdot\\cos60^\\circ=250\\,\\text{J}')}</div>`, f: 'Fd\\cos\\theta', steps: ['רק הרכיב בכיוון התנועה עובד.', 'כוח ניצב: אפס.'] }),
  () => ({ cap: 'שתי צורות', fig: bar([['קינטית', 50, '#2f6fb3'], ['פוטנציאלית', 150, '#d9772b']], 200), f: 'E_k+E_p', steps: ['תנועה: $\\frac12mv^2$.', 'גובה: $mgh$.'] }),
  () => ({ cap: 'שימור', fig: `<div class="bigm sm">${U.tex('h=20:\\;v=\\sqrt{2\\cdot10\\cdot20}=20\\,\\text{m/s}')}</div>`, f: 'v=\\sqrt{2gh}', steps: ['פוטנציאלית הופכת לקינטית.', 'המסה לא משנה.'] }),
  () => ({ cap: 'הספק', fig: `<div class="bigm sm">${U.tex('P=\\frac{6000\\,\\text{J}}{20\\,\\text{s}}=300\\,\\text{W}')}</div>`, f: 'P=\\frac Wt', steps: ['כמה מהר עושים עבודה.', 'ואט = ג׳אול לשנייה.'] })
];
U.W.wen = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="wnw"></div><div id="wnb"></div></div><div class="ctl">${U.slider('wn_h', 'גובה ההתחלה', 2, 20, 1, 12, ' m')}${U.slider('wn_m', 'מסה', 1, 10, 1, 2, ' kg')}${U.slider('wn_mu', 'חיכוך (אחוז אנרגיה שהולך לחום למטר)', 0, 4, 1, 0, '%')}${U.slider('wn_x', 'מיקום על המסלול', 0, 100, 1, 0, '%')}<div class="fb ok" id="wnr"></div></div></div>`;
  const draw = () => { const H = +el.querySelector('#wn_h').value, m = +el.querySelector('#wn_m').value, mu = +el.querySelector('#wn_mu').value / 100, p = +el.querySelector('#wn_x').value / 100, track = x => H * (Math.cos(x * Math.PI * 1.5) + 1) / 2 * (1 - x * .4), E0 = m * g * H, x = p, h = track(x), len = p * 30, heat = Math.min(E0 - m * g * h, E0 * mu * len), Ek = Math.max(0, E0 - m * g * h - heat), stuck = E0 - m * g * h - E0 * mu * len < 0;
    el.querySelector('#wnw').innerHTML = U.cart({ id: 'wnc', w: 330, h: 170, x0: 0, x1: 1, y0: 0, y1: 21, bare: 1, segs: [{ p: curve(track, 0, 1), c: 'var(--ink)', w: 3 }], pts: [{ x, y: h + .6, c: '#d9772b' }] });
    el.querySelector('#wnb').innerHTML = bar([['קינטית', Ek, '#2f6fb3'], ['פוטנציאלית', m * g * h, '#d9772b'], ['חום', heat, '#c2532f']], E0);
    el.querySelector('#wnr').innerHTML = U.M(`<b>סך הכול: $${f(E0)}${J}$</b><span>${stuck ? 'עם החיכוך הזה הקרון לא מגיע לכאן!' : `מהירות: $${f(sq(2 * Ek / m), 2)}${MS}$. האנרגיה עוברת בין הצורות, והסכום לא משתנה.`}</span>`); };
  sl(el, ['wn_h', 'wn_m', 'wn_mu', 'wn_x'], draw); draw();
};

/* ================= 2. impulse and momentum ================= */
C.T.mom = {
  title: 'מתקף ותנע', color: '#9a5a2a', sum: 'תנע $p=mv$, מתקף $J=F\\Delta t=\\Delta p$, שימור תנע בהתנגשויות ובפיצוצים, והתנגשות פלסטית מול אלסטית.',
  kw: ['תנע', 'מתקף', 'שימור תנע', 'התנגשות', 'התנגשות פלסטית', 'התנגשות אלסטית', 'רתע', 'פיצוץ', 'כוח ממוצע', 'קו מתקף'],
  intro: '<b>תנע</b> הוא "כמות התנועה": $p=mv$. משאית איטית ותבור מהיר יכולים להיות עם אותו תנע. הכלל הגדול: כשאין כוח חיצוני, <b>התנע הכולל של מערכת נשמר</b>. זה עובד גם כשאין לנו מושג מה קרה בתוך ההתנגשות.',
  blocks: [
    { h: 'תנע', lv: 'בסיסי', p: '$p=mv$, ביחידות $\\text{kg}\\cdot\\text{m/s}$. תנע הוא <b>וקטור</b>: לכיוון ימין חיובי, לשמאל שלילי. כדור $0.5\\,\\text{kg}$ ב־$10\\,\\text{m/s}$ ימינה: $p=5$. אחורה: $p=-5$.' },
    { h: 'מתקף', lv: 'בסיסי', p: 'כוח שפועל לאורך זמן נותן <b>מתקף</b>: $J=F\\Delta t$, והוא שווה לשינוי בתנע: $J=\\Delta p$. לכן כרית אוויר מצילה: אותו שינוי בתנע, אבל בזמן ארוך יותר, ולכן כוח קטן יותר.' },
    { h: 'שימור תנע', lv: 'כיתה י״א', p: 'לפני = אחרי: $m_1v_1+m_2v_2=m_1v_1\'+m_2v_2\'$. התנגשות <b>פלסטית</b> (נדבקים): $m_1v_1+m_2v_2=(m_1+m_2)v\'$. <b>פיצוץ / רתע</b> ממנוחה: $0=m_1v_1\'+m_2v_2\'$, הם עפים לכיוונים הפוכים.' },
    { h: 'מה עם האנרגיה?', lv: 'רמת מבחן', p: 'התנע תמיד נשמר בהתנגשות, אבל האנרגיה הקינטית לא תמיד. בהתנגשות <b>אלסטית</b> גם היא נשמרת (כדורי ביליארד). בפלסטית חלק ממנה הופך לחום ולעיוות. שני גופים שווים במסה בהתנגשות אלסטית: <b>מחליפים מהירויות</b>.' }
  ],
  formulas: [['p=mv', 'תנע'], ['J=F\\Delta t=\\Delta p', 'מתקף'], ['\\Sigma p_{\\text{before}}=\\Sigma p_{\\text{after}}', 'שימור תנע'], ["v'=\\frac{m_1v_1+m_2v_2}{m_1+m_2}", 'התנגשות פלסטית']],
  table: { cap: 'סוגי התנגשויות', head: ['', 'תנע', 'אנרגיה קינטית'], rows: [['אלסטית', 'נשמר', 'נשמרת'], ['פלסטית (נדבקים)', 'נשמר', 'קטנה'], ['פיצוץ', 'נשמר (0)', 'גדלה']] },
  widget: 'mom', exGen: 'momEx', ex: { q: '', steps: [] },
  traps: ['שוכחים את הסימן של מהירות לכיוון ההפוך.', 'משמרים אנרגיה קינטית בהתנגשות פלסטית.', 'בשינוי תנע של כדור שחוזר: $\\Delta p=m(v+v)$, לא $0$.']
};
Q.momEx = () => { const m1 = ri(1, 10), m2 = ri(1, 10), v1 = ri(1, 12), v2 = ri(-8, 6), vf = (m1 * v1 + m2 * v2) / (m1 + m2), Ki = (m1 * v1 * v1 + m2 * v2 * v2) / 2, Kf = (m1 + m2) * vf * vf / 2; return { q: `עגלה במסה $${m1}${KG}$ נעה ב־$${v1}${MS}$ ימינה, ופוגעת בעגלה במסה $${m2}${KG}$ ש${v2 === 0 ? 'עומדת' : `נעה ב־$${Math.abs(v2)}${MS}$ ${v2 > 0 ? 'ימינה' : 'שמאלה'}`}. העגלות נדבקות. מה המהירות המשותפת (ימינה חיובי)? וכמה אנרגיה קינטית אבדה?`, a: [ans("v'", 'm/s', r(vf)), ans('אבדה', 'J', r(Ki - Kf))], hint: 'שימור תנע: m₁v₁ + m₂v₂ = (m₁ + m₂)v′. ואז משווים אנרגיות.', steps: [`$${m1}\\cdot${v1}+${m2}\\cdot(${v2})=${m1 + m2}v'\\Rightarrow v'=${F(vf)}${MS}$`, `$E_{\\text{before}}=${F(Ki)}${J}$, $\\;E_{\\text{after}}=${F(Kf)}${J}$`, `אבדו $${F(Ki - Kf)}${J}$ (לחום ולעיוות)`] }; };
reg('mom', [[
  () => { const m = ri(1, 40) / 2, v = nz(-20, 20); return { q: `מה התנע של גוף במסה $${m}${KG}$ שנע ב־$${Math.abs(v)}${MS}$ ${v > 0 ? 'ימינה' : 'שמאלה'}? (ימינה חיובי)`, a: [ans('p', 'kg·m/s', r(m * v))], hint: 'p = mv, עם סימן.', steps: [`$p=${m}\\cdot(${v})=${F(m * v)}${KGMS}$`] }; },
  () => { const Fv = ri(10, 500), t = ri(1, 50) / 100, m = ri(1, 10) / 10; return { q: `רגל בועטת בכדור (מסה $${m}${KG}$, נח) בכוח ממוצע $${Fv}${N}$ במשך $${t}${S}$. מה המתקף, ומה מהירות הכדור?`, a: [ans('J', 'N·s', r(Fv * t)), ans('v', 'm/s', r(Fv * t / m))], hint: 'J = FΔt = Δp = mv.', steps: [`$J=${Fv}\\cdot${t}=${F(Fv * t)}${NS}$`, `$v=\\frac Jm=${F(Fv * t / m)}${MS}$`] }; },
  () => { const k = pick([0, 1, 2]), Qs = ['למה כרית אוויר מקטינה את הפגיעה בנהג?', 'שני מחליקים עומדים על קרח ודוחפים זה את זה. מה התנע הכולל אחרי הדחיפה?', 'בהתנגשות שבה הגופים נדבקים:'], O = [['היא מאריכה את זמן העצירה, והכוח קטן', 'היא מקטינה את השינוי בתנע', 'היא מקטינה את המסה', 'היא מבטלת את המתקף'], ['אפס', 'שווה לתנע של הכבד', 'גדל', 'תלוי בכוח'], ['התנע נשמר והאנרגיה הקינטית קטנה', 'שניהם נשמרים', 'רק האנרגיה נשמרת', 'שניהם קטנים']], E = ['$F=\\frac{\\Delta p}{\\Delta t}$: אותו $\\Delta p$, יותר זמן, פחות כוח.', 'לפני: אפס. אין כוח חיצוני אופקי, אז אחרי: אפס. הם נעים לכיוונים הפוכים.', 'תנע נשמר תמיד (בלי כוח חיצוני). אנרגיה הופכת לחום.']; return { q: Qs[k], mc: shuffleMC(O[k], 0), hint: 'J = FΔt = Δp.', steps: [E[k]] }; }
], [
  () => Q.momEx(),
  () => { const m = ri(1, 10) / 10, v1 = ri(5, 30), v2 = ri(2, 25), t = ri(1, 20) / 100, dp = m * (v1 + v2); return { q: `כדור במסה $${m}${KG}$ פוגע בקיר במהירות $${v1}${MS}$ וחוזר אחורה במהירות $${v2}${MS}$. זמן המגע $${t}${S}$. מה גודל השינוי בתנע, ומה הכוח הממוצע של הקיר?`, a: [ans('|Δp|', 'kg·m/s', r(dp)), ans('F', 'N', r(dp / t))], hint: 'הכיוון התהפך: Δp = m(v₂ − (−v₁)) = m(v₁ + v₂).', steps: [`$|\\Delta p|=${m}(${v1}+${v2})=${F(dp)}${KGMS}$`, `$F=\\frac{${F(dp)}}{${t}}=${F(dp / t)}${N}$`] }; },
  () => { const mG = ri(2, 20), mB = ri(5, 100) / 1000, vB = 10 * ri(20, 90), vr = mB * vB / mG; return { q: `רובה במסה $${mG}${KG}$ יורה כדור במסה $${mB * 1000}\\,\\text{g}$ במהירות $${vB}${MS}$. מה מהירות הרתע של הרובה?`, a: [ans('v', 'm/s', r(vr))], hint: 'לפני: אפס. אחרי: m_bullet·v_bullet + m_gun·v_gun = 0.', steps: [`$0=${mB}\\cdot${vB}+${mG}v\\Rightarrow v=-${F(vr)}${MS}$`, `גודל: $${F(vr)}${MS}$, אחורה`] }; },
  () => { const m = ri(1, 10), v = ri(1, 12); return { q: `שני כדורים זהים (כל אחד $${m}${KG}$) מתנגשים התנגשות אלסטית חזיתית. הראשון נע ב־$${v}${MS}$ והשני נח. מה מהירות הכדור השני אחרי?`, a: [ans("v₂'", 'm/s', v)], hint: 'מסות שוות באלסטית: מחליפים מהירויות.', steps: [`שימור תנע ושימור אנרגיה יחד נותנים: הראשון נעצר, והשני ממשיך ב־$${v}${MS}$.`] }; }
], [
  () => { const mb = ri(5, 50) / 1000, M2 = ri(1, 5), v = 10 * ri(20, 60), V = mb * v / (mb + M2), h = V * V / 20; return { q: `קליע במסה $${mb * 1000}\\,\\text{g}$ ובמהירות $${v}${MS}$ נתקע בגוש עץ במסה $${M2}${KG}$ שתלוי בחוט (מטוטלת בליסטית). מה המהירות של הגוש מיד אחרי, ולאיזה גובה הוא יעלה?`, a: [ans('V', 'm/s', r(V)), ans('h', 'm', r(h))], hint: 'שני שלבים: התנגשות פלסטית (תנע), ואז עלייה (אנרגיה).', steps: [`$${mb}\\cdot${v}=(${mb}+${M2})V\\Rightarrow V=${F(V)}${MS}$`, `$\\frac12V^2=gh\\Rightarrow h=\\frac{V^2}{20}=${F(h)}${M}$`] }; },
  () => { const m = ri(2, 12), k = ri(1, m - 1), v = ri(2, 15), m1 = k, m2 = m - k, v2 = ri(1, 20), v1 = (m * v - m2 * v2) / m1; return { q: `גוף במסה $${m}${KG}$ נע ב־$${v}${MS}$ ימינה ומתפוצץ לשני חלקים. חלק של $${m2}${KG}$ ממשיך ימינה ב־$${v2}${MS}$. מה המהירות של החלק השני (${m1} ק"ג)? (ימינה חיובי)`, a: [ans('v', 'm/s', r(v1))], hint: 'התנע לפני הפיצוץ = סכום התנעים אחריו.', steps: [`$${m}\\cdot${v}=${m2}\\cdot${v2}+${m1}v\\Rightarrow v=${F(v1)}${MS}$`] }; },
  () => { const m = ri(1, 10) / 10, Fmax = 10 * ri(5, 100), T = ri(2, 20) / 100, Jv = Fmax * T / 2; return { q: `גרף הכוח־זמן על כדור (נח, מסה $${m}${KG}$) הוא משולש: הכוח עולה מ־0 ל־$${Fmax}${N}$ וחוזר ל־0, במשך $${T}${S}$. מה המתקף, ומה מהירות הכדור בסוף?`, a: [ans('J', 'N·s', r(Jv)), ans('v', 'm/s', r(Jv / m))], hint: 'המתקף הוא השטח מתחת לגרף F(t).', steps: [`שטח משולש: $J=\\frac12\\cdot${Fmax}\\cdot${T}=${F(Jv)}${NS}$`, `$v=\\frac{${F(Jv)}}{${m}}=${F(Jv / m)}${MS}$`] }; }
]]);
DD.mom = [
  () => ({ cap: 'וקטור', fig: `<div class="bigm sm">${U.tex('p=0.5\\cdot10=5,\\quad p=0.5\\cdot(-10)=-5')}</div>`, f: 'p=mv', steps: ['ימינה חיובי.', 'שמאלה שלילי.'] }),
  () => ({ cap: 'כרית אוויר', fig: `<div class="bigm sm">${U.tex('F=\\frac{\\Delta p}{\\Delta t}=\\frac{1500}{0.01}\\;\\text{vs}\\;\\frac{1500}{0.2}')}</div>`, f: 'J=\\Delta p', steps: ['אותו שינוי בתנע.', 'זמן ארוך: כוח קטן פי 20.'] }),
  () => ({ cap: 'נדבקים', fig: `<div class="bigm sm">${U.tex("2\\cdot6+1\\cdot0=3v'\\Rightarrow v'=4")}</div>`, f: 'm_1v_1=(m_1+m_2)v\'', steps: ['תנע לפני = אחרי.', 'מהירות משותפת.'] }),
  () => ({ cap: 'האנרגיה', fig: bar([['לפני', 36, '#2f6fb3'], ['אחרי', 24, '#d9772b']], 36), f: 'E_k', steps: ['פלסטית: נאבדה אנרגיה.', 'אלסטית: נשמרת.'] })
];
U.W.mom = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="mmw"></div></div><div class="ctl">${U.slider('mm_1', 'מסה 1', 1, 6, 1, 2, ' kg')}${U.slider('mm_v', 'מהירות 1', 1, 8, 1, 6, ' m/s')}${U.slider('mm_2', 'מסה 2 (נחה)', 1, 6, 1, 1, ' kg')}<div class="row seg2" id="mm_t"><button type="button" class="btn soft sm" data-t="p" aria-pressed="true">נדבקים</button><button type="button" class="btn soft sm" data-t="e" aria-pressed="false">אלסטית</button></div><button class="btn" id="mm_go">התנגשות!</button><div class="fb ok" id="mmr"></div></div></div>`;
  let type = 'p', t0 = 0, run = false;
  el.querySelectorAll('#mm_t button').forEach(b => b.onclick = () => { type = b.dataset.t; el.querySelectorAll('#mm_t button').forEach(x => x.setAttribute('aria-pressed', x === b)); run = false; paint(0); });
  const res = () => { const m1 = +el.querySelector('#mm_1').value, v = +el.querySelector('#mm_v').value, m2 = +el.querySelector('#mm_2').value; if (type === 'p') { const w = m1 * v / (m1 + m2); return { m1, m2, v, a1: w, a2: w }; } return { m1, m2, v, a1: (m1 - m2) / (m1 + m2) * v, a2: 2 * m1 / (m1 + m2) * v }; };
  const paint = t => { const { m1, m2, v, a1, a2 } = res(), tc = 1.2, x1 = t < tc ? 20 + v * 22 * t : 20 + v * 22 * tc + a1 * 22 * (t - tc), x2s = 20 + v * 22 * tc + 20 + m1 * 3 + m2 * 3, x2 = t < tc ? x2s : x2s + a2 * 22 * (t - tc), w1 = 20 + m1 * 6, w2 = 20 + m2 * 6;
    el.querySelector('#mmw').innerHTML = `<svg viewBox="0 0 340 110" class="plot" role="img" aria-label="שתי עגלות" style="direction:ltr"><line x1="0" y1="80" x2="340" y2="80" stroke="var(--mute)" stroke-width="3"/><rect x="${Math.min(300, x1 - w1)}" y="${80 - 20 - m1 * 3}" width="${w1}" height="${20 + m1 * 3}" rx="5" fill="#2f6fb3"/><rect x="${Math.min(330, x2)}" y="${80 - 20 - m2 * 3}" width="${w2}" height="${20 + m2 * 3}" rx="5" fill="#d9772b"/></svg>`;
    const pb = m1 * v, Kb = m1 * v * v / 2, Ka = (m1 * a1 * a1 + m2 * a2 * a2) / 2;
    el.querySelector('#mmr').innerHTML = U.M(`<b>תנע: לפני $${f(pb)}$, אחרי $${f(m1 * a1 + m2 * a2, 2)}$</b><span>אנרגיה: לפני $${f(Kb)}${J}$, אחרי $${f(Ka, 2)}${J}$. ${type === 'p' ? 'נדבקים: אבדה אנרגיה.' : 'אלסטית: גם האנרגיה נשמרת.'}</span>`); };
  const loop = ts => { if (!run || !el.isConnected) return; if (!t0) t0 = ts; const t = (ts - t0) / 1000; paint(t); if (t < 4) requestAnimationFrame(loop); else run = false; };
  el.querySelector('#mm_go').onclick = () => { run = true; t0 = 0; requestAnimationFrame(loop); };
  sl(el, ['mm_1', 'mm_v', 'mm_2'], () => { run = false; paint(0); }); paint(0);
};

/* ================= 3. capacitors ================= */
C.T.cap = {
  title: 'קבלים', color: '#b0801a', sum: 'קיבול $C=\\frac QV$, קבל לוחות $C\\propto\\frac Ad$, חיבור בטור ובמקביל, ואנרגיה $U=\\frac12CV^2$.',
  kw: ['קבל', 'קבלים', 'קיבול', 'פאראד', 'מטען', 'קבל לוחות', 'קבלים בטור', 'קבלים במקביל', 'אנרגיה בקבל', 'דיאלקטרי'],
  intro: '<b>קבל</b> הוא שני לוחות מוליכים קרובים, עם בידוד ביניהם. מחברים אותו לסוללה, ומטען $+Q$ מצטבר על לוח אחד ו־$-Q$ על השני. קבל <b>אוגר מטען ואנרגיה</b>, ומשחרר אותם מהר: ככה עובד הפלאש של מצלמה. הגודל החשוב הוא ה<b>קיבול</b>: כמה מטען נכנס לכל וולט.',
  blocks: [
    { h: 'קיבול', lv: 'בסיסי', p: '$C=\\frac QV$, ביחידות פאראד ($\\text{F}$). פאראד זה המון, ולכן משתמשים במיקרופאראד ($\\mu\\text{F}=10^{-6}\\,\\text{F}$). קבל של $10\\,\\mu\\text{F}$ על $12\\,\\text{V}$: $Q=120\\,\\mu\\text{C}$.' },
    { h: 'קבל לוחות', lv: 'כיתה י״א', p: '$C=\\varepsilon\\frac Ad$: שטח לוחות גדול → קיבול גדול. מרחק גדול → קיבול קטן. חומר מבודד (דיאלקטרי) בין הלוחות מגדיל את הקיבול פי $\\kappa$. מרחיקים את הלוחות פי 2? הקיבול חצי.' },
    { h: 'בטור ובמקביל', lv: 'כיתה י״א', p: 'הפוך מנגדים! <b>במקביל</b>: מחברים, $C=C_1+C_2$ (אותו מתח על כולם). <b>בטור</b>: $\\frac1C=\\frac1{C_1}+\\frac1{C_2}$ (אותו מטען על כולם), והשקול קטן מהקטן.' },
    { h: 'אנרגיה', lv: 'רמת מבחן', p: '$U=\\frac12CV^2=\\frac12QV=\\frac{Q^2}{2C}$. קבל מחובר לסוללה: $V$ קבוע. קבל מנותק: $Q$ קבוע. זו ההבחנה הכי חשובה בשאלות "מה קורה כשמרחיקים את הלוחות".' }
  ],
  formulas: [['C=\\frac QV', 'קיבול'], ['C=\\varepsilon\\frac Ad', 'קבל לוחות'], ['C=C_1+C_2', 'במקביל'], ['\\frac1C=\\frac1{C_1}+\\frac1{C_2}', 'בטור'], ['U=\\frac12CV^2', 'אנרגיה']],
  table: { cap: 'מרחיקים את הלוחות פי 2', head: ['', 'מחובר לסוללה', 'מנותק'], rows: [['קבוע', '$V$', '$Q$'], ['$C$', 'חצי', 'חצי'], ['$Q$', 'חצי', 'לא משתנה'], ['$V$', 'לא משתנה', 'פי 2'], ['$U$', 'חצי', 'פי 2']] },
  widget: 'cap', exGen: 'capEx', ex: { q: '', steps: [] },
  traps: ['מחברים קבלים בטור כמו נגדים בטור. זה הפוך!', 'שוכחים להבדיל בין "מחובר לסוללה" ל"מנותק".', 'מערבבים מיקרופאראד ופאראד.']
};
Q.capEx = () => { const c1 = ri(1, 20), c2 = ri(1, 20), V = ri(2, 24), ser = pick([1, 0]), Ce = ser ? c1 * c2 / (c1 + c2) : c1 + c2, Qt = Ce * V; return { q: `שני קבלים, $${c1}\\,\\mu\\text{F}$ ו־$${c2}\\,\\mu\\text{F}$, מחוברים ${ser ? 'בטור' : 'במקביל'} למקור של $${V}\\,\\text{V}$. מה הקיבול השקול, ומה המטען שהמקור העביר (ב־μC)?`, a: [ans('C', 'μF', r(Ce)), ans('Q', 'μC', r(Qt))], hint: ser ? 'בטור: 1/C = 1/C₁ + 1/C₂.' : 'במקביל: C = C₁ + C₂.', steps: [ser ? `$C=\\frac{${c1}\\cdot${c2}}{${c1}+${c2}}=${F(Ce)}\\,\\mu\\text{F}$` : `$C=${c1}+${c2}=${Ce}\\,\\mu\\text{F}$`, `$Q=CV=${F(Ce)}\\cdot${V}=${F(Qt)}\\,\\mu\\text{C}$`] }; };
reg('cap', [[
  () => { const C0 = ri(1, 100), V = ri(1, 50); return { q: `קבל של $${C0}\\,\\mu\\text{F}$ מחובר לסוללה של $${V}\\,\\text{V}$. מה המטען עליו (ב־μC)?`, a: [ans('Q', 'μC', C0 * V)], hint: 'Q = CV.', steps: [`$Q=${C0}\\cdot${V}=${C0 * V}\\,\\mu\\text{C}$`] }; },
  () => { const Qv = ri(10, 600), V = ri(2, 30); return { q: `על קבל יש מטען $${Qv}\\,\\mu\\text{C}$ כשהמתח עליו $${V}\\,\\text{V}$. מה הקיבול (ב־μF)?`, a: [ans('C', 'μF', r(Qv / V))], hint: 'C = Q/V.', steps: [`$C=\\frac{${Qv}}{${V}}=${F(Qv / V)}\\,\\mu\\text{F}$`] }; },
  () => { const k = pick([2, 3, 4, 5]), t = pick(['d', 'A']); return { q: `ב${t === 'd' ? 'מרחק בין הלוחות' : 'שטח הלוחות'} של קבל לוחות גדל פי $${k}$ (השאר לא משתנה). פי כמה משתנה הקיבול?`, a: [ans('פי', '', r(t === 'd' ? 1 / k : k))], hint: 'C = εA/d.', steps: [t === 'd' ? `$C\\propto\\frac1d$: פי $\\frac1{${k}}=${F(1 / k)}$` : `$C\\propto A$: פי $${k}$`] }; }
], [
  () => Q.capEx(),
  () => { const C0 = ri(1, 100), V = ri(2, 30), U0 = C0 * V * V / 2 / 1000; return { q: `קבל של $${C0}\\,\\mu\\text{F}$ טעון למתח $${V}\\,\\text{V}$. כמה אנרגיה אגורה בו (ב־mJ)?`, a: [ans('U', 'mJ', r(U0))], hint: 'U = ½CV². μF × V² נותן μJ.', steps: [`$U=\\frac12\\cdot${C0}\\cdot${V}^2=${C0 * V * V / 2}\\,\\mu\\text{J}=${F(U0)}\\,\\text{mJ}$`] }; },
  () => { const c1 = ri(1, 12), c2 = ri(1, 12), V = ri(2, 24), q = c1 * c2 / (c1 + c2) * V, V1 = q / c1; return { q: `קבלים של $${c1}$ ו־$${c2}\\,\\mu\\text{F}$ בטור, על $${V}\\,\\text{V}$. מה המתח על הקבל של $${c1}\\,\\mu\\text{F}$?`, a: [ans('V₁', 'V', r(V1))], hint: 'בטור: אותו מטען על שניהם. V₁ = Q/C₁.', steps: [`$Q=\\frac{${c1}\\cdot${c2}}{${c1 + c2}}\\cdot${V}=${F(q)}\\,\\mu\\text{C}$`, `$V_1=\\frac{${F(q)}}{${c1}}=${F(V1)}\\,\\text{V}$ (לקבל הקטן יותר מתח גדול יותר)`] }; }
], [
  () => { const C0 = ri(2, 40), V = ri(4, 30), k = pick([2, 3]), con = pick([1, 0]); const Ui = C0 * V * V / 2, Uf = con ? Ui / k : Ui * k; return { q: `קבל לוחות של $${C0}\\,\\mu\\text{F}$ נטען ל־$${V}\\,\\text{V}$. ${con ? 'הוא נשאר מחובר לסוללה' : 'מנתקים אותו מהסוללה'}, ומרחיקים את הלוחות פי $${k}$. מה המתח עליו עכשיו, ומה האנרגיה (ב־μJ)?`, a: [ans('V', 'V', con ? V : V * k), ans('U', 'μJ', r(Uf))], hint: con ? 'מחובר: V קבוע. C קטן פי ' + k + '.' : 'מנותק: Q קבוע. C קטן, אז V = Q/C גדל.', steps: [`$C'=\\frac{${C0}}{${k}}$`, con ? `$V=${V}$ (הסוללה), $\\;U=\\frac12C'V^2=${F(Uf)}\\,\\mu\\text{J}$` : `$Q=${C0 * V}\\,\\mu\\text{C}$ נשאר, $\\;V'=\\frac Q{C'}=${V * k}$, $\\;U=\\frac12QV'=${F(Uf)}\\,\\mu\\text{J}$ (גדלה: עשינו עבודה בהרחקה)`] }; },
  () => { const c1 = ri(1, 10), c2 = ri(1, 10), c3 = ri(1, 10), V = ri(2, 24), cp = c2 + c3, Ce = c1 * cp / (c1 + cp), Qt = Ce * V; return { q: `קבל $C_1=${c1}\\,\\mu\\text{F}$ מחובר בטור לזוג קבלים במקביל: $C_2=${c2}$ ו־$C_3=${c3}\\,\\mu\\text{F}$. הכול על $${V}\\,\\text{V}$. מה הקיבול השקול, ומה המטען על $C_1$?`, a: [ans('C', 'μF', r(Ce)), ans('Q₁', 'μC', r(Qt))], hint: 'קודם המקביל (חיבור), אחר כך בטור עם C₁.', steps: [`מקביל: $${c2}+${c3}=${cp}$`, `בטור: $C=\\frac{${c1}\\cdot${cp}}{${c1}+${cp}}=${F(Ce)}\\,\\mu\\text{F}$`, `$Q_1=Q=${F(Ce)}\\cdot${V}=${F(Qt)}\\,\\mu\\text{C}$`] }; },
  () => { const c1 = ri(1, 20), V1 = ri(2, 30), c2 = ri(1, 20), Vf = c1 * V1 / (c1 + c2), lost = c1 * V1 * V1 / 2 - (c1 + c2) * Vf * Vf / 2; return { q: `קבל של $${c1}\\,\\mu\\text{F}$ טעון ל־$${V1}\\,\\text{V}$, ומחברים אותו במקביל לקבל ריק של $${c2}\\,\\mu\\text{F}$. מה המתח המשותף? וכמה אנרגיה (μJ) אבדה בחיבור?`, a: [ans('V', 'V', r(Vf)), ans('אבדה', 'μJ', r(lost))], hint: 'המטען נשמר ומתחלק. V = Q/(C₁ + C₂).', steps: [`$Q=${c1 * V1}\\,\\mu\\text{C}$, $\\;V=\\frac{${c1 * V1}}{${c1 + c2}}=${F(Vf)}\\,\\text{V}$`, `לפני: $${F(c1 * V1 * V1 / 2)}$, אחרי: $${F((c1 + c2) * Vf * Vf / 2)}$, אבדו $${F(lost)}\\,\\mu\\text{J}$`] }; }
]]);
DD.cap = [
  () => ({ cap: 'קיבול', fig: `<div class="bigm sm">${U.tex('Q=CV=10\\,\\mu\\text{F}\\cdot12\\,\\text{V}=120\\,\\mu\\text{C}')}</div>`, f: 'C=\\frac QV', steps: ['כמה מטען לכל וולט.', 'מיקרו: $10^{-6}$.'] }),
  () => ({ cap: 'לוחות', fig: `<div class="bigm sm">${U.tex('d\\times2\\Rightarrow C\\times\\frac12')}</div>`, f: 'C=\\varepsilon\\frac Ad', steps: ['שטח גדול: יותר.', 'מרחק גדול: פחות.'] }),
  () => ({ cap: 'הפוך מנגדים', fig: `<div class="bigm sm">${U.tex('\\parallel:\\;3+6=9,\\quad\\text{series}:\\;\\frac{3\\cdot6}{3+6}=2')}</div>`, f: 'C_\\parallel=C_1+C_2', steps: ['במקביל: מחברים.', 'בטור: כמו נגדים במקביל.'] }),
  () => ({ cap: 'אנרגיה', fig: `<div class="bigm sm">${U.tex('U=\\frac12\\cdot100\\,\\mu\\text{F}\\cdot(10\\,\\text{V})^2=5\\,\\text{mJ}')}</div>`, f: 'U=\\frac12CV^2', steps: ['מחובר: $V$ קבוע.', 'מנותק: $Q$ קבוע.'] })
];
U.W.cap = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="cpw"></div></div><div class="ctl">${U.slider('cp_d', 'מרחק בין הלוחות', 1, 4, .5, 2, ' mm')}${U.slider('cp_V', 'מתח הסוללה', 2, 12, 1, 6, ' V')}<div class="row seg2" id="cp_t"><button type="button" class="btn soft sm" data-t="on" aria-pressed="true">מחובר לסוללה</button><button type="button" class="btn soft sm" data-t="off" aria-pressed="false">מנותק</button></div><div class="fb ok" id="cpr"></div></div></div>`;
  let on = true, Qoff = null;
  el.querySelectorAll('#cp_t button').forEach(b => b.onclick = () => { on = b.dataset.t === 'on'; el.querySelectorAll('#cp_t button').forEach(x => x.setAttribute('aria-pressed', x === b)); const d = +el.querySelector('#cp_d').value, V = +el.querySelector('#cp_V').value; Qoff = (20 / d) * V; draw(); });
  const draw = () => { const d = +el.querySelector('#cp_d').value, V0 = +el.querySelector('#cp_V').value, C0 = 20 / d; if (on || Qoff == null) Qoff = C0 * V0; const Q0 = on ? C0 * V0 : Qoff, V = Q0 / C0, U0 = Q0 * V / 2, gap = d * 22, n = Math.min(14, Math.round(Q0 / 8));
    el.querySelector('#cpw').innerHTML = `<svg viewBox="0 0 340 170" class="plot" role="img" aria-label="קבל לוחות" style="direction:ltr"><rect x="${170 - gap / 2 - 10}" y="20" width="10" height="130" fill="#c2532f"/><rect x="${170 + gap / 2}" y="20" width="10" height="130" fill="#2f6fb3"/>${[...Array(n).keys()].map(i => `<text x="${170 - gap / 2 - 22}" y="${32 + i * 9}" class="fl" fill="#c2532f">+</text><text x="${170 + gap / 2 + 14}" y="${32 + i * 9}" class="fl" fill="#2f6fb3">−</text>`).join('')}${[...Array(5).keys()].map(i => `<line x1="${170 - gap / 2}" y1="${35 + i * 25}" x2="${170 + gap / 2}" y2="${35 + i * 25}" stroke="var(--mute)" stroke-width="1.2" stroke-dasharray="3 3"/>`).join('')}${on ? `<text x="170" y="166" text-anchor="middle" class="fl">${V0} V</text>` : ''}</svg>`;
    el.querySelector('#cpr').innerHTML = U.M(`<b>$C=${f(C0, 2)}\\,\\mu\\text{F}$, $\\;Q=${f(Q0, 1)}\\,\\mu\\text{C}$, $\\;V=${f(V, 2)}\\,\\text{V}$</b><span>אנרגיה $${f(U0, 1)}\\,\\mu\\text{J}$. ${on ? 'מחובר: המתח קבוע, והמטען משתנה עם המרחק.' : 'מנותק: המטען תקוע, אז כשמרחיקים, המתח עולה.'}</span>`); };
  sl(el, ['cp_d', 'cp_V'], draw); draw();
};

/* register */
{ const ph = C.subjects.find(s => s.id === 'physics'), push = (uid, ids) => { const u = ph.units.find(x => x.id === uid); u.topics = (u.topics || []).concat(ids); ids.forEach(id => { const t = C.T[id]; C.index.push({ id, href: '#t-' + id, title: t.title, sub: ph.title + ' · ' + u.title, kw: t.kw.join(' ') + ' ' + t.sum, color: t.color }); }); };
  push('mech', ['wen', 'mom']); push('elec', ['cap']);
  const m2 = ph.units.find(x => x.id === 'mech2'); if (m2 && m2.soon) m2.soon = m2.soon.filter(n => n !== 'עבודה ואנרגיה' && n !== 'מתקף ותנע');
  const el2 = ph.units.find(x => x.id === 'elec'); if (el2 && el2.soon) el2.soon = el2.soon.filter(n => n !== 'קבלים'); }
}
/* ================= 4. simple harmonic motion (part of the mechanics exam) ================= */
{
const f = U.f, sq = Math.sqrt, PI = Math.PI;
const { ans, ri, pick, shuffleMC } = Q.H;
const { reg, curve, sl } = Q.K;
const DD = (() => { try { return D; } catch (e) { return {}; } })();
const MS = '\\,\\text{m/s}', M = '\\,\\text{m}', S = '\\,\\text{s}', N = '\\,\\text{N}', KG = '\\,\\text{kg}', J = '\\,\\text{J}', A2 = '\\,\\text{m/s}^2';
const r = v => +(+v).toPrecision(4), F = v => f(r(v), 3);
C.T.shm = {
  title: 'תנודות הרמוניות', color: '#3a7ea8', sum: 'מסה על קפיץ ומטוטלת: זמן מחזור $T=2\\pi\\sqrt{\\frac mk}$, משרעת, מהירות ותאוצה מקסימליות, ואנרגיה בתנודה.',
  kw: ['תנודות', 'תנועה הרמונית', 'תנועה הרמונית פשוטה', 'קפיץ', 'מטוטלת', 'זמן מחזור', 'משרעת', 'תדירות זוויתית', 'הוק'],
  intro: 'גוף שנמשך חזרה לנקודת שיווי המשקל בכוח שפרופורציוני למרחק ממנה ($F=-kx$) מתנודד הלוך ושוב בתנועה <b>הרמונית</b>. ההפתעה: זמן המחזור <b>לא תלוי במשרעת</b>. תנודה קטנה וגדולה לוקחות אותו זמן.',
  blocks: [
    { h: 'קפיץ', lv: 'בסיסי', p: 'חוק הוק: $F=-kx$, הכוח תמיד מחזיר למרכז. מסה $m$ על קפיץ: $T=2\\pi\\sqrt{\\frac mk}$. מסה פי 4 → זמן מחזור פי 2. קפיץ קשיח (k גדול) → תנודות מהירות.' },
    { h: 'מטוטלת', lv: 'בסיסי', p: 'למטוטלת פשוטה (זוויות קטנות): $T=2\\pi\\sqrt{\\frac Lg}$. לא תלוי במסה! מטוטלת באורך $1\\,\\text{m}$: כ־$2\\,\\text{s}$. על הירח ($g$ קטן) היא איטית יותר.' },
    { h: 'מקום, מהירות ותאוצה', lv: 'כיתה י״א', p: '$x(t)=A\\cos(\\omega t)$, עם $\\omega=\\frac{2\\pi}T$. המהירות הכי גדולה <b>במרכז</b>: $v_{\\max}=A\\omega$. התאוצה הכי גדולה <b>בקצוות</b>: $a_{\\max}=A\\omega^2$. בקצה המהירות אפס.' },
    { h: 'אנרגיה', lv: 'רמת מבחן', p: 'בקפיץ: $E=\\frac12kA^2$, קבועה. בקצה הכול פוטנציאלית, במרכז הכול קינטית: $\\frac12kA^2=\\frac12mv_{\\max}^2$. בכל מקום: $\\frac12kx^2+\\frac12mv^2=\\frac12kA^2$.' }
  ],
  formulas: [['T=2\\pi\\sqrt{\\frac mk}', 'קפיץ'], ['T=2\\pi\\sqrt{\\frac Lg}', 'מטוטלת'], ['\\omega=\\frac{2\\pi}T', 'תדירות זוויתית'], ['v_{\\max}=A\\omega', 'מהירות מקסימלית'], ['a_{\\max}=A\\omega^2', 'תאוצה מקסימלית'], ['E=\\frac12kA^2', 'אנרגיה']],
  table: { cap: 'איפה מה', head: ['', 'במרכז', 'בקצה'], rows: [['מהירות', 'מקסימלית', 'אפס'], ['תאוצה', 'אפס', 'מקסימלית'], ['כוח', 'אפס', 'מקסימלי'], ['אנרגיה קינטית', 'מקסימלית', 'אפס']] },
  widget: 'shm', exGen: 'shmEx', ex: { q: '', steps: [] },
  traps: ['חושבים שמשרעת גדולה יותר → זמן מחזור ארוך יותר. לא!', 'במטוטלת מכניסים את המסה לנוסחה. היא לא שם.', 'מתבלבלים: במרכז המהירות מקסימלית והתאוצה אפס.']
};
Q.shmEx = () => { const m = ri(1, 40) / 10, k = 10 * ri(1, 80), Aa = ri(1, 30) / 100, w = sq(k / m), T = 2 * PI / w; return { q: `מסה של $${m}${KG}$ על קפיץ עם $k=${k}\\,\\text{N/m}$ מתנודדת במשרעת $${Aa}${M}$. מה זמן המחזור, ומה המהירות המקסימלית?`, a: [ans('T', 's', r(T)), ans('v_max', 'm/s', r(Aa * w))], hint: 'T = 2π√(m/k), v_max = Aω, ω = √(k/m).', steps: [`$\\omega=\\sqrt{\\frac{${k}}{${m}}}=${F(w)}\\,\\text{rad/s}$`, `$T=\\frac{2\\pi}{\\omega}=${F(T)}${S}$`, `$v_{\\max}=${Aa}\\cdot${F(w)}=${F(Aa * w)}${MS}$`] }; };
reg('shm', [[
  () => { const L = ri(1, 40) / 10, T = 2 * PI * sq(L / 10); return { q: `מה זמן המחזור של מטוטלת פשוטה באורך $${L}${M}$ ($g=10$)?`, a: [ans('T', 's', r(T))], hint: 'T = 2π√(L/g).', steps: [`$T=2\\pi\\sqrt{\\frac{${L}}{10}}=${F(T)}${S}$`] }; },
  () => { const k = 10 * ri(1, 100), x = ri(1, 40) / 100; return { q: `קפיץ עם קבוע $${k}\\,\\text{N/m}$ נמתח ב־$${x}${M}$. מה גודל הכוח שהוא מפעיל?`, a: [ans('F', 'N', r(k * x))], hint: 'חוק הוק: F = kx.', steps: [`$F=${k}\\cdot${x}=${F(k * x)}${N}$`] }; },
  () => { const t = pick([0, 1, 2]), k = pick([2, 4, 9, 16]), Qs = [`המסה על קפיץ גדלה פי $${k}$. פי כמה משתנה זמן המחזור?`, `האורך של מטוטלת גדל פי $${k}$. פי כמה משתנה זמן המחזור?`, `המשרעת של תנודת קפיץ גדלה פי $${k}$. פי כמה משתנה זמן המחזור?`]; return { q: Qs[t], a: [ans('פי', '', t === 2 ? 1 : r(sq(k)))], hint: t === 2 ? 'זמן המחזור לא תלוי במשרעת!' : 'שורש.', steps: [t === 2 ? 'לא משתנה: $T=2\\pi\\sqrt{m/k}$ בלי $A$.' : `פי $\\sqrt{${k}}=${F(sq(k))}$`] }; }
], [
  () => Q.shmEx(),
  () => { const Aa = ri(2, 30) / 100, T = ri(2, 40) / 10, w = 2 * PI / T; return { q: `גוף בתנועה הרמונית עם משרעת $${Aa}${M}$ וזמן מחזור $${T}${S}$. מה התאוצה המקסימלית שלו?`, a: [ans('a_max', 'm/s²', r(Aa * w * w))], hint: 'a_max = Aω², ω = 2π/T.', steps: [`$\\omega=\\frac{2\\pi}{${T}}=${F(w)}$`, `$a_{\\max}=${Aa}\\cdot${F(w)}^2=${F(Aa * w * w)}${A2}$`] }; },
  () => { const T = ri(2, 30) / 10, Lm = 10 * (T / (2 * PI)) ** 2; return { q: `איזה אורך צריכה להיות מטוטלת כדי שזמן המחזור שלה יהיה $${T}${S}$?`, a: [ans('L', 'm', r(Lm))], hint: 'L = g(T/2π)².', steps: [`$L=10\\left(\\frac{${T}}{2\\pi}\\right)^2=${F(Lm)}${M}$`] }; }
], [
  () => { const k = 10 * ri(2, 80), Aa = ri(2, 30) / 100, m = ri(1, 20) / 10, E = k * Aa * Aa / 2, x = r(Aa * ri(1, 9) / 10), v = sq(k * (Aa * Aa - x * x) / m); return { q: `מסה של $${m}${KG}$ על קפיץ ($k=${k}\\,\\text{N/m}$) מתנודדת במשרעת $${Aa}${M}$. מה האנרגיה הכוללת, ומה המהירות כשהמסה במרחק $${x}${M}$ מהמרכז?`, a: [ans('E', 'J', r(E)), ans('v', 'm/s', r(v))], hint: '½kA² = ½kx² + ½mv².', steps: [`$E=\\frac12\\cdot${k}\\cdot${Aa}^2=${F(E)}${J}$`, `$\\frac12mv^2=E-\\frac12kx^2\\Rightarrow v=${F(v)}${MS}$`] }; },
  () => { const L = ri(5, 30) / 10, gm = pick([1.6, 3.7, 25]), T = 2 * PI * sq(L / gm), T0 = 2 * PI * sq(L / 10); return { q: `מטוטלת באורך $${L}${M}$ נלקחת לכוכב שבו $g=${gm}${A2}$. מה זמן המחזור שם? ופי כמה הוא ארוך (או קצר) מאשר על כדור הארץ?`, a: [ans('T', 's', r(T)), ans('פי', '', r(T / T0))], hint: 'T ∝ 1/√g.', steps: [`$T=2\\pi\\sqrt{\\frac{${L}}{${gm}}}=${F(T)}${S}$`, `$\\frac{T}{T_0}=\\sqrt{\\frac{10}{${gm}}}=${F(T / T0)}$`] }; },
  () => { const m = ri(1, 20) / 10, k = 10 * ri(2, 60), w = sq(k / m), vm = ri(1, 30) / 10, Aa = vm / w; return { q: `גוף במסה $${m}${KG}$ על קפיץ ($k=${k}\\,\\text{N/m}$) עובר במרכז במהירות $${vm}${MS}$. מה המשרעת של התנודה?`, a: [ans('A', 'm', r(Aa))], hint: 'v_max = Aω.', steps: [`$\\omega=\\sqrt{\\frac{${k}}{${m}}}=${F(w)}$`, `$A=\\frac{${vm}}{${F(w)}}=${F(Aa)}${M}$`] }; }
]]);
DD.shm = [
  () => ({ cap: 'קפיץ', fig: `<div class="bigm sm">${U.tex('m=1,\;k=100:\;T=2\\pi\\sqrt{0.01}\\approx0.63\\,\\text{s}')}</div>`, f: 'T=2\\pi\\sqrt{m/k}', steps: ['מסה גדולה: איטי.', 'קפיץ קשיח: מהיר.'] }),
  () => ({ cap: 'מטוטלת', fig: `<div class="bigm sm">${U.tex('L=1:\;T=2\\pi\\sqrt{0.1}\\approx1.99\\,\\text{s}')}</div>`, f: 'T=2\\pi\\sqrt{L/g}', steps: ['אין מסה בנוסחה.', 'אורך כפול פי 4: זמן פי 2.'] }),
  () => ({ cap: 'מקום בזמן', fig: U.cart({ id: 'sh3', w: 300, h: 180, x0: 0, x1: 4, y0: -1.3, y1: 1.3, segs: [{ p: curve(t => Math.cos(PI * t), 0, 4), c: 'var(--brand2)', w: 3 }, { p: curve(t => -Math.sin(PI * t), 0, 4), c: '#d9772b', w: 2, dash: 1 }] }), f: 'x=A\\cos\\omega t', steps: ['כחול: מקום.', 'כתום: מהירות. אפס בקצוות.'] }),
  () => ({ cap: 'אנרגיה', fig: `<div class="bigm sm">${U.tex('\\frac12kA^2=\\frac12kx^2+\\frac12mv^2')}</div>`, f: 'E', steps: ['בקצה: הכול בקפיץ.', 'במרכז: הכול בתנועה.'] })
];
U.W.shm = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="shw"></div></div><div class="ctl">${U.slider('sh_m', 'מסה', .5, 4, .5, 1, ' kg')}${U.slider('sh_k', 'קבוע הקפיץ', 10, 100, 10, 40, ' N/m')}${U.slider('sh_A', 'משרעת', .05, .3, .05, .2, ' m')}<div class="fb ok" id="shr"></div></div></div>`;
  let t0 = 0;
  const paint = ts => { const m = +el.querySelector('#sh_m').value, k = +el.querySelector('#sh_k').value, Aa = +el.querySelector('#sh_A').value, w = sq(k / m), T = 2 * PI / w, t = (ts - t0) / 1000, x = Aa * Math.cos(w * t), X = 170 + x * 400, coils = [...Array(13).keys()].map(i => `${20 + (X - 40) * i / 12},${70 + (i % 2 ? -12 : 12) * (i && i < 12 ? 1 : 0)}`).join(' ');
    el.querySelector('#shw').innerHTML = `<svg viewBox="0 0 340 120" class="plot" role="img" aria-label="מסה על קפיץ" style="direction:ltr"><rect x="6" y="30" width="14" height="70" fill="var(--mute)"/><polyline points="${coils}" fill="none" stroke="var(--ink)" stroke-width="2.4"/><rect x="${X - 20}" y="${50 + 10 / m}" width="${30 + m * 6}" height="${40 - 10 / m}" rx="5" fill="#2f6fb3"/><line x1="170" y1="104" x2="170" y2="114" stroke="var(--mute)" stroke-width="2"/><line x1="0" y1="100" x2="340" y2="100" stroke="var(--mute)" stroke-width="2"/></svg>`;
    el.querySelector('#shr').innerHTML = U.M(`<b>$T=${f(T, 2)}${S}$, $\;v_{\\max}=${f(Aa * w, 2)}${MS}$</b><span>שנו את המשרעת: זמן המחזור לא משתנה! שנו את המסה או את הקפיץ: הוא משתנה.</span>`); };
  const loop = ts => { if (!el.isConnected) return; if (!t0) t0 = ts; paint(ts); requestAnimationFrame(loop); };
  sl(el, ['sh_m', 'sh_k', 'sh_A'], () => {}); requestAnimationFrame(loop);
};
{ const ph = C.subjects.find(s => s.id === 'physics'), u = ph.units.find(x => x.id === 'mech'); u.topics.push('shm'); const t = C.T.shm; C.index.push({ id: 'shm', href: '#t-shm', title: t.title, sub: ph.title + ' · ' + u.title, kw: t.kw.join(' ') + ' ' + t.sum, color: t.color }); const m2 = ph.units.find(x => x.id === 'mech2'); if (m2 && m2.soon) m2.soon = m2.soon.filter(n => n !== 'תנודות הרמוניות'); }
}
