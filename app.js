/* מגמת עלייה — app: routing, pages, practice, progress, accessibility */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), M = U.M, esc = U.esc;
const ALL = [], UNIT = {};
C.subjects.forEach(s => s.units.forEach(u => (u.topics || []).forEach(id => { if (UNIT[id]) return; ALL.push(id); UNIT[id] = { s, u }; })));
const ORDER = ALL;
const grouped = () => { try { return !(JSON.parse(localStorage.getItem('mu_set')) || {}).flat; } catch (e) { return true; } };
const sibs = id => grouped() && C.GOF[id] ? C.GOF[id].topics : UNIT[id].u.topics;
const LV = id => UNIT[id] && UNIT[id].u.levels ? UNIT[id].u.levels : UNIT[id] && UNIT[id].s.id === 'math' ? C.levelsM : C.levels;
const AUD = id => UNIT[id] ? (UNIT[id].s.id === 'math' ? 'מתאים ל־' + UNIT[id].u.grade : 'מגמת פיזיקה, ' + UNIT[id].u.grade) : '';
const lvChip = l => l ? `<span class="lvc ${l === 'בסיסי' ? 'b' : l === 'מתקדם' ? 'a' : ''}">${l}</span>` : '';

/* ---------- storage ---------- */
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
const P = load('mu_prog', { t: {}, st: { d: '', n: 0 } });
P.t = P.t || {}; P.st = P.st || { d: '', n: 0 };
const NEED = 5;
const lv = id => (P.t[id] = P.t[id] || [0, 0, 0]);
const pct = id => Math.round(lv(id).reduce((s, c) => s + Math.min(c, NEED), 0) / (NEED * 3) * 100);
const dkey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function bumpStreak() {
  const today = dkey(new Date()), y = new Date(); y.setDate(y.getDate() - 1);
  if (P.st.d === today) return;
  P.st.n = P.st.d === dkey(y) ? P.st.n + 1 : 1; P.st.d = today; save('mu_prog', P); drawStreak();
}
function drawStreak() {
  const y = new Date(); y.setDate(y.getDate() - 1);
  const alive = P.st.d === dkey(new Date()) || P.st.d === dkey(y), n = alive ? P.st.n : 0;
  $('#streak').innerHTML = n ? `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18 L9 12 L13 15 L21 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 6h5v5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${n} ${n === 1 ? 'יום' : 'ימים'}</span>` : '';
  $('#streak').title = n ? `רצף של ${n} ימי תרגול` : '';
}

