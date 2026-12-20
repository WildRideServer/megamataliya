/* מגמת עלייה — geometry toolkit: keyed figures and proof quizzes */
const G = {};
{
/* key of a segment or a point pair, independent of letter order: 'BA' → 'ab' */
G.k = s => [...s.toLowerCase()].sort().join('');
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
const len = v => Math.hypot(v[0], v[1]) || 1;
const nrm = v => { const l = len(v); return [v[0] / l, v[1] / l]; };

/*
  o.P    points {A:[x,y]} in a ~320×240 drawing space (y down)
  o.s    segments: 'AB' or ['AB', 'keys', {c, w, dash}]
  o.lab  side labels: ['AB', text, keys]
  o.tick equal-length ticks: ['AD', count]
  o.par  parallel arrows: ['DE', count]
  o.ang  angle arcs: ['BAD', count, keys]
  o.right right angles: ['ADB']
  o.fill polygons to shade: ['ABC', 'keys']
  o.dot  points drawn as dots; o.off label offsets {D:[dx,dy]}; o.hide point names not to print
*/
G.fig = o => {
  const P = o.P, names = Object.keys(P), cx = names.reduce((s, n) => s + P[n][0], 0) / names.length, cy = names.reduce((s, n) => s + P[n][1], 0) / names.length;
  const xs = names.map(n => P[n][0]), ys = names.map(n => P[n][1]), x0 = Math.min(...xs) - 30, x1 = Math.max(...xs) + 30, y0 = Math.min(...ys) - 28, y1 = Math.max(...ys) + 28;
  const kAttr = k => k ? ` data-k="${k}"` : '';
  let s = '';
  (o.fill || []).forEach(f => { const [poly, k, c] = Array.isArray(f) ? f : [f]; s += `<path${kAttr(k)} class="gfill" d="M${[...poly].map(n => P[n].join(' ')).join('L')}Z" fill="${c || 'color-mix(in srgb,var(--brand2) 12%,transparent)'}" stroke="none"/>`; });
  (o.s || []).forEach(e => {
    const [ab, k, st] = Array.isArray(e) ? e : [e, G.k(e), {}], p = P[ab[0]], q = P[ab[1]], z = st || {};
    s += `<line${kAttr(k ?? G.k(ab))} x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${z.c || 'var(--ink)'}" stroke-width="${z.w || 2.6}" stroke-linecap="round"${z.dash ? ' stroke-dasharray="7 5"' : ''}/>`;
  });
  (o.tick || []).forEach(([ab, nn, k]) => { const p = P[ab[0]], q = P[ab[1]], m = mid(p, q), d = nrm(sub(q, p)), nv = [-d[1], d[0]]; for (let i = 0; i < nn; i++) { const off = (i - (nn - 1) / 2) * 5, c = [m[0] + d[0] * off, m[1] + d[1] * off]; s += `<line${kAttr(k || G.k(ab))} class="gmark" x1="${c[0] - nv[0] * 6}" y1="${c[1] - nv[1] * 6}" x2="${c[0] + nv[0] * 6}" y2="${c[1] + nv[1] * 6}" stroke="var(--acc2)" stroke-width="2.2"/>`; } });
  (o.par || []).forEach(([ab, nn, k]) => { const p = P[ab[0]], q = P[ab[1]], m = mid(p, q), d = nrm(sub(q, p)), nv = [-d[1], d[0]]; for (let i = 0; i < nn; i++) { const c = [m[0] + d[0] * (i * 7 - (nn - 1) * 3.5), m[1] + d[1] * (i * 7 - (nn - 1) * 3.5)]; s += `<path${kAttr(k || G.k(ab))} class="gmark" d="M${c[0] - d[0] * 6 + nv[0] * 5} ${c[1] - d[1] * 6 + nv[1] * 5}L${c[0]} ${c[1]}L${c[0] - d[0] * 6 - nv[0] * 5} ${c[1] - d[1] * 6 - nv[1] * 5}" fill="none" stroke="var(--brand2)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`; } });
  (o.ang || []).forEach(([abc, nn, k]) => { const A = P[abc[0]], B = P[abc[1]], Cc = P[abc[2]], u = nrm(sub(A, B)), v = nrm(sub(Cc, B)); for (let i = 0; i < (nn || 1); i++) { const r = 20 + i * 5, p1 = [B[0] + u[0] * r, B[1] + u[1] * r], p2 = [B[0] + v[0] * r, B[1] + v[1] * r], sw = (u[0] * v[1] - u[1] * v[0]) > 0 ? 1 : 0; s += `<path${kAttr(k || 'ang-' + abc.toLowerCase())} class="gmark" d="M${p1[0]} ${p1[1]}A${r} ${r} 0 0 ${sw} ${p2[0]} ${p2[1]}" fill="none" stroke="var(--acc)" stroke-width="2.2"/>`; } });
  (o.right || []).forEach(abc => { const A = P[abc[0]], B = P[abc[1]], Cc = P[abc[2]], u = nrm(sub(A, B)), v = nrm(sub(Cc, B)), r = 11; s += `<path class="gmark" d="M${B[0] + u[0] * r} ${B[1] + u[1] * r}L${B[0] + u[0] * r + v[0] * r} ${B[1] + u[1] * r + v[1] * r}L${B[0] + v[0] * r} ${B[1] + v[1] * r}" fill="none" stroke="var(--mute)" stroke-width="1.8"/>`; });
  (o.lab || []).forEach(([ab, t, k, side]) => { if (t === '' || t == null) return; const p = P[ab[0]], q = P[ab[1]], m = mid(p, q), d = nrm(sub(q, p)); let nv = [-d[1], d[0]]; const away = (m[0] - cx) * nv[0] + (m[1] - cy) * nv[1]; if ((side || 0) === 0 ? away < 0 : side < 0) nv = [-nv[0], -nv[1]]; s += `<text${kAttr(k || G.k(ab))} x="${m[0] + nv[0] * 15}" y="${m[1] + nv[1] * 15 + 5}" class="fl glab" text-anchor="middle">${t}</text>`; });
  (o.dot || []).forEach(n => { s += `<circle cx="${P[n][0]}" cy="${P[n][1]}" r="3.5" fill="var(--ink)"/>`; });
  names.forEach(n => { if ((o.hide || []).includes(n)) return; const p = P[n], d = (o.off && o.off[n]) || (() => { const v = nrm([p[0] - cx, p[1] - cy]); return [v[0] * 15, v[1] * 15]; })(); s += `<text x="${p[0] + d[0]}" y="${p[1] + d[1] + 5}" class="gpt" text-anchor="middle">${n}</text>`; });
  return `<svg viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" class="fig gfig" direction="ltr" role="img" aria-label="${U.esc(o.aria || 'שרטוט')}">${s}</svg>`;
};

/* a point on segment PQ at fraction t, and line intersection */
G.at = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
G.cross = (a, b, c, d) => { const r = sub(b, a), s2 = sub(d, c), den = r[0] * s2[1] - r[1] * s2[0], t = ((c[0] - a[0]) * s2[1] - (c[1] - a[1]) * s2[0]) / den; return [a[0] + r[0] * t, a[1] + r[1] * t]; };
G.mid = mid;

/* reason bank used for distractors in proof quizzes */
G.R = {
  given: 'נתון',
  mids: 'קטע אמצעים במשולש',
  midsConv: 'ישר שיוצא מאמצע צלע ומקביל לצלע שנייה חוצה את השלישית',
  midsTrap: 'קטע אמצעים בטרפז',
  thales: 'משפט תאלס',
  thalesExt: 'משפט תאלס המורחב',
  thalesConv: 'משפט תאלס ההפוך',
  centroid: 'התיכונים נחתכים ביחס 2:1',
  median: 'הגדרת תיכון',
  midDef: 'הגדרת אמצע קטע',
  sameH: 'משולשים עם אותו גובה: יחס השטחים שווה ליחס הבסיסים',
  medArea: 'תיכון מחלק משולש לשני משולשים שווי שטח',
  parDef: 'הגדרת מקבילית: שני זוגות צלעות מקבילות',
  parSides: 'במקבילית צלעות נגדיות שוות',
  parDiag: 'במקבילית האלכסונים חוצים זה את זה',
  parAng: 'במקבילית זוויות נגדיות שוות',
  rectDiag: 'במלבן האלכסונים שווים',
  rhombDiag: 'במעוין האלכסונים מאונכים',
  vert: 'זוויות קודקודיות שוות',
  alt: 'זוויות מתחלפות בין ישרים מקבילים שוות',
  corr: 'זוויות מתאימות בין ישרים מקבילים שוות',
  cong1: 'חפיפה לפי צ.ז.צ',
  cong2: 'חפיפה לפי ז.צ.ז',
  cong3: 'חפיפה לפי צ.צ.צ',
  cong4: 'חפיפה לפי צ.צ.ז (מול הצלע הגדולה)',
  corrEl: 'במשולשים חופפים, צלעות וזוויות מתאימות שוות',
  common: 'צלע משותפת',
  isosBase: 'במשולש שווה שוקיים זוויות הבסיס שוות',
  isosConv: 'משולש עם שתי זוויות שוות הוא שווה שוקיים',
  isosMed: 'במשולש שווה שוקיים התיכון לבסיס הוא גם גובה וגם חוצה זווית',
  rightMed: 'במשולש ישר זווית התיכון ליתר שווה לחצי היתר',
  r30: 'במשולש ישר זווית, הניצב שמול זווית של 30° שווה לחצי היתר',
  sumAng: 'סכום הזוויות במשולש הוא 180°',
  subst: 'הצבה',
  sum: 'חיבור קטעים',
  algebra: 'חישוב'
};
/* options for one row: the right reason plus three different ones */
G.opts = (right, pool) => { const rest = Object.values(G.R).filter(x => x !== right && x !== G.R.given); const pk = []; const src = (pool || []).filter(x => x !== right).concat(rest.sort(() => Math.random() - .5)); for (const x of src) { if (pk.length >= 3) break; if (!pk.includes(x)) pk.push(x); } const all = [right, ...pk].sort(() => Math.random() - .5); return { opts: all, c: all.indexOf(right) }; };

/* proof quiz: the table of a proof where some cells are choices */
U.pquiz = pq => {
  const giv = pq.giv.map((g, i) => `<button type="button" class="pgv" data-k="${g.k}" data-gi="${i}">${U.M(g.t)}</button>`).join('');
  const rows = pq.rows.map((r, i) => {
    const pick = r.q ? `<div class="pqo-g" role="radiogroup" aria-label="בחרו ${r.q.ask === 'c' ? 'טענה' : 'נימוק'} לשורה ${i + 1}">${r.q.opts.map((t, j) => `<button type="button" class="pqo" data-i="${j}" aria-pressed="false">${U.M(t)}</button>`).join('')}</div>` : '';
    return `<tr class="${r.q ? 'pqr' : ''}" data-c="${r.q ? r.q.c : ''}" data-k="${r.k || ''}"><td>${i + 1}</td><td>${r.q && r.q.ask === 'c' ? pick : U.M(r.c)}</td><td>${r.q && r.q.ask !== 'c' ? pick : U.M(r.r)}</td></tr>`;
  }).join('');
  return `<div class="proof pq"><div class="pgl"><b>נתון:</b> ${giv}</div><p class="pqh">השלימו את ההוכחה: בכל שורה עם אפשרויות, בחרו את ${pq.rows.some(r => r.q && r.q.ask === 'c') ? 'מה שחסר' : 'הנימוק הנכון'}.</p><div class="scroll"><table class="ptab"><thead><tr><th>#</th><th>טענה</th><th>נימוק</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
};
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.pqo'); if (!b) return; const g = b.closest('.pqo-g'); g.querySelectorAll('.pqo').forEach(x => { x.setAttribute('aria-pressed', x === b); x.classList.remove('good', 'bad'); }); b.closest('tr').classList.remove('bad'); });

/* turn a full proof into a quiz: ask the reason on chosen rows (or the claim on one row) */
G.quiz = (pf, askRows, mode, claimPool) => ({
  giv: pf.giv,
  rows: pf.rows.map((r, i) => {
    if (!askRows.includes(i)) return r;
    if (mode === 'c') { const pool = (claimPool || []).filter(x => x !== r.c); const all = [r.c, ...pool.slice(0, 3)].sort(() => Math.random() - .5); return Object.assign({}, r, { q: { ask: 'c', opts: all, c: all.indexOf(r.c) } }); }
    const o = G.opts(r.rr || r.r);
    return Object.assign({}, r, { q: { ask: 'r', opts: o.opts, c: o.c } });
  })
});
}
