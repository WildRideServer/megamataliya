/* מגמת עלייה — timed exams built from the practice generators */
/* which questions are graded: everything, or (with "answer k of n") the first k that were not marked "not for grading" */
const countedSet = e => { const n = e.qs.length; if (!e.pick) return new Set([...Array(n).keys()]); const sk = [...document.querySelectorAll('[data-skip]:checked')].map(c => +c.dataset.skip); return new Set([...Array(n).keys()].filter(i => !sk.includes(i)).slice(0, e.pick)); };
const EXAMS = {
  m10: {
    title: 'מבחן כיתה י׳, 5 יח״ל', sub: 'דיפרנציאלי וגיאומטריה. לפי מבנה המבחן: שתי שאלות קצרות ושתי שאלות ארוכות.', min: 90, grade: 'י׳',
    qs: [
      { t: 'משוואות דו־ריבועיות', w: 15, parts: [[['biquad', 1, 0], ['biquad', 1, 1], ['biquad', 1, 2]], [['biquad', 2, 0], ['biquad', 2, 1]]] },
      { t: 'גיאומטריה: שאלה קצרה', w: 15, parts: [[['sim', 1, 0], ['sim', 1, 3], ['thales', 1, 3], ['mids', 2, 1], ['medians', 1, 1], ['areas', 1, 2], ['thales', 2, 0], ['thales', 2, 2], ['areas', 2, 2]]] },
      { t: 'גיאומטריה', w: 35, parts: [[['thales', 2, 3], ['cong', 2, 0], ['sim', 2, 0], ['sim', 2, 1]], [['medians', 2, 3], ['medians', 2, 3], ['medians', 2, 1], ['areas', 2, 0], ['mids', 2, 0], ['thales', 2, 4], ['medians', 2, 0]]] },
      { t: 'חקירת פולינום עם פרמטרים', w: 35, parts: [[['deriv', 2, 0], ['deriv', 2, 4], ['deriv', 2, 1], ['opt', 2, 0], ['opt', 2, 1]], [['param', 2, 3], ['param', 2, 4], ['shift', 2, 0], ['shift', 2, 1], ['deriv', 2, 3], ['deriv', 1, 3]]] }
    ]
  },
  m10b: {
    title: 'מבחן כיתה י׳ (2), 5 יח״ל', sub: 'פרבולה ואי־שוויונים, הנדסה אנליטית, טריגונומטריה ודמיון. ארבע שאלות שוות במשקל.', min: 90, grade: 'י׳',
    qs: [
      { t: 'פונקציה ריבועית ואי־שוויונים', w: 25, parts: [[['quadf', 1, 0], ['quadf', 1, 2], ['quadf', 1, 3]], [['quadf', 2, 0], ['quadf', 2, 2], ['quadf', 2, 4], ['quadf', 2, 3]]] },
      { t: 'הנדסה אנליטית', w: 25, parts: [[['dist', 2, 0], ['dist', 1, 0], ['aline', 2, 0], ['dist', 2, 1]], [['perp', 2, 0], ['perp', 2, 1], ['aline', 2, 2], ['perp', 2, 2], ['circ', 2, 0], ['circ', 2, 1], ['circ', 2, 2]]] },
      { t: 'טריגונומטריה', w: 25, parts: [[['trigs', 1, 2], ['trigs', 1, 0], ['trigr', 2, 2], ['trigr', 2, 1]], [['trigs', 2, 0], ['trigs', 2, 1], ['trigs', 2, 2]]] },
      { t: 'דמיון משולשים', w: 25, parts: [[['sim', 1, 0], ['sim', 1, 2], ['sim', 1, 3]], [['sim', 2, 0], ['sim', 2, 1], ['sim', 2, 3]]] }
    ]
  },
  el1: {
    title: 'מבחן חשמל: בסיסי', sub: 'זרם ומתח, נגדים בטור ובמקביל, מדים וחוקי קירכהוף, חוק קולון ופוטנציאל. עונים על 4 מתוך 5 שאלות.', min: 90, grade: 'י״א', pick: 4,
    qs: [
      { t: 'זרם, מתח והספק', w: 25, parts: [[['ohm', 1, 0], ['ohm', 0, 1], ['ohm', 1, 2]], [['ohm', 1, 1], ['ohm', 2, 2]]] },
      { t: 'נגדים בטור ובמקביל', w: 25, parts: [[['res', 1, 0], ['res', 0, 0], ['res', 0, 1]], [['res', 1, 1], ['res', 1, 2]]] },
      { t: 'מדים וחוקי קירכהוף', w: 25, parts: [[['kirch', 0, 2], ['kirch', 1, 1], ['kirch', 0, 0]], [['kirch', 1, 0], ['kirch', 1, 2]]] },
      { t: 'חוק קולון ושדה חשמלי', w: 25, parts: [[['coul', 1, 0], ['coul', 0, 1]], [['coul', 1, 1], ['coul', 1, 2]]] },
      { t: 'פוטנציאל ואנרגיה', w: 25, parts: [[['pot', 0, 0], ['pot', 0, 2], ['pot', 0, 1]], [['pot', 1, 0], ['pot', 1, 1], ['pot', 1, 2]]] }
    ]
  },
  el2: {
    title: 'מבחן חשמל ומגנטיות: מורכב', sub: 'שאלות שמשלבות כמה נושאים, וגם מכניקה: מעגלים מורכבים, מטענים ופוטנציאל, תנועה בשדה מגנטי והשראה. עונים על 2 מתוך 4.', min: 90, grade: 'י״א–י״ב', pick: 2,
    qs: [
      { t: 'מעגל מורכב', w: 50, parts: [[['res', 2, 2], ['kirch', 2, 0]], [['res', 2, 0], ['ohm', 2, 2], ['res', 2, 1]], [['kirch', 2, 2], ['kirch', 2, 1]]] },
      { t: 'מטענים, שדה ופוטנציאל', w: 50, parts: [[['coul', 2, 0], ['coul', 2, 1]], [['pot', 2, 1], ['pot', 1, 2]], [['pot', 2, 0], ['coul', 2, 2], ['pot', 2, 2]]] },
      { t: 'תנועה בשדה מגנטי', w: 50, parts: [[['magf', 1, 1], ['magf', 2, 0]], [['magf', 2, 1], ['magf', 1, 0]], [['magf', 2, 2], ['magf', 0, 2]]] },
      { t: 'השראה ואנרגיה', w: 50, parts: [[['induct', 1, 0], ['induct', 1, 1]], [['induct', 2, 0]], [['induct', 2, 2], ['induct', 2, 1]]] }
    ]
  },
  p4: {
    title: 'מבחן הסתברות, 4 יח״ל', sub: 'הסתברות בסיסית ומשלים, טבלה דו־ממדית, הסתברות מותנית, עץ ונוסחת ברנולי. ארבע שאלות, עונים על כולן.', min: 90, grade: 'י׳–י״א',
    qs: [
      { t: 'הסתברות בסיסית', w: 20, parts: [[['pbasic', 1, 0], ['pbasic', 1, 1], ['pbasic', 2, 2]], [['pbasic', 2, 0], ['pbasic', 2, 1]]] },
      { t: 'טבלה דו־ממדית', w: 30, parts: [[['ptable', 1, 0], ['ptable', 2, 0]], [['ptable', 1, 1], ['ptable', 2, 1]]] },
      { t: 'הסתברות מותנית', w: 30, parts: [[['pcond', 1, 0], ['pcond', 0, 1]], [['pcond', 2, 0], ['pcond', 2, 1], ['pcond', 1, 1]]] },
      { t: 'עץ וניסויים חוזרים', w: 20, parts: [[['ptree', 1, 0], ['ptree', 1, 1]], [['ptree', 2, 0], ['ptree', 2, 1], ['ptree', 2, 2], ['ptree', 1, 2]]] }
    ]
  },
  d5: {
    title: 'מבחן נגזרות: שורש ומנה, 5 יח״ל', sub: 'כללי גזירה, תחום הגדרה בשיטת המפסים, נגזרת של שורש, וחקירת פונקציות שורש ומנה עם פרמטרים. עונים על 3 מתוך 4.', min: 90, grade: 'י״א', pick: 3,
    qs: [
      { t: 'כללי גזירה ומשיק', w: 100 / 3, parts: [[['drule', 1, 0], ['drule', 1, 1], ['drule', 1, 2]], [['drule', 2, 0]]] },
      { t: 'תחום הגדרה ונגזרת של שורש', w: 100 / 3, parts: [[['droot', 2, 0], ['droot', 2, 1]], [['droot', 1, 2], ['droot', 2, 2], ['droot', 1, 0]]] },
      { t: 'חקירת פונקציית מנה', w: 100 / 3, parts: [[['dinv', 0, 1], ['dinv', 1, 1], ['dinv', 0, 0]], [['dinv', 2, 2], ['drule', 2, 1]]] },
      { t: 'חקירה עם שורש ופרמטר', w: 100 / 3, parts: [[['dinv', 1, 0], ['dinv', 2, 1]], [['dinv', 2, 0], ['drule', 2, 2], ['dinv', 1, 2]]] }
    ]
  },
  phys: {
    title: 'מבחן פיזיקה: קינמטיקה', sub: 'תנועה בקו ישר: מהירות ממוצעת, המרת יחידות, גרפים, פונקציית מקום, מפגש ובלימה. עונים על 3 מתוך 4 שאלות.', min: 90, grade: 'י׳', pick: 3,
    qs: [
      { t: 'מהירות ממוצעת ויחידות', w: 100 / 3, parts: [[['avgv', 2, 0], ['avgv', 2, 2], ['avgv', 1, 2]], [['avgv', 0, 3], ['xt', 0, 3]]] },
      { t: 'תנועה בשלבים וגרפים', w: 100 / 3, parts: [[['xt', 1, 0]], [['xt', 2, 2], ['xt', 1, 3], ['kin', 1, 2]]] },
      { t: 'פונקציית מקום ומפגש', w: 100 / 3, parts: [[['meet', 1, 0], ['meet', 2, 1]], [['xt', 2, 1], ['xt', 1, 2], ['xt', 2, 0]]] },
      { t: 'בלימה והתנגשות', w: 100 / 3, parts: [[['meet', 2, 0]], [['meet', 1, 2], ['kin', 2, 1], ['meet', 1, 1]]] }
    ]
  },
  mid: {
    title: 'מבחן סיום חטיבה', sub: 'אלגברה וגיאומטריה של החטיבה, 5 שאלות.', min: 60, grade: 'ט׳',
    qs: [
      { t: 'משוואות ובעיה מילולית', w: 20, parts: [[['eq', 2, 2], ['eq', 1, 0], ['eq', 1, 1]], [['eq', 2, 0], ['eq', 2, 1]]] },
      { t: 'פונקציה קווית ומערכת צירים', w: 20, parts: [[['line', 1, 0], ['line', 2, 0]], [['line', 2, 1], ['coord', 2, 0], ['coord', 2, 1]]] },
      { t: 'מערכת משוואות', w: 20, parts: [[['sys', 1, 0], ['sys', 1, 1]], [['sys', 2, 0]]] },
      { t: 'גיאומטריה: משולשים וחפיפה', w: 20, parts: [[['cong', 2, 0]], [['isos', 2, 1], ['right', 2, 0], ['right', 2, 2]]] },
      { t: 'גיאומטריה: מרובעים', w: 20, parts: [[['quad', 1, 1], ['quad', 1, 2]], [['quad', 2, 0], ['quad', 2, 1]]] }
    ]
  }
};
const EX = {};
{
  /* app.js hands over its helpers (they live inside its own block) */
  let $, $$, app, M, load, save, readAns, linkTerms;
  EX.init = c => { ({ $, $$, app, M, load, save, readAns, linkTerms } = c); };
  const HB = 'א ב ג ד ה ו ז ח'.split(' ');
  const pk = a => a[Math.floor(Math.random() * a.length)];
  const hist = () => load('mu_ex', {});
  const fmtT = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), r = s % 60; return `${m}:${String(r).padStart(2, '0')}`; };
  let run = null, tick = null;
  const stop = () => { clearInterval(tick); tick = null; removeEventListener('beforeunload', warnLeave); };
  const warnLeave = e => { e.preventDefault(); e.returnValue = ''; };
  EX.stop = () => { if (run && !run.done) { stop(); run = null; } };
  EX._run = () => run;

  /* the list of exams */
  EX.list = () => {
    const h = hist();
    app.innerHTML = `<section class="wrap pghd"><h1>מבחנים</h1><p class="lead">מבחן עם טיימר, בלי רמזים, כמו בכיתה. בכל פעם המספרים משתנים, אז אפשר לחזור ולנסות שוב. בסוף מקבלים ציון ופירוט לכל סעיף.</p></section>
    <section class="wrap exl">${Object.entries(EXAMS).map(([id, e]) => { const hs = h[id] || [], last = hs[hs.length - 1], best = hs.length ? Math.max(...hs.map(x => x.s)) : null; return `<article class="card exc2"><div class="exh"><span class="chip">כיתה ${e.grade}</span><h2>${e.title}</h2><p>${e.sub}</p><ul class="exm"><li><b>${e.qs.length}</b> שאלות</li><li><b>${e.min}</b> דקות</li><li><b>100</b> נקודות</li>${e.pick ? `<li>עונים על <b>${e.pick}</b></li>` : ''}</ul></div>${hs.length ? `<div class="exhist"><small>הציונים שלך</small><div class="exbars">${hs.slice(-8).map(x => `<span style="--h:${Math.max(4, x.s)}%" title="${new Date(x.d).toLocaleDateString('he-IL')}: ${x.s}"><i>${x.s}</i></span>`).join('')}</div><small>אחרון: <b>${last.s}</b> · הכי טוב: <b>${best}</b></small></div>` : ''}<a class="btn" href="#x-${id}">${hs.length ? 'מבחן חדש' : 'להתחיל'}</a></article>`; }).join('')}</section>`;
  };

  /* build one exam: every part comes from a generator */
  const build = id => {
    const e = EXAMS[id];
    return e.qs.map((q, qi) => {
      const parts = q.parts.map(pool => { const [tid, L, ti] = pk(pool); const o = Q[tid][L][ti](); o.lvl = L; o.ti = ti; return { tid, o }; });
      const per = q.w / parts.length;
      parts.forEach(p => { const n = p.o.pq ? p.o.pq.rows.filter(r => r.q).length : p.o.mc ? 1 : p.o.a.length; p.pts = per; p.n = n; });
      return { t: q.t, w: q.w, parts };
    });
  };

  /* inputs for one part, ids prefixed so many questions live on one page */
  const fields = (p, pre) => {
    const o = p.o;
    if (o.pq) return `<div data-pre="${pre}">${U.pquiz(o.pq)}</div>`;
    if (o.mc) return `<div class="mc" role="radiogroup" aria-label="בחירת תשובה" data-pre="${pre}">${o.mc.opts.map((t, i) => `<button type="button" class="ch" role="radio" aria-checked="false" data-i="${i}">${M(t)}</button>`).join('')}</div>`;
    return `<div class="ins">${o.a.map((a, i) => a.opts
      ? `<div class="in"><label for="${pre}${i}">${a.l}</label><div class="iw"><select id="${pre}${i}" class="chs"><option value="">בחרו…</option>${a.opts.map((t, j) => `<option value="${j}">${U.esc(t)}</option>`).join('')}</select></div></div>`
      : `<div class="in"><label for="${pre}${i}">${a.l}</label><div class="iw">${a.dir ? `<span dir="ltr">${a.l}</span><select id="${pre}d${i}" aria-label="כיוון" dir="ltr"><option value="">?</option><option>&gt;</option><option>&lt;</option><option>≥</option><option>≤</option></select>` : ''}<input id="${pre}${i}" inputmode="decimal" autocomplete="off" placeholder="?" dir="ltr">${a.u ? `<span class="u">${a.u}</span>` : ''}</div></div>`).join('')}</div>`;
  };

  EX.start = id => {
    const e = EXAMS[id]; if (!e) return EX.list();
    EX.stop();
    app.innerHTML = `<section class="wrap pghd"><a class="back" href="#exams">כל המבחנים</a><h1>${e.title}</h1><p class="lead">${e.sub}</p></section><section class="wrap"><div class="card exstart"><ul class="exrules"><li><b>${e.min} דקות.</b> הטיימר מתחיל כשלוחצים על "להתחיל", וכשהזמן נגמר המבחן מוגש לבד.</li><li><b>${e.qs.length} שאלות,</b> ${e.qs.map(q => `${q.t} (${Math.round(q.w)}%)`).join(', ')}.</li>${e.pick ? `<li><b>עונים על ${e.pick} מתוך ${e.qs.length}.</b> ליד כל שאלה יש \"לא לבדיקה\": מסמנים ${e.qs.length - e.pick === 1 ? 'את השאלה' : `עד ${e.qs.length - e.pick} שאלות`} שלא רוצים שייבדקו. אם לא מסמנים, נבדקות ${e.pick} הראשונות. אין בונוס על שאלה נוספת.</li>` : ''}<li><b>כמו במבחן אמיתי:</b> אין רמזים ואין בדיקה תוך כדי. יש דף נוסחאות לכל שאלה.</li><li><b>תשובות:</b> כותבים כמספר (לא במילים). שבר אפשר לכתוב עשרוני עם שתי ספרות אחרי הנקודה.</li><li>אפשר לעבור בין השאלות ולהגיש לפני הזמן.</li></ul><button class="btn" type="button" id="exGo">להתחיל את המבחן</button></div></section>`;
    $('#exGo').onclick = () => begin(id);
  };

  const begin = id => {
    const e = EXAMS[id];
    run = { id, qs: build(id), t0: Date.now(), end: Date.now() + e.min * 60000, cur: 0, done: false };
    addEventListener('beforeunload', warnLeave);
    app.innerHTML = `<div class="exbar"><div class="wrap exbar-i"><div class="extime" id="exT" role="timer" aria-live="off">${fmtT(e.min * 60)}</div><nav class="exnav" aria-label="שאלות">${run.qs.map((q, i) => `<button type="button" data-q="${i}" aria-label="שאלה ${i + 1}">${i + 1}</button>`).join('')}</nav><button class="btn soft sm" type="button" id="exF">דף נוסחאות</button><button class="btn sm" type="button" id="exS">הגשה</button></div></div>
    <section class="wrap exbody">${run.qs.map((q, qi) => `<article class="card exq" id="exq${qi}" ${qi ? 'hidden' : ''}><div class="exqh"><h2>שאלה ${qi + 1}: ${q.t}</h2><span class="chip">${Math.round(q.w)} נקודות</span>${e.pick ? `<label class="chk exskip"><input type="checkbox" data-skip="${qi}"> לא לבדיקה</label>` : ''}</div>${q.parts.map((p, pi) => `<div class="expart" data-q="${qi}" data-p="${pi}">${q.parts.length > 1 ? `<h3>סעיף ${HB[pi]} <small>(${f1(p.pts)} נק׳)</small></h3>` : ''}<div class="qt exqt">${M(p.o.q)}</div>${p.o.fig ? `<div class="qfig">${p.o.fig}</div>` : ''}${fields(p, `x${qi}_${pi}_`)}</div>`).join('')}<div class="row exnext">${qi ? `<button class="btn soft" type="button" data-go="${qi - 1}">לשאלה הקודמת</button>` : ''}${qi < run.qs.length - 1 ? `<button class="btn" type="button" data-go="${qi + 1}">לשאלה הבאה</button>` : `<button class="btn" type="button" data-sub="1">סיימתי, להגשה</button>`}</div></article>`).join('')}</section>
    <div class="dlg" id="exFD" role="dialog" aria-modal="true" aria-labelledby="exFT"><div class="bk" data-x></div><div class="panel"><div class="ph"><h2 id="exFT">דף נוסחאות</h2><button class="ibtn" type="button" data-x aria-label="סגירה">✕</button></div><div id="exFB"></div></div></div>
    <div class="dlg" id="exCD" role="dialog" aria-modal="true" aria-labelledby="exCT"><div class="bk" data-x></div><div class="panel exconf"><h2 id="exCT">להגיש את המבחן?</h2><p id="exCM"></p><div class="row"><button class="btn" type="button" id="exYes">כן, להגיש</button><button class="btn soft" type="button" data-x>עוד לא</button></div></div></div>`;
    linkTerms && $$('.exqt').forEach(el => { try { linkTerms(el, null, 'math'); } catch (e) {} });
    $$('.exnav button').forEach(b => b.onclick = () => go(+b.dataset.q));
    $$('[data-go]').forEach(b => b.onclick = () => go(+b.dataset.go));
    $$('[data-sub]').forEach(b => b.onclick = askSubmit);
    $('#exS').onclick = askSubmit;
    $('#exF').onclick = () => { const q = run.qs[run.cur], ids = [...new Set(q.parts.map(p => p.tid))]; $('#exFB').innerHTML = ids.map(t => `<h3>${C.T[t].title}</h3><div class="fsheet">${C.T[t].formulas.map(([x, d]) => `<div class="fm"><div>${U.tex(x)}</div><small>${d}</small></div>`).join('')}</div>`).join(''); $('#exFD').classList.add('on'); $('#exFD .ibtn').focus(); };
    $$('[data-skip]').forEach(c => c.addEventListener('change', () => { const kMax = e.qs.length - e.pick; if (c.checked) { const others = $$('[data-skip]:checked').filter(o => o !== c); while (others.length >= kMax) others.shift().checked = false; } $$('.exnav button').forEach((b, i) => b.classList.toggle('skip', $(`[data-skip="${i}"]`).checked)); }));
    $$('[data-x]').forEach(b => b.onclick = () => b.closest('.dlg').classList.remove('on'));
    $('#exYes').onclick = () => { $('#exCD').classList.remove('on'); submit(false); };
    /* multiple-choice buttons inside the exam */
    $$('.exbody .mc').forEach(g => g.addEventListener('click', ev => { const b = ev.target.closest('.ch'); if (!b) return; $$('.ch', g).forEach(x => x.setAttribute('aria-checked', x === b)); mark(); }));
    app.addEventListener('input', mark); app.addEventListener('change', mark); app.addEventListener('click', ev => { if (ev.target.closest('.pqo')) setTimeout(mark, 0); });
    go(0); mark();
    tick = setInterval(() => { if (!run || run.done) return stop(); const left = (run.end - Date.now()) / 1000, el = $('#exT'); if (!el) return stop(); el.textContent = fmtT(left); el.classList.toggle('low', left <= 600); el.classList.toggle('vlow', left <= 120); if (left <= 0) submit(true); }, 500);
  };
  const f1 = v => U.f(v, 1);
  const go = i => { run.cur = i; $$('.exq').forEach((a, j) => a.hidden = j !== i); $$('.exnav button').forEach((b, j) => b.setAttribute('aria-current', j === i)); window.scrollTo(0, 0); };
  /* which questions have something written in them */
  const answered = qi => { const a = $('#exq' + qi); return [...a.querySelectorAll('input')].some(x => x.value.trim()) || [...a.querySelectorAll('select.chs')].some(x => x.value) || !!a.querySelector('.ch[aria-checked=true], .pqo[aria-pressed=true]'); };
  const full = qi => { const a = $('#exq' + qi); return [...a.querySelectorAll('input')].every(x => x.value.trim()) && [...a.querySelectorAll('select.chs')].every(x => x.value) && [...a.querySelectorAll('.pqr')].every(r => r.querySelector('.pqo[aria-pressed=true]')) && [...a.querySelectorAll('.mc')].every(g => g.querySelector('.ch[aria-checked=true]')); };
  const mark = () => { if (!run || run.done) return; $$('.exnav button').forEach((b, i) => { b.classList.toggle('some', answered(i)); b.classList.toggle('full', full(i)); }); };
  const askSubmit = () => { const cs = countedSet(EXAMS[run.id]); const left = run.qs.map((q, i) => i).filter(i => cs.has(i) && !full(i)); $('#exCM').innerHTML = left.length ? `יש שאלות שלא מילאת עד הסוף: <b>${left.map(i => i + 1).join(', ')}</b>. אחרי ההגשה אי אפשר לשנות.` : 'ענית על הכול. אחרי ההגשה אי אפשר לשנות.'; $('#exCD').classList.add('on'); $('#exYes').focus(); };

  /* grading */
  const near = (x, v) => isFinite(x) && Math.abs(x - v) <= Math.max(.03 * Math.abs(v), .02);
  const gradePart = (p, pre, root) => {
    const o = p.o, each = p.pts / Math.max(1, p.n), rows = [];
    if (o.pq) {
      const trs = [...root.querySelectorAll('.pqr')];
      o.pq.rows.forEach((r, ri) => { if (!r.q) return; const tr = trs[rows.length], s = tr && tr.querySelector('.pqo[aria-pressed=true]'), pick = s ? +s.dataset.i : -1, ok = pick === r.q.c; rows.push({ l: `שורה ${ri + 1} (${r.q.ask === 'c' ? 'טענה' : 'נימוק'})`, you: pick < 0 ? '—' : M(r.q.opts[pick]), right: M(r.q.opts[r.q.c]), ok, pts: ok ? each : 0, max: each }); });
    } else if (o.mc) {
      const s = root.querySelector('.ch[aria-checked=true]'), pick = s ? +s.dataset.i : -1, ok = pick === o.mc.c;
      rows.push({ l: 'תשובה', you: pick < 0 ? '—' : M(o.mc.opts[pick]), right: M(o.mc.opts[o.mc.c]), ok, pts: ok ? each : 0, max: each });
    } else o.a.forEach((a, i) => {
      if (a.opts) { const v = $('#' + pre + i).value, ok = v !== '' && +v === a.v; rows.push({ l: a.l, you: v === '' ? '—' : a.opts[+v], right: a.opts[a.v], ok, pts: ok ? each : 0, max: each }); return; }
      const raw = $('#' + pre + i).value.trim(), rd = readAns(raw), d = a.dir ? $('#' + pre + 'd' + i).value : '', ok = raw !== '' && near(rd.x, a.v) && (!a.dir || d === a.dir) && rd.k !== 'words';
      const note = raw && rd.k === 'words' && near(rd.x, a.v) ? ' <small class="exw">(נכתב במילים: במבחן כותבים כמספר)</small>' : '';
      rows.push({ l: a.l, you: raw ? `<span dir="ltr">${a.dir ? 'x ' + (d || '?') + ' ' : ''}${U.esc(raw)}${a.u && raw ? ' ' + a.u : ''}</span>${note}` : '—', right: `<span dir="ltr">${a.dir ? 'x ' + a.dir + ' ' : ''}${U.f(a.v, 3)}${a.u ? ' ' + a.u : ''}</span>`, ok, pts: ok ? each : 0, max: each });
    });
    return rows;
  };

  const submit = timeUp => {
    if (!run || run.done) return;
    run.done = true; stop();
    const e = EXAMS[run.id], used = Math.min((Date.now() - run.t0) / 1000, e.min * 60);
    let total = 0;
    const cs = countedSet(e), counted = qi => cs.has(qi);
    const res = run.qs.map((q, qi) => { let got = 0; const parts = q.parts.map((p, pi) => { const root = document.querySelector(`.expart[data-q="${qi}"][data-p="${pi}"]`), rows = gradePart(p, `x${qi}_${pi}_`, root); const g = rows.reduce((s, r) => s + r.pts, 0); got += g; return { p, rows, g }; }); if (counted(qi)) total += got; return { q, got, parts, off: !counted(qi) }; });
    const score = Math.round(total);
    const h = hist(); (h[run.id] = h[run.id] || []).push({ d: Date.now(), s: score, t: Math.round(used) }); save('mu_ex', h);
    const prev = h[run.id].length > 1 ? h[run.id][h[run.id].length - 2].s : null;
    const msg = score >= 90 ? 'מצוין!' : score >= 75 ? 'עבודה טובה.' : score >= 55 ? 'עוברים. יש על מה לעבוד.' : 'עוד לא שם. כדאי לחזור על הנושאים המסומנים.';
    app.innerHTML = `<section class="wrap pghd"><a class="back" href="#exams">כל המבחנים</a><h1>${e.title}: התוצאות</h1></section>
    <section class="wrap"><div class="card exres"><div class="exscore"><b>${score}</b><span>מתוך 100</span></div><div><p class="exmsg">${timeUp ? '<b>הזמן נגמר, והמבחן הוגש אוטומטית.</b> ' : ''}${msg}</p><p class="muted">זמן: ${fmtT(used)} מתוך ${e.min}:00${prev != null ? ` · הציון הקודם: ${prev}` : ''}</p><div class="row"><button class="btn" type="button" id="exAgain">מבחן חדש</button><a class="btn soft" href="#exams">לכל המבחנים</a></div></div></div>
    ${res.map((r, qi) => `<article class="card exr"><div class="exqh"><h2>שאלה ${qi + 1}: ${r.q.t}</h2>${r.off ? `<span class="chip">לא נבדקה${r.got ? ` (הייתה מקבלת ${f1(r.got)})` : ''}</span>` : `<span class="chip ${r.got >= r.q.w - .01 ? 'okc' : r.got > 0 ? '' : 'noc'}">${f1(r.got)} / ${f1(r.q.w)}</span>`}</div>${r.parts.map((pp, pi) => `<div class="expart">${r.parts.length > 1 ? `<h3>סעיף ${HB[pi]} <small>${f1(pp.g)} / ${f1(pp.p.pts)}</small></h3>` : ''}<div class="qt">${M(pp.p.o.q)}</div><div class="scroll"><table class="extab"><thead><tr><th></th><th>מה כתבת</th><th>התשובה הנכונה</th><th>נקודות</th></tr></thead><tbody>${pp.rows.map(x => `<tr class="${x.ok ? 'ok' : 'no'}"><th>${x.l}</th><td>${x.you}</td><td>${x.right}</td><td>${f1(x.pts)} / ${f1(x.max)}</td></tr>`).join('')}</tbody></table></div><details class="exsol"><summary>פתרון מלא</summary>${pp.p.o.fig ? `<div class="qfig">${pp.p.o.fig}</div>` : ''}<ol class="sol">${pp.p.o.steps.map(s => `<li>${M(s)}</li>`).join('')}</ol>${pp.p.o.proof ? U.proof(pp.p.o.proof) : ''}<a class="btn soft sm" href="#t-${pp.p.tid}">לשיעור: ${C.T[pp.p.tid].title}</a></details></div>`).join('')}</article>`).join('')}</section>`;
    const again = run.id; $('#exAgain').onclick = () => EX.start(again);
    window.scrollTo(0, 0);
  };
}