/* ---------- icons per topic ---------- */
const ICON = {
  wprop: '<path d="M4 32c6-16 10-16 14 0s8 16 14 0 10-16 14 0 8 16 14 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  intf: '<rect x="6" y="10" width="52" height="44" fill="currentColor" opacity=".15"/><path d="M12 10v44M22 10v44M32 10v44M42 10v44M52 10v44" stroke="currentColor" stroke-width="4"/>',
  refr: '<path d="M4 32h56" stroke="currentColor" stroke-width="2" opacity=".5"/><rect x="4" y="32" width="56" height="26" fill="currentColor" opacity=".15"/><path d="M10 6 32 32 42 58" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  lens: '<ellipse cx="32" cy="32" rx="7" ry="24" fill="currentColor" opacity=".25" stroke="currentColor" stroke-width="2.6"/><path d="M4 20h28l26 16M4 44h28l26-8" fill="none" stroke="currentColor" stroke-width="2.2" opacity=".7"/>',
  photo: '<rect x="38" y="10" width="10" height="44" fill="currentColor" opacity=".55"/><path d="M6 18l4-4 4 4 4-4 4 4 4-4 4 4" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="56" cy="40" r="4"/><path d="M48 40h4" stroke="currentColor" stroke-width="2"/>',
  bohr: '<path d="M8 54h48M8 40h48M8 30h48M8 24h48" stroke="currentColor" stroke-width="2.4"/><path d="M32 24v28" stroke="currentColor" stroke-width="3.5" marker-end="none"/><circle cx="32" cy="54" r="4"/>',
  radio: '<circle cx="32" cy="32" r="6"/><path d="M32 22a10 10 0 0 0-9 5L14 22a20 20 0 0 1 18-10ZM41 37a10 10 0 0 0 0-10l9-5a20 20 0 0 1 0 20ZM23 37a10 10 0 0 0 9 5v10a20 20 0 0 1-18-10Z" fill="currentColor" opacity=".7"/>',

  asym: '<path d="M40 6v52M6 22h52" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" opacity=".6"/><path d="M8 26c16 0 26 2 28 26M44 4c2 12 6 14 16 14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  seq: '<rect x="8" y="42" width="8" height="12" fill="currentColor"/><rect x="20" y="34" width="8" height="20" fill="currentColor"/><rect x="32" y="26" width="8" height="28" fill="currentColor"/><rect x="44" y="12" width="8" height="42" fill="currentColor" opacity=".6"/>',
  expl: '<path d="M6 54c20 0 30-4 40-42" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M10 58c2-20 6-28 46-32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>',
  g_alg4: '<path d="M6 54c20 0 30-4 40-42" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="40" y="42" width="6" height="12" fill="currentColor" opacity=".6"/><rect x="50" y="34" width="6" height="20" fill="currentColor" opacity=".6"/>',

  para: '<path d="M6 22h52M6 44h52" stroke="currentColor" stroke-width="3"/><path d="M18 58 46 8" stroke="currentColor" stroke-width="3" opacity=".6"/><path d="M40 22a6 6 0 0 1-3-5M28 44a6 6 0 0 1-3-5" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  perim: '<rect x="8" y="14" width="30" height="22" fill="currentColor" opacity=".3" stroke="currentColor" stroke-width="2.6"/><circle cx="44" cy="42" r="13" fill="currentColor" opacity=".3" stroke="currentColor" stroke-width="2.6"/>',
  linw: '<path d="M8 50 56 18" stroke="currentColor" stroke-width="3"/><path d="M8 36 56 26" stroke="currentColor" stroke-width="3" opacity=".55"/><circle cx="35" cy="31" r="4"/><path d="M8 56h50M8 8v48" stroke="currentColor" stroke-width="2"/>',

  shm: '<path d="M6 10v44" stroke="currentColor" stroke-width="4"/><path d="M8 32l4-8 4 16 4-16 4 16 4-16 4 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><rect x="36" y="22" width="20" height="20" rx="4" fill="currentColor"/>',

  wen: '<rect x="10" y="40" width="10" height="16" fill="currentColor" opacity=".5"/><rect x="26" y="28" width="10" height="28" fill="currentColor" opacity=".7"/><rect x="42" y="12" width="10" height="44" fill="currentColor"/><path d="M8 56h48" stroke="currentColor" stroke-width="2.4"/>',
  mom: '<rect x="6" y="26" width="20" height="16" rx="4" fill="currentColor"/><rect x="38" y="22" width="20" height="20" rx="4" fill="currentColor" opacity=".5"/><path d="M28 34h8m-3-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 46h56" stroke="currentColor" stroke-width="2.2"/>',
  cap: '<path d="M6 32h18M40 32h18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M24 14v36M40 14v36" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><text x="14" y="16" font-size="12" font-weight="800" fill="currentColor">+</text><text x="45" y="16" font-size="12" font-weight="800" fill="currentColor">−</text>',

  cmot: '<circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-dasharray="5 4"/><circle cx="46" cy="18" r="6"/><path d="M46 18 34 30" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M46 18l10 10" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".55"/>',
  grav: '<circle cx="28" cy="34" r="12" fill="currentColor" opacity=".35"/><circle cx="28" cy="34" r="12" fill="none" stroke="currentColor" stroke-width="2.6"/><ellipse cx="32" cy="32" rx="26" ry="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="4 4"/><circle cx="56" cy="30" r="4"/>',

  angs: '<path d="M32 8 6 54h52Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M14 46a10 10 0 0 1 6 8M50 46a10 10 0 0 0-6 8M28 16a8 8 0 0 0 8 0" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  pyth: '<path d="M18 46V22h24Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><rect x="6" y="22" width="12" height="24" fill="currentColor" opacity=".25"/><rect x="18" y="46" width="24" height="12" fill="currentColor" opacity=".25"/><path d="M18 22l24 24" stroke="currentColor" stroke-width="0"/><text x="44" y="22" font-size="13" font-weight="800" fill="currentColor">c²</text>',
  ineqm: '<path d="M6 36h52" stroke="currentColor" stroke-width="2.4"/><path d="M30 36H8" stroke="currentColor" stroke-width="6" opacity=".55"/><circle cx="32" cy="36" r="5" fill="none" stroke="currentColor" stroke-width="3"/><text x="44" y="24" font-size="15" font-weight="800" fill="currentColor">&lt;</text>',
  pows: '<text x="10" y="46" font-size="30" font-weight="800" fill="currentColor">2</text><text x="30" y="26" font-size="17" font-weight="800" fill="currentColor" opacity=".7">n</text><path d="M40 44h5l4 8 6-22h6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>',
  wordm: '<rect x="8" y="12" width="48" height="36" rx="6" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 24h22M16 32h30M16 40h14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" opacity=".7"/><text x="42" y="44" font-size="13" font-weight="800" fill="currentColor">x</text>',

  bis: '<path d="M32 8 8 54h48Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M32 8 28 54" stroke="currentColor" stroke-width="3" opacity=".6"/><path d="M27 18a10 10 0 0 0 9 0" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  cgeo: '<circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="3"/><path d="M14 20 32 32 50 20M14 20 32 54 50 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" opacity=".7"/><circle cx="32" cy="32" r="3"/>',
  gmix: '<path d="M10 52 24 12h22l8 40Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M24 12 54 52M46 12 10 52" stroke="currentColor" stroke-width="2.4" opacity=".6"/><circle cx="34" cy="28" r="3.4"/>',
  quadw: '<path d="M6 54C14 20 22 10 32 10s18 10 26 44" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="32" cy="10" r="4"/><path d="M6 54h52" stroke="currentColor" stroke-width="2" opacity=".5"/>',

  subst: '<rect x="8" y="22" width="20" height="20" rx="5" fill="currentColor" opacity=".3"/><text x="18" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">t</text><path d="M32 32h10m-4-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="50" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">x²</text>',
  irr: '<path d="M8 34h7l7 16 11-36h24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M38 30l12 12M50 30 38 42" stroke="currentColor" stroke-width="3" opacity=".55" stroke-linecap="round"/>',
  eqpar: '<path d="M8 44c10 0 12-24 24-24s14 24 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M6 36h52" stroke="currentColor" stroke-width="2" opacity=".5"/><text x="32" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">m</text>',
  powf: '<path d="M10 10c6 30 10 40 22 40s16-10 22-40" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".55"/><path d="M8 56c14-4 16-24 24-24s10 20 24-24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>',
  psketch: '<path d="M6 32h52" stroke="currentColor" stroke-width="2" opacity=".5"/><path d="M8 54C14 30 18 14 26 14s10 18 14 18 6-10 10-10 6 10 8 4" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="17" cy="32" r="3.6"/><circle cx="40" cy="32" r="3.6"/>',
  trans: '<path d="M6 48c6 0 8-20 14-20s8 20 14 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-dasharray="4 4" opacity=".6"/><path d="M26 34c6 0 8-20 14-20s8 20 14 20" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M22 46l10-8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  absf: '<path d="M8 12 32 52 56 12" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M10 54h44" stroke="currentColor" stroke-width="2" opacity=".5"/>',
  dsec: '<path d="M6 50c8-30 18-36 26-20s18 10 26-20" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M6 20c10 30 20 30 26 10s16-20 26 10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="4 4" opacity=".6"/>',
  g_finv: '<path d="M6 46c6 0 8-20 14-20s8 20 14 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-dasharray="4 4" opacity=".6"/><path d="M28 14 40 38 52 14" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>',

  drule: '<path d="M10 50 C22 50 26 14 40 14 S52 30 56 30" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M24 38 50 12" stroke="currentColor" stroke-width="2.6" opacity=".5" stroke-linecap="round"/><circle cx="34" cy="22" r="4"/>',
  droot: '<path d="M8 36h6l6 16 10-38h26" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 46h22" stroke="currentColor" stroke-width="5" opacity=".3" stroke-linecap="round"/>',
  dinv: '<path d="M8 20c8 0 10 30 18 30s8-34 16-34 8 30 14 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="26" cy="49" r="4"/><circle cx="42" cy="17" r="4"/>',
  pbasic: '<rect x="10" y="10" width="44" height="44" rx="9" fill="currentColor" opacity=".2"/><rect x="10" y="10" width="44" height="44" rx="9" fill="none" stroke="currentColor" stroke-width="3.2"/><circle cx="22" cy="22" r="4.4"/><circle cx="32" cy="32" r="4.4"/><circle cx="42" cy="42" r="4.4"/>',
  ptable: '<rect x="8" y="12" width="48" height="40" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M8 26h48M8 39h48M24 12v40M40 12v40" stroke="currentColor" stroke-width="2.4"/><rect x="24" y="26" width="16" height="13" fill="currentColor" opacity=".35"/>',
  pcond: '<rect x="8" y="12" width="48" height="40" rx="4" fill="none" stroke="currentColor" stroke-width="3" opacity=".45"/><rect x="24" y="12" width="16" height="40" fill="currentColor" opacity=".25"/><path d="M24 12v40M40 12v40" stroke="currentColor" stroke-width="3"/><path d="M8 32h48" stroke="currentColor" stroke-width="2.2" opacity=".45"/>',
  ptree: '<path d="M10 32 30 16M10 32 30 48M30 16 54 10M30 16 54 24M30 48 54 40M30 48 54 56" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="10" cy="32" r="4"/><circle cx="30" cy="16" r="3.4"/><circle cx="30" cy="48" r="3.4"/>',
  g_calc11: '<path d="M8 36h6l6 14 9-34h27" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M30 44c6 0 8-12 13-12s7 10 13 10" fill="none" stroke="currentColor" stroke-width="2.8" opacity=".55" stroke-linecap="round"/>',
  g_prob: '<path d="M8 32 28 16M8 32 28 48M28 16 54 12M28 16 54 26M28 48 54 38M28 48 54 52" fill="none" stroke="currentColor" stroke-width="2.6" opacity=".55" stroke-linecap="round"/><rect x="32" y="28" width="22" height="22" rx="5" fill="currentColor" opacity=".3"/><rect x="32" y="28" width="22" height="22" rx="5" fill="none" stroke="currentColor" stroke-width="2.8"/><circle cx="38" cy="34" r="2.6"/><circle cx="48" cy="44" r="2.6"/>',

  g_circm: '<circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="5 4"/><circle cx="32" cy="32" r="6"/><circle cx="52" cy="32" r="5"/><path d="M52 24v-10" stroke="currentColor" stroke-width="3"/><path d="M48 18l4-6 4 6" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  g_energy: '<path d="M36 6L14 36h16l-4 22 24-32H34z" fill="currentColor"/>',
  g_osc: '<path d="M4 32q7-18 14 0t14 0 14 0 14 0" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>',
  g_waves: '<path d="M4 22q7-10 14 0t14 0 14 0 14 0M4 42q7-10 14 0t14 0 14 0 14 0" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>',
  g_modern: '<circle cx="32" cy="32" r="6"/><ellipse cx="32" cy="32" rx="24" ry="9" fill="none" stroke="currentColor" stroke-width="2.6"/><ellipse cx="32" cy="32" rx="24" ry="9" fill="none" stroke="currentColor" stroke-width="2.6" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="24" ry="9" fill="none" stroke="currentColor" stroke-width="2.6" transform="rotate(-60 32 32)"/>',
  kirch: '<circle cx="32" cy="32" r="5"/><path d="M6 32h20M37 29l20-17M37 35l20 17" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M18 27l7 5-7 5" fill="none" stroke="currentColor" stroke-width="2.6"/>',
  pot: '<rect x="8" y="8" width="8" height="48" fill="currentColor"/><rect x="48" y="8" width="8" height="48" fill="currentColor" opacity=".5"/><path d="M20 20h22M20 32h22M20 44h22" stroke="currentColor" stroke-width="2.4"/><path d="M38 16l5 4-5 4M38 28l5 4-5 4M38 40l5 4-5 4" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  magf: '<circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="5 4"/><circle cx="32" cy="14" r="6"/><path d="M10 10l6 6M16 10l-6 6M48 48l6 6M54 48l-6 6M48 10l6 6M54 10l-6 6M10 48l6 6M16 48l-6 6" stroke="currentColor" stroke-width="2"/>',
  induct: '<path d="M6 32h10" stroke="currentColor" stroke-width="3"/>' + [0, 1, 2, 3].map(i => `<ellipse cx="${22 + i * 9}" cy="32" rx="5" ry="18" fill="none" stroke="currentColor" stroke-width="3"/>`).join('') + '<path d="M54 32h6" stroke="currentColor" stroke-width="3"/>',
  ohm: '<path d="M8 32h10l4-9 6 18 6-18 6 18 6-18 4 9h10" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="8" cy="32" r="3.6"/><circle cx="56" cy="32" r="3.6"/>',
  res: '<path d="M6 14h52M6 50h52M6 14v36M58 14v36" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="20" y="7" width="24" height="14" rx="3" fill="currentColor" opacity=".8"/><rect x="20" y="43" width="24" height="14" rx="3" fill="currentColor" opacity=".45"/>',
  coul: '<circle cx="16" cy="32" r="11" fill="currentColor"/><circle cx="48" cy="32" r="11" fill="none" stroke="currentColor" stroke-width="3.4"/><path d="M12 32h8M16 28v8M44 32h8" stroke="var(--c,#fff)" stroke-width="2.6" stroke-linecap="round"/><path d="M28 32h8" stroke="currentColor" stroke-width="2.4" stroke-dasharray="2 3"/>',
  circ: '<path d="M6 56h52M10 60V6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".5"/><circle cx="34" cy="30" r="18" fill="none" stroke="currentColor" stroke-width="3.6"/><path d="M34 30l13 12" stroke="currentColor" stroke-width="2.6"/><circle cx="34" cy="30" r="3.6"/>',
  opt: '<path d="M6 56h52" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".5"/><path d="M8 54Q32 -2 56 54" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/><path d="M22 26h20" stroke="currentColor" stroke-width="2.6" stroke-dasharray="3 3"/><circle cx="32" cy="26" r="5"/>',
  dist: '<path d="M8 56h50M12 60V6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".5"/><path d="M16 48L50 14" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M16 48h34V14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="4 3"/><circle cx="16" cy="48" r="4.5"/><circle cx="50" cy="14" r="4.5"/><circle cx="33" cy="31" r="4.5" opacity=".6"/>',
  aline: '<path d="M8 56h50M12 60V6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".5"/><path d="M6 50L58 14" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/><path d="M24 38h18v-12" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  perp: '<path d="M8 52L52 8" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/><path d="M16 12L56 52" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" opacity=".55"/><path d="M30 22l6 6-6 6-6-6z" fill="currentColor"/>',
  trigr: '<path d="M8 54h46V16Z" fill="currentColor" opacity=".22"/><path d="M8 54h46V16Z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><path d="M46 54v-8h8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M22 54a14 14 0 0 0-3-8.5" fill="none" stroke="currentColor" stroke-width="2.8"/><path d="M54 16v38" stroke="currentColor" stroke-width="5" opacity=".6"/>',
  trigs: '<path d="M6 56h52" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><rect x="44" y="14" width="12" height="42" fill="currentColor" opacity=".35"/><path d="M8 56L50 14" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M22 56a14 14 0 0 0-4-10" fill="none" stroke="currentColor" stroke-width="2.6"/>',
  sim: '<path d="M6 54L18 30L28 54Z" fill="currentColor" opacity=".35"/><path d="M6 54L18 30L28 54Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M30 54L48 10L60 54Z" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><path d="M21 37a8 8 0 0 0-6 0M53 20a10 10 0 0 0-9 0" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  quadf: '<path d="M4 34h56" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".5"/><path d="M8 8Q32 74 56 8" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/><path d="M19 34h26" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity=".55"/><circle cx="19" cy="34" r="3.6"/><circle cx="45" cy="34" r="3.6"/>',
  g_geo7: '<path d="M8 54h48" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M8 54L44 14" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M26 54a18 18 0 0 0-6-13" fill="none" stroke="currentColor" stroke-width="3"/><path d="M14 30h40" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>',
  g_anal: '<path d="M10 54h46M14 58V8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" opacity=".55"/><path d="M8 50L54 12" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><circle cx="24" cy="37" r="5"/><circle cx="44" cy="20" r="5"/>',
  g_trig: '<path d="M10 54h44V14Z" fill="currentColor" opacity=".25"/><path d="M10 54h44V14Z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><path d="M46 54v-8h8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M24 54a14 14 0 0 0-3-8.5" fill="none" stroke="currentColor" stroke-width="2.8"/>',
  kin: '<g transform="translate(64 0) scale(-1 1)"><path d="M6 40 L6 33 Q7 29 12 29 L20 29 L26 22 L38 22 Q43 22 45 29 L47 33 L47 40Z" fill="currentColor" opacity=".9"/><circle cx="15" cy="42" r="5"/><circle cx="38" cy="42" r="5"/><path d="M50 26h8M52 33h6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></g>',
  fall: '<circle cx="32" cy="12" r="6" opacity=".25"/><circle cx="32" cy="24" r="6" opacity=".5"/><circle cx="32" cy="44" r="7"/><path d="M10 56h44" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  horiz: '<rect x="4" y="18" width="14" height="40" rx="2" opacity=".85"/><path d="M18 16 Q40 16 54 52" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 5"/><circle cx="18" cy="16" r="5"/>',
  proj: '<path d="M6 52 Q30 -6 58 52" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 5"/><circle cx="32" cy="22" r="6"/><path d="M4 54h56" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  newton: '<rect x="20" y="22" width="24" height="24" rx="3"/><path d="M44 34h14M52 28l6 6-6 6M20 34H8M14 28l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  fric: '<rect x="18" y="20" width="28" height="22" rx="3"/><path d="M4 46h56" stroke="currentColor" stroke-width="3"/><path d="M8 52l4-6M18 52l4-6M28 52l4-6M38 52l4-6M48 52l4-6" stroke="currentColor" stroke-width="2"/><path d="M18 36H6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  expr: '<text x="32" y="44" text-anchor="middle" font-size="30" font-weight="800" font-family="Rubik,sans-serif" font-style="italic">3x+2</text>',
  eq: '<path d="M32 10v40M14 50h36" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M8 22h48" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M8 22l-5 12h10zM56 22l-5 12h10z" opacity=".9"/><rect x="2" y="34" width="12" height="4" rx="2"/><rect x="50" y="34" width="12" height="4" rx="2"/>',
  coord: '<path d="M8 32h48M32 8v48" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".7"/><path d="M32 18h14v14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="3 3"/><circle cx="46" cy="18" r="6"/>',
  line: '<path d="M8 32h48M32 8v48" stroke="currentColor" stroke-width="2.5" opacity=".6"/><path d="M10 52L54 12" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="5"/>',
  sys: '<path d="M8 32h48M32 8v48" stroke="currentColor" stroke-width="2.5" opacity=".6"/><path d="M8 50L56 14M8 18L56 46" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="6"/>',
  incl: '<path d="M6 54 L58 54 L6 20Z" opacity=".35"/><g transform="translate(26 33) rotate(33)"><rect x="-8" y="-16" width="16" height="16" rx="2"/></g>',
  shift: '<path d="M4 46q11-34 22 0Z" opacity=".3"/><path d="M4 46q11-34 22 0" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" stroke-dasharray="4 4"/><path d="M30 38q12-34 26 0Z" opacity=".55"/><path d="M30 38q12-34 26 0" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/><path d="M14 56h26M34 51l6 5-6 5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/>',
  biquad: '<rect x="6" y="14" width="52" height="36" rx="9" opacity=".3"/><text x="32" y="41" text-anchor="middle" font-size="22" font-weight="800" font-family="Rubik,sans-serif" font-style="italic">t=x²</text>',
  param: '<path d="M8 52q24-56 48 0Z" opacity=".35"/><path d="M8 52q24-56 48 0" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/><path d="M4 38h56" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" stroke-dasharray="5 5"/><circle cx="17" cy="38" r="4.5"/><circle cx="47" cy="38" r="4.5"/>',
  deriv: '<path d="M4 48c9-34 18-34 26-4s17 26 30-14" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/><path d="M6 20h28" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/><circle cx="18" cy="20" r="5.5"/><circle cx="44" cy="46" r="5" opacity=".6"/>',
  thales: '<path d="M32 6L4 58h56Z" opacity=".3"/><path d="M32 6L4 58h56Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/><path d="M18 32h28" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.5"/><path d="M18 32L32 6L46 32Z" opacity=".45"/>',
  mids: '<path d="M32 6L4 58h56Z" opacity=".3"/><path d="M32 6L4 58h56Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/><path d="M18 32h28" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.5"/><circle cx="18" cy="32" r="5"/><circle cx="46" cy="32" r="5"/><path d="M8 47l4 2M54 47l-4 2M22 17l4 2M42 17l-4 2" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/>',
  medians: '<path d="M32 6L4 58h56Z" opacity=".3"/><path d="M32 6L4 58h56Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/><path d="M32 6v52M4 58l42-26M60 58L18 32" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" opacity=".8"/><circle cx="32" cy="41" r="6"/>',
  areas: '<path d="M32 6L4 58h28Z" opacity=".7"/><path d="M32 6L32 58h28Z" opacity=".3"/><path d="M32 6L4 58h56Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/><path d="M32 6v52" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" stroke-dasharray="4 4"/>',
  cong: '<path d="M15 10L3 54h26Z" opacity=".55"/><path d="M45 10L33 54h26Z" opacity=".55"/><path d="M15 10L3 54h26Z M45 10L33 54h26Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/><path d="M6 31l5 2M36 31l5 2M14 54v-5M44 54v-5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/>',
  isos: '<path d="M32 6L8 58h48Z" opacity=".35"/><path d="M32 6L8 58h48Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/><path d="M16 31l7 3M48 31l-7 3" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/><path d="M15 58a8 8 0 0 0 3-7M49 58a8 8 0 0 1-3-7" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"/>',
  right: '<path d="M8 6v52h50Z" opacity=".35"/><path d="M8 6v52h50Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/><path d="M8 46h12v12" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.8"/><path d="M8 58L33 32" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" opacity=".8"/><circle cx="33" cy="32" r="4.5"/>',
  quad: '<path d="M16 12h42l-10 40H6Z" opacity=".35"/><path d="M16 12h42l-10 40H6Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/><path d="M16 12L48 52M58 12L6 52" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" opacity=".8"/><circle cx="32" cy="32" r="4.5"/>',
  avgv: '<rect x="4" y="38" width="26" height="16" rx="3" opacity=".35"/><rect x="30" y="18" width="30" height="36" rx="3" opacity=".6"/><path d="M4 32h56" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5" stroke-dasharray="6 5"/><text x="46" y="14" text-anchor="middle" font-size="11" font-weight="800" font-family="Rubik,sans-serif">÷3.6</text>',
  xt: '<path d="M6 56V8M6 56h52" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" opacity=".6"/><path d="M8 52q18-2 26-20t22-22" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/><path d="M20 50l24-26" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" stroke-dasharray="4 4" opacity=".7"/><circle cx="34" cy="31" r="4.5"/>',
  meet: '<path d="M6 56V8M6 56h52" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" opacity=".6"/><path d="M8 52L56 14" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/><path d="M8 14L56 50" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" opacity=".55"/><circle cx="32" cy="33" r="6"/>'
};
const icon = id => `<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">${ICON[id] || ''}</svg>`;

