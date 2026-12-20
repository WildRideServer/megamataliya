/* מגמת עלייה — physics grade 12 (5 units): waves and optics (wave properties, interference and diffraction,
   refraction and reflection, lenses and mirrors) and radiation and matter (photoelectric effect, Bohr model,
   radioactivity). Units keep the numbers moderate: nm, eV, mm, 10⁸ m/s. hc ≈ 1240 eV·nm. */
{
const f = U.f, sq = Math.sqrt, PI = Math.PI;
const { ans, ri, pick, nz, choice, shuffleMC } = Q.H;
const { reg, curve, sl } = Q.K;
const DD = (() => { try { return D; } catch (e) { return {}; } })();
const r = v => +(+v).toPrecision(4), F = v => f(r(v), 3);
const MS = '\\,\\text{m/s}', M = '\\,\\text{m}', S = '\\,\\text{s}', HZ = '\\,\\text{Hz}', NM = '\\,\\text{nm}', EV = '\\,\\text{eV}', MM = '\\,\\text{mm}';
const SIN = { 30: .5, 37: .6, 53: .8, 90: 1 }, deg = a => a * 180 / PI;
const addTo = (uid, ids) => { const ph = C.subjects.find(s => s.id === 'physics'), u = ph.units.find(x => x.id === uid); u.topics = (u.topics || []).concat(ids); ids.forEach(id => { const t = C.T[id]; C.index.push({ id, href: '#t-' + id, title: t.title, sub: ph.title + ' · ' + u.title, kw: t.kw.join(' ') + ' ' + t.sum, color: t.color }); }); u.soon = []; for (let i = C.index.length - 1; i >= 0; i--) if (C.index[i].href.startsWith('#s-' + uid + '-')) C.index.splice(i, 1); };

/* ================= 1. wave properties ================= */
C.T.wprop = {
  title: 'תכונות של גלים', color: '#2a8a8c', sum: 'אורך גל, תדירות, מחזור ומהירות $v=f\\lambda$; גלי רוחב ואורך; גל עומד במיתר.',
  kw: ['גל', 'גלים', 'אורך גל', 'תדירות', 'מחזור', 'מהירות גל', 'גל רוחב', 'גל אורך', 'גל עומד', 'מיתר', 'קול', 'משרעת'],
  intro: 'גל מעביר <b>אנרגיה</b> ממקום למקום בלי להעביר חומר: החלקיקים רק מתנודדים במקום. כל גל מתואר על ידי <b>אורך גל</b> $\\lambda$ (המרחק בין שני שיאים), <b>תדירות</b> $f$ (כמה שיאים עוברים בשנייה), ו<b>מהירות</b> $v$. והקשר ביניהם פשוט: $v=f\\lambda$.',
  blocks: [
    { h: 'המושגים', lv: 'בסיסי', p: '<b>משרעת</b>: גובה השיא מהמרכז. <b>מחזור</b> $T$: זמן של תנודה אחת, $T=\\frac1f$. בזמן $T$ הגל מתקדם בדיוק אורך גל אחד, ולכן $v=\\frac\\lambda T=f\\lambda$.' },
    { h: 'רוחב ואורך', lv: 'בסיסי', p: '<b>גל רוחב</b>: התנודה ניצבת לכיוון ההתקדמות (חבל, אור). <b>גל אורך</b>: התנודה בכיוון ההתקדמות, דחיסות ומיהולים (קול). המהירות תלויה בתווך, והתדירות במקור.' },
    { h: 'מעבר בין תווכים', lv: 'כיתה י״ב', p: 'כשגל עובר לתווך אחר, ה<b>תדירות לא משתנה</b> (היא נקבעת במקור), אבל המהירות משתנה, ולכן גם אורך הגל: $\\lambda=\\frac vf$. קול שנכנס מאוויר למים מאיץ פי 4, ואורך הגל גדל פי 4.' },
    { h: 'גל עומד במיתר', lv: 'רמת מבחן', p: 'מיתר באורך $L$ קשור בשני הקצוות. גלים שחוזרים ונפגשים יוצרים <b>גל עומד</b>, עם צמתים בקצוות: $L=n\\frac\\lambda2$. התדירויות האפשריות: $f_n=\\frac{nv}{2L}$. הצליל הבסיסי ($n=1$): $f_1=\\frac v{2L}$.' }
  ],
  formulas: [['v=f\\lambda', 'מהירות גל'], ['T=\\frac1f', 'מחזור'], ['L=n\\frac\\lambda2', 'גל עומד'], ['f_n=\\frac{nv}{2L}', 'תדירויות במיתר']],
  table: { cap: 'מה משתנה במעבר לתווך אחר', head: ['גודל', 'משתנה?'], rows: [['תדירות $f$', 'לא'], ['מהירות $v$', 'כן'], ['אורך גל $\\lambda$', 'כן']] },
  widget: 'wprop', exGen: 'wpropEx', ex: { q: '', steps: [] },
  traps: ['חושבים שהתדירות משתנה במעבר לתווך אחר.', 'מבלבלים בין משרעת לאורך גל.', 'במיתר כותבים $L=n\\lambda$ במקום $n\\frac\\lambda2$.']
};
Q.wpropEx = () => { const v = pick([340, 1500, 300, 20, 5, 12]), fq = pick([2, 5, 10, 50, 100, 170, 340, 500, 680]), lam = v / fq; return { q: `גל מתקדם במהירות $${v}${MS}$ בתדירות $${fq}${HZ}$. מה אורך הגל, ומה זמן המחזור?`, a: [ans('λ', 'm', r(lam)), ans('T', 's', r(1 / fq))], hint: 'λ = v/f, T = 1/f.', steps: [`$\\lambda=\\frac{${v}}{${fq}}=${F(lam)}${M}$`, `$T=\\frac1{${fq}}=${F(1 / fq)}${S}$`] }; };
reg('wprop', [[
  () => { const fq = ri(1, 50), lam = ri(1, 40) / 10; return { q: `לגל תדירות $${fq}${HZ}$ ואורך גל $${lam}${M}$. מה מהירותו?`, a: [ans('v', 'm/s', r(fq * lam))], hint: 'v = fλ.', steps: [`$v=${fq}\\cdot${lam}=${F(fq * lam)}${MS}$`] }; },
  () => Q.wpropEx(),
  () => { const k = pick([0, 1, 2]), Qs = ['גל קול הוא:', 'כשגל עובר מאוויר למים, מה לא משתנה?', 'מה גל מעביר?'], O = [['גל אורך', 'גל רוחב', 'גל אלקטרומגנטי', 'אין לו כיוון'], ['התדירות', 'המהירות', 'אורך הגל', 'שום דבר לא משתנה'], ['אנרגיה, בלי להעביר חומר', 'חומר', 'גם חומר וגם אנרגיה', 'רק מהירות']], E = ['התנודה של האוויר בכיוון ההתקדמות: דחיסות ומיהולים.', 'התדירות נקבעת במקור.', 'החלקיקים מתנודדים במקום.']; return { q: Qs[k], mc: shuffleMC(O[k], 0), hint: 'v = fλ, והתדירות נקבעת במקור.', steps: [E[k]] }; }
], [
  () => { const v1 = 340, k = pick([4, 4.4, 3, 1.5]), fq = pick([170, 340, 680, 850]), v2 = v1 * k; return { q: `צליל בתדירות $${fq}${HZ}$ עובר מאוויר ($340${MS}$) לתווך שבו מהירותו $${F(v2)}${MS}$. מה התדירות בתווך החדש, ומה אורך הגל שם?`, a: [ans('f', 'Hz', fq), ans('λ', 'm', r(v2 / fq))], hint: 'התדירות לא משתנה.', steps: [`$f=${fq}${HZ}$ (נקבעת במקור)`, `$\\lambda=\\frac{${F(v2)}}{${fq}}=${F(v2 / fq)}${M}$`] }; },
  () => { const L = ri(2, 20) / 10, v = 10 * ri(10, 60), n = ri(1, 4), fn = n * v / (2 * L); return { q: `מיתר באורך $${L}${M}$, ומהירות הגלים בו $${v}${MS}$. מה התדירות של ההרמוניה ה־$${n}$ (${n === 1 ? 'הצליל הבסיסי' : `$n=${n}$`})?`, a: [ans('f', 'Hz', r(fn))], hint: 'fₙ = nv/(2L).', steps: [`$\\lambda_${n}=\\frac{2L}{${n}}=${F(2 * L / n)}${M}$`, `$f=\\frac v\\lambda=${F(fn)}${HZ}$`] }; }
], [
  () => { const L = ri(3, 15) / 10, n = ri(2, 6), fq = ri(10, 100) * 5, lam = 2 * L / n, v = fq * lam; return { q: `במיתר באורך $${L}${M}$ נוצר גל עומד עם $${n + 1}$ צמתים (כולל הקצוות), בתדירות $${fq}${HZ}$. מה מהירות הגלים במיתר?`, a: [ans('v', 'm/s', r(v))], hint: n + 1 + ' צמתים = ' + n + ' חצאי גל.', steps: [`$${n}$ חצאי גל: $L=${n}\\frac\\lambda2\\Rightarrow\\lambda=${F(lam)}${M}$`, `$v=f\\lambda=${F(v)}${MS}$`] }; },
  () => { const d = 10 * ri(5, 200), t = r(2 * d / 340); return { q: `אדם צועק מול צוק ושומע הד אחרי $${t}${S}$. מהירות הקול $340${MS}$. מה המרחק לצוק?`, a: [ans('d', 'm', r(340 * t / 2))], hint: 'הקול הולך וחוזר: 2d = vt.', steps: [`$2d=340\\cdot${t}\\Rightarrow d=${F(340 * t / 2)}${M}$`] }; },
  () => { const fq = pick([2, 4, 5, 8, 10]), A = ri(1, 10), x = ri(1, 9) / 10; return { q: `בגל במים יש $${fq}$ שיאים בכל שנייה, והמרחק בין שני שיאים סמוכים $${x}${M}$. כמה זמן ייקח לשיא לעבור $${A}${M}$?`, a: [ans('t', 's', r(A / (fq * x)))], hint: 'v = fλ, t = d/v.', steps: [`$v=${fq}\\cdot${x}=${F(fq * x)}${MS}$`, `$t=\\frac{${A}}{${F(fq * x)}}=${F(A / (fq * x))}${S}$`] }; }
]]);
DD.wprop = [
  () => ({ cap: 'λ ו־T', fig: U.cart({ id: 'wp1', w: 300, h: 160, x0: 0, x1: 4, y0: -1.5, y1: 1.5, segs: [{ p: curve(x => Math.sin(2 * PI * x / 2), 0, 4), c: 'var(--brand2)', w: 3 }, { p: [[.5, 1.2], [2.5, 1.2]], c: '#d9772b', w: 2 }] }), f: '\\lambda', steps: ['מרחק בין שיאים.', 'בזמן $T$ הגל עובר $\\lambda$.'] }),
  () => ({ cap: 'רוחב ואורך', fig: `<div class="bigm sm">${U.tex('\\text{rope}\\updownarrow\\quad\\text{sound}\\leftrightarrow')}</div>`, f: '\\perp\\;/\\;\\parallel', steps: ['חבל: רוחב.', 'קול: אורך.'] }),
  () => ({ cap: 'תווך חדש', fig: `<div class="bigm sm">${U.tex('f=\\text{const},\\;\\lambda=\\frac vf')}</div>`, f: 'f', steps: ['התדירות נשארת.', 'אורך הגל משתנה עם המהירות.'] }),
  () => ({ cap: 'מיתר', fig: U.cart({ id: 'wp4', w: 300, h: 160, x0: 0, x1: 3, y0: -1.3, y1: 1.3, segs: [{ p: curve(x => Math.sin(PI * x), 0, 3), c: 'var(--brand2)', w: 3 }, { p: curve(x => -Math.sin(PI * x), 0, 3), c: 'var(--brand2)', w: 2, dash: 1 }] }), f: 'L=3\\frac\\lambda2', steps: ['צמתים בקצוות.', 'חצאי גל שלמים.'] })
];
U.W.wprop = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="wpw"></div></div><div class="ctl">${U.slider('wp_f', 'תדירות f', .5, 3, .25, 1, ' Hz')}${U.slider('wp_v', 'מהירות v', 1, 6, .5, 3, ' m/s')}${U.slider('wp_A', 'משרעת', .2, 1, .1, .7, '')}<div class="fb ok" id="wpr"></div></div></div>`;
  let t0 = 0;
  const paint = ts => { const fq = +el.querySelector('#wp_f').value, v = +el.querySelector('#wp_v').value, A = +el.querySelector('#wp_A').value, lam = v / fq, t = (ts - t0) / 1000;
    el.querySelector('#wpw').innerHTML = U.cart({ id: 'wpc', w: 340, h: 200, x0: 0, x1: 10, y0: -1.3, y1: 1.3, segs: [{ p: curve(x => A * Math.sin(2 * PI * (x / lam - fq * t)), 0, 10, 300), c: 'var(--brand2)', w: 3 }], pts: [{ x: 3, y: A * Math.sin(2 * PI * (3 / lam - fq * t)), c: '#d9772b' }] });
    el.querySelector('#wpr').innerHTML = U.M(`<b>$\\lambda=\\frac{${v}}{${fq}}=${f(lam, 2)}${M}$</b><span>הנקודה הכתומה רק עולה ויורדת במקום: הגל מעביר אנרגיה, לא חומר.</span>`); };
  const loop = ts => { if (!el.isConnected) return; if (!t0) t0 = ts; paint(ts); requestAnimationFrame(loop); };
  sl(el, ['wp_f', 'wp_v', 'wp_A'], () => {}); requestAnimationFrame(loop);
};

/* ================= 2. interference and diffraction ================= */
C.T.intf = {
  title: 'התאבכות ועקיפה', color: '#2a7a9c', sum: 'עיקרון הסופרפוזיציה, התאבכות בונה והורסת, ניסוי יאנג בשני סדקים $\\Delta y=\\frac{\\lambda L}d$, ועקיפה מסדק.',
  kw: ['התאבכות', 'עקיפה', 'ניסוי יאנג', 'שני סדקים', 'סדק', 'סופרפוזיציה', 'התאבכות בונה', 'התאבכות הורסת', 'הפרש דרכים', 'סריג', 'אור כגל'],
  intro: 'כששני גלים נפגשים, הם <b>מתחברים</b> (סופרפוזיציה). שיא על שיא: גל גדול (<b>התאבכות בונה</b>). שיא על שקע: ביטול (<b>התאבכות הורסת</b>). ניסוי שני הסדקים של יאנג הראה פסים בהירים וכהים, וזו ההוכחה ש<b>אור הוא גל</b>.',
  blocks: [
    { h: 'בונה והורסת', lv: 'בסיסי', p: 'מה שקובע הוא <b>הפרש הדרכים</b> $\\Delta s$ מהמקורות לנקודה. $\\Delta s=n\\lambda$ (מספר שלם של אורכי גל): בונה, פס בהיר. $\\Delta s=(n+\\frac12)\\lambda$: הורסת, פס כהה.' },
    { h: 'ניסוי יאנג', lv: 'כיתה י״ב', p: 'שני סדקים במרחק $d$, מסך במרחק $L$. המרחק בין שני פסים בהירים סמוכים: $\\Delta y=\\frac{\\lambda L}{d}$. אור אדום (אורך גל גדול) → פסים רחבים. סדקים קרובים יותר → פסים רחבים יותר.' },
    { h: 'עקיפה', lv: 'כיתה י״ב', p: 'גל שעובר דרך פתח צר "מתפזר" לצדדים: <b>עקיפה</b>. היא בולטת כשהפתח קרוב בגודלו לאורך הגל. לכן שומעים קול מעבר לפינה (אורך גל של מטר) ולא רואים אור (מאות ננומטר).' },
    { h: 'סריג', lv: 'רמת מבחן', p: 'סריג הוא הרבה סדקים צפופים, והפסים חדים מאוד: $d\\sin\\theta=n\\lambda$. כך מפרידים אור לצבעים ומודדים אורכי גל. $d$ הוא אחד חלקי מספר הקווים למילימטר.' }
  ],
  formulas: [['\\Delta s=n\\lambda', 'בונה (בהיר)'], ['\\Delta s=(n+\\tfrac12)\\lambda', 'הורסת (כהה)'], ['\\Delta y=\\frac{\\lambda L}d', 'ניסוי יאנג'], ['d\\sin\\theta=n\\lambda', 'סריג']],
  table: { cap: 'מה מרחיב את הפסים בניסוי יאנג', head: ['שינוי', 'הפסים'], rows: [['$\\lambda$ גדל (אדום)', 'רחבים יותר'], ['$L$ גדל', 'רחבים יותר'], ['$d$ גדל', 'צרים יותר']] },
  widget: 'intf', exGen: 'intfEx', ex: { q: '', steps: [] },
  traps: ['מבלבלים: הפרש של חצי אורך גל נותן פס כהה, לא בהיר.', 'שוכחים להמיר ננומטר ומילימטר.', 'חושבים ש־$d$ גדול מרחיב את הפסים. זה הפוך!']
};
Q.intfEx = () => { const lam = 10 * ri(40, 70), L = ri(5, 40) / 10, d = ri(1, 20) / 20, dy = lam * L / (d * 1000); return { q: `בניסוי יאנג, אור באורך גל $${lam}${NM}$, המרחק בין הסדקים $${d}${MM}$, והמסך במרחק $${L}${M}$. מה המרחק בין שני פסים בהירים סמוכים (במ"מ)?`, a: [ans('Δy', 'mm', r(dy))], hint: 'Δy = λL/d. זהירות ביחידות!', steps: [`$\\Delta y=\\frac{${lam}\\cdot10^{-9}\\cdot${L}}{${d}\\cdot10^{-3}}=${F(dy)}${MM}$`] }; };
reg('intf', [[
  () => { const lam = ri(1, 20) / 2, n = ri(0, 5), half = pick([0, 1]), ds = (n + half / 2) * lam; return { q: `שני מקורות גלים זהים. נקודה נמצאת בהפרש דרכים של $${F(ds)}$ ס"מ מהם, ואורך הגל $${lam}$ ס"מ. מה יש בנקודה?`, mc: shuffleMC(['התאבכות בונה', 'התאבכות הורסת'], half), hint: 'מחלקים את הפרש הדרכים באורך הגל.', steps: [`$\\frac{${F(ds)}}{${lam}}=${F(ds / lam)}$: ${half ? 'חצי שלם, הורסת' : 'מספר שלם, בונה'}.`] }; },
  () => Q.intfEx(),
  () => { const k = pick([0, 1, 2]), Qs = ['בניסוי יאנג מחליפים אור ירוק באור אדום. הפסים:', 'מקרבים את המסך לסדקים. הפסים:', 'מרחיקים את הסדקים זה מזה. הפסים:'], O = [['מתרחבים', 'מצטופפים', 'לא משתנים', 'נעלמים'], ['מצטופפים', 'מתרחבים', 'לא משתנים', 'מתהפכים'], ['מצטופפים', 'מתרחבים', 'לא משתנים', 'נעלמים']], E = ['אורך הגל של אדום גדול יותר: $\\Delta y$ גדל.', '$L$ קטן: $\\Delta y$ קטן.', '$d$ גדל: $\\Delta y$ קטן.']; return { q: Qs[k], mc: shuffleMC(O[k], 0), hint: 'Δy = λL/d.', steps: [E[k]] }; }
], [
  () => { const dy = ri(5, 60) / 10, L = ri(10, 40) / 10, d = ri(2, 20) / 20, lam = dy * d * 1000 / L; return { q: `בניסוי יאנג המרחק בין פסים בהירים $${dy}${MM}$, המסך במרחק $${L}${M}$ והסדקים במרחק $${d}${MM}$. מה אורך הגל (בננומטר)?`, a: [ans('λ', 'nm', r(lam))], hint: 'λ = Δy·d/L.', steps: [`$\\lambda=\\frac{${dy}\\cdot10^{-3}\\cdot${d}\\cdot10^{-3}}{${L}}=${F(lam)}${NM}$`] }; },
  () => { const lam = 10 * ri(40, 70), L = ri(10, 30) / 10, d = ri(2, 10) / 10, n = ri(2, 6), y = n * lam * L / (d * 1000); return { q: `בניסוי יאנג ($\\lambda=${lam}${NM}$, $d=${d}${MM}$, $L=${L}${M}$), מה המרחק מהפס המרכזי לפס הבהיר ה־$${n}$?`, a: [ans('y', 'mm', r(y))], hint: 'n פסים × Δy.', steps: [`$\\Delta y=${F(lam * L / (d * 1000))}${MM}$`, `$y=${n}\\Delta y=${F(y)}${MM}$`] }; }
], [
  () => { const N = pick([100, 200, 300, 500, 600]), lam = 10 * ri(40, 70), n = 1, s = N * lam / 1e6 * n; if (s >= 1) return Q.intf[2][0](); return { q: `לסריג $${N}$ קווים למילימטר. אור באורך גל $${lam}${NM}$ פוגע בו. באיזו זווית (במעלות) נמצא הפס הבהיר הראשון?`, a: [ans('θ', '°', r(deg(Math.asin(s))))], hint: 'd = 1/N מ"מ, d·sinθ = λ.', steps: [`$d=\\frac1{${N}}${MM}=${F(1e6 / N)}${NM}$`, `$\\sin\\theta=\\frac{${lam}}{${F(1e6 / N)}}=${F(s)}\\Rightarrow\\theta\\approx${f(deg(Math.asin(s)), 1)}^\\circ$`] }; },
  () => { const lam = ri(2, 10), n = ri(1, 4), s1 = ri(10, 40), s2 = s1 + (n + .5) * lam; return { q: `שני רמקולים זהים משדרים גל קול באורך $${lam}$ ס"מ. מיקרופון נמצא במרחק $${s1}$ ס"מ מהאחד ו־$${F(s2)}$ ס"מ מהשני. שומעים חזק או חלש? ומה הפרש הדרכים באורכי גל?`, a: [choice('עוצמה', ['חזק (בונה)', 'חלש (הורסת)'], 1), ans('Δs/λ', '', n + .5)], hint: 'הפרש דרכים חלקי אורך גל.', steps: [`$\\Delta s=${F(s2 - s1)}$ ס"מ $=${n + .5}\\lambda$`, 'חצי אורך גל: <b>הורסת</b>, חלש.'] }; }
]]);
DD.intf = [
  () => ({ cap: 'בונה והורסת', fig: U.cart({ id: 'if1', w: 300, h: 160, x0: 0, x1: 4, y0: -2.2, y1: 2.2, segs: [{ p: curve(x => Math.sin(PI * x), 0, 4), c: 'var(--mute)', w: 1.5 }, { p: curve(x => 2 * Math.sin(PI * x), 0, 4), c: 'var(--brand2)', w: 3 }] }), f: '\\Delta s=n\\lambda', steps: ['שיא על שיא: כפול.', 'שיא על שקע: אפס.'] }),
  () => ({ cap: 'יאנג', fig: `<div class="bigm sm">${U.tex('\\Delta y=\\frac{600\\,\\text{nm}\\cdot2\\,\\text{m}}{0.5\\,\\text{mm}}=2.4\\,\\text{mm}')}</div>`, f: '\\frac{\\lambda L}d', steps: ['פסים בהירים במרחקים שווים.', 'אור הוא גל!'] }),
  () => ({ cap: 'עקיפה', fig: `<div class="bigm sm">${U.tex('a\\approx\\lambda\\Rightarrow\\text{spreads}')}</div>`, f: 'a\\sim\\lambda', steps: ['פתח צר: הגל מתפזר.', 'קול כן, אור כמעט לא.'] }),
  () => ({ cap: 'סריג', fig: `<div class="bigm sm">${U.tex('d\\sin\\theta=n\\lambda')}</div>`, f: 'd=\\frac1N', steps: ['הרבה סדקים.', 'פסים חדים.'] })
];
U.W.intf = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="ifw"></div></div><div class="ctl">${U.slider('if_l', 'אורך גל', 400, 700, 10, 550, ' nm')}${U.slider('if_d', 'מרחק בין הסדקים', .1, 1, .05, .4, ' mm')}${U.slider('if_L', 'מרחק למסך', .5, 3, .25, 1.5, ' m')}<div class="fb ok" id="ifr"></div></div></div>`;
  const col = l => l < 450 ? '#7a4adf' : l < 495 ? '#3a7adf' : l < 570 ? '#3ab04a' : l < 590 ? '#e0c020' : l < 620 ? '#f08a20' : '#e03a2a';
  const draw = () => { const lam = +el.querySelector('#if_l').value, d = +el.querySelector('#if_d').value, L = +el.querySelector('#if_L').value, dy = lam * L / (d * 1000), px = 30 * dy, c = col(lam); let bars = ''; for (let k = -12; k <= 12; k++) { const x = 170 + k * px; if (x > 0 && x < 340) bars += `<rect x="${x - px * .2}" y="20" width="${px * .4}" height="80" fill="${c}" opacity="${1 - Math.abs(k) * .05}"/>`; }
    el.querySelector('#ifw').innerHTML = `<svg viewBox="0 0 340 120" class="plot" role="img" aria-label="פסי התאבכות" style="direction:ltr"><rect x="0" y="20" width="340" height="80" fill="#111"/>${bars}</svg>`;
    el.querySelector('#ifr').innerHTML = U.M(`<b>$\\Delta y=${f(dy, 2)}${MM}$</b><span>אורך גל גדול או מסך רחוק: הפסים מתרחבים. סדקים רחוקים זה מזה: הפסים מצטופפים.</span>`); };
  sl(el, ['if_l', 'if_d', 'if_L'], draw); draw();
};

/* ================= 3. refraction and reflection ================= */
C.T.refr = {
  title: 'שבירה והחזרה של אור', color: '#3a6aac', sum: 'חוק ההחזרה, מקדם שבירה $n=\\frac cv$, חוק סנל $n_1\\sin\\theta_1=n_2\\sin\\theta_2$, והחזרה גמורה וזווית קריטית.',
  kw: ['שבירה', 'החזרה', 'חוק סנל', 'מקדם שבירה', 'זווית קריטית', 'החזרה גמורה', 'סיב אופטי', 'זווית פגיעה', 'אור', 'אופטיקה'],
  intro: 'כשאור פוגע בגבול בין שני חומרים, חלק <b>חוזר</b> וחלק <b>נשבר</b> (משנה כיוון). השבירה קורית כי מהירות האור שונה בכל חומר. זוויות נמדדות תמיד מה<b>אנך</b> למשטח, לא מהמשטח עצמו.',
  blocks: [
    { h: 'החזרה', lv: 'בסיסי', p: 'זווית ההחזרה שווה לזווית הפגיעה, שתיהן מהאנך. במראה מישורית הדמות נראית מאחורי המראה, באותו מרחק.' },
    { h: 'מקדם שבירה', lv: 'בסיסי', p: '$n=\\frac cv$, עם $c=3\\cdot10^8\\,\\text{m/s}$. מים: $n\\approx1.33$, זכוכית: $1.5$, יהלום: $2.4$. ככל ש־$n$ גדול, האור איטי יותר.' },
    { h: 'חוק סנל', lv: 'כיתה י״ב', p: '$n_1\\sin\\theta_1=n_2\\sin\\theta_2$. נכנסים לחומר עם $n$ גדול יותר (אוויר → מים): האור נשבר <b>לכיוון האנך</b>. יוצאים ממנו: מתרחק מהאנך.' },
    { h: 'החזרה גמורה', lv: 'רמת מבחן', p: 'כשאור עובר מ־$n$ גדול ל־$n$ קטן, בזווית <b>קריטית</b> הקרן הנשברת מתיישרת לאורך המשטח: $\\sin\\theta_c=\\frac{n_2}{n_1}$. מעליה: אין שבירה בכלל, הכול חוזר. כך עובד סיב אופטי.' }
  ],
  formulas: [['\\theta_r=\\theta_i', 'החזרה'], ['n=\\frac cv', 'מקדם שבירה'], ['n_1\\sin\\theta_1=n_2\\sin\\theta_2', 'חוק סנל'], ['\\sin\\theta_c=\\frac{n_2}{n_1}', 'זווית קריטית']],
  table: { cap: 'מקדמי שבירה', head: ['חומר', '$n$'], rows: [['אוויר', '1'], ['מים', '1.33'], ['זכוכית', '1.5'], ['יהלום', '2.42']] },
  widget: 'refr', exGen: 'refrEx', ex: { q: '', steps: [] },
  traps: ['מודדים זווית מהמשטח במקום מהאנך.', 'מחפשים זווית קריטית כשהאור נכנס לחומר צפוף. היא קיימת רק ביציאה ממנו.', 'חושבים שהתדירות משתנה בשבירה.']
};
Q.refrEx = () => { const n2 = ri(110, 250) / 100, a = ri(10, 80), sa = Math.sin(a * PI / 180), s2 = sa / n2, b = deg(Math.asin(s2)); return { q: `קרן אור עוברת מאוויר לחומר עם מקדם שבירה $${n2}$, בזווית פגיעה $${a}^\\circ$ (מהאנך). מה $\\sin$ זווית השבירה, ומה הזווית (במעלות)?`, a: [ans('sin', '', r(s2)), ans('זווית', '°', r(b))], hint: 'n₁sinθ₁ = n₂sinθ₂, עם n₁ = 1.', steps: [`$1\\cdot\\sin${a}^\\circ=${n2}\\sin\\theta_2$`, `$\\sin\\theta_2=\\frac{${F(sa)}}{${n2}}=${F(s2)}\\Rightarrow\\theta_2\\approx${f(b, 1)}^\\circ$ (קרוב יותר לאנך)`] }; };
reg('refr', [[
  () => { const n = ri(105, 300) / 100; return { q: `מה מהירות האור בחומר עם מקדם שבירה $${n}$? (ביחידות של $10^8${MS}$)`, a: [ans('v', '10⁸ m/s', r(3 / n))], hint: 'v = c/n, c = 3·10⁸.', steps: [`$v=\\frac{3}{${n}}=${F(3 / n)}\\cdot10^8${MS}$`] }; },
  () => { const a = ri(5, 85); return { q: `קרן פוגעת במראה בזווית $${a}^\\circ$ מהאנך. מה זווית ההחזרה, ומה הזווית בין הקרן המוחזרת למשטח המראה?`, a: [ans('החזרה', '°', a), ans('מהמשטח', '°', 90 - a)], hint: 'החזרה = פגיעה, מהאנך.', steps: [`$\\theta_r=${a}^\\circ$`, `מהמשטח: $90-${a}=${90 - a}^\\circ$`] }; },
  () => Q.refrEx()
], [
  () => { const n1 = ri(110, 260) / 100, s = 1 / n1, c = deg(Math.asin(s)); return { q: `מה הזווית הקריטית בגבול בין חומר עם $n=${n1}$ לבין אוויר?`, a: [ans('θc', '°', r(c))], hint: 'sinθc = 1/n.', steps: [`$\\sin\\theta_c=\\frac1{${n1}}=${F(s)}\\Rightarrow\\theta_c\\approx${f(c, 1)}^\\circ$`] }; },
  () => { const n1 = ri(140, 250) / 100, n2 = ri(100, 135) / 100, a = ri(10, 60), sa = Math.sin(a * PI / 180), s2 = n1 * sa / n2; if (s2 >= 1) return { q: `קרן יוצאת מחומר עם $n=${n1}$ לחומר עם $n=${n2}$ בזווית $${a}^\\circ$. מה קורה?`, mc: shuffleMC(['החזרה גמורה', 'שבירה רגילה'], 0), hint: 'בודקים אם sin יוצא גדול מ־1.', steps: [`$\\sin\\theta_2=\\frac{${n1}\\cdot${F(sa)}}{${n2}}=${F(s2)}>1$: אין שבירה, <b>החזרה גמורה</b>.`] }; return { q: `קרן יוצאת מחומר עם $n=${n1}$ לחומר עם $n=${n2}$ בזווית פגיעה $${a}^\\circ$. מה זווית השבירה?`, a: [ans('θ₂', '°', r(deg(Math.asin(s2))))], hint: 'n₁sinθ₁ = n₂sinθ₂.', steps: [`$\\sin\\theta_2=\\frac{${n1}\\cdot${F(sa)}}{${n2}}=${F(s2)}\\Rightarrow\\theta_2\\approx${f(deg(Math.asin(s2)), 1)}^\\circ$ (מתרחקת מהאנך)`] }; }
], [
  () => { const a = pick([30, 37, 53]), b = pick([30, 37, 53].filter(x => SIN[x] < SIN[a])) || 30; if (SIN[b] >= SIN[a]) return Q.refr[2][1](); const n = SIN[a] / SIN[b]; return { q: `קרן נכנסת מאוויר לחומר שקוף בזווית $${a}^\\circ$, ונשברת לזווית $${b}^\\circ$. מה מקדם השבירה, ומה מהירות האור בחומר ($10^8${MS}$)?`, a: [ans('n', '', r(n)), ans('v', '10⁸ m/s', r(3 / n))], hint: 'n = sinθ₁/sinθ₂.', steps: [`$n=\\frac{\\sin${a}^\\circ}{\\sin${b}^\\circ}=\\frac{${SIN[a]}}{${SIN[b]}}=${F(n)}$`, `$v=\\frac3{${F(n)}}=${F(3 / n)}\\cdot10^8${MS}$`] }; },
  () => { const h = ri(1, 50) / 10, n = 1.33, ac = deg(Math.asin(1 / n)), R = h * Math.tan(Math.asin(1 / n)); return { q: `נורה נמצאת בעומק $${h}${M}$ בבריכה ($n=1.33$). מעל הנורה, על פני המים, נראה עיגול מואר שממנו יוצא אור. מה רדיוס העיגול?`, a: [ans('R', 'm', r(R))], hint: 'בשולי העיגול הקרן פוגעת בזווית הקריטית. R = h·tanθc.', steps: [`$\\theta_c=\\arcsin\\frac1{1.33}\\approx${f(ac, 1)}^\\circ$`, `$R=${h}\\tan${f(ac, 1)}^\\circ\\approx${F(R)}${M}$`] }; },
  () => { const a = pick([30, 37, 53]); return { q: `קרן אור פוגעת בגוש זכוכית מלבני ($n=1.5$) בזווית $${a}^\\circ$, עוברת בו ויוצאת מהצד השני (מקביל). באיזו זווית היא יוצאת?`, a: [ans('זווית', '°', a)], hint: 'נכנסת ויוצאת דרך משטחים מקבילים: סנל פעמיים.', steps: [`כניסה: $\\sin${a}^\\circ=1.5\\sin\\beta$. יציאה: $1.5\\sin\\beta=\\sin\\gamma$.`, `לכן $\\sin\\gamma=\\sin${a}^\\circ$: יוצאת ב־$${a}^\\circ$, מקבילה לקרן המקורית (רק מוזזת).`] }; }
]]);
DD.refr = [
  () => ({ cap: 'החזרה', fig: `<div class="bigm sm">${U.tex('\\theta_i=\\theta_r')}</div>`, f: '\\theta_r=\\theta_i', steps: ['מהאנך!', 'כמו כדור מהקיר.'] }),
  () => ({ cap: 'n', fig: `<div class="bigm sm">${U.tex('v_{\\text{water}}=\\frac{3\\cdot10^8}{1.33}\\approx2.26\\cdot10^8')}</div>`, f: 'n=\\frac cv', steps: ['$n$ גדול: איטי.', 'תמיד $n\\ge1$.'] }),
  () => ({ cap: 'סנל', fig: `<div class="bigm sm">${U.tex('1\\cdot\\sin53^\\circ=1.33\\sin\\theta_2\\Rightarrow\\theta_2\\approx37^\\circ')}</div>`, f: 'n_1\\sin\\theta_1=n_2\\sin\\theta_2', steps: ['למים: לכיוון האנך.', 'מהמים: מתרחקת.'] }),
  () => ({ cap: 'קריטית', fig: `<div class="bigm sm">${U.tex('\\sin\\theta_c=\\frac1{1.5}\\Rightarrow\\theta_c\\approx41.8^\\circ')}</div>`, f: '\\theta>\\theta_c', steps: ['רק ביציאה מחומר צפוף.', 'מעליה הכול חוזר.'] })
];
U.W.refr = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="rfw"></div></div><div class="ctl">${U.slider('rf_a', 'זווית פגיעה', 0, 89, 1, 40, '°')}${U.slider('rf_n', 'n של החומר למטה', 1, 2.5, .05, 1.5, '')}<div class="row seg2" id="rf_t"><button type="button" class="btn soft sm" data-t="in" aria-pressed="true">מאוויר לחומר</button><button type="button" class="btn soft sm" data-t="out" aria-pressed="false">מהחומר לאוויר</button></div><div class="fb ok" id="rfr"></div></div></div>`;
  let dir = 'in'; el.querySelectorAll('#rf_t button').forEach(b => b.onclick = () => { dir = b.dataset.t; el.querySelectorAll('#rf_t button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  const draw = () => { const a = +el.querySelector('#rf_a').value, n = +el.querySelector('#rf_n').value, n1 = dir === 'in' ? 1 : n, n2 = dir === 'in' ? n : 1, s = n1 * Math.sin(a * PI / 180) / n2, tir = s > 1, b = tir ? null : Math.asin(s), O = [170, 110], R = 100, ar = a * PI / 180, inP = [O[0] - R * Math.sin(ar), O[1] - R * Math.cos(ar)], rfl = [O[0] + R * Math.sin(ar), O[1] - R * Math.cos(ar)], out = tir ? null : [O[0] + R * Math.sin(b), O[1] + R * Math.cos(b)];
    el.querySelector('#rfw').innerHTML = `<svg viewBox="0 0 340 220" class="plot" role="img" aria-label="שבירת אור" style="direction:ltr"><rect x="0" y="110" width="340" height="110" fill="color-mix(in srgb,#3a7adf ${dir === 'in' ? 18 : 18}%,transparent)"/><line x1="170" y1="5" x2="170" y2="215" stroke="var(--mute)" stroke-dasharray="4 4"/><line x1="${inP[0]}" y1="${inP[1]}" x2="170" y2="110" stroke="#e0a020" stroke-width="3.5"/><line x1="170" y1="110" x2="${rfl[0]}" y2="${rfl[1]}" stroke="#e0a020" stroke-width="${tir ? 3.5 : 1.5}" opacity="${tir ? 1 : .5}"/>${out ? `<line x1="170" y1="110" x2="${out[0]}" y2="${out[1]}" stroke="#e0a020" stroke-width="3"/>` : ''}<text x="8" y="22" class="fl">n = ${dir === 'in' ? '1' : f(n)}</text><text x="8" y="210" class="fl">n = ${dir === 'in' ? f(n) : '1'}</text></svg>`;
    if (dir === 'out') { el.querySelector('#rfw svg').innerHTML = el.querySelector('#rfw svg').innerHTML.replace(/<rect x="0" y="110"/, '<rect x="0" y="0"'); }
    const crit = dir === 'out' ? f(Math.asin(1 / n) * 180 / PI, 1) : null;
    el.querySelector('#rfr').innerHTML = U.M(tir ? `<b>החזרה גמורה!</b><span>הזווית גדולה מהזווית הקריטית ($${crit}^\\circ$): כל האור חוזר.</span>` : `<b>$${f(n1)}\\sin${a}^\\circ=${f(n2)}\\sin\\theta_2\\Rightarrow\\theta_2=${f(b * 180 / PI, 1)}^\\circ$</b><span>${dir === 'in' ? 'נכנסת לחומר צפוף: מתקרבת לאנך.' : `יוצאת לאוויר: מתרחקת מהאנך. זווית קריטית: $${crit}^\\circ$.`}</span>`); };
  sl(el, ['rf_a', 'rf_n'], draw); draw();
};

/* ================= 4. lenses and mirrors ================= */
C.T.lens = {
  title: 'עדשות ומראות', color: '#4a5aac', sum: 'עדשה מרכזת ומפזרת, מוקד, נוסחת העדשות $\\frac1f=\\frac1u+\\frac1v$, הגדלה, ודמות ממשית ומדומה.',
  kw: ['עדשה', 'עדשות', 'עדשה מרכזת', 'עדשה מפזרת', 'מוקד', 'אורך מוקד', 'נוסחת העדשות', 'הגדלה', 'דמות ממשית', 'דמות מדומה', 'מראה קעורה', 'זכוכית מגדלת'],
  intro: 'עדשה <b>מרכזת</b> (עבה במרכז) מאספת קרניים מקבילות לנקודה אחת: <b>המוקד</b>, במרחק $f$. עדשה <b>מפזרת</b> (דקה במרכז) מפזרת אותן. בעזרת נוסחה אחת מוצאים איפה תיווצר הדמות ומה גודלה.',
  blocks: [
    { h: 'נוסחת העדשות', lv: 'בסיסי', p: '$\\frac1f=\\frac1u+\\frac1v$: $u$ מרחק הגוף, $v$ מרחק הדמות. עדשה מרכזת: $f>0$. אם יוצא $v>0$, הדמות <b>ממשית</b> (בצד השני, אפשר להקרין אותה על מסך) והפוכה.' },
    { h: 'הגדלה', lv: 'בסיסי', p: '$m=\\frac vu$ (בגודל). $m>1$: הדמות גדולה מהגוף. גוף במרחק $2f$: דמות באותו גודל, גם היא ב־$2f$.' },
    { h: 'דמות מדומה', lv: 'כיתה י״ב', p: 'גוף <b>קרוב מהמוקד</b> ($u<f$) לעדשה מרכזת: יוצא $v<0$, דמות <b>מדומה</b>, ישרה ומוגדלת, באותו צד של הגוף. זו זכוכית מגדלת. בעדשה מפזרת ($f<0$) הדמות תמיד מדומה ומוקטנת.' },
    { h: 'מראות', lv: 'רמת מבחן', p: 'מראה קעורה מתנהגת כמו עדשה מרכזת: אותה נוסחה, עם $f=\\frac R2$ (חצי מרדיוס העקמומיות). ההבדל: דמות ממשית נוצרת <b>לפני</b> המראה. מראה קמורה (כמו בצמתים) כמו עדשה מפזרת.' }
  ],
  formulas: [['\\frac1f=\\frac1u+\\frac1v', 'נוסחת העדשות'], ['m=\\frac vu', 'הגדלה'], ['f=\\frac R2', 'מראה כדורית'], ['P=\\frac1f', 'עוצמה (דיופטר)']],
  table: { cap: 'עדשה מרכזת: איפה הגוף, מה הדמות', head: ['מרחק הגוף', 'הדמות'], rows: [['$u>2f$', 'ממשית, הפוכה, מוקטנת'], ['$u=2f$', 'ממשית, הפוכה, שווה'], ['$f<u<2f$', 'ממשית, הפוכה, מוגדלת'], ['$u=f$', 'אין (באינסוף)'], ['$u<f$', 'מדומה, ישרה, מוגדלת']] },
  widget: 'lens', exGen: 'lensEx', ex: { q: '', steps: [] },
  traps: ['שוכחים להפוך בסוף: $\\frac1v=0.05$ זה $v=20$.', 'בעדשה מפזרת מציבים $f$ חיובי.', 'מבלבלים בין ממשית (ניתן להקרנה) למדומה.']
};
Q.lensEx = () => { const fq = ri(5, 40), u = fq + ri(2, 60), v = 1 / (1 / fq - 1 / u); return { q: `גוף נמצא במרחק $${u}$ ס"מ מעדשה מרכזת עם אורך מוקד $${fq}$ ס"מ. איפה תיווצר הדמות, ומה ההגדלה?`, a: [ans('v', 'ס"מ', r(v)), ans('m', '', r(v / u))], hint: '1/v = 1/f − 1/u.', steps: [`$\\frac1v=\\frac1{${fq}}-\\frac1{${u}}\\Rightarrow v=${F(v)}$ ס"מ (ממשית, הפוכה)`, `$m=\\frac{${F(v)}}{${u}}=${F(v / u)}$`] }; };
reg('lens', [[
  () => Q.lensEx(),
  () => { const fq = ri(4, 60); return { q: `גוף נמצא במרחק $${2 * fq}$ ס"מ מעדשה מרכזת עם מוקד $${fq}$ ס"מ. איפה הדמות, ומה גודלה ביחס לגוף?`, a: [ans('v', 'ס"מ', 2 * fq), ans('m', '', 1)], hint: 'u = 2f.', steps: [`$\\frac1v=\\frac1{${fq}}-\\frac1{${2 * fq}}=\\frac1{${2 * fq}}$: $v=${2 * fq}$`, 'אותו גודל, הפוכה.'] }; },
  () => { const fq = ri(10, 100); return { q: `מה העוצמה (בדיופטר) של עדשה עם אורך מוקד $${fq}$ ס"מ?`, a: [ans('P', 'D', r(100 / fq))], hint: 'P = 1/f, עם f במטרים.', steps: [`$P=\\frac1{${fq / 100}}=${F(100 / fq)}\\,\\text{D}$`] }; }
], [
  () => { const fq = ri(8, 40), u = ri(2, fq - 2), v = 1 / (1 / fq - 1 / u); return { q: `זכוכית מגדלת (עדשה מרכזת, $f=${fq}$ ס"מ) מוחזקת $${u}$ ס"מ מעל מכתב. איפה הדמות, ופי כמה המכתב נראה גדול?`, a: [ans('v', 'ס"מ', r(v)), ans('m', '', r(Math.abs(v / u)))], hint: 'u < f: דמות מדומה, v שלילי.', steps: [`$\\frac1v=\\frac1{${fq}}-\\frac1{${u}}\\Rightarrow v=${F(v)}$ ס"מ (שלילי: מדומה, באותו צד)`, `$m=\\left|\\frac{${F(v)}}{${u}}\\right|=${F(Math.abs(v / u))}$, ישרה`] }; },
  () => { const fq = -ri(5, 40), u = ri(5, 80), v = 1 / (1 / fq - 1 / u); return { q: `גוף במרחק $${u}$ ס"מ מעדשה מפזרת עם $f=${fq}$ ס"מ. איפה הדמות, ומה ההגדלה?`, a: [ans('v', 'ס"מ', r(v)), ans('m', '', r(Math.abs(v / u)))], hint: 'במפזרת f שלילי.', steps: [`$\\frac1v=\\frac1{${fq}}-\\frac1{${u}}\\Rightarrow v=${F(v)}$ ס"מ`, `מדומה, ישרה, מוקטנת: $m=${F(Math.abs(v / u))}$`] }; }
], [
  () => { const m = ri(2, 5), fq = 5 * ri(2, 8), u = fq * (m + 1) / m, v = m * u; return { q: `מקרן מקרין שקופית על מסך, והדמות גדולה פי $${m}$ מהשקופית. אורך המוקד של העדשה $${fq}$ ס"מ. מה המרחק מהשקופית לעדשה, ומהעדשה למסך?`, a: [ans('u', 'ס"מ', r(u)), ans('v', 'ס"מ', r(v))], hint: 'v = ' + m + 'u, ומציבים בנוסחת העדשות.', steps: [`$\\frac1{${fq}}=\\frac1u+\\frac1{${m}u}=\\frac{${m + 1}}{${m}u}\\Rightarrow u=${F(u)}$`, `$v=${m}u=${F(v)}$ ס"מ`] }; },
  () => { const R = 2 * ri(5, 40), fq = R / 2, u = fq + ri(2, 40), v = 1 / (1 / fq - 1 / u); return { q: `מראה קעורה עם רדיוס עקמומיות $${R}$ ס"מ. גוף לפניה במרחק $${u}$ ס"מ. איפה הדמות?`, a: [ans('v', 'ס"מ', r(v))], hint: 'f = R/2, אותה נוסחה כמו בעדשה.', steps: [`$f=${fq}$`, `$\\frac1v=\\frac1{${fq}}-\\frac1{${u}}\\Rightarrow v=${F(v)}$ ס"מ, לפני המראה (ממשית)`] }; },
  () => { const D = 10 * ri(8, 20), fq = 5 * ri(2, Math.floor(D / 20)), disc = D * D - 4 * D * fq; if (disc <= 0) return Q.lens[2][2](); const u1 = (D - sq(disc)) / 2; return { q: `המרחק בין נר למסך קבוע: $${D}$ ס"מ. מזיזים ביניהם עדשה מרכזת עם $f=${fq}$ ס"מ. באיזה מרחק מהנר (הקרוב) תתקבל דמות חדה?`, a: [ans('u', 'ס"מ', r(u1))], hint: 'u + v = ' + D + ', ומציבים בנוסחה: משוואה ריבועית.', steps: [`$\\frac1u+\\frac1{${D}-u}=\\frac1{${fq}}\\Rightarrow u^2-${D}u+${D * fq}=0$`, `$u=${F(u1)}$ (ויש פתרון שני: $${F(D - u1)}$)`] }; }
]]);
DD.lens = [
  () => ({ cap: 'הנוסחה', fig: `<div class="bigm sm">${U.tex('\\frac1{10}=\\frac1{15}+\\frac1v\\Rightarrow v=30')}</div>`, f: '\\frac1f=\\frac1u+\\frac1v', steps: ['$v>0$: ממשית.', 'הפוכה.'] }),
  () => ({ cap: 'הגדלה', fig: `<div class="bigm sm">${U.tex('m=\\frac{30}{15}=2')}</div>`, f: 'm=\\frac vu', steps: ['פי 2.', 'ב־$2f$: פי 1.'] }),
  () => ({ cap: 'זכוכית מגדלת', fig: `<div class="bigm sm">${U.tex('u=6,\\;f=10:\\;v=-15,\\;m=2.5')}</div>`, f: 'v<0', steps: ['מדומה.', 'ישרה ומוגדלת.'] }),
  () => ({ cap: 'מראה', fig: `<div class="bigm sm">${U.tex('f=\\frac R2')}</div>`, f: 'f=\\frac R2', steps: ['קעורה כמו מרכזת.', 'קמורה כמו מפזרת.'] })
];
U.W.lens = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="lnw"></div></div><div class="ctl">${U.slider('ln_u', 'מרחק הגוף u', 2, 40, 1, 25, ' cm')}${U.slider('ln_f', 'אורך מוקד f', 5, 15, 1, 10, ' cm')}<div class="fb ok" id="lnr"></div></div></div>`;
  const draw = () => { const u = +el.querySelector('#ln_u').value, fq = +el.querySelector('#ln_f').value, v = u === fq ? Infinity : 1 / (1 / fq - 1 / u), m = -v / u, s = 4, X = 170, Y = 110, h = 30, ox = X - u * s, ix = X + v * s, ih = m * h;
    el.querySelector('#lnw').innerHTML = `<svg viewBox="0 0 340 220" class="plot" role="img" aria-label="עדשה מרכזת" style="direction:ltr"><line x1="0" y1="${Y}" x2="340" y2="${Y}" stroke="var(--mute)"/><ellipse cx="${X}" cy="${Y}" rx="6" ry="80" fill="color-mix(in srgb,#3a7adf 25%,transparent)" stroke="#3a7adf" stroke-width="2"/>${[X - fq * s, X + fq * s].map(x => `<circle cx="${x}" cy="${Y}" r="4" fill="var(--ink)"/>`).join('')}<line x1="${ox}" y1="${Y}" x2="${ox}" y2="${Y - h}" stroke="#d9772b" stroke-width="4"/>${isFinite(v) && Math.abs(ix) < 2000 ? `<line x1="${ix}" y1="${Y}" x2="${ix}" y2="${Y - ih}" stroke="${v > 0 ? '#c2532f' : '#c2532f'}" stroke-width="4" ${v < 0 ? 'stroke-dasharray="5 4"' : ''}/><line x1="${ox}" y1="${Y - h}" x2="${X}" y2="${Y - h}" stroke="#e0a020" stroke-width="1.5"/><line x1="${X}" y1="${Y - h}" x2="${v > 0 ? ix : X + 200}" y2="${v > 0 ? Y - ih : Y - h + 200 * h / (fq * s)}" stroke="#e0a020" stroke-width="1.5"/><line x1="${ox}" y1="${Y - h}" x2="${v > 0 ? ix : X + 100}" y2="${v > 0 ? Y - ih : Y - h + 100 * h / (u * s)}" stroke="#e0a020" stroke-width="1.5"/>` : ''}</svg>`;
    el.querySelector('#lnr').innerHTML = U.M(!isFinite(v) ? '<b>הגוף במוקד: אין דמות</b><span>הקרניים יוצאות מקבילות.</span>' : `<b>$v=${f(v, 1)}$ ס"מ, $\\;m=${f(Math.abs(v / u), 2)}$</b><span>${v > 0 ? 'ממשית והפוכה' : 'מדומה וישרה (מקווקו): זכוכית מגדלת'}${Math.abs(v / u) > 1 ? ', מוגדלת' : ', מוקטנת'}.</span>`); };
  sl(el, ['ln_u', 'ln_f'], draw); draw();
};

/* ================= 5. photoelectric effect ================= */
C.T.photo = {
  title: 'האפקט הפוטואלקטרי', color: '#8a4a6a', sum: 'אור כחלקיקים (פוטונים) $E=hf=\\frac{hc}\\lambda$, פונקציית עבודה, אנרגיה קינטית מקסימלית $K=hf-W$, ותדירות סף.',
  kw: ['אפקט פוטואלקטרי', 'פוטון', 'פוטונים', 'פונקציית עבודה', 'תדירות סף', 'קבוע פלאנק', 'אלקטרון וולט', 'אנרגיה קינטית', 'מתח עצירה', 'אור כחלקיק', 'איינשטיין'],
  intro: 'מאירים על מתכת ואלקטרונים עפים ממנה. ההפתעה: אור <b>חזק</b> בצבע אדום לא משחרר אף אלקטרון, ואור <b>חלש</b> סגול כן. איינשטיין הסביר: אור מגיע במנות, <b>פוטונים</b>, וכל פוטון מוסר את האנרגיה שלו לאלקטרון אחד. מה שחשוב הוא האנרגיה של פוטון אחד, כלומר התדירות.',
  blocks: [
    { h: 'אנרגיית פוטון', lv: 'בסיסי', p: '$E=hf=\\frac{hc}{\\lambda}$. ביחידות נוחות: $E[\\text{eV}]=\\frac{1240}{\\lambda[\\text{nm}]}$. אור סגול ($400\\,\\text{nm}$): $3.1\\,\\text{eV}$. אדום ($700\\,\\text{nm}$): $1.77\\,\\text{eV}$.' },
    { h: 'פונקציית עבודה', lv: 'בסיסי', p: 'כדי לשחרר אלקטרון צריך אנרגיה מינימלית $W$ (פונקציית העבודה של המתכת). אם $E_{\\text{photon}}<W$, לא קורה כלום, <b>לא משנה כמה חזק האור</b>.' },
    { h: 'משוואת איינשטיין', lv: 'כיתה י״ב', p: 'מה שנשאר הופך לאנרגיה קינטית: $K_{\\max}=hf-W$. מתח העצירה (שעוצר את המהירים ביותר): $eV_s=K_{\\max}$, כלומר $V_s$ בוולטים = $K_{\\max}$ ב־eV. תדירות סף: $f_0=\\frac Wh$.' },
    { h: 'עוצמה מול תדירות', lv: 'רמת מבחן', p: 'אור חזק יותר (באותה תדירות) = <b>יותר פוטונים</b> = יותר אלקטרונים (זרם גדול יותר), אבל באותה $K_{\\max}$. תדירות גבוהה יותר = $K_{\\max}$ גדולה יותר. גרף $K_{\\max}$ מול $f$: קו ישר עם שיפוע $h$.' }
  ],
  formulas: [['E=hf=\\frac{hc}\\lambda', 'אנרגיית פוטון'], ['E[\\text{eV}]=\\frac{1240}{\\lambda[\\text{nm}]}', 'קיצור שימושי'], ['K_{\\max}=hf-W', 'איינשטיין'], ['eV_s=K_{\\max}', 'מתח עצירה'], ['f_0=\\frac Wh', 'תדירות סף']],
  table: { cap: 'מה משנה מה', head: ['משנים', '$K_{\\max}$', 'מספר אלקטרונים'], rows: [['עוצמה ↑', 'לא משתנה', 'גדל'], ['תדירות ↑', 'גדלה', 'לא בהכרח'], ['מתכת עם $W$ גדול', 'קטנה', '']] },
  widget: 'photo', exGen: 'photoEx', ex: { q: '', steps: [] },
  traps: ['חושבים שאור חזק משחרר אלקטרונים גם מתחת לסף.', 'שוכחים להמיר ננומטר ל־eV.', 'כותבים $K=hf+W$ במקום מינוס.']
};
Q.photoEx = () => { const lam = 10 * ri(20, 55), W = pick([1.9, 2.1, 2.3, 2.5, 2.8, 3.2, 4.3]), E = 1240 / lam, K = E - W; if (K <= 0) return Q.photoEx(); return { q: `אור באורך גל $${lam}${NM}$ פוגע במתכת עם פונקציית עבודה $${W}${EV}$. מה האנרגיה של כל פוטון, ומה האנרגיה הקינטית המקסימלית של האלקטרונים (ב־eV)?`, a: [ans('E', 'eV', r(E)), ans('K', 'eV', r(K))], hint: 'E = 1240/λ, K = E − W.', steps: [`$E=\\frac{1240}{${lam}}=${F(E)}${EV}$`, `$K_{\\max}=${F(E)}-${W}=${F(K)}${EV}$`] }; };
reg('photo', [[
  () => { const lam = 10 * ri(10, 80); return { q: `מה האנרגיה של פוטון באורך גל $${lam}${NM}$ (ב־eV)?`, a: [ans('E', 'eV', r(1240 / lam))], hint: 'E = 1240/λ.', steps: [`$E=\\frac{1240}{${lam}}=${F(1240 / lam)}${EV}$`] }; },
  () => Q.photoEx(),
  () => { const k = pick([0, 1, 2]), Qs = ['מגדילים את עוצמת האור (באותה תדירות, מעל הסף). מה קורה?', 'מאירים על מתכת באור מתחת לתדירות הסף, אבל חזק מאוד. מה קורה?', 'מה האפקט הפוטואלקטרי הוכיח?'], O = [['יותר אלקטרונים, אותה אנרגיה מקסימלית', 'אלקטרונים מהירים יותר', 'פחות אלקטרונים', 'שום שינוי'], ['לא משתחררים אלקטרונים', 'משתחררים אלקטרונים איטיים', 'משתחררים אחרי זמן', 'המתכת מתחממת ומשחררת'], ['שאור מגיע במנות (פוטונים)', 'שאור הוא רק גל', 'שלאלקטרון אין מטען', 'שאור איטי במתכת']], E = ['כל פוטון משחרר אלקטרון אחד. יותר פוטונים, יותר אלקטרונים, אבל לכל אחד אותה אנרגיה.', 'כל פוטון לבד חלש מדי, וכמה פוטונים לא "מתחברים".', 'אור מתנהג גם כחלקיקים.']; return { q: Qs[k], mc: shuffleMC(O[k], 0), hint: 'פוטון אחד → אלקטרון אחד.', steps: [E[k]] }; }
], [
  () => { const W = pick([1.9, 2.1, 2.3, 2.5, 3.1, 4.1, 4.5, 4.97]); return { q: `פונקציית העבודה של מתכת $${W}${EV}$. מה אורך הגל המקסימלי (בננומטר) שעוד משחרר ממנה אלקטרונים?`, a: [ans('λ', 'nm', r(1240 / W))], hint: 'בסף: E = W, λ = 1240/W.', steps: [`$\\lambda_0=\\frac{1240}{${W}}=${F(1240 / W)}${NM}$`] }; },
  () => { const lam = 10 * ri(15, 45), Vs = ri(2, 20) / 10, W = 1240 / lam - Vs; if (W <= .5) return Q.photo[1][1](); return { q: `אור באורך גל $${lam}${NM}$ פוגע במתכת. מתח העצירה $${Vs}\\,\\text{V}$. מה פונקציית העבודה של המתכת?`, a: [ans('W', 'eV', r(W))], hint: 'K_max = eVs, W = E − K.', steps: [`$K_{\\max}=${Vs}${EV}$`, `$W=\\frac{1240}{${lam}}-${Vs}=${F(W)}${EV}$`] }; }
], [
  () => { const W = pick([2.1, 2.3, 2.5]), l1 = 10 * ri(25, 40), l2 = 10 * ri(15, 24), K1 = 1240 / l1 - W, K2 = 1240 / l2 - W; if (K1 <= 0) return Q.photo[2][0](); return { q: `מאירים על אותה מתכת ($W=${W}${EV}$) פעם באור $${l1}${NM}$ ופעם באור $${l2}${NM}$. בכמה eV גדולה האנרגיה הקינטית המקסימלית בפעם השנייה?`, a: [ans('ΔK', 'eV', r(K2 - K1))], hint: 'ההפרש תלוי רק באנרגיות הפוטונים.', steps: [`$K_1=${F(K1)}$, $K_2=${F(K2)}$`, `$\\Delta K=${F(K2 - K1)}${EV}$ ($=1240\\left(\\frac1{${l2}}-\\frac1{${l1}}\\right)$)`] }; },
  () => { const P = ri(1, 20) / 10, lam = 10 * ri(40, 70), Eph = 1240 / lam * 1.6e-19, n = P * 1e-3 / Eph / 1e15; return { q: `לייזר בהספק $${P}\\,\\text{mW}$ פולט אור באורך גל $${lam}${NM}$. כמה פוטונים הוא פולט בשנייה? (ביחידות של $10^{15}$; $1\\,\\text{eV}=1.6\\cdot10^{-19}\\,\\text{J}$)`, a: [ans('N', '10¹⁵', r(n))], hint: 'N = P / E_photon.', steps: [`$E=\\frac{1240}{${lam}}${EV}=${F(1240 / lam)}\\cdot1.6\\cdot10^{-19}\\,\\text{J}$`, `$N=\\frac{${P}\\cdot10^{-3}}{E}\\approx${F(n)}\\cdot10^{15}$`] }; }
]]);
DD.photo = [
  () => ({ cap: 'פוטון', fig: `<div class="bigm sm">${U.tex('\\lambda=400\\,\\text{nm}\\Rightarrow E=3.1\\,\\text{eV}')}</div>`, f: 'E=\\frac{1240}\\lambda', steps: ['קצר יותר: אנרגטי יותר.', 'סגול חזק מאדום.'] }),
  () => ({ cap: 'סף', fig: `<div class="bigm sm">${U.tex('E<W\\Rightarrow\\text{nothing}')}</div>`, f: 'W', steps: ['פוטון חלש מדי?', 'אין אלקטרונים, בכל עוצמה.'] }),
  () => ({ cap: 'איינשטיין', fig: U.cart({ id: 'ph3', w: 300, h: 200, x0: 0, x1: 12, y0: -3, y1: 4, segs: [{ p: [[5.5, 0], [12, 2.7]], c: 'var(--brand2)', w: 3 }, { p: [[0, -2.3], [5.5, 0]], c: 'var(--brand2)', w: 2, dash: 1 }], pts: [{ x: 5.5, y: 0, c: '#d9772b' }] }), f: 'K=hf-W', steps: ['קו ישר, שיפוע $h$.', 'חותך ב־$f_0$.'] }),
  () => ({ cap: 'עוצמה', fig: `<div class="bigm sm">${U.tex('I\\uparrow:\\;N_e\\uparrow,\\;K_{\\max}=\\text{const}')}</div>`, f: 'N', steps: ['יותר פוטונים.', 'אותה אנרגיה לכל אחד.'] })
];
U.W.photo = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="pow"></div></div><div class="ctl">${U.slider('po_l', 'אורך גל', 200, 700, 10, 400, ' nm')}${U.slider('po_i', 'עוצמה', 1, 10, 1, 4, '')}${U.slider('po_w', 'פונקציית עבודה W', 1.5, 5, .1, 2.3, ' eV')}<div class="fb ok" id="por"></div></div></div>`;
  let t0 = 0;
  const col = l => l < 380 ? '#9a6adf' : l < 450 ? '#7a4adf' : l < 495 ? '#3a7adf' : l < 570 ? '#3ab04a' : l < 590 ? '#e0c020' : l < 620 ? '#f08a20' : '#e03a2a';
  const paint = ts => { const lam = +el.querySelector('#po_l').value, I = +el.querySelector('#po_i').value, W = +el.querySelector('#po_w').value, E = 1240 / lam, K = E - W, t = ((ts - t0) / 1000) % 2; let s = `<rect x="200" y="40" width="20" height="140" fill="var(--mute)"/>`;
    for (let i = 0; i < I; i++) { const y = 50 + i * 13, x = 20 + ((t * 120 + i * 23) % 180); s += `<circle cx="${x}" cy="${y}" r="4" fill="${col(lam)}"/>`; if (K > 0) { const ex = 224 + ((t * 40 * Math.sqrt(K) + i * 17) % 110); s += `<circle cx="${ex}" cy="${y + 4}" r="3.5" fill="#2f6fb3"/>`; } }
    el.querySelector('#pow').innerHTML = `<svg viewBox="0 0 340 220" class="plot" role="img" aria-label="פוטונים פוגעים במתכת" style="direction:ltr">${s}</svg>`;
    el.querySelector('#por').innerHTML = U.M(K > 0 ? `<b>$K_{\\max}=${f(E, 2)}-${f(W, 1)}=${f(K, 2)}${EV}$</b><span>מספר האלקטרונים תלוי בעוצמה. המהירות שלהם תלויה רק באורך הגל.</span>` : `<b>אין אלקטרונים!</b><span>אנרגיית פוטון $${f(E, 2)}${EV}$ קטנה מ־$W$. גם עוצמה מקסימלית לא תעזור.</span>`); };
  const loop = ts => { if (!el.isConnected) return; if (!t0) t0 = ts; paint(ts); requestAnimationFrame(loop); };
  sl(el, ['po_l', 'po_i', 'po_w'], () => {}); requestAnimationFrame(loop);
};

/* ================= 6. the Bohr model ================= */
C.T.bohr = {
  title: 'מודל בוהר', color: '#7a4a7a', sum: 'רמות אנרגיה במימן $E_n=-\\frac{13.6}{n^2}\\,\\text{eV}$, מעברים בין רמות, פליטה ובליעה של פוטונים, וקווי ספקטרום.',
  kw: ['מודל בוהר', 'רמות אנרגיה', 'אטום מימן', 'ספקטרום', 'קווי ספקטרום', 'פליטה', 'בליעה', 'יינון', 'מצב יסוד', 'מעורר', 'בלמר'],
  intro: 'למה כל גז זוהר בצבעים מסוימים בלבד? בוהר הציע שהאלקטרון באטום יכול להיות רק ב<b>רמות אנרגיה מסוימות</b>, כמו מדרגות ולא רמפה. כשהוא קופץ ממדרגה גבוהה לנמוכה, הוא פולט פוטון שהאנרגיה שלו היא בדיוק הפרש המדרגות. לכן רק צבעים מסוימים.',
  blocks: [
    { h: 'רמות במימן', lv: 'בסיסי', p: '$E_n=-\\frac{13.6}{n^2}\\,\\text{eV}$: $E_1=-13.6$ (מצב יסוד), $E_2=-3.4$, $E_3=-1.51$, $E_4=-0.85$. הסימן שלילי כי האלקטרון קשור. $E=0$: האלקטרון השתחרר (יינון).' },
    { h: 'פליטה ובליעה', lv: 'בסיסי', p: 'ירידה מ־$n_i$ ל־$n_f$: נפלט פוטון עם $E=E_i-E_f$. בליעה: רק פוטון עם <b>בדיוק</b> הפרש של שתי רמות ייבלע. אנרגיית יינון ממצב היסוד: $13.6\\,\\text{eV}$.' },
    { h: 'מאנרגיה לאורך גל', lv: 'כיתה י״ב', p: '$\\lambda[\\text{nm}]=\\frac{1240}{\\Delta E[\\text{eV}]}$. מ־3 ל־2: $\\Delta E=1.89\\,\\text{eV}$, $\\lambda=656\\,\\text{nm}$, אדום. כל המעברים ל־$n=2$ (סדרת בלמר) נותנים אור נראה.' },
    { h: 'כמה קווים', lv: 'רמת מבחן', p: 'אלקטרון ברמה $n$ יכול לרדת בכמה דרכים. מספר הקווים האפשריים: $\\frac{n(n-1)}2$. מ־$n=4$: 6 קווים. הקצר ביותר באורך גל: הקפיצה הגדולה ביותר.' }
  ],
  formulas: [['E_n=-\\frac{13.6}{n^2}', 'רמות במימן (eV)'], ['E_\\gamma=E_i-E_f', 'פוטון נפלט'], ['\\lambda=\\frac{1240}{\\Delta E}', 'אורך גל (nm)'], ['\\frac{n(n-1)}2', 'מספר קווים']],
  table: { cap: 'רמות האנרגיה במימן', head: ['$n$', '$E_n$ (eV)'], rows: [['1', '$-13.6$'], ['2', '$-3.4$'], ['3', '$-1.51$'], ['4', '$-0.85$'], ['$\\infty$', '$0$']] },
  widget: 'bohr', exGen: 'bohrEx', ex: { q: '', steps: [] },
  traps: ['שוכחים שהאנרגיות שליליות, ומחסרים בסדר הלא נכון.', 'חושבים שכל פוטון נבלע. רק הפרש מדויק של רמות!', 'מערבבים בין רמה $n$ לאנרגיה שלה.']
};
const En = (n, Z = 1) => -13.6 * Z * Z / (n * n), ION = ['מימן', 'יון הליום $\\text{He}^+$', 'יון ליתיום $\\text{Li}^{2+}$'];
Q.bohrEx = () => { let ni, nf; do { ni = ri(2, 7); nf = ri(1, ni - 1); } while (ni === nf); const dE = En(ni) - En(nf); return { q: `אלקטרון באטום מימן יורד מרמה $n=${ni}$ לרמה $n=${nf}$. מה האנרגיה של הפוטון הנפלט, ומה אורך הגל שלו?`, a: [ans('E', 'eV', r(dE)), ans('λ', 'nm', r(1240 / dE))], hint: 'Eₙ = −13.6/n². הפרש, ואז 1240/E.', steps: [`$E_{${ni}}=${F(En(ni))}$, $\\;E_{${nf}}=${F(En(nf))}$`, `$E_\\gamma=${F(dE)}${EV}$`, `$\\lambda=\\frac{1240}{${F(dE)}}=${F(1240 / dE)}${NM}$`] }; };
Q.bohrZ = () => { const Z = ri(2, 3); let ni, nf; do { ni = ri(2, 6); nf = ri(1, ni - 1); } while (ni === nf); const dE = En(ni, Z) - En(nf, Z); return { q: `במודל בוהר, ל${ION[Z - 1]} (עם אלקטרון אחד) הרמות הן $E_n=-\\frac{13.6\\cdot${Z * Z}}{n^2}\\,\\text{eV}$. מה אורך הגל של הפוטון במעבר מ־$n=${ni}$ ל־$n=${nf}$?`, a: [ans('λ', 'nm', r(1240 / dE))], hint: 'כמו במימן, רק כפול Z² = ' + Z * Z + '.', steps: [`$\\Delta E=13.6\\cdot${Z * Z}\\left(\\frac1{${nf * nf}}-\\frac1{${ni * ni}}\\right)=${F(dE)}${EV}$`, `$\\lambda=\\frac{1240}{${F(dE)}}=${F(1240 / dE)}${NM}$`] }; };
reg('bohr', [[
  () => { const n = ri(1, 8); return { q: `מה האנרגיה של רמה $n=${n}$ באטום המימן (ב־eV)?`, a: [ans('E', 'eV', r(En(n)))], hint: 'Eₙ = −13.6/n².', steps: [`$E_{${n}}=-\\frac{13.6}{${n * n}}=${F(En(n))}${EV}$`] }; },
  () => Q.bohrEx(),
  () => { const n = ri(2, 7); return { q: `אלקטרון נמצא ברמה $n=${n}$ באטום מימן. כמה קווי פליטה שונים אפשר לראות כשהוא חוזר למצב היסוד?`, a: [ans('קווים', '', n * (n - 1) / 2)], hint: 'n(n − 1)/2.', steps: [`$\\frac{${n}\\cdot${n - 1}}2=${n * (n - 1) / 2}$`] }; }
], [
  () => Q.bohrZ(),
  () => { const n = ri(1, 3), lam = ri(20, n === 1 ? 90 : 300), KE = 1240 / lam - 13.6 / (n * n); if (KE <= 0.05) return Q.bohrZ(); return { q: `פוטון באורך גל $${lam}\\,\\text{nm}$ פוגע באטום מימן שהאלקטרון שלו ברמה $n=${n}$ ומיינן אותו. מה האנרגיה הקינטית של האלקטרון שיוצא?`, a: [ans('E_k', 'eV', r(KE))], hint: 'אנרגיית הפוטון פחות אנרגיית היינון מהרמה.', steps: [`$E=\\frac{1240}{${lam}}=${F(1240 / lam)}${EV}$`, `$E_k=${F(1240 / lam)}-\\frac{13.6}{${n * n}}=${F(KE)}${EV}$`] }; },
  () => { const n = ri(1, 6); return { q: `כמה אנרגיה צריך כדי ליינן אטום מימן שהאלקטרון שלו ברמה $n=${n}$?`, a: [ans('E', 'eV', r(-En(n)))], hint: 'מהרמה ל־E = 0.', steps: [`$0-(${F(En(n))})=${F(-En(n))}${EV}$`] }; },
  () => { const nf = 1, opts = [2, 3, 4], target = pick(opts), Eg = r(En(target) - En(1)), wrong = r(Eg + pick([.7, 1.2, -1.1])); const isAbs = pick([1, 0]), Eu = isAbs ? Eg : wrong; return { q: `אטום מימן במצב היסוד. פוגע בו פוטון עם אנרגיה $${Eu}${EV}$. האם הוא ייבלע?`, mc: shuffleMC(['כן', 'לא'], isAbs ? 0 : 1), hint: 'צריך בדיוק הפרש בין 1 לרמה אחרת: 10.2, 12.09, 12.75...', steps: [`$E_2-E_1=10.2$, $\\;E_3-E_1=12.09$, $\\;E_4-E_1=12.75$`, isAbs ? `$${Eu}$ מתאים בדיוק: נבלע, והאלקטרון עולה ל־$n=${target}$.` : `$${Eu}$ לא מתאים לאף הפרש: לא נבלע.`] }; }
], [
  () => { const n = ri(3, 6), dE = En(n) - En(1), lmin = 1240 / dE, dE2 = En(n) - En(n - 1), lmax = 1240 / dE2; return { q: `אטומי מימן מעוררים לרמה $n=${n}$. מה אורך הגל הקצר ביותר ומה הארוך ביותר בספקטרום הפליטה?`, a: [ans('הקצר', 'nm', r(lmin)), ans('הארוך', 'nm', r(lmax))], hint: 'קצר = קפיצה גדולה (ל־1). ארוך = קפיצה קטנה (ל־' + (n - 1) + ').', steps: [`קצר: ${n}→1, $\\Delta E=${F(dE)}$, $\\lambda=${F(lmin)}${NM}$`, `ארוך: ${n}→${n - 1}, $\\Delta E=${F(dE2)}$, $\\lambda=${F(lmax)}${NM}$`] }; },
  () => { const Eph = pick([12.09, 12.75, 10.2, 13.06]), n = Math.round(Math.sqrt(13.6 / (13.6 - Eph))); return { q: `אטום מימן במצב היסוד בולע פוטון של $${Eph}${EV}$. לאיזו רמה עולה האלקטרון?`, a: [ans('n', '', n)], hint: 'E₁ + ' + Eph + ' = Eₙ, ואז n = √(13.6/|Eₙ|).', steps: [`$E_n=-13.6+${Eph}=${F(-13.6 + Eph)}$`, `$n^2=\\frac{13.6}{${F(13.6 - Eph)}}\\approx${n * n}\\Rightarrow n=${n}$`] }; }
]]);
DD.bohr = [
  () => ({ cap: 'מדרגות', fig: `<div class="bigm sm">${U.tex('-13.6,\\;-3.4,\\;-1.51,\\;-0.85,\\dots,0')}</div>`, f: 'E_n', steps: ['רק ערכים מסוימים.', 'צפוף יותר למעלה.'] }),
  () => ({ cap: 'פליטה', fig: `<div class="bigm sm">${U.tex('E_\\gamma=E_3-E_2=1.89\\,\\text{eV}')}</div>`, f: 'E_i-E_f', steps: ['יורד: פולט.', 'עולה: בולע.'] }),
  () => ({ cap: 'צבע', fig: `<div class="bigm sm">${U.tex('\\frac{1240}{1.89}=656\\,\\text{nm}')}</div>`, f: '\\lambda', steps: ['אדום.', 'סדרת בלמר נראית.'] }),
  () => ({ cap: 'קווים', fig: `<div class="bigm sm">${U.tex('n=4:\\;\\frac{4\\cdot3}2=6')}</div>`, f: '\\frac{n(n-1)}2', steps: ['כל זוג רמות.', 'קו אחד.'] })
];
U.W.bohr = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="bhw"></div></div><div class="ctl">${U.slider('bh_i', 'רמה התחלתית', 2, 6, 1, 3, '')}${U.slider('bh_f', 'רמה סופית', 1, 5, 1, 2, '')}<div class="fb ok" id="bhr"></div></div></div>`;
  const col = l => l < 380 ? '#9a6adf' : l < 450 ? '#7a4adf' : l < 495 ? '#3a7adf' : l < 570 ? '#3ab04a' : l < 590 ? '#e0c020' : l < 620 ? '#f08a20' : l < 750 ? '#e03a2a' : '#999';
  const draw = () => { let ni = +el.querySelector('#bh_i').value, nf = +el.querySelector('#bh_f').value; if (nf >= ni) { nf = ni - 1; el.querySelector('#bh_f').value = nf; el.querySelector('#bh_fo').textContent = nf; } const Y = n => 232 - Math.pow((En(n) + 13.6) / 13.6, 8) * 212, dE = En(ni) - En(nf), lam = 1240 / dE;
    el.querySelector('#bhw').innerHTML = `<svg viewBox="0 0 340 250" class="plot" role="img" aria-label="רמות אנרגיה" style="direction:ltr"><text x="330" y="18" class="fl" text-anchor="start" opacity=".55" style="direction:rtl">לא בקנה מידה</text>${[1, 2, 3, 4, 5, 6].map(n => `<line x1="60" y1="${Y(n)}" x2="260" y2="${Y(n)}" stroke="var(--ink)" stroke-width="2"/><text x="20" y="${Y(n) + 4}" class="fl">n=${n}</text><text x="268" y="${Y(n) + 4}" class="fl">${f(En(n), 2)}</text>`).join('')}<line x1="160" y1="${Y(ni)}" x2="160" y2="${Y(nf)}" stroke="${col(lam)}" stroke-width="4"/><circle cx="160" cy="${Y(nf)}" r="6" fill="#2f6fb3"/></svg>`;
    el.querySelector('#bhr').innerHTML = U.M(`<b>$E_\\gamma=${f(dE, 2)}${EV}$, $\\;\\lambda=${f(lam, 0)}${NM}$</b><span>${lam >= 380 && lam <= 750 ? 'אור נראה!' : lam < 380 ? 'אולטרה־סגול (לא נראה).' : 'אינפרה־אדום (לא נראה).'}</span>`); };
  sl(el, ['bh_i', 'bh_f'], draw); draw();
};

/* ================= 7. radioactivity and half-life ================= */
C.T.radio = {
  title: 'רדיואקטיביות וזמן מחצית חיים', color: '#9a4a5a', sum: 'קרינת אלפא, ביתא וגמא, תגובות גרעיניות (שימור מספר מסה ומטען), וזמן מחצית חיים $N=N_0\\left(\\frac12\\right)^{t/T}$.',
  kw: ['רדיואקטיביות', 'זמן מחצית חיים', 'אלפא', 'ביתא', 'גמא', 'דעיכה רדיואקטיבית', 'גרעין', 'איזוטופ', 'תיארוך פחמן', 'מספר מסה', 'מספר אטומי'],
  intro: 'גרעינים מסוימים לא יציבים, ו<b>מתפרקים</b> מעצמם תוך פליטת קרינה. אי אפשר לדעת מתי גרעין מסוים יתפרק, אבל בכמות גדולה יש חוק מדויק: כל <b>זמן מחצית חיים</b> נשארת בדיוק חצי מהכמות.',
  blocks: [
    { h: 'שלושה סוגי קרינה', lv: 'בסיסי', p: '<b>אלפא</b> ($\\alpha$): גרעין הליום, $^4_2\\text{He}$. נעצרת בדף נייר. <b>ביתא</b> ($\\beta^-$): אלקטרון. נעצרת באלומיניום. <b>גמא</b> ($\\gamma$): פוטון אנרגטי, חודרת הרבה, נעצרת בעופרת עבה.' },
    { h: 'מה קורה לגרעין', lv: 'כיתה י״ב', p: 'סימון: $^A_Z\\text{X}$, $A$ מספר מסה, $Z$ מספר אטומי. באלפא: $A-4$, $Z-2$. בביתא: $A$ לא משתנה, $Z+1$ (נויטרון הפך לפרוטון). בגמא: שום דבר לא משתנה. בכל תגובה <b>הסכומים נשמרים</b> למעלה ולמטה.' },
    { h: 'זמן מחצית חיים', lv: 'בסיסי', p: '$N=N_0\\left(\\frac12\\right)^{t/T}$. אחרי $T$: חצי. אחרי $2T$: רבע. אחרי $3T$: שמינית. $1000$ גרעינים עם $T=5$ שנים: אחרי $15$ שנים נשארים $125$.' },
    { h: 'הפוך: מוצאים זמן', lv: 'רמת מבחן', p: 'נשארה $\\frac1{16}$ מהכמות? זה $\\left(\\frac12\\right)^4$, כלומר $4$ זמני מחצית חיים. כשלא יוצא חזקה שלמה: $\\frac tT=\\log_2\\frac{N_0}N$. כך מתארכים עצמות לפי פחמן־14 ($T\\approx5730$ שנה).' }
  ],
  formulas: [['N=N_0\\left(\\frac12\\right)^{t/T}', 'דעיכה'], ['\\alpha:\\;A-4,\\;Z-2', 'אלפא'], ['\\beta^-:\\;Z+1', 'ביתא'], ['\\frac tT=\\log_2\\frac{N_0}N', 'מוצאים זמן']],
  table: { cap: 'הקרינות', head: ['סוג', 'מה זה', 'חדירה'], rows: [['$\\alpha$', 'גרעין הליום', 'נייר'], ['$\\beta$', 'אלקטרון', 'אלומיניום'], ['$\\gamma$', 'פוטון', 'עופרת']] },
  widget: 'radio', exGen: 'radioEx', ex: { q: '', steps: [] },
  traps: ['חושבים שאחרי שני זמני מחצית חיים הכול נעלם. נשאר רבע!', 'בביתא מורידים 1 מ־Z במקום להוסיף.', 'שוכחים לשמור את סכום מספרי המסה בתגובה.']
};
Q.radioEx = () => { const N0 = pick([800, 1000, 1600, 2000, 3200, 6400, 4000]), T = pick([2, 3, 5, 8, 10, 12, 30]), k = ri(1, 5), t = k * T; return { q: `ב־$t=0$ יש $${N0}$ גרעינים רדיואקטיביים. זמן מחצית החיים $${T}$ ימים. כמה גרעינים יישארו אחרי $${t}$ ימים?`, a: [ans('N', '', N0 / 2 ** k)], hint: t + ' ימים = ' + k + ' זמני מחצית חיים.', steps: [`$\\frac tT=\\frac{${t}}{${T}}=${k}$`, `$N=${N0}\\cdot\\left(\\frac12\\right)^{${k}}=${N0 / 2 ** k}$`] }; };
const EL = [['U', 92, 238], ['Ra', 88, 226], ['Th', 90, 234], ['Po', 84, 210], ['Rn', 86, 222], ['C', 6, 14], ['Co', 27, 60], ['Sr', 38, 90], ['I', 53, 131], ['Cs', 55, 137]];
reg('radio', [[
  () => Q.radioEx(),
  () => { const [s, Z, A] = pick(EL), t = pick(['a', 'b']); return { q: `הגרעין $^{${A}}_{${Z}}\\text{${s}}$ פולט חלקיק ${t === 'a' ? 'אלפא' : 'ביתא מינוס'}. מה מספר המסה ומה המספר האטומי של הגרעין שנוצר?`, a: [ans('A', '', t === 'a' ? A - 4 : A), ans('Z', '', t === 'a' ? Z - 2 : Z + 1)], hint: t === 'a' ? 'אלפא: A − 4, Z − 2.' : 'ביתא: A נשאר, Z + 1.', steps: [t === 'a' ? `$^{${A}}_{${Z}}\\text{${s}}\\to{}^{${A - 4}}_{${Z - 2}}\\text{Y}+{}^4_2\\text{He}$` : `$^{${A}}_{${Z}}\\text{${s}}\\to{}^{${A}}_{${Z + 1}}\\text{Y}+{}^{\\;0}_{-1}e$`] }; },
  () => { const k = pick([0, 1, 2]), Qs = ['איזו קרינה נעצרת בדף נייר?', 'איזו קרינה לא משנה את מספר המסה ולא את המספר האטומי?', 'בפליטת ביתא מינוס, מה קורה בגרעין?'], O = [['אלפא', 'ביתא', 'גמא', 'אף אחת'], ['גמא', 'אלפא', 'ביתא', 'כולן משנות'], ['נויטרון הופך לפרוטון', 'פרוטון הופך לנויטרון', 'נפלט גרעין הליום', 'שום שינוי']], E = ['אלפא כבדה וטעונה: נעצרת מהר.', 'גמא היא רק פוטון: אנרגיה בלי חומר.', 'לכן $Z$ גדל ב־1 ו־$A$ לא משתנה.']; return { q: Qs[k], mc: shuffleMC(O[k], 0), hint: 'α: הליום. β: אלקטרון. γ: פוטון.', steps: [E[k]] }; }
], [
  () => { const k = ri(1, 8), N0 = pick([100, 200, 64, 400, 1000]), T = pick([4, 6, 8, 15, 20]), fr = 2 ** k; return { q: `אחרי $${k * T}$ שנים נשארה $\\frac1{${fr}}$ מכמות חומר רדיואקטיבי. מה זמן מחצית החיים שלו?`, a: [ans('T', 'שנים', T)], hint: '1/' + fr + ' = (½)^' + k + '.', steps: [`$\\frac1{${fr}}=\\left(\\frac12\\right)^{${k}}$: עברו $${k}$ זמני מחצית חיים`, `$T=\\frac{${k * T}}{${k}}=${T}$ שנים`] }; },
  () => { const N0 = ri(100, 900), T = ri(2, 20), t = ri(1, 40), N = N0 * .5 ** (t / T); return { q: `$${N0}$ גרם של חומר עם זמן מחצית חיים $${T}$ שעות. כמה גרם יישארו אחרי $${t}$ שעות?`, a: [ans('m', 'g', r(N))], hint: 'm = m₀·(½)^(t/T).', steps: [`$m=${N0}\\cdot0.5^{${t}/${T}}=${F(N)}$ גרם`] }; }
], [
  () => { const p = ri(2, 90), T = 5730, t = T * Math.log2(100 / p); return { q: `בעצם עתיקה נשאר $${p}\\%$ מכמות הפחמן־14 המקורית ($T=5730$ שנה). מה גיל העצם?`, a: [ans('גיל', 'שנים', r(t))], hint: 't/T = log₂(100/' + p + ').', steps: [`$\\frac tT=\\log_2\\frac{100}{${p}}=${F(Math.log2(100 / p))}$`, `$t=${F(Math.log2(100 / p))}\\cdot5730\\approx${f(t, 0)}$ שנים`] }; },
  () => { const nA = ri(1, 4), nB = ri(0, nA), A0 = 238, Z0 = 92, A = A0 - 4 * nA, Z = Z0 - 2 * nA + nB; return { q: `אורניום $^{238}_{92}\\text{U}$ עובר כמה התפרקויות ומגיע ל־$^{${A}}_{${Z}}\\text{X}$. כמה פליטות אלפא וכמה ביתא היו?`, a: [ans('אלפא', '', nA), ans('ביתא', '', nB)], hint: 'רק אלפא משנה את A (בקפיצות של 4). אחר כך משווים Z.', steps: [`$238-${A}=${238 - A}=4\\cdot${nA}$: $${nA}$ פליטות אלפא`, `$Z$ אחרי האלפא: $92-${2 * nA}=${92 - 2 * nA}$. הגענו ל־$${Z}$, ולכן $${nB}$ פליטות ביתא.`] }; }
]]);
DD.radio = [
  () => ({ cap: 'α β γ', fig: `<div class="bigm sm">${U.tex('{}^4_2\\text{He},\\;{}^{\\;0}_{-1}e,\\;\\gamma')}</div>`, f: '\\alpha\\beta\\gamma', steps: ['אלפא: נייר עוצר.', 'גמא: עופרת.'] }),
  () => ({ cap: 'משוואה', fig: `<div class="bigm sm">${U.tex('{}^{238}_{\\;92}\\text{U}\\to{}^{234}_{\\;90}\\text{Th}+{}^4_2\\text{He}')}</div>`, f: 'A,\\;Z', steps: ['$238=234+4$.', '$92=90+2$.'] }),
  () => ({ cap: 'חצאים', fig: U.cart({ id: 'rd3', w: 300, h: 200, x0: 0, x1: 5, y0: 0, y1: 1.1, segs: [{ p: curve(t => .5 ** t, 0, 5), c: '#9a4a5a', w: 3 }], pts: [1, 2, 3].map(k => ({ x: k, y: .5 ** k })) }), f: '\\left(\\frac12\\right)^{t/T}', steps: ['$T$: חצי.', '$3T$: שמינית.'] }),
  () => ({ cap: 'גיל', fig: `<div class="bigm sm">${U.tex('\\frac1{16}=\\left(\\frac12\\right)^4\\Rightarrow t=4T')}</div>`, f: '\\log_2', steps: ['כמה חצאים?', 'כפול $T$.'] })
];
U.W.radio = el => {
  el.innerHTML = `<div class="sim"><div class="stage"><div id="rdw"></div></div><div class="ctl">${U.slider('rd_T', 'זמן מחצית חיים', 1, 10, 1, 3, ' s')}<button class="btn" id="rd_go">להתחיל</button><div class="fb ok" id="rdr"></div></div></div>`;
  const N0 = 400; let alive = [], t0 = 0, run = false, hist = [];
  const reset = () => { alive = Array(N0).fill(true); hist = [[0, N0]]; };
  const paint = t => { const T = +el.querySelector('#rd_T').value, n = alive.filter(Boolean).length; let s = ''; alive.forEach((a, i) => { s += `<rect x="${8 + (i % 20) * 8}" y="${10 + Math.floor(i / 20) * 9}" width="6" height="7" fill="${a ? '#9a4a5a' : 'var(--line)'}"/>`; });
    const gx = 180, gw = 150; s += `<polyline points="${hist.map(([tt, nn]) => `${gx + tt / (5 * T) * gw},${190 - nn / N0 * 170}`).join(' ')}" fill="none" stroke="#9a4a5a" stroke-width="2.5"/><polyline points="${[...Array(51).keys()].map(i => `${gx + i / 50 * gw},${190 - .5 ** (i / 50 * 5) * 170}`).join(' ')}" fill="none" stroke="var(--mute)" stroke-dasharray="4 4"/>`;
    el.querySelector('#rdw').innerHTML = `<svg viewBox="0 0 340 200" class="plot" role="img" aria-label="דעיכה רדיואקטיבית" style="direction:ltr">${s}</svg>`;
    el.querySelector('#rdr').innerHTML = U.M(`<b>נשארו $${n}$ מתוך $${N0}$, אחרי $${f(t, 1)}$ שניות</b><span>החוק: $${N0}\\cdot0.5^{${f(t, 1)}/${T}}\\approx${f(N0 * .5 ** (t / T), 0)}$. כל גרעין מתפרק באקראי, אבל בממוצע החוק מדויק.</span>`); };
  let last = 0; const loop = ts => { if (!run || !el.isConnected) return; if (!t0) { t0 = ts; last = ts; } const T = +el.querySelector('#rd_T').value, dt = (ts - last) / 1000, t = (ts - t0) / 1000, p = 1 - .5 ** (dt / T); last = ts; alive = alive.map(a => a && Math.random() > p); hist.push([t, alive.filter(Boolean).length]); paint(t); if (t < 5 * T) requestAnimationFrame(loop); else run = false; };
  el.querySelector('#rd_go').onclick = () => { reset(); t0 = 0; run = true; requestAnimationFrame(loop); };
  sl(el, ['rd_T'], () => { run = false; reset(); paint(0); }); reset(); paint(0);
};

addTo('waves', ['wprop', 'intf', 'refr', 'lens']);
addTo('modern', ['photo', 'bohr', 'radio']);
}
