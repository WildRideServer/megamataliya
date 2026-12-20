/* טרס — the site's little guide. One original drawing, three moods, and a short welcome on the home page. */
const TERES = (mood = 'hi', size = 96) => {
  const eyes = {
    hi: '<ellipse cx="41" cy="44" rx="5" ry="6.5" fill="#fff"/><ellipse cx="59" cy="44" rx="5" ry="6.5" fill="#fff"/>',
    think: '<path d="M36 45q5-5 10 0" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><ellipse cx="59" cy="43" rx="5" ry="6.5" fill="#fff"/>',
    yay: '<path d="M36 46q5-7 10 0M54 46q5-7 10 0" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
  }[mood];
  const mouth = { hi: '<path d="M43 54q7 6 14 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>', think: '<path d="M45 56h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>', yay: '<path d="M42 52q8 10 16 0Z" fill="#fff"/>' }[mood];
  const armL = mood === 'yay' ? '<g class="t-armL"><path d="M22 78q-10-10-8-22" stroke="#2a7a62" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="14" cy="54" r="5.5" fill="#2a7a62"/></g>' : '<path d="M24 80q-9 6-10 14" stroke="#2a7a62" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="14" cy="95" r="5.5" fill="#2a7a62"/>';
  const armR = mood === 'hi' ? '<g class="t-wave"><path d="M76 78q10-8 12-22" stroke="#2a7a62" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="88" cy="54" r="5.5" fill="#2a7a62"/></g>'
    : mood === 'yay' ? '<g class="t-armR"><path d="M78 78q10-10 8-22" stroke="#2a7a62" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="86" cy="54" r="5.5" fill="#2a7a62"/></g>'
    : '<path d="M76 80q4-14-6-24" stroke="#2a7a62" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="68" cy="56" r="5.5" fill="#2a7a62"/>';
  return `<svg class="teres-svg m-${mood}" viewBox="0 0 100 122" width="${size}" height="${size * 1.22}" aria-hidden="true" focusable="false">
  <ellipse class="t-shadow" cx="50" cy="117" rx="24" ry="4" fill="#000" opacity=".08"/>
  <g class="t-bob">
  <g class="t-ant"><line x1="50" y1="20" x2="50" y2="9" stroke="#1d5847" stroke-width="3.4" stroke-linecap="round"/><circle class="t-light" cx="50" cy="7" r="5" fill="#ef8a3a"/></g>
  ${armL}${armR}
  <path d="M27 72q0-6 6-6h34q6 0 6 6v20q0 18-23 20q-23-2-23-20Z" fill="#2a7a62"/>
  <path d="M33 72h34v18q0 12-17 14q-17-2-17-14Z" fill="#3e9478"/>
  <path d="M38 94l8-8 5 5 10-11" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M55 80h6v6" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="18" y="18" width="64" height="52" rx="22" fill="#2a7a62"/>
  <rect x="25" y="25" width="50" height="38" rx="15" fill="#123b30"/>
  <g class="t-eyes">${eyes}</g>${mouth}
  <circle cx="30" cy="57" r="3.4" fill="#ef8a3a" opacity=".55"/><circle cx="70" cy="57" r="3.4" fill="#ef8a3a" opacity=".55"/>
  <path d="M24 30q4-8 12-10" stroke="#5cc3a0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
  ${mood === 'think' ? '<g class="t-dots" fill="#ef8a3a"><circle cx="86" cy="20" r="3"/><circle cx="93" cy="11" r="4.2"/></g>' : ''}
  </g>
</svg>`;
};