/* ---------- shared helpers: demos, answers, glossary links ---------- */
const RF = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const altHTML = o => o && o.alt ? `<details class="alt"><summary>דרך נוספת: ${o.alt.n}</summary><ol class="sol">${o.alt.steps.map(s => `<li>${M(s)}</li>`).join('')}</ol></details>` : '';
const ansText = q => q.pq ? 'ההוכחה המלאה מופיעה בפתרון' : q.mc ? M(q.mc.opts[q.mc.c]) : q.a.map(a => a.opts ? `${a.l}: <b>${a.opts[a.v]}</b>` : a.dir ? `<span class="m" dir="ltr">${a.l} ${a.dir} ${U.f(a.v)}</span>` : `${a.l}: <span class="m" dir="ltr">${U.f(a.v)} ${a.u}</span>`).join(' · ');
function demo(el, fn, sub) {
  const draw = () => {
    const o = fn();
    el.innerHTML = `<div class="dh"><span class="chip">דוגמה חיה</span><b>${o.cap}</b><button class="btn soft sm" type="button">${RF} עוד דוגמה</button></div><div class="dg"><div class="df">${o.fig}</div><div class="dt"><div class="dfm">${U.tex(o.f)}</div><ol>${o.steps.map(s => `<li>${M(s)}</li>`).join('')}</ol></div></div>${o.proof ? U.proof(o.proof) : ''}`;
    $('button', el).onclick = () => { draw(); $('button', el).focus(); };
    el.classList.remove('pg'); void el.offsetWidth; el.classList.add('pg'); linkTerms($('.dt', el), null, sub); if (el.querySelector('[data-k]')) $('.dt', el).insertAdjacentHTML('beforeend', '<p class="hkh">עברו עם העכבר (או לחצו) על מספר, סימן או חלק בציור, וכל מה שקשור אליו יסומן.</p>');
  };
  draw();
}
const GI = {}; GL.forEach(g => { GI[g.id] = g; g.sub = new Set(g.t.filter(t => UNIT[t]).map(t => UNIT[t].s.id)); });
const HE = 'א-ת';
GL.forEach(g => { const forms = [...g.s].sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); g.re = new RegExp(`(^|[^${HE}])([${g.p || 'והבלמשכ'}]{0,2})(${forms.join('|')})(?![${HE}])`); });
const plain = s => String(s).replace(/\$[^$]*\$/g, ' ').replace(/<[^>]+>/g, ' ');
const hasTerm = (g, s) => g.re.test(plain(s));
function linkTerms(root, skip, sub) {
  if (!root) return;
  const used = new Set(skip ? [skip] : []);
  if (sub) GL.forEach(g => { if (!g.sub.has(sub)) used.add(g.id); });
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('.katex,.m,svg,button,a,h1,h2,h3,label,.term,table,.dfm,.fig') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
  nodes.forEach(node => {
    let cur = node;
    while (cur) {
      let best = null;
      GL.forEach(g => { if (used.has(g.id)) return; const m = g.re.exec(cur.nodeValue); if (m && (!best || m.index < best.m.index || (m.index === best.m.index && m[3].length > best.m[3].length))) best = { g, m }; });
      if (!best) break;
      used.add(best.g.id);
      const start = best.m.index + best.m[1].length + best.m[2].length, end = start + best.m[3].length;
      const after = cur.splitText(end), word = cur.splitText(start);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'term'; b.dataset.g = best.g.id; b.textContent = word.nodeValue; b.setAttribute('aria-label', word.nodeValue + ', פתיחה באוצר המילים');
      word.replaceWith(b); cur = after;
    }
  });
}
/* "לא הבנתי": the lesson block behind this question, in a side panel (bottom sheet on phones) */
function luOpen(id, q, kk) {
  const t = C.T[id], sub = UNIT[id].s.id, k = kk ?? HELP.block(id, q, LV(id)[q.lvl].n), b = t.blocks[k], txt = q.q + ' ' + q.hint;
  const near = new Set(UNIT[id].u.topics || [id]), terms = GL.filter(g => g.sub.has(sub) && g.t.some(x => near.has(x)) && hasTerm(g, txt)).slice(0, 8);
  $('#luBody').innerHTML = `<h2 id="luT">${M(b.h)} ${lvChip(b.lv)}</h2><p class="lu-src">מתוך השיעור: ${t.title}</p><p class="lu-p">${M(b.p)}</p>${D[id] && D[id][k] ? '<div class="demo" id="luDemo"></div>' : ''}`
    + (terms.length ? `<div class="lu-t"><b>מושגים בשאלה:</b> ${terms.map(g => `<button type="button" class="term" data-g="${g.id}">${g.n}</button>`).join('')}</div>` : '')
    + `<details class="lu-f"><summary>הנוסחאות של הנושא</summary>${t.formulas.map(([x, d]) => `<div class="fm"><div>${U.tex(x)}</div><small>${d}</small></div>`).join('')}</details>`
    + `<div class="row"><button class="btn" type="button" id="luBack">חזרה לשאלה</button><a class="btn soft" href="#t-${id}" id="luFull">לשיעור המלא</a></div>`
    + (t.blocks.length > 1 ? `<div class="lu-o"><small>עוד הסברים בנושא:</small><div class="pills">${t.blocks.map((x, j) => `<button type="button" data-b="${j}" aria-current="${j === k}">${M(x.h)}</button>`).join('')}</div></div>` : '');
  if ($('#luDemo')) demo($('#luDemo'), D[id][k], sub);
  linkTerms($('.lu-p', $('#luBody')), null, sub);
  $('#luBack').onclick = () => closeD($('#luD'));
  $('#luFull').onclick = () => { try { sessionStorage.setItem('mu_blk', k); } catch (e) {} closeD($('#luD')); };
  $$('.lu-o button', $('#luBody')).forEach(x => x.onclick = () => { luOpen(id, q, +x.dataset.b); $('#luD .panel').scrollTop = 0; });
  if (!$('#luD').classList.contains('on')) openD('luD');
}
/* templates that mention a term */
function termHits(g) { const r = []; Object.keys(Q.sample).forEach(id => Q.sample[id].forEach((l, lv2) => l.forEach((s, i) => { if (hasTerm(g, s)) r.push([id, lv2, i]); }))); return r; }
const termTopics = g => { const ids = new Set(g.t); termHits(g).forEach(h => ids.add(h[0])); return ORDER.filter(x => ids.has(x)); };
function glDrawer(id) {
  const g = GI[id]; if (!g) return;
  const th = termHits(g), pr = (g.t.find(x => th.some(h => h[0] === x))) || (th[0] && th[0][0]);
  $('#glBody').innerHTML = `<h2 id="glT">${g.n}</h2><p>${M(g.d)}</p>${g.f ? `<div class="gf">${U.tex(g.f)}${g.u ? `<span class="chip">יחידות: <span dir="ltr">${g.u}</span></span>` : ''}</div>` : g.u ? `<span class="chip">יחידות: <span dir="ltr">${g.u}</span></span>` : ''}<div class="gex"><b>דוגמה:</b> ${M(g.ex)}</div><div class="row gl-a"><a class="btn" href="#g-${g.id}">לערך המלא</a>${pr ? `<a class="btn soft" href="#p-${pr}-${g.id}">שאלות עם המושג</a>` : ''}</div>`;
  openD('glD');
}
document.addEventListener('click', e => { const b = e.target.closest('.term'); if (b) { e.preventDefault(); glDrawer(b.dataset.g); } });

/* ---------- pages ---------- */
const tcard = id => { const t = C.T[id], p = pct(id); return `<article class="tcard" style="--c:${t.color}"><a class="tc-top" href="#t-${id}" aria-hidden="true" tabindex="-1">${icon(id)}</a><div class="tc-b"><h3><a href="#t-${id}">${t.title}</a></h3><p>${M(t.sum)}</p><div class="bar" role="progressbar" aria-label="התקדמות" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div><div class="tc-a"><a class="btn soft" href="#t-${id}">שיעור</a><a class="btn" href="#p-${id}">תרגול</a></div></div></article>`; };
const gpct = g => g.topics.length ? Math.round(g.topics.reduce((a, id) => a + pct(id), 0) / g.topics.length) : 0;
const gcard = g => { const p = gpct(g), n = g.topics.length, k = g.soon.length; return `<article class="tcard grp${n ? '' : ' empty'}" style="--c:${g.color}"><a class="tc-top" href="#n-${g.id}" aria-hidden="true" tabindex="-1">${icon(g.icon)}</a><div class="tc-b"><h3><a href="#n-${g.id}">${g.title}</a></h3><p>${M(g.sum)}</p><div class="gcount">${n ? `<span class="chip">${n} ${n === 1 ? 'נושא' : 'נושאים'}</span>` : ''}${k ? `<span class="chip soonc">${k} בדרך</span>` : ''}<span class="chip">${g.grade}</span></div>${n ? `<div class="bar" role="progressbar" aria-label="התקדמות" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>` : ''}<div class="tc-a"><a class="btn${n ? '' : ' soft'}" href="#n-${g.id}">${n ? 'לנושאים' : 'מה בדרך'}</a></div></div></article>`; };
/* compact big-topic card: icon, title, a few chips, progress */
const TRK = (g, k) => { if (!g.at || k === 'm') return ''; const t = [...new Set(g.at.filter(a => a.split('-')[0] === k).map(a => a.split('-')[1]))].sort(); return t.length ? t.join(' + ') + ' יח״ל' : ''; };
const gmini = (g, k) => { const p = gpct(g), n = g.topics.length, kk = g.soon.length, tr = TRK(g, k); return `<a class="gk${n ? '' : ' empty'}" href="#n-${g.id}" style="--c:${g.color}" title="${U.esc(g.sum.replace(/\$/g, ''))}"><span class="gk-i" aria-hidden="true">${icon(g.icon)}</span><span class="gk-b"><b>${g.title}</b><span class="gk-c">${tr ? `<i class="tk">${tr}</i>` : ''}${n ? `<i>${n} ${n === 1 ? 'נושא' : 'נושאים'}</i>` : ''}${kk ? `<i class="sn">${kk} בדרך</i>` : ''}</span>${n ? `<span class="bar" role="progressbar" aria-label="התקדמות" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></span>` : ''}</span></a>`; };
const MF = () => Object.assign({ g: 'all', t: 'all' }, SET.mf || {});
const mathGroups = () => { const f = MF(), all = C.gunits.flatMap(gu => gu.groups);
  const out = C.SECT.filter(([k]) => f.g === 'all' || f.g === k).map(([k, title]) => {
    const gs = all.filter(g => (g.at || []).some(a => a === 'm' ? k === 'm' : a.split('-')[0] === k && (f.t === 'all' || a.split('-')[1] === f.t)));
    const home = { '10': 'g10', '11': 'g11', m: 'gmid' }[k], ord = gs.filter(g => g.gu.id === home).concat(gs.filter(g => g.gu.id !== home));
    return ord.length ? `<h3 class="uh">${title}${k !== 'm' && f.t !== 'all' ? ` <span class="chip">${f.t} יח״ל</span>` : ''}</h3><div class="gks">${ord.map(g => gmini(g, k)).join('')}</div>` : '';
  }).join('');
  return out || '<p class="note">אין עדיין נושאים לבחירה הזו. בקרוב!</p>'; };
