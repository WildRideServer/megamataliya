/* מגמת עלייה — claim | reason proof tables.
   pf = { giv: [{ t, k }], rows: [{ c, r, k, from: ['g0', 2], why }] }
   Every given and every row carries data-k keys (space separated) that light up the figure,
   and data-from that lights up the rows and givens it was derived from. */
{
U.proof = pf => {
  const giv = pf.giv.map((g, i) => `<button type="button" class="pgv" data-k="${g.k}" data-gi="${i}">${U.M(g.t)}</button>`).join('');
  const rows = pf.rows.map((r, i) => {
    const from = (r.from || []).map(x => typeof x === 'number' ? 'r' + x : x);
    const fromTxt = (r.from || []).length ? `<small class="pfrom">${(r.from || []).map(x => typeof x === 'number' ? 'משורה ' + x : 'מהנתון').filter((v, j, a) => a.indexOf(v) === j).join(', ')}</small>` : '';
    return `<tr data-k="${r.k || ''}" data-from="${from.join(' ')}" data-ri="${i + 1}" data-why="${U.esc(r.why || '')}" tabindex="0"><td>${i + 1}</td><td>${U.M(r.c)}</td><td>${U.M(r.r)}${fromTxt}</td></tr>`;
  }).join('');
  return `<div class="proof"><div class="pgl"><b>נתון:</b> ${giv}</div><div class="scroll"><table class="ptab"><thead><tr><th>#</th><th>טענה</th><th>נימוק</th></tr></thead><tbody>${rows}</tbody></table></div><div class="pwhy" aria-live="polite">לחצו על שורה בטבלה: נראה מאיפה היא נובעת, מה היא אומרת בשרטוט, ולמה היא נכונה. לחיצה על נתון מקפיצה למקום שבו הוא כתוב בשאלה.</div></div>`;
};

const box = el => el.closest('.qc,.exc,.demo') || document.body;
function srcMark(tr, on) {
  const b = box(tr), pf = tr.closest('.proof');
  (tr.dataset.from || '').split(' ').filter(Boolean).forEach(s => {
    const n = s[0] === 'r' ? pf.querySelector(`tr[data-ri="${s.slice(1)}"]`) : pf.querySelector(`.pgv[data-gi="${s.slice(1)}"]`);
    if (n) n.classList.toggle('src', on);
  });
  void b;
}
document.addEventListener('pointerover', e => { const tr = e.target.closest && e.target.closest('.ptab tr[data-ri]'); if (tr) srcMark(tr, true); });
document.addEventListener('pointerout', e => { const tr = e.target.closest && e.target.closest('.ptab tr[data-ri]'); if (tr) srcMark(tr, false); });
function pin(tr) {
  const pf = tr.closest('.proof'), b = box(tr);
  pf.querySelectorAll('tr.pin').forEach(x => { x.classList.remove('pin'); srcMark(x, false); });
  b.querySelectorAll('.pinhl').forEach(x => x.classList.remove('pinhl'));
  tr.classList.add('pin'); srcMark(tr, true);
  const keys = (tr.dataset.k || '').split(' ').filter(Boolean);
  if (keys.length) b.querySelectorAll(keys.map(k => `[data-k~="${CSS.escape(k)}"]`).join(',')).forEach(x => { if (!x.closest('.ptab')) x.classList.add('pinhl'); });
  const from = (tr.dataset.from || '').split(' ').filter(Boolean).map(s => s[0] === 'r' ? 'שורה ' + s.slice(1) : 'הנתון');
  pf.querySelector('.pwhy').innerHTML = `<b>שורה ${tr.dataset.ri}:</b> ${U.M(tr.dataset.why || '')}${from.length ? `<span class="pwf">נובע מ: ${[...new Set(from)].join(', ')}. הם מסומנים בירוק בטבלה, ומה שהשורה מדברת עליו מסומן בכתום בשרטוט.</span>` : ''}`;
}
document.addEventListener('click', e => {
  const tr = e.target.closest && e.target.closest('.ptab tr[data-ri]');
  if (tr) { pin(tr); return; }
  const g = e.target.closest && e.target.closest('.pgv');
  if (g) {
    const b = box(g), keys = g.dataset.k.split(' ');
    const target = [...b.querySelectorAll('.qt [data-k], .exq [data-k], #qt [data-k], .dt li [data-k]')].find(x => (x.getAttribute('data-k') || '').split(' ').some(k => keys.includes(k)));
    b.querySelectorAll('.pinhl').forEach(x => x.classList.remove('pinhl'));
    b.querySelectorAll(keys.map(k => `[data-k~="${CSS.escape(k)}"]`).join(',')).forEach(x => x.classList.add('pinhl'));
    if (target) { target.scrollIntoView({ behavior: U.motion() ? 'smooth' : 'auto', block: 'center' }); target.classList.remove('flash'); void target.offsetWidth; target.classList.add('flash'); }
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('.ptab tr[data-ri]')) pin(e.target); });
}