/* ---------- welcome flow (home page only) ---------- */
var TR = (() => {
  const KEY = 'mu_teres';
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const put = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = id => (C.T[id] || {}).title || '';
  let st = {}, step = 0, root = null;

  const GR = [['z', 'ז׳'], ['ht', 'ח׳–ט׳'], ['y', 'י׳'], ['ya', 'י״א'], ['yb', 'י״ב']];
  const LVL = [['none', 'לא יודע כלום'], ['base', 'בסיס'], ['adv', 'מתקדם']];
  const GOAL = [['exam', 'יש לי מבחן'], ['learn', 'ללמוד'], ['prac', 'לתרגל']];
  const START = {
    math: { z: ['expr', 'eq', 'line'], ht: ['expr', 'line', 'sys'], y: ['line', 'quadf', 'param'], ya: ['quadf', 'param', 'deriv'], yb: ['quadf', 'param', 'deriv'] },
    physics: { z: ['kin', 'kin', 'avgv'], ht: ['kin', 'avgv', 'xt'], y: ['kin', 'xt', 'meet'], ya: ['kin', 'newton', 'incl'], yb: ['kin', 'newton', 'incl'] }
  };
  const EXAM = { math: { z: 'mid', ht: 'mid', y: 'm10' }, physics: { y: 'phys', ya: 'phys' } };

  /* where to send them, and what טרס says about it */
  function rec(p) {
    const li = LVL.findIndex(l => l[0] === p.lvl), id = START[p.subj][p.grade][Math.max(0, li)];
    const lesson = { href: '#t-' + id, label: 'לשיעור: ' + T(id) }, prac = { href: '#p-' + id, label: 'לתרגול: ' + T(id) };
    const ex = EXAM[p.subj][p.grade], exam = ex && EXAMS[ex] ? { href: '#x-' + ex, label: 'ל' + EXAMS[ex].title } : null;
    const notes = [];
    if (p.grade === 'yb' || (p.subj === 'math' && p.grade === 'ya')) notes.push(`האמת? התוכן של כיתה ${GR.find(g => g[0] === p.grade)[1]} עוד בדרך. בינתיים אפשר לחזק את הבסיס שהכול נשען עליו.`);
    if (p.subj === 'physics' && (p.grade === 'z' || p.grade === 'ht')) notes.push('פיזיקה כמגמה מתחילה בכיתה י׳, אבל תנועה בקו ישר היא מקום מעולה להתחיל בו כבר עכשיו.');
    if (p.subj === 'physics' && p.grade === 'ya') notes.push('המכניקה מוכנה. חשמל ומגנטיות של י״א עוד בדרך.');
    let say, main, alt;
    if (p.goal === 'exam') {
      if (exam && p.lvl !== 'none') { say = 'יש מבחן? מעולה, בואו נתאמן בתנאים אמיתיים: טיימר, ציון, ומספרים חדשים בכל פעם.'; main = exam; alt = prac; }
      else if (exam) { say = 'לפני מבחן מתחילים מהשיעור, ורק אחרי זה עושים מבחן לדוגמה.'; main = lesson; alt = exam; }
      else { say = 'לשלב הזה עוד אין מבחן לדוגמה, אז הכי טוב לתרגל הרבה שאלות ברמה שלכם.'; main = prac; alt = lesson; }
    } else if (p.goal === 'learn') { say = 'מתחילים מהשיעור: הסבר קצר, הדמיה שמשחקים איתה, ודוגמאות פתורות.'; main = lesson; alt = prac; }
    else { say = p.lvl === 'adv' ? 'ברמה שלכם, אני ממליץ לקפוץ ישר לשאלות של רמת בגרות.' : 'בואו נתרגל. אם נתקעים, יש רמז ופתרון מלא לכל שאלה.'; main = prac; alt = lesson; }
    return { say: [...notes, say].join(' '), main, alt };
  }

  const Q = [
    () => ({ mood: 'hi', say: 'היי! אני טרס. אפשר לשאול 5 שאלות קצרות, כדי לשלוח אתכם בדיוק למקום הנכון?', body: `<div class="tr-row"><button class="btn" data-go="1">יאללה</button><button class="btn ghost" data-skip>לא עכשיו</button></div>` }),
    () => ({ mood: 'think', say: 'איך קוראים לכם?', body: `<form class="tr-name" data-name><label class="sr" for="trN">שם</label><input id="trN" maxlength="20" autocomplete="given-name" placeholder="השם שלכם" value="${esc(st.name || '')}"><button class="btn">המשך</button></form><p class="tr-small">השם נשמר רק במכשיר הזה. אפשר גם להשאיר ריק.</p>` }),
    () => ({ mood: 'think', say: (st.name ? `נעים מאוד, ${esc(st.name)}! ` : '') + 'מה לומדים היום?', body: opts('subj', [['math', 'מתמטיקה'], ['physics', 'פיזיקה']]) }),
    () => ({ mood: 'think', say: 'באיזו כיתה?', body: opts('grade', GR) }),
    () => ({ mood: 'think', say: 'ואיך אתם מרגישים עם החומר?', body: opts('lvl', LVL) }),
    () => ({ mood: 'think', say: 'שאלה אחרונה: מה המטרה?', body: opts('goal', GOAL) }),
    () => { const r = rec(st); return { mood: 'yay', say: r.say, body: `<div class="tr-row"><a class="btn" href="${r.main.href}" data-close>${r.main.label}</a><a class="btn ghost" href="${r.alt.href}" data-close>${r.alt.label}</a></div><button class="tr-link" data-go="1">לענות מחדש</button>` }; }
  ];
  function opts(k, list) { return `<div class="tr-opts" role="group">${list.map(([v, n]) => `<button class="tr-o${st[k] === v ? ' on' : ''}" data-k="${k}" data-v="${v}" aria-pressed="${st[k] === v}">${n}</button>`).join('')}</div>`; }

  function draw(focus) {
    const s = Q[step](), steps = Q.length - 2;
    root.querySelector('.tr-bot').innerHTML = TERES(s.mood, 76);
    root.querySelector('.tr-say').innerHTML = s.say;
    root.querySelector('.tr-body').innerHTML = s.body;
    root.querySelector('.tr-dots').innerHTML = step > 0 && step <= steps ? [...Array(steps)].map((_, i) => `<i class="${i < step ? 'on' : ''}"></i>`).join('') : '';
    root.querySelector('.tr-back').hidden = !(step > 1 && step <= steps);
    if (focus) { const f = root.querySelector('#trN, .tr-o, .tr-body .btn'); f && f.focus({ preventScroll: true }); }
  }
  function open(at, focus) {
    step = at; root.classList.add('on'); root.querySelector('.tr-fab').setAttribute('aria-expanded', 'true'); draw(focus);
  }
  function close(skip) {
    root.classList.remove('on'); root.querySelector('.tr-fab').setAttribute('aria-expanded', 'false');
    st.seen = 1; if (skip && !st.goal) st.skipped = 1; put(st); fab();
  }
  function fab() {
    const b = root.querySelector('.tr-fab');
    b.innerHTML = TERES('hi', 46) + `<span class="tr-hey">${st.name ? 'היי, ' + esc(st.name) + '!' : 'צריכים כיוון?'}</span>`;
    b.setAttribute('aria-label', 'טרס, העוזר של האתר' + (st.name ? `. היי ${st.name}` : ''));
  }

  function on() {
    try { if ((JSON.parse(localStorage.getItem('mu_set')) || {}).noteres) return off(); } catch (e) { }
    st = get();
    if (!root) {
      root = document.createElement('div'); root.className = 'tr';
      root.innerHTML = `<section class="tr-card" id="trC" role="dialog" aria-modal="false" aria-labelledby="trH">
        <h2 id="trH" class="sr">טרס, העוזר של האתר</h2>
        <button class="tr-x" data-skip aria-label="סגירה">✕</button>
        <div class="tr-top"><div class="tr-bot"></div><p class="tr-say" aria-live="polite"></p></div>
        <div class="tr-body"></div>
        <div class="tr-foot"><button class="tr-back tr-link" hidden>→ חזרה</button><div class="tr-dots" aria-hidden="true"></div></div>
      </section><button class="tr-fab" aria-expanded="false" aria-controls="trC"></button>`;
      root.addEventListener('click', e => {
        const t = e.target.closest('button,a'); if (!t || !root.contains(t)) return;
        if (t.matches('.tr-fab')) { root.classList.contains('on') ? close() : open(st.goal ? Q.length - 1 : 0, true); return; }
        if (t.hasAttribute('data-skip')) return close(true);
        if (t.hasAttribute('data-close')) { close(); return; }
        if (t.matches('.tr-back')) { step--; draw(true); return; }
        if (t.dataset.go) { step = +t.dataset.go; draw(true); return; }
        if (t.dataset.k) {
          st[t.dataset.k] = t.dataset.v;
          if (step === Q.length - 2) { st.done = 1; put(st); }
          step++; draw(true);
        }
      });
      root.addEventListener('submit', e => { e.preventDefault(); st.name = root.querySelector('#trN').value.trim().slice(0, 20); put(st); step = 2; draw(true); fab(); });
      root.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('on')) { close(); root.querySelector('.tr-fab').focus(); } });
    }
    document.body.appendChild(root);
    fab();
    if (!st.seen) open(0, false); else root.classList.remove('on');
  }
  function off() { if (root && root.parentNode) root.remove(); }
  return { on, off, rec, _st: () => st };
})();