const mfBar = () => { const f = MF(), b = (key, v, l) => `<button type="button" class="mfb" data-mf="${key}" data-v="${v}" aria-pressed="${f[key] === v}">${l}</button>`;
  return `<div class="mf"><div class="mfg" role="group" aria-label="כיתה">${b('g', 'all', 'הכול')}${b('g', '10', 'י׳')}${b('g', '11', 'י״א')}${b('g', 'm', 'חטיבה')}</div><div class="mfg" role="group" aria-label="יחידות"${f.g === 'm' ? ' hidden' : ''}>${b('t', 'all', '4 + 5')}${b('t', '4', '4 יח״ל')}${b('t', '5', '5 יח״ל')}</div></div>`; };
document.addEventListener('click', e => { const x = e.target.closest('[data-mf]'); if (!x) return; SET.mf = Object.assign(MF(), { [x.dataset.mf]: x.dataset.v }); save('mu_set', SET); const w = document.getElementById('mathG'); if (w) { w.innerHTML = mfBar() + mathGroups(); const fb = w.querySelector(`[data-mf="${x.dataset.mf}"][data-v="${x.dataset.v}"]`); if (fb) fb.focus(); } });
const SUBJ = { math: ['#math', 'מתמטיקה'], physics: ['#physics', 'פיזיקה'] };
function groupPage(gid) {
  const g = C.G[gid], gu = g.gu, sb = gu.groups, i = sb.indexOf(g), prev = sb[i - 1], next = sb[i + 1];
  app.innerHTML = `<section class="thead" style="--c:${g.color}"><div class="wrap thg">
    <div><nav class="crumb" aria-label="מיקום"><a href="#home">ראשי</a> › <a href="${SUBJ[g.subj][0]}">${SUBJ[g.subj][1]}</a> › <span>${gu.title}</span></nav>
    <h1>${g.title}</h1><p class="aud">מתאים ל־${g.grade}</p><p class="lead">${M(g.sum)}</p>
    ${g.topics.length ? `<div class="cta"><a class="btn" href="#t-${g.topics[0]}">להתחיל מהנושא הראשון</a></div>` : ''}</div>
    <div class="ticon">${icon(g.icon)}</div></div></section>
  ${g.topics.length ? `<section class="band"><div class="wrap"><div class="sh"><h2>תתי־נושאים</h2><p>לפי הסדר: כל נושא בנוי על הקודם.</p></div><div class="tgrid">${g.topics.map(tcard).join('')}${g.lab ? labCard : ''}</div></div></section>` : ''}
  ${g.soon.length ? `<section class="band${g.topics.length ? ' alt' : ''}"><div class="wrap"><div class="soon"><div><h3>בדרך ל${g.title}</h3><div class="pills">${g.soon.map((n, k) => `<a href="#s-${g.id}-${k}">${n}</a>`).join('')}</div></div><span class="tag">בדרך</span></div></div></section>` : ''}
  <section class="band"><div class="wrap"><nav class="pn" aria-label="נושאים גדולים">${prev ? `<a class="btn soft" href="#n-${prev.id}">→ ${prev.title}</a>` : '<span></span>'}${next ? `<a class="btn soft" href="#n-${next.id}">${next.title} ←</a>` : '<span></span>'}</nav></div></section>`;
}

const labCard = `<article class="tcard" style="--c:#2f6fb3"><a class="tc-top" href="#lab" aria-hidden="true" tabindex="-1"><svg class="icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 14h48v36H8z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 6v16M34 10v8" stroke="currentColor" stroke-width="3.4"/><circle cx="32" cy="50" r="9" fill="currentColor" opacity=".35"/><circle cx="32" cy="50" r="7" fill="none" stroke="currentColor" stroke-width="2.6"/></svg></a><div class="tc-b"><h3><a href="#lab">מעבדת מעגלים</a></h3><p>מעגלים מוכנים לשחק איתם, או בונים לבד: סוללה, נגדים, נורות, מפסק, מדי זרם ומתח ונתיך.</p><div class="tc-a"><a class="btn" href="#lab">למעבדה</a></div></div></article>`;
const labMini = `<a class="gk" href="#lab" style="--c:#2f6fb3"><span class="gk-i" aria-hidden="true"><svg class="icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 14h48v36H8z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 6v16M34 10v8" stroke="currentColor" stroke-width="3.4"/><circle cx="32" cy="50" r="9" fill="currentColor" opacity=".35"/><circle cx="32" cy="50" r="7" fill="none" stroke="currentColor" stroke-width="2.6"/></svg></span><span class="gk-b"><b>מעבדת מעגלים</b><span class="gk-c"><i class="tk">סימולציה</i><i>בונים מעגל ומודדים</i></span></span></a>`;
function labPage() {
  app.innerHTML = `<section class="thead" style="--c:#2f6fb3"><div class="wrap"><nav class="crumb" aria-label="מיקום"><a href="#home">ראשי</a> › <a href="#physics">פיזיקה</a> › <span>חשמל</span></nav><h1>מעבדת מעגלים</h1><p class="lead">משנים מתח, התנגדות ומפסקים, ורואים מיד מה קורה לזרם, למתח ולנורות. הכול מחושב כמו במעגל אמיתי עם רכיבים אידיאליים.</p></div></section><section class="band"><div class="wrap"><div id="labW"></div></div></section>`;
  U.W.lab($('#labW'), {});
}
function home() {
  const last = load('mu_last', null), lt = last && C.T[last.id];
  const soonUnit = u => `<div class="soon"><div><h3>${u.title} <span class="chip">${u.grade}</span></h3><div class="pills">${u.soon.map((n, i) => `<a href="#s-${u.id}-${i}">${n}</a>`).join('')}</div></div><span class="tag">בדרך</span></div>`;
  app.innerHTML = `
  <section class="hero"><div class="wrap hero-g">
    <div class="hero-t">
      <span class="chip lt">פיזיקה ומתמטיקה · חטיבה עד 5 יחידות</span>
      <h1>לומדים פיזיקה ומתמטיקה כמו שהן באמת עובדות</h1>
      <p class="lead">משנים מספר ורואים מה קורה. מבינים למה, ואז מתרגלים ביותר מארבעה מיליון שאלות שונות, עם רמז ופתרון מלא לכל אחת. בקצב שלכם, מהבסיס ועד הבגרות.</p>
      <div class="cta"><a class="btn" href="#t-kin">להתחיל מהבסיס</a><a class="btn ghost" href="#physics">לכל הנושאים</a></div>
      <ul class="facts"><li><b>${ALL.length}</b> נושאים פתוחים</li><li><b>3</b> רמות בכל נושא</li><li><b>4,000,000+</b> שאלות שונות</li></ul>
    </div>
    <div class="hero-s card" id="heroSim"></div>
  </div></section>
  ${lt ? `<section class="wrap cont"><div class="card contc"><div><small>להמשיך מאיפה שהפסקתם</small><b>${lt.title} · ${LV(last.id)[last.l].n}</b></div><div class="bar"><i style="width:${pct(last.id)}%"></i></div><a class="btn" href="#p-${last.id}">להמשיך</a></div></section>` : ''}
  <section class="band" id="physics"><div class="wrap">
    <div class="sh"><h2>פיזיקה</h2><p>מכניקה ניוטונית: מתחילים בתנועה ומגיעים לכוחות. כל נושא בנוי על הקודם.</p></div>
    ${grouped() ? C.pgunits.map(gu => `<h3 class="uh">${gu.title} <span class="chip">${gu.grade}</span></h3><div class="gks">${gu.groups.map(g => gmini(g)).join('')}${gu.id === 'pelec' ? labMini : ''}</div>`).join('') : C.subjects[0].units.filter(u => u.topics).map(u => `<h3 class="uh">${u.title} <span class="chip">${u.grade}</span></h3><div class="tgrid">${u.topics.map(tcard).join('')}${u.id === 'elec' ? labCard : ''}</div>`).join('')}
    <div class="soons" ${grouped() ? 'hidden' : ''}>${C.subjects[0].units.filter(u => !u.topics && u.soon).map(soonUnit).join('')}${C.subjects[0].units.filter(u => u.topics && u.soon).map(u => soonUnit(Object.assign({}, u, { title: 'עוד ב' + u.title }))).join('')}</div>
  </div></section>
  <section class="band"><div class="wrap"><a class="card glt ext" href="#exams"><div><h2>מבחנים</h2><p>מבחן עם טיימר וציון, כמו בכיתה: ${Object.values(EXAMS).map(e => e.title).join(', ')}. כל פעם עם מספרים חדשים.</p></div><span class="btn">למבחנים</span></a></div></section>
  <section class="band"><div class="wrap"><a class="card glt" href="#glossary"><div><h2>אוצר מילים</h2><p>${GL.length} מושגים עם הסבר, נוסחה, דוגמה ושאלות. כל מילה מסומנת בשיעורים פותחת את ההסבר שלה.</p></div><div class="pills">${GL.slice(0, 9).map(g => `<span>${g.n}</span>`).join('')}</div></a></div></section>
  <section class="band alt" id="math"><div class="wrap">
    <div class="sh"><h2>מתמטיקה</h2><p>מחטיבת הביניים ועד כיתה י״א, ב־4 וב־5 יחידות. בוחרים כיתה ומגמה, והאתר זוכר את הבחירה.</p></div>
    ${grouped() ? `<div id="mathG">${mfBar() + mathGroups()}</div>` + `<div class="soons">${C.subjects[1].units.filter(u => !u.topics && u.soon).map(soonUnit).join('')}</div>`
    : C.subjects[1].units.filter(u => u.topics).map(u => `<h3 class="uh">${u.title}</h3><div class="tgrid">${u.topics.map(tcard).join('')}</div>`).join('') + `<div class="soons">${C.subjects[1].units.filter(u => u.soon).map(soonUnit).join('')}</div>`}
  </div></section>
  <section class="band how"><div class="wrap">
    <h2>איך לומדים כאן</h2>
    <ol class="steps">
      <li><b>רואים את זה קורה</b><span>בכל שיעור יש הדמיה. משנים מהירות, זווית או מסה, והגרפים משתנים מולכם.</span></li>
      <li><b>מתרגלים הרבה</b><span>יותר מארבעה מיליון שאלות שונות. כל שאלה נוצרת עם מספרים חדשים, אז כמעט אף פעם לא רואים את אותה שאלה פעמיים.</span></li>
      <li><b>טועים ולומדים</b><span>רמז כשנתקעים, פתרון מלא שלב אחרי שלב, ובדיקה שמסבירה מה כנראה השתבש.</span></li>
      <li><b>עולים רמה</b><span>מבסיס, למתקדם, ועד שאלות ברמת בגרות. ההתקדמות נשמרת במכשיר שלכם.</span></li>
    </ol>
  </div></section>`;
  U.W.proj($('#heroSim'), { hero: true, v: 18, a: 55, auto: true });
  TR.on();
}

