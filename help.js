/* מגמת עלייה — "לא הבנתי": which lesson block explains a given question */
const HELP = {};
{
  const STOP = new Set('את של על מצאו מצא נתון נתונה נתונים הפונקציה פונקציה כמה האם או עם זה זו לא גם אם כדי בין יש מה כל אחת אחד הוא היא הם שאלה תשובה חשבו כתבו פתרו ולכן לכן כך כמו רק אבל עוד שני שתי מתוך לפי אחרי לפני הזה הזו אותו אותה כאן שם'.split(' '));
  const PRE = 'והבלמשכ';
  const words = s => {
    const out = [], txt = String(s);
    (txt.match(/\$[^$]*\$/g) || []).forEach(m => (m.match(/\\[a-z]+|\^\{?\d|\||'/g) || []).forEach(t => out.push('§' + t)));
    txt.replace(/\$[^$]*\$/g, ' ').replace(/<[^>]+>/g, ' ').split(/[^א-ת]+/).forEach(w => {
      if (w.length < 2 || STOP.has(w)) return;
      out.push(w); if (w.length >= 4 && PRE.includes(w[0])) out.push(w.slice(1));
    });
    return out;
  };
  const cache = {};
  const prep = id => {
    if (cache[id]) return cache[id];
    const t = C.T[id], bl = t.blocks.map(b => new Set(words(b.h + ' ' + b.h + ' ' + b.p))), df = {};
    bl.forEach(s => s.forEach(w => { df[w] = (df[w] || 0) + 1; }));
    return (cache[id] = { bl, df, n: bl.length });
  };
  /* hand-checked corrections where word matching picks the wrong block */
  const FIX = { kin: { '0-1': 0, '0-3': 1 }, newton: { '0-0': 1, '0-2': 1, '1-2': 1 }, fric: { '0-0': 1, '0-1': 1, '0-2': 1, '1-1': 1 }, expr: { '0-1': 3 }, coord: { '0-1': 1 }, sys: { '0-1': 2, '2-0': 1, '2-1': 4 }, shift: { '1-0': 1, '2-0': 1, '2-1': 1, '2-2': 0 }, param: { '1-1': 1 }, thales: { '0-1': 1, '1-1': 1, '2-0': 1, '2-2': 1, '2-3': 3 }, biquad: { '2-0': 3 } };
  /* best block for a question; q.hb overrides */
  HELP.block = (id, q, lvName) => {
    const t = C.T[id]; if (!t || !t.blocks.length) return 0;
    if (q && Number.isInteger(q.hb)) return Math.min(q.hb, t.blocks.length - 1);
    const fx = FIX[id] && q && FIX[id][q.lvl + '-' + q.ti]; if (Number.isInteger(fx)) return fx;
    const { bl, df, n } = prep(id), qw = new Set(words([q.q, q.hint, ...(q.steps || []).slice(0, 4)].join(' ')));
    let best = 0, bs = -1;
    bl.forEach((s, k) => {
      let sc = 0; qw.forEach(w => { if (s.has(w)) sc += Math.log(1 + n / df[w]); });
      if (lvName && t.blocks[k].lv === lvName) sc += .6;
      if (sc > bs) { bs = sc; best = k; }
    });
    return best;
  };
}