function topic(id) {
  const t = C.T[id], W = UNIT[id], sb = sibs(id), i = sb.indexOf(id), prev = sb[i - 1], next = sb[i + 1];
  const levels = LV(id).map((l, k) => { const c = Math.min(lv(id)[k], NEED); return `<a class="lvl" href="#p-${id}" data-l="${k}"><b>${l.n}</b><span>${l.d}</span><div class="dots" aria-label="${c} מתוך ${NEED}">${[...Array(NEED)].map((_, j) => `<i class="${j < c ? 'on' : ''}"></i>`).join('')}</div></a>`; }).join('');
  app.innerHTML = `
  <section class="thead" style="--c:${t.color}"><div class="wrap thg">
    <div><nav class="crumb" aria-label="מיקום"><a href="#home">ראשי</a> › <a href="#${W.s.id}">${W.s.title}</a> › ${grouped() && C.GOF[id] ? `<a href="#n-${C.GOF[id].id}">${C.GOF[id].title}</a>` : `<span>${W.u.title}</span>`}</nav>
    <h1>${t.title}</h1><p class="aud">${AUD(id)}</p><p class="lead">${M(t.intro)}</p>
    <div class="cta"><a class="btn" href="#p-${id}">לתרגול</a><button class="btn ghost" id="toEx" type="button">לדוגמה פתורה</button></div></div>
    <div class="ticon">${icon(id)}</div>
  </div></section>
  <div class="wrap lesson">
    <article class="lmain">
      <section class="sim-wrap"><h2>נסו בעצמכם</h2><div id="w"></div></section>
      ${t.blocks.map((b, k) => `<section class="blk" id="b-${k}"><h2>${M(b.h)} ${lvChip(b.lv)}</h2><p>${M(b.p)}</p>${D[id] && D[id][k] ? `<div class="demo" data-k="${k}"></div>` : ''}</section>`).join('')}
      <section class="blk"><h2>${M(t.table.cap)}</h2><div class="scroll"><table class="stack"><thead><tr>${t.table.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${t.table.rows.map(r => `<tr>${r.map(c => `<td>${M(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${t.tip ? `<p class="tip">${M(t.tip)}</p>` : ''}</section>
      <section class="blk ex" id="ex-${id}"><h2>דוגמה פתורה</h2><div class="card exc"><div class="exh"><span class="chip" id="exn">דוגמה 1</span><button class="btn soft sm" id="exr" type="button">${RF} דוגמה אחרת</button></div><div id="exb"></div><ol class="sol" id="sol"></ol><div class="row"><button class="btn" id="nx">השלב הראשון</button><button class="btn soft" id="al">הכול בבת אחת</button></div></div></section>
      <section class="blk"><h2>מלכודות נפוצות</h2><ul class="traps">${t.traps.map(x => `<li>${M(x)}</li>`).join('')}</ul></section>
      <section class="blk"><h2>מוכנים לתרגל?</h2><p>בחרו רמה. אפשר לקפוץ בין רמות מתי שרוצים.</p><div class="lvls">${levels}</div></section>
      <nav class="pn">${prev ? `<a href="#t-${prev}"><small>הנושא הקודם</small>${C.T[prev].title}</a>` : '<span></span>'}${next ? `<a href="#t-${next}" class="nx"><small>הנושא הבא</small>${C.T[next].title}</a>` : ''}</nav>
    </article>
    <aside class="side"><div class="card fcard"><h3>דף נוסחאות</h3>${t.formulas.map(([x, d]) => `<div class="fm"><div>${U.tex(x)}</div><small>${d}</small></div>`).join('')}${W.s.id === 'physics' ? '<p class="note">$g=10\\,\\text{m/s}^2$ בכל האתר.</p>' : ''}</div></aside>
  </div>`;
  if ($('.side .note')) $('.side .note').innerHTML = M($('.side .note').textContent);
  (U.W[t.widget] || U.W.proj)($('#w'), { mode: t.widget });
  { let jb = null; try { jb = sessionStorage.getItem('mu_blk'); sessionStorage.removeItem('mu_blk'); } catch (e) {} const el = jb != null && $('#b-' + jb); if (el) setTimeout(() => { el.scrollIntoView({ block: 'start' }); el.classList.add('flash2'); }, 60); }
  let k = 0, ex = t.ex, exN = 1;
  if (t.exGen && Q[t.exGen]) { const g0 = Q[t.exGen](); ex = { q: g0.q, fig: g0.fig, steps: g0.steps, ans: ansText(g0), proof: g0.proof, lv: 'רמת מבחן' }; } const sol = $('#sol'), nx = $('#nx'), al = $('#al');
  const showEx = () => { k = 0; sol.innerHTML = ''; nx.disabled = al.disabled = false; nx.textContent = 'השלב הראשון'; $('#exn').innerHTML = 'דוגמה ' + exN + (ex.lv ? ' ' + lvChip(ex.lv) : ''); $('#exb').innerHTML = `<p class="exq">${M(ex.q)}</p>${ex.fig ? `<div class="qfig">${ex.fig}</div>` : ''}`; linkTerms($('#exb'), null, W.s.id); };
  const step = () => { if (k >= ex.steps.length) return; sol.insertAdjacentHTML('beforeend', `<li>${M(ex.steps[k++])}</li>`); nx.textContent = k < ex.steps.length ? 'השלב הבא' : 'זהו, נפתר'; if (k >= ex.steps.length) { if (ex.ans) sol.insertAdjacentHTML('beforeend', `<p class="ans"><b>תשובה:</b> ${ex.ans}</p>`); sol.insertAdjacentHTML('beforeend', altHTML(ex)); if (ex.proof) sol.insertAdjacentHTML('beforeend', `<h3>הוכחה מלאה</h3>${U.proof(ex.proof)}`); nx.disabled = true; al.disabled = true; } };
  nx.onclick = step; al.onclick = () => { while (k < ex.steps.length) step(); };
  $('#exr').onclick = () => { const q = Q.make(id, Math.random() < .5 ? 1 : 2); exN++; ex = { q: q.q, fig: q.fig, steps: q.steps, ans: ansText(q), alt: q.alt, lv: LV(id)[q.lvl].n, proof: q.proof }; showEx(); };
  showEx();
  linkTerms($('.thead .lead'), null, W.s.id); $$('.lmain .blk').forEach(s => linkTerms(s, null, W.s.id));
  $$('.lmain .demo').forEach(el => demo(el, D[id][+el.dataset.k], W.s.id));
  $('#toEx').onclick = () => document.getElementById('ex-' + id).scrollIntoView({ behavior: U.motion() ? 'smooth' : 'auto' });
  $$('.lvl').forEach(a => a.onclick = () => save('mu_lvl_' + id, +a.dataset.l));
}

const OK = ['נכון!', 'בדיוק.', 'יפה, מדויק.', 'נכון, וזו הדרך.'];
const NO = ['עוד לא. נסו שוב, או פתחו רמז.', 'לא בדיוק. רמז זה לגמרי בסדר.', 'קרוב? בדקו את החישוב ואת היחידות.'];
function diagnose(x, v) {
  if (!isFinite(x) || !v) return '';
  const r = x / v, near = (a, b) => Math.abs(a - b) < .03 * Math.abs(b);
  if (near(r, -1)) return 'המספר נכון, אבל הסימן לא. כאן מבקשים גודל, או ששווה לבדוק את הכיוון החיובי.';
  if (near(r, 2) || near(r, .5)) return 'יצא בדיוק פי 2 (או חצי). אולי חסר או מיותר ה־½ באחת הנוסחאות?';
  if (near(r, 3.6) || near(r, 1 / 3.6)) return 'נראה כמו בעיה של יחידות: קמ״ש מול מטר לשנייה.';
  if (near(r, 10) || near(r, .1)) return 'יצא פי 10. אולי שכחתם להכפיל או לחלק ב־$g$?';
  if (near(r * r, 1) === false && (near(x * x, v) || near(x, v * v))) return 'נראה שחסר או מיותר שורש.';
  return '';
}


/* ---------- reading answers written in words (Hebrew), with spelling variants ---------- */
const FIN = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
const skel = w => { w = w.replace(/[ךםןףץ]/g, c => FIN[c]); return w[0] + w.slice(1).replace(/[יו]/g, ''); };
const NUMW = {};
[['אפס', 0], ['אחד', 1], ['אחת', 1], ['שתיים', 2], ['שתים', 2], ['שניים', 2], ['שנים', 2], ['שני', 2], ['שתי', 2], ['שלוש', 3], ['שלושה', 3], ['ארבע', 4], ['ארבעה', 4], ['חמש', 5], ['חמישה', 5], ['שש', 6], ['שישה', 6], ['שבע', 7], ['שבעה', 7], ['שמונה', 8], ['תשע', 9], ['תשעה', 9], ['עשר', 10], ['עשרה', 10],
 ['עשרים', 20], ['שלושים', 30], ['ארבעים', 40], ['חמישים', 50], ['שישים', 60], ['שבעים', 70], ['שמונים', 80], ['תשעים', 90], ['מאה', 100], ['מאות', 100], ['מאתיים', 200], ['אלף', 1000], ['אלפים', 1000], ['אלפיים', 2000], ['חצי', .5], ['רבע', .25]].forEach(([w, v]) => NUMW[skel(w)] = v);
NUMW[skel('אלפיים')] = 2000;
const lev1 = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, d = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } return d + (a.length - i) + (b.length - j) <= 1; };
function wordVal(t) {
  for (const w of [t, t[0] === 'ו' ? t.slice(1) : null]) { if (!w) continue; const s = skel(w); if (s in NUMW) return NUMW[s]; }
  const s = skel(t[0] === 'ו' && t.length > 3 ? t.slice(1) : t); if (s.length < 3) return null;
  const c = Object.keys(NUMW).filter(k => k.length >= 3 && lev1(s, k)); return c.length === 1 ? NUMW[c[0]] : null;
}
function hebNum(str) {
  const toks = str.replace(/[֑-ׇ]/g, '').replace(/[-–־,]/g, ' ').split(/\s+/).filter(Boolean);
  let total = 0, cur = 0, neg = false, dec = null, any = false, lastUnit = false;
  for (const t of toks) {
    if (/^(מינוס|שלילי)$/.test(t)) { neg = true; continue; }
    if (/^(נקודה|פסיק|ונקודה)$/.test(t)) { dec = ''; continue; }
    if (/^ו?(מטר|מטרים|שניות|שנייה|שניה|ניוטון|קילו|קילוגרם|מעלות|מ|ש|מ\/ש)$/.test(t)) continue;
    if (/^-?\d+(\.\d+)?$/.test(t)) { if (dec !== null) dec += t; else cur += +t; any = true; continue; }
    const v = wordVal(t); if (v === null) return NaN; any = true;
    if (dec !== null) { dec += String(v); continue; }
    if (v === 100 && !/מאה$/.test(t)) { cur = (cur || 1) * 100; }
    else if (v === 1000) { total += (cur || 1) * 1000; cur = 0; }
    else if (v === 2000) { total += 2000; }
    else if (v === 10 && lastUnit) { cur += 10; }
    else cur += v;
    lastUnit = v > 0 && v < 10;
  }
  if (!any) return NaN;
  let x = total + cur; if (dec) x = +(String(x) + '.' + dec);
  return neg ? -x : x;
}
function readAns(raw) {
  const r = raw.trim().replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2');
  if (r === '') return { k: 'empty', x: NaN };
  if (/^-?\d*\.?\d+$/.test(r)) return { k: 'num', x: +r };
  let m;
  if ((m = r.match(/^(-?\d+)\s*\/\s*(\d+)$/)) && +m[2]) return { k: 'num', x: m[1] / m[2] };
  if ((m = r.match(/^(-?\d*\.?\d+)\s*[^\d\s].*$/)) && !/[א-ת]{3,}\s+[א-ת]/.test(r)) return { k: 'unit', x: +m[1] };
  if (/[א-ת]/.test(r)) return { k: 'words', x: hebNum(r) };
  return { k: 'bad', x: NaN };
}

function practice(id, term) {
  const t = C.T[id], g = term && GI[term];
  const ok = g ? (tid, l, i) => hasTerm(g, Q.sample[tid][l][i]) : null;
  const has = l => !ok || Q.sample[id][l].some((_, i) => ok(id, l, i));
  let L = load('mu_lvl_' + id, null); if (L === null) { const c = lv(id); L = c[0] < NEED ? 0 : c[1] < NEED ? 1 : 2; }
  if (!has(L)) L = [0, 1, 2].find(has) ?? L;
  let q, solved, peeked, tries, sess = load('mu_sess', 0) && 0, sc = 0, sn = 0;
  app.innerHTML = `
  <section class="phead" style="--c:${t.color}"><div class="wrap">
    <nav class="crumb" aria-label="מיקום"><a href="#home">ראשי</a> › <a href="#t-${id}">${t.title}</a> › <span>תרגול</span></nav>
    <div class="pht"><div><h1>תרגול: ${t.title}</h1>${g ? `<a class="filt" href="#p-${id}">שאלות עם המושג: <b>${g.n}</b> <span aria-label="הסרת הסינון">✕</span></a>` : ''}</div><div class="tabs" role="tablist" aria-label="רמת קושי">${LV(id).map((l, k) => `<button role="tab" data-l="${k}" aria-selected="${k === L}" ${has(k) ? '' : 'disabled title="אין ברמה הזו שאלות עם המושג"'}>${l.n}<i class="dots">${[...Array(NEED)].map((_, j) => `<i class="${j < Math.min(lv(id)[k], NEED) ? 'on' : ''}"></i>`).join('')}</i></button>`).join('')}</div></div>
  </div></section>
  <div class="wrap pr">
    <div class="pmain"><article class="card qc" id="qc" aria-live="polite"></article></div>
    <aside class="side">
      <div class="card"><h3>הרמה הזו</h3><p id="lvd"></p><div class="bar big"><i id="lvb"></i></div><p class="note" id="lvn"></p><p class="note">בסשן הזה: <b id="ss">0</b> נכונות מתוך <b id="sa">0</b>.</p></div>
      <details class="card fcard"><summary>דף נוסחאות</summary>${t.formulas.map(([x, d]) => `<div class="fm"><div>${U.tex(x)}</div><small>${d}</small></div>`).join('')}</details>
      <a class="btn soft wide" href="#t-${id}">חזרה לשיעור</a>
    </aside>
  </div>`;
  const qc = $('#qc');
  function side() {
    const c = Math.min(lv(id)[L], NEED);
    $('#lvd').textContent = LV(id)[L].d; $('#lvb').style.width = c / NEED * 100 + '%';
    $('#lvn').textContent = c >= NEED ? 'הרמה הושלמה. אפשר להמשיך לתרגל כאן או לעלות רמה.' : `עוד ${NEED - c} תשובות נכונות כדי להשלים את הרמה.`;
    $$('.tabs button').forEach(b => { const k = +b.dataset.l; b.setAttribute('aria-selected', k === L); $$('.dots i', b).forEach((d, j) => d.classList.toggle('on', j < Math.min(lv(id)[k], NEED))); });
    $('#ss').textContent = sc; $('#sa').textContent = sn;
  }
  function render() {
    q = Q.make(id, L, ok); window.__mu = q; solved = false; peeked = false; tries = 0;
    save('mu_last', { id, l: L });
    const inputs = q.pq ? U.pquiz(q.pq) : q.mc ? `<div class="mc" role="radiogroup" aria-label="בחירת תשובה">${q.mc.opts.map((o, i) => `<button type="button" class="ch" role="radio" aria-checked="false" data-i="${i}">${M(o)}</button>`).join('')}</div>`
      : `<div class="ins">${q.a.map((a, i) => a.opts ? `<div class="in"><label for="a${i}">${a.l}</label><div class="iw"><select id="a${i}" class="chs"><option value="">בחרו…</option>${a.opts.map((o, j) => `<option value="${j}">${U.esc(o)}</option>`).join('')}</select></div><i class="mk" id="m${i}" aria-hidden="true"></i></div>` : `<div class="in"><label for="a${i}">${a.l}</label><div class="iw">${a.dir ? `<span dir="ltr">${a.l}</span><select id="d${i}" aria-label="כיוון" dir="ltr"><option value="">?</option><option>&gt;</option><option>&lt;</option><option>≥</option><option>≤</option></select>` : ''}<input id="a${i}" inputmode="decimal" autocomplete="off" dir="ltr" placeholder="?">${a.u ? `<span dir="ltr">${a.u}</span>` : ''}</div><i class="mk" id="m${i}" aria-hidden="true"></i></div>`).join('')}</div>`;
    qc.innerHTML = `<div class="qh">${lvChip(LV(id)[L].n)}<span class="chip">שאלה חדשה</span></div><p class="qt" id="qt">${M(q.q)}</p>${q.fig ? `<div class="qfig">${q.fig}</div>` : ''}<form id="f" novalidate>${inputs}<div class="row act"><button class="btn" type="submit" id="chk">בדיקה</button><button class="btn soft" type="button" id="hn">רמז</button><button class="btn soft lub" type="button" id="lu">לא הבנתי</button><button class="btn soft" type="button" id="sl">פתרון מלא</button><button class="btn ghost nq" type="button" id="nq">שאלה חדשה</button></div></form><div id="fb" class="fb" role="status"></div><div id="hint"></div><ol class="sol" id="sol"></ol>`;
    let pick = -1; linkTerms($('#qt'), null, UNIT[id].s.id);
    if (q.mc) $$('.ch', qc).forEach(b => b.onclick = () => { if (solved) return; pick = +b.dataset.i; $$('.ch', qc).forEach(x => x.setAttribute('aria-checked', x === b)); });
    $('#f').onsubmit = e => { e.preventDefault(); check(pick); };
    $('#hn').onclick = () => { $('#hint').innerHTML = `<div class="hint"><b>רמז:</b> ${M(q.hint)}</div>`; };
    $('#sl').onclick = () => { if (!solved) peeked = true; showSol(); };
    $('#nq').onclick = () => { render(); };
    $('#lu').onclick = () => luOpen(id, q);
    const first = $('input', qc) || $('.ch', qc); first && first.focus({ preventScroll: true });
  }
  function showSol() { $('#sol').innerHTML = `<h3>פתרון</h3>` + q.steps.map(s => `<li>${M(s)}</li>`).join('') + (q.proof ? `<h3>הוכחה מלאה</h3>${U.proof(q.proof)}` : '') + altHTML(q); $('#sl').disabled = true; }
  function check(pick) {
    if (solved) { render(); return; }
    let all = true, diag = '', any = false, words = null, unitNote = false;
    if (q.mc) {
      if (pick < 0) { fb('בחרו תשובה קודם.', ''); return; }
      all = pick === q.mc.c; $$('.ch', qc).forEach((b, i) => { b.classList.toggle('good', all && i === pick); b.classList.toggle('bad', !all && i === pick); }); any = true;
    } else if (q.pq) {
      const rows = $$('.pqr', qc); if (rows.some(r => !r.querySelector('.pqo[aria-pressed=true]'))) { fb('בחרו תשובה בכל שורה שיש בה אפשרויות.', ''); return; }
      let wrong = 0; rows.forEach(r => { const s = r.querySelector('.pqo[aria-pressed=true]'), ok = +s.dataset.i === +r.dataset.c; s.classList.toggle('good', ok); s.classList.toggle('bad', !ok); r.classList.toggle('bad', !ok); if (!ok) wrong++; });
      all = !wrong; any = true; if (wrong) diag = `${wrong === 1 ? 'שורה אחת מסומנת באדום' : wrong + ' שורות מסומנות באדום'}. נסו שוב, או לחצו על "לא הבנתי" לתזכורת.`;
    } else {
      q.a.forEach((a, i) => {
        if (a.opts) { const sel = $('#a' + i), mk = $('#m' + i), raw = sel.value, good = raw !== '' && +raw === a.v; if (raw !== '') any = true; sel.classList.toggle('good', good); sel.classList.toggle('bad', !good && raw !== ''); mk.className = 'mk ' + (good ? 'ok' : raw ? 'no' : ''); if (!good) { all = false; if (!diag) diag = raw === '' ? 'יש עוד שדה בחירה שלא מילאתם.' : `בדקו שוב את "${a.l}".`; } return; }
        const inp = $('#a' + i), raw = inp.value.trim(), rd = readAns(raw), x = rd.x, mk = $('#m' + i);
        if (raw !== '') any = true;
        const dsel = a.dir ? $('#d' + i).value : null, dirOk = !a.dir || dsel === a.dir, near0 = isFinite(x) && Math.abs(x - a.v) <= Math.max(.03 * Math.abs(a.v), .02), near = near0 && dirOk, good = near && rd.k !== 'words';
        if (near0 && !dirOk && !diag) diag = a.dir && !dsel ? 'המספר נכון. עכשיו בחרו גם את הכיוון: >, <, ≥ או ≤.' : 'המספר בגבול נכון, אבל הכיוון לא. בדקו אם צריך גדול או קטן, ואם השוויון כלול.';
        if (near && rd.k === 'unit') unitNote = true;
        if (near && rd.k === 'words') words = words || { i, x };
        inp.classList.toggle('good', good); inp.classList.toggle('warn', near && !good); inp.classList.toggle('bad', !near && raw !== ''); inp.setAttribute('aria-invalid', !good);
        mk.className = 'mk ' + (good ? 'ok' : near ? 'wn' : raw ? 'no' : '');
        if (!good) { all = false; if (!diag && raw && !near) diag = rd.k === 'words' ? (isFinite(x) ? 'כתבתם במילים, וזה לא המספר הנכון. נסו שוב, ועדיף כמספר.' : 'לא הצלחנו לקרוא את התשובה. כתבו אותה כמספר, למשל 12.5') : rd.k === 'bad' ? 'כתבו את התשובה כמספר בלבד, למשל 12.5' : diagnose(x, a.v); }
      });
      if (!any) { fb('כתבו תשובה ואז לחצו על בדיקה.', ''); return; }
      if (words) { const v = U.f(q.a[words.i].v); fb('יש לכם את התשובה הנכונה!', 'wn', `במבחנים תמיד כותבים כמספר: <b dir="ltr">${v}</b>. כתבו אותה ככה ובדקו שוב.<br><button type="button" class="btn soft sm" id="toNum">להחליף ל־${v}</button>`); $('#toNum').onclick = () => { const inp = $('#a' + words.i); inp.value = v; inp.focus(); }; return; }
    }
    tries++;
    if (all) {
      solved = true; sn++; sc++;
      if (!peeked) { const c = lv(id); const before = c[L]; c[L]++; save('mu_prog', P); bumpStreak(); if (before === NEED - 1) celebrate(); }
      fb(OK[Math.floor(Math.random() * OK.length)] + (peeked ? ' (הפעם עם עזרה מהפתרון, אז זה לא נספר להתקדמות.)' : tries > 1 ? ' התעקשות משתלמת.' : ''), 'ok', unitNote ? 'אגב, את היחידות לא צריך לכתוב כאן, הן כבר מופיעות ליד התשובה. במבחן כן כותבים אותן.' : '');
      $('#chk').textContent = 'לשאלה הבאה'; if (!$('#sol').innerHTML) showSolBtn();
    } else {
      if (tries === 1) sn++;
      const partial = !q.mc && q.a.length > 1 && $$('input.good', qc).length;
      fb(q.pq ? 'כמעט. לא כל הבחירות בהוכחה נכונות.' : partial ? 'חלק מהתשובות נכונות. בדקו את המסומנות.' : NO[Math.floor(Math.random() * NO.length)], 'no', diag);
    }
    side();
  }
  function showSolBtn() { $('#sl').textContent = 'איך פותרים?'; }
  function fb(m, c, d) { const f = $('#fb'); f.className = 'fb ' + c; f.innerHTML = `<b>${m}</b>${d ? `<span>${M(d)}</span>` : ''}`; }
  function celebrate() {
    const nl = L < 2 ? LV(id)[L + 1].n : null;
    qc.insertAdjacentHTML('afterbegin', `<div class="win" role="status"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="var(--ok)"/><path d="M14 25l7 7 13-15" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b>השלמתם את הרמה "${LV(id)[L].n}"!</b><span>${nl ? 'מוכנים לרמה הבאה?' : 'סיימתם את כל הרמות בנושא הזה. כל הכבוד.'}</span></div>${nl ? `<button class="btn" id="up">ל${nl}</button>` : `<a class="btn" href="#t-${sibs(id)[sibs(id).indexOf(id) + 1] || sibs(id)[0]}">לנושא הבא</a>`}</div>`);
    const up = $('#up'); if (up) up.onclick = () => { L++; save('mu_lvl_' + id, L); side(); render(); };
  }
  $$('.tabs button').forEach(b => b.onclick = () => { L = +b.dataset.l; save('mu_lvl_' + id, L); side(); render(); });
  side(); render(); void sess;
}

function glossary() {
  const list = [...GL].sort((x, y) => x.n.localeCompare(y.n, 'he'));
  app.innerHTML = `<section class="thead" style="--c:var(--acc)"><div class="wrap"><nav class="crumb"><a href="#home">ראשי</a> › <span>אוצר מילים</span></nav><h1>אוצר מילים</h1><p class="lead">כל המושגים של האתר במקום אחד: מה זה, איך כותבים את זה בנוסחה, דוגמה עם מספרים, ושאלות לתרגול. לחיצה על מילה מסומנת בכל שיעור מביאה לכאן.</p><div class="gsr"><input id="gq" type="search" placeholder="חיפוש מושג…" aria-label="חיפוש מושג" autocomplete="off"></div></div></section>
  <section class="band"><div class="wrap"><div class="gl" id="gl"></div><p class="none" id="gn" hidden>אין מושג כזה עדיין.</p></div></section>`;
  const draw = v => { v = norm(v || ''); let last = '', h = ''; list.forEach(g => { if (v && !norm(g.n + ' ' + g.s.join(' ') + ' ' + g.d).includes(v)) return; const l = g.n[0]; if (l !== last) { h += `<h2 class="gl-l">${l}</h2>`; last = l; } h += `<a class="gcard" href="#g-${g.id}"><b>${g.n}</b><span>${M(g.d.split('. ')[0].replace(/\.$/, ''))}.</span></a>`; }); $('#gl').innerHTML = h; $('#gn').hidden = !!h; };
  draw(); $('#gq').oninput = e => draw(e.target.value);
}
function gEntry(id) {
  const g = GI[id]; if (!g) return glossary();
  const tp = g.t, all = termHits(g), main = all.filter(h => g.t.includes(h[0])), hits = main.length ? main : all, more = [...new Set(all.map(h => h[0]))].filter(x => !g.t.includes(x)), rel = GL.filter(x => x !== g && x.t.some(t => g.t.includes(t))).slice(0, 10);
  app.innerHTML = `<section class="thead" style="--c:var(--acc)"><div class="wrap"><nav class="crumb"><a href="#home">ראשי</a> › <a href="#glossary">אוצר מילים</a> › <span>${g.n}</span></nav><h1>${g.n}</h1><p class="lead" id="gd">${M(g.d)}</p>
    <div class="gfacts">${g.f ? `<div class="card gfc"><small>נוסחה</small>${U.tex(g.f)}</div>` : ''}${g.u ? `<div class="card gfc"><small>יחידות</small><b dir="ltr">${g.u}</b></div>` : ''}<div class="card gfc gx"><small>דוגמה</small><span>${M(g.ex)}</span></div></div></div></section>
  <div class="wrap lesson"><div class="lmain">
    <section class="blk"><h2>איפה לומדים את זה</h2><div class="tlinks">${tp.map(x => `<a class="tl" href="#t-${x}" style="--c:${C.T[x].color}"><i>${icon(x)}</i><span><b>${C.T[x].title}</b><small>${C.T[x].sum}</small></span></a>`).join('') || '<p>המושג הזה עוד לא מופיע בנושא פתוח.</p>'}</div></section>
    ${hits.length ? `<section class="blk"><h2>שאלות עם המושג</h2><p>שאלה לדוגמה מתוך המאגר. אפשר לפתוח את הפתרון, או לבקש עוד אחת.</p><div class="card exc" id="gqx"></div><div class="row" style="margin-top:12px">${[...new Set(hits.map(h => h[0]))].map((x, i) => `<a class="btn ${i ? 'soft' : ''}" href="#p-${x}-${g.id}">לתרגל ב${C.T[x].title}</a>`).join('')}</div>${more.length ? `<p class="note">המושג מופיע גם בשאלות של: ${more.map(x => `<a href="#p-${x}-${g.id}">${C.T[x].title}</a>`).join(', ')}</p>` : ''}</section>` : ''}
  </div><aside class="side"><div class="card"><h3>מושגים קשורים</h3><div class="pills">${rel.map(x => `<a href="#g-${x.id}">${x.n}</a>`).join('')}</div></div><a class="btn soft wide" href="#glossary">לכל אוצר המילים</a></aside></div>`;
  linkTerms($('#gd'), g.id); linkTerms($('.gx'), g.id);
  if (hits.length) { const box = $('#gqx'); const one = () => { const [tid, l, i] = Q._pick(hits), o = Q[tid][l][i](); box.innerHTML = `<div class="exh"><span class="chip">${C.T[tid].title}</span>${lvChip(LV(tid)[l].n)}<button class="btn soft sm" type="button" id="gr">${RF} עוד שאלה</button></div><p class="exq">${M(o.q)}</p>${o.fig ? `<div class="qfig">${o.fig}</div>` : ''}<details class="gsol"><summary>פתרון ותשובה</summary><ol class="sol">${o.steps.map(s => `<li>${M(s)}</li>`).join('')}</ol><p class="ans"><b>תשובה:</b> ${ansText(o)}</p>${altHTML(o)}</details>`; $('#gr').onclick = one; }; one(); }
}

function soon(uid, i) {
  let u, s; C.subjects.forEach(S => S.units.forEach(x => { if (x.id === uid) { u = x; s = S; } }));
  const g = !u && C.G[uid];
  if (g) { const name = g.soon[+i]; if (!name) return home();
    app.innerHTML = `<section class="thead" style="--c:${g.color}"><div class="wrap"><nav class="crumb"><a href="#home">ראשי</a> › <a href="${SUBJ[g.subj][0]}">${SUBJ[g.subj][1]}</a> › <a href="#n-${g.id}">${g.title}</a></nav><h1>${name}</h1><p class="lead">הנושא הזה בבנייה. הוא יגיע עם הסבר, הדמיה, דוגמאות פתורות ומאגר שאלות בשלוש רמות, כמו שאר הנושאים.</p><div class="cta"><a class="btn" href="#n-${g.id}">חזרה ל${g.title}</a></div></div></section>
    <section class="band"><div class="wrap"><h2>עוד בדרך ל${g.title}</h2><div class="pills big">${g.soon.map((n, k) => `<a href="#s-${g.id}-${k}" ${k === +i ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</div></div></section>`;
    return; }
  const name = u && u.soon[+i]; if (!name) return home();
  app.innerHTML = `<section class="thead" style="--c:var(--brand2)"><div class="wrap"><nav class="crumb"><a href="#home">ראשי</a> › <a href="#${s.id}">${s.title}</a> › <span>${u.title}</span></nav><h1>${name}</h1><p class="lead">הנושא הזה בבנייה. הוא יגיע עם הסבר, הדמיה, דוגמאות פתורות ומאגר שאלות בשלוש רמות, בדיוק כמו נושאי המכניקה.</p><div class="cta"><a class="btn" href="#physics">בינתיים: נושאים שכבר מוכנים</a></div></div></section>
  <section class="band"><div class="wrap"><h2>עוד ב${u.title}</h2><div class="pills big">${u.soon.map((n, k) => `<a href="#s-${u.id}-${k}" ${k === +i ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</div></div></section>`;
}

/* ---------- router ---------- */
function route() {
  U.stopAll(); EX.stop(); TR.off(); $$('.dlg.on').forEach(d => d.classList.remove('on'));
  const h = location.hash.slice(1) || 'home';
  let m;
  $$('.nav a').forEach(a => a.removeAttribute('aria-current'));
  if ((m = h.match(/^t-(\w+)$/)) && C.T[m[1]]) { topic(m[1]); document.title = C.T[m[1]].title + ' · מגמת עלייה'; }
  else if ((m = h.match(/^n-(\w+)$/)) && C.G[m[1]]) { groupPage(m[1]); document.title = C.G[m[1]].title + ' · מגמת עלייה'; $(`.nav a[href="${SUBJ[C.G[m[1]].subj][0]}"]`).setAttribute('aria-current', 'true'); }
  else if (h === 'lab') { labPage(); document.title = 'מעבדת מעגלים · מגמת עלייה'; $('.nav a[href="#physics"]') && $('.nav a[href="#physics"]').setAttribute('aria-current', 'true'); }
  else if (h === 'glossary') { glossary(); document.title = 'אוצר מילים · מגמת עלייה'; }
  else if ((m = h.match(/^g-([\w-]+)$/))) { gEntry(m[1]); document.title = (GI[m[1]] ? GI[m[1]].n : 'אוצר מילים') + ' · מגמת עלייה'; }
  else if ((m = h.match(/^p-([a-z]+)(?:-([\w-]+))?$/)) && C.T[m[1]]) { practice(m[1], m[2]); document.title = 'תרגול: ' + C.T[m[1]].title + ' · מגמת עלייה'; }
  else if ((m = h.match(/^s-(\w+)-(\d+)$/))) { soon(m[1], m[2]); document.title = 'בקרוב · מגמת עלייה'; }
  else if (h === 'exams') { EX.list(); document.title = 'מבחנים · מגמת עלייה'; $('.nav a[href="#exams"]').setAttribute('aria-current', 'true'); }
  else if ((m = h.match(/^x-(\w+)$/)) && EXAMS[m[1]]) { EX.start(m[1]); document.title = EXAMS[m[1]].title + ' · מגמת עלייה'; }
  else {
    const anchor = h === 'physics' || h === 'math';
    if (!$('#heroSim') || !anchor) home(); else TR.on();
    document.title = 'מגמת עלייה';
    if (anchor) { const el = document.getElementById(h); el && el.scrollIntoView({ behavior: U.motion() ? 'smooth' : 'auto' }); $(`.nav a[href="#${h}"]`).setAttribute('aria-current', 'true'); return; }
  }
  window.scrollTo(0, 0);
  app.classList.remove('pg'); void app.offsetWidth; app.classList.add('pg');
  const h1 = $('h1', app); if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
}
EX.init({ $, $$, app, M, load, save, readAns, linkTerms });
addEventListener('hashchange', () => { const l = $('#luD'); if (l) l.classList.remove('on'); route(); });

/* ---------- search ---------- */
const qi = $('#q'), res = $('#res');
let sel = -1;
const norm = s => s.toLowerCase().replace(/[֑-ׇ"׳״']/g, '');
function search() {
  const v = norm(qi.value.trim());
  if (!v) { res.classList.remove('on'); qi.setAttribute('aria-expanded', 'false'); return; }
  const words = v.split(/\s+/);
  const hits = C.index.map(x => { const tt = norm(x.title), kw = norm(x.kw); let s = 0; words.forEach(w => { if (tt.includes(w)) s += 3; else if (kw.includes(w)) s += 1; else s -= 9; }); return [s - (x.soon ? .5 : 0), x]; }).filter(z => z[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 8);
  sel = -1;
  res.innerHTML = hits.length ? hits.map(([, x], i) => `<a href="${x.href}" role="option" data-i="${i}"><i class="dot" style="background:${x.color}"></i><span>${esc(x.title)}<small>${esc(x.sub)}</small></span></a>`).join('') : `<div class="none">לא מצאנו נושא כזה עדיין. נסו מילה אחרת, למשל "תאוצה" או "כוח".</div>`;
  res.classList.add('on'); qi.setAttribute('aria-expanded', 'true');
}
qi.addEventListener('input', search);
qi.addEventListener('focus', () => qi.value && search());
qi.addEventListener('keydown', e => {
  const items = $$('a', res);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!items.length) return; sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach((a, i) => a.classList.toggle('sel', i === sel)); }
  else if (e.key === 'Enter') { const a = items[sel < 0 ? 0 : sel]; if (a) { location.hash = a.getAttribute('href'); close(); } }
  else if (e.key === 'Escape') close();
});
const close = () => { res.classList.remove('on'); qi.setAttribute('aria-expanded', 'false'); qi.value = ''; qi.blur(); };
res.addEventListener('click', e => { if (e.target.closest('a')) close(); });
document.addEventListener('click', e => { if (!e.target.closest('.srch')) { res.classList.remove('on'); qi.setAttribute('aria-expanded', 'false'); } });

/* ---------- accessibility ---------- */
const SET = load('mu_set', {});
const SW = [['hc', 'ניגודיות גבוהה', 'צבעים חזקים וקווי מתאר ברורים'], ['rd', 'גופן פשוט לקריאה', 'גופן אחיד בלי עיטורים'], ['sp', 'ריווח טקסט מוגדל', 'יותר מקום בין אותיות, מילים ושורות'], ['ln', 'הדגשת קישורים', 'קו תחתון לכל קישור'], ['nomo', 'עצירת אנימציות', 'בלי תנועה על המסך'], ['gs', 'גווני אפור', 'בלי צבעים'], ['bc', 'סמן עכבר גדול', '']];
const FS = [100, 112.5, 125, 140, 160];
/* ---------- colour themes: light (default), dark, and the student's own four colours ---------- */
const CLIB = [['לבן', '#ffffff'], ['בז׳ בהיר', '#f3f0e8'], ['בז׳', '#e8dcc4'], ['אפור בהיר', '#d9dce1'], ['תכלת', '#5bc0eb'], ['ירוק ים (Seafoam)', '#9fe2bf'], ['צהוב', '#f5c518'], ['כתום', '#ef8a3a'], ['כתום בוהק', '#ff6f1a'], ['ירוק', '#2a7a62'], ['ירוק כהה', '#1d5847'], ['סגול', '#7b4fc9'], ['אדום עמוק', '#9b1c2c'], ['חום', '#7a4b2a'], ['כחול כהה', '#1e3a6e'], ['לילה', '#0f1316'], ['שחור כהה מאוד', '#0a0a0c']];
const CINK = [['שחור', '#14181d'], ['אפור', '#6b7280'], ['לבן', '#f2f4f7'], ['בז׳', '#e8dcc4'], ['אדום', '#b3261e'], ['כתום', '#ef8a3a']];
const CPRE = [{ n: 'ים', c: { bg: '#ffffff', pri: '#1e3a6e', acc: '#5bc0eb', ink: '#14181d' } }, { n: 'סגול', c: { bg: '#f3f0e8', pri: '#7b4fc9', acc: '#f5c518', ink: '#14181d' } }, { n: 'לילה', c: { bg: '#0a0a0c', pri: '#9fe2bf', acc: '#ef8a3a', ink: '#f2f4f7' } }, { n: 'חום חם', c: { bg: '#e8dcc4', pri: '#7a4b2a', acc: '#9b1c2c', ink: '#14181d' } }];
const CROWS = [['bg', 'רקע', 'המסך עצמו', CLIB], ['pri', 'צבע ראשי', 'במקום הירוק: כותרות, קישורים ופסים', CLIB], ['acc', 'כפתורים וסימונים', 'במקום הכתום: כפתורים, סימנים וקווים ממורקרים', CLIB], ['ink', 'טקסט וקווים', 'הכתב, המסגרות והקווים בשרטוטים', CINK]];
const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const toHex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const p = hx(a), q = hx(b); return toHex(p.map((v, i) => v + (q[i] - v) * t)); };
const lum = c => { const [r, g, b] = hx(c).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const onC = c => cr(c, '#ffffff') >= cr(c, '#111111') ? '#ffffff' : '#111111';
const readable = (c, bg, ink) => { let x = c; for (let i = 0; i < 6 && cr(x, bg) < 3; i++) x = mix(x, ink, .2); return x; };
const thNow = () => SET.th === 'dark' || SET.th === 'custom' ? SET.th : 'light';
const CV = ['--bg', '--paper', '--card', '--ink', '--mute', '--line', '--brand', '--brand2', '--acc', '--acc2', '--grid', '--on', '--onacc', '--ok', '--no'];
function applyTheme() {
  const r = document.documentElement, th = thNow();
  CV.forEach(v => r.style.removeProperty(v));
  if (th !== 'custom' || !SET.cc || SET.hc) { r.dataset.ut = th === 'dark' ? 'dark' : 'light'; return; }
  const { bg, pri, acc, ink } = SET.cc, dark = lum(bg) < .2, card = dark ? mix(bg, '#ffffff', .06) : mix(bg, '#ffffff', .55);
  const V = { '--bg': bg, '--card': card, '--paper': mix(bg, ink, .06), '--ink': ink, '--mute': mix(ink, bg, .3), '--line': mix(ink, bg, .62), '--grid': mix(ink, bg, .86), '--brand': pri, '--brand2': readable(pri, bg, ink), '--acc': acc, '--acc2': readable(acc, bg, ink), '--on': onC(pri), '--onacc': onC(acc), '--ok': readable(dark ? '#52c88f' : '#17774c', bg, ink), '--no': readable(dark ? '#f2a072' : '#b4501c', bg, ink) };
  Object.entries(V).forEach(([k, v]) => r.style.setProperty(k, v));
  r.dataset.ut = dark ? 'dark' : 'light';
  /* data-ut sets the fixed palette; the inline values above win over it */
}
function cWarn() {
  const c = SET.cc; if (!c) return '';
  const w = [];
  if (cr(c.ink, c.bg) < 4.5) w.push('הטקסט והרקע קרובים מדי בצבע');
  if (cr(c.pri, c.bg) < 1.6) w.push('הצבע הראשי כמעט לא נראה על הרקע');
  if (cr(c.acc, c.bg) < 1.6) w.push('הכפתורים כמעט לא נראים על הרקע');
  if (c.pri === c.acc) w.push('הצבע הראשי והכפתורים באותו צבע');
  return w.length ? '⚠ השילוב הזה עלול להיות קשה לקריאה: ' + w.join(', ') + '. אפשר להשאיר אותו בכל זאת.' : '';
}
function drawPick() {
  const el = $('#cpick'); if (!el) return;
  if (thNow() !== 'custom') { el.hidden = true; el.innerHTML = ''; return; }
  const c = SET.cc; el.hidden = false;
  el.innerHTML = `<h3>הצבעים שלכם</h3><div class="presets" role="group" aria-label="ערכות מוכנות">${CPRE.map((p, i) => `<button type="button" class="preset" data-p="${i}"><i aria-hidden="true">${['bg', 'pri', 'acc', 'ink'].map(k => `<span style="background:${p.c[k]}"></span>`).join('')}</i>${p.n}</button>`).join('')}</div>`
    + CROWS.map(([k, n, d, lib]) => `<div class="cprow"><b>${n} <small>${d}</small></b><div class="sws" role="group" aria-label="${n}">${lib.map(([cn, v]) => `<button type="button" class="sw1" data-c="${k}" data-v="${v}" style="background:${v};--chk:${onC(v)}" aria-label="${cn}" title="${cn}" aria-pressed="${c[k] === v}"></button>`).join('')}</div></div>`).join('')
    + `<p class="cwarn" role="status" ${cWarn() ? '' : 'hidden'}>${cWarn()}</p>`;
}
document.addEventListener('click', e => {
  const s = e.target.closest('#cpick .sw1, #cpick .preset'); if (!s) return;
  if (s.dataset.p) SET.cc = Object.assign({}, CPRE[+s.dataset.p].c); else SET.cc = Object.assign({}, SET.cc, { [s.dataset.c]: s.dataset.v });
  const keep = s.dataset.p ? `.preset[data-p="${s.dataset.p}"]` : `.sw1[data-c="${s.dataset.c}"][data-v="${s.dataset.v}"]`;
  applySet(); drawPick(); const f = $('#cpick ' + keep); f && f.focus();
});
function applySet() {
  const r = document.documentElement;
  r.style.fontSize = FS[SET.fs || 0] + '%';
  SW.forEach(([k]) => r.classList.toggle(k, !!SET[k]));
  applyTheme();
  $$('#fsSeg button').forEach((b, i) => b.setAttribute('aria-pressed', i === (SET.fs || 0)));
  $$('#thSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === thNow()));
  SW.forEach(([k]) => { const c = $('#o_' + k); if (c) c.checked = !!SET[k]; });
  save('mu_set', SET);
}
$('#fsSeg').innerHTML = FS.map((v, i) => `<button data-i="${i}" aria-label="גודל ${i + 1}" style="font-size:${.8 + i * .13}rem">א</button>`).join('');
$('#thSeg').innerHTML = [['light', 'בהיר'], ['dark', 'כהה'], ['custom', 'מותאם אישית']].map(([v, n]) => `<button data-v="${v}">${n}</button>`).join('');
$('#opts').innerHTML = SW.map(([k, n, d]) => `<div class="opt"><label for="o_${k}">${n}${d ? `<small>${d}</small>` : ''}</label><input type="checkbox" class="sw" id="o_${k}"></div>`).join('');
$$('#fsSeg button').forEach(b => b.onclick = () => { SET.fs = +b.dataset.i; applySet(); });
$$('#thSeg button').forEach(b => b.onclick = () => { SET.th = b.dataset.v; if (SET.th === 'custom' && !SET.cc) SET.cc = Object.assign({}, CPRE[0].c); applySet(); drawPick(); });
SW.forEach(([k]) => $('#o_' + k).onchange = e => { SET[k] = e.target.checked; applySet(); if (k === 'nomo') U.stopAll(); });
$('#a11yReset').onclick = () => { Object.keys(SET).forEach(k => delete SET[k]); applySet(); drawPick(); };
let lastFocus = null;
const openD = id => { lastFocus = document.activeElement; const d = $('#' + id); d.classList.add('on'); $('[data-close]', d.querySelector('.panel')).focus(); };
const closeD = d => { d.classList.remove('on'); lastFocus && lastFocus.focus(); };
$('#a11yBtn').onclick = () => { drawPick(); openD('a11y'); };
const GS = [['grp', 'נושאים גדולים עם תתי־נושאים', 'במתמטיקה ובפיזיקה: נושא גדול נפתח לתתי־נושאים. כבוי: כל הנושאים ברשימה אחת, כמו פעם.', () => !SET.flat, v => { if (v) delete SET.flat; else SET.flat = 1; }], ['teres', 'טרס בדף הבית', 'העוזר הקטן שבפינה של דף הבית.', () => !SET.noteres, v => { if (v) delete SET.noteres; else SET.noteres = 1; }]];
$('#gopts').innerHTML = GS.map(([k, n, d]) => `<div class="opt"><label for="s_${k}">${n}<small>${d}</small></label><input type="checkbox" class="sw" id="s_${k}"></div>`).join('');
const drawGS = () => GS.forEach(([k, , , g]) => { $('#s_' + k).checked = g(); });
GS.forEach(([k, , , , set]) => $('#s_' + k).onchange = e => { set(e.target.checked); save('mu_set', SET); if (!location.hash || /^#(home|math|physics)?$/.test(location.hash) || /^#[tn]-/.test(location.hash)) route(); });
$('#setBtn').onclick = () => { drawGS(); openD('setD'); };
$('#stmtBtn').onclick = () => openD('stmt');
$('#privBtn').onclick = () => openD('priv');
/* ---------- privacy notice + ads (ads stay off until MU_ADS.on and a client id are set) ---------- */
(() => {
  const A = window.MU_ADS || {};
  if (A.on && A.client) {
    document.documentElement.classList.add('ads-on');
    $('#ckTxt').textContent = 'ההתקדמות וההגדרות שלכם נשמרות רק במכשיר הזה. האתר מציג פרסומות של גוגל, שמשתמשות בעוגיות.';
    $('#privAds').textContent = 'האתר מציג פרסומות של גוגל, כדי שיוכל להישאר חינמי.';
    const sc = document.createElement('script'); sc.async = true; sc.crossOrigin = 'anonymous';
    sc.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(A.client);
    document.head.appendChild(sc);
  }
  const key = A.on ? 'mu_ok2' : 'mu_ok';
  if (!load(key, 0)) $('#ckbar').hidden = false;
  $('#ckOk').onclick = () => { save(key, 1); $('#ckbar').hidden = true; };
  $('#ckMore').onclick = () => openD('priv');
})();

$$('.dlg').forEach(d => { $$('[data-close]', d).forEach(b => b.onclick = () => closeD(d)); d.addEventListener('keydown', e => { if (e.key === 'Escape') closeD(d); if (e.key === 'Tab') { const f = $$('button,input,a', d.querySelector('.panel')).filter(x => !x.disabled); const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } }); });

/* ---------- hover linking: everything with the same data-k lights up together ---------- */
const hkOn = (el, on) => { const box = el.closest('.demo,.exc,.sim,.qc,.gfacts') || document.body, ks = (el.getAttribute('data-k') || '').split(' ').filter(Boolean); if (!ks.length) return; box.querySelectorAll(ks.map(k => '[data-k~="' + CSS.escape(k) + '"]').join(',')).forEach(n => { if (n === el || !n.closest('.ptab tbody')) n.classList.toggle('hl', on); }); };
document.addEventListener('pointerover', e => { const t = e.target.closest && e.target.closest('[data-k]'); if (t) hkOn(t, true); });
document.addEventListener('pointerout', e => { const t = e.target.closest && e.target.closest('[data-k]'); if (t) hkOn(t, false); });

applySet(); drawStreak(); route();
}
