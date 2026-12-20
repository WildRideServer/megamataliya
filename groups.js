/* מגמת עלייה — big math topics that open into subtopics */
{
C.gunits = [
  { id: 'g10', title: 'כיתה י׳', grade: 'י׳', groups: [
    { id: 'eqs', title: 'אלגברה: משוואות, אי־שוויונות ופרמטרים', grade: 'י׳', color: '#5a6ab0', icon: 'biquad', sum: 'משוואות בהצבה ומשוואות דו־ריבועיות, משוואות עם שורש, ומשוואות ואי־שוויונות עם פרמטרים.', topics: ['subst', 'biquad', 'irr', 'eqpar'], soon: [], at: ['10-5', '11-4'] },
    { id: 'parab', title: 'פונקציה ריבועית ופרבולה', grade: 'י׳', color: '#c0583a', icon: 'shift', sum: 'הפרבולה מהבסיס: חיתוך עם הצירים, קודקוד ואי־שוויונים. אחר כך הזזות, ופרבולה עם פרמטר.', topics: ['quadf', 'shift', 'param', 'quadw'], soon: [], at: ['10-4', '10-5'] },
    { id: 'anal', title: 'הנדסה אנליטית', grade: 'י׳', color: '#2a7a8c', icon: 'g_anal', sum: 'נקודות וישרים במערכת צירים: מרחק, אמצע קטע, משוואת ישר, מקבילים ומאונכים.', topics: ['dist', 'aline', 'perp', 'circ'], soon: [], at: ['10-4', '10-5'], geo: 1 },
    { id: 'calc', title: 'חשבון דיפרנציאלי: פולינומים ונגזרת', grade: 'י׳', color: '#1d7a5a', icon: 'deriv', sum: 'פונקציית חזקה, סרטוט פולינום מכפלה, נגזרת, משיק, עלייה וירידה, נקודות קיצון ובעיות קיצון.', topics: ['powf', 'psketch', 'deriv', 'opt'], soon: [], at: ['10-5'] },
    { id: 'finv', title: 'חקירת פונקציות: הזזות, ערך מוחלט ונגזרת שנייה', grade: 'י׳', color: '#2f5f8a', icon: 'g_finv', sum: 'זוגית ואי־זוגית, הזזות ושיקופים, ערך מוחלט, נגזרת שנייה והגרף של הנגזרת, והרכבה וכלל השרשרת.', topics: ['trans', 'absf', 'dsec', 'drule'], soon: [], at: ['10-5'] },
    { id: 'geo10', title: 'גיאומטריה: תאלס, דמיון ומעגל', grade: 'י׳', color: '#8a6a3c', icon: 'thales', sum: 'תאלס, דמיון, משפט חוצה הזווית, קטע אמצעים, מפגש התיכונים, יחסי שטחים, המעגל, ו־16 בעיות חקירה משולבות.', topics: ['thales', 'sim', 'bis', 'mids', 'medians', 'areas', 'cgeo', 'gmix'], soon: [], at: ['10-4', '10-5'], geo: 1 },
    { id: 'trig', title: 'טריגונומטריה', grade: 'י׳', color: '#a8556a', icon: 'g_trig', sum: 'סינוס, קוסינוס וטנגנס במשולש ישר זווית, ופתרון משולשים.', topics: ['trigr', 'trigs'], soon: [], at: ['10-4', '10-5'], geo: 1 },
    { id: 'prob', title: 'הסתברות', grade: 'י׳–י״א', color: '#6a4aa6', icon: 'g_prob', sum: 'הסתברות בסיסית, טבלה דו־ממדית, הסתברות מותנית, עץ ונוסחת ברנולי.', topics: ['pbasic', 'ptable', 'pcond', 'ptree'], soon: [], at: ['10-4', '11-5'] }
  ] },
  { id: 'g11', title: 'כיתה י״א', grade: 'י״א', groups: [
    { id: 'calc11', title: 'חשבון דיפרנציאלי: שורש ומנה', grade: 'י״א', color: '#16604a', icon: 'g_calc11', sum: 'כללי גזירה (מכפלה, מנה, שרשרת), נגזרת של שורש, תחום הגדרה בשיטת המפסים, וחקירת פונקציות שורש ומנה.', topics: ['drule', 'droot', 'dinv', 'asym'], soon: [], at: ['11-5'] },
    { id: 'calc4', title: 'חשבון דיפרנציאלי, 4 יח״ל', grade: 'י״א', color: '#1d7a5a', icon: 'deriv', sum: 'פונקציית חזקה, סרטוט פולינום, נגזרת, משיק, עלייה וירידה ונקודות קיצון.', topics: ['powf', 'psketch', 'deriv', 'drule'], soon: [], at: ['11-4'] },
    { id: 'alg4', title: 'סדרות, מעריכית ולוגריתמים', grade: 'י״א–י״ב', color: '#5a4a9a', icon: 'g_alg4', sum: 'סדרה חשבונית והנדסית, טור אינסופי, פונקציה מעריכית, לוגריתמים ו־ln.', topics: ['seq', 'expl'], soon: [], at: ['11-4', '11-5'] }
  ] },
  { id: 'gmid', title: 'חטיבת ביניים', grade: 'ז׳–ט׳', groups: [
    { id: 'alg', title: 'אלגברה: ביטויים ומשוואות', grade: 'ז׳–ח׳', color: '#4f6bb3', icon: 'expr', sum: 'משתנים, חוק הפילוג, משוואות, אי־שוויונים, חזקות ושורשים, ובעיות מילוליות.', topics: ['expr', 'eq', 'ineqm', 'pows', 'wordm'], soon: [], at: ['m'] },
    { id: 'lin', title: 'פונקציות לינאריות', grade: 'ח׳–ט׳', color: '#2f8a6a', icon: 'line', sum: 'מערכת צירים, הפונקציה הקווית y=mx+b, ושתי פונקציות יחד: מערכת משוואות ונקודת חיתוך.', topics: ['coord', 'line', 'sys', 'linw'], soon: [], at: ['m'] },
    { id: 'geo7', title: 'גיאומטריה כיתה ז׳', grade: 'ז׳', color: '#b0703a', icon: 'g_geo7', sum: 'זוויות, ישרים מקבילים, סוגי משולשים, היקפים ושטחים.', topics: ['angs', 'para', 'perim'], soon: [], at: ['m'], geo: 1 },
    { id: 'tri', title: 'גיאומטריה: משולשים', grade: 'ח׳–ט׳', color: '#8a5aa6', icon: 'cong', sum: 'חפיפת משולשים, משולש שווה שוקיים ומשולש ישר זווית, עם הוכחות בטבלה.', topics: ['cong', 'isos', 'right', 'pyth'], soon: [], at: ['m'], geo: 1 },
    { id: 'quads', title: 'גיאומטריה: מרובעים', grade: 'ט׳', color: '#3a7ea8', icon: 'quad', sum: 'מקבילית, מלבן, מעוין, ריבוע וטרפז: תכונות והוכחות.', topics: ['quad'], soon: [], at: ['m'], geo: 1 }
  ] }
];
/* where each big topic is studied: grade + track ('10-5' = grade 10, 5 units; 'm' = middle school) */
C.SECT = [['10', 'כיתה י׳'], ['11', 'כיתה י״א'], ['m', 'חטיבת ביניים']];
C.G = {}; C.GOF = {};
C.gunits.forEach(gu => gu.groups.forEach(g => { g.gu = gu; C.G[g.id] = g; g.topics.forEach(id => { if (!C.GOF[id]) C.GOF[id] = g; }); }));
C.G.prob4 = C.G.prob5 = C.G.prob;
/* search: big topics, and their upcoming subtopics */
C.gunits.forEach(gu => gu.groups.forEach(g => {
  C.index.push({ id: 'n-' + g.id, href: '#n-' + g.id, title: g.title, sub: 'מתמטיקה · ' + gu.title + ' · נושא גדול', kw: g.sum + ' ' + g.topics.map(id => C.T[id].title).join(' '), color: g.color });
  g.soon.forEach((n, i) => C.index.push({ id: g.id + 's' + i, href: '#s-' + g.id + '-' + i, title: n, sub: 'מתמטיקה · ' + g.title + ' · בקרוב', kw: g.title, color: 'var(--line)', soon: true }));
}));

/* physics: big topics too */
C.pgunits = [
  { id: 'pmech', title: 'מכניקה', grade: 'י׳–י״א', groups: [
    { id: 'kinem', title: 'קינמטיקה: תנועה בקו ישר', grade: 'י׳', color: '#2f6fb3', icon: 'kin', sum: 'מהירות ותאוצה, מהירות ממוצעת והמרת יחידות, פונקציית מקום וגרפים, מפגש ובלימה.', topics: ['kin', 'avgv', 'xt', 'meet'], soon: [] },
    { id: 'throws', title: 'נפילה חופשית וזריקות', grade: 'י׳', color: '#c2532f', icon: 'fall', sum: 'נפילה חופשית וזריקה אנכית, זריקה אופקית וזריקה משופעת.', topics: ['fall', 'horiz', 'proj'], soon: [] },
    { id: 'dyn', title: 'דינמיקה: כוחות', grade: 'י׳–י״א', color: '#1d5847', icon: 'newton', sum: 'חוקי ניוטון, חיכוך ומישור משופע.', topics: ['newton', 'fric', 'incl'], soon: [] },
    { id: 'circm', title: 'תנועה מעגלית וכבידה', grade: 'י׳–י״א', color: '#6a5aa8', icon: 'g_circm', sum: 'תאוצה צנטריפטלית, כוח צנטריפטלי, חוק הכבידה ולוויינים.', topics: ['cmot', 'grav'], soon: [] },
    { id: 'energy', title: 'עבודה, אנרגיה ותנע', grade: 'י׳–י״א', color: '#b0703a', icon: 'g_energy', sum: 'עבודה, אנרגיה קינטית ופוטנציאלית, שימור אנרגיה, מתקף ותנע.', topics: ['wen', 'mom'], soon: [] },
    { id: 'osc', title: 'תנודות', grade: 'י״א', color: '#3a7ea8', icon: 'g_osc', sum: 'קפיץ, מטוטלת ותנודות הרמוניות.', topics: ['shm'], soon: [] }
  ] },
  { id: 'pelec', title: 'חשמל ומגנטיות', grade: 'י״א–י״ב', groups: [
    { id: 'circuits', title: 'מעגלים חשמליים', grade: 'י״א', color: '#c98a1a', icon: 'ohm', sum: 'זרם, מתח והתנגדות, נגדים בטור ובמקביל, מדים, חוקי קירכהוף וקבלים. ויש מעבדת מעגלים!', topics: ['ohm', 'res', 'kirch', 'cap'], soon: [], lab: true },
    { id: 'estat', title: 'אלקטרוסטטיקה', grade: 'י״א', color: '#a8601a', icon: 'coul', sum: 'מטענים, חוק קולון, שדה חשמלי, פוטנציאל ואנרגיה חשמלית.', topics: ['coul', 'pot'], soon: [] },
    { id: 'magnet', title: 'מגנטיות והשראה', grade: 'י״ב', color: '#2a6a8c', icon: 'magf', sum: 'שדה מגנטי, כוח לורנץ, תנועה בשדה, שטף מגנטי, חוק פרדיי וחוק לנץ.', topics: ['magf', 'induct'], soon: [] }
  ] },
  { id: 'pwave', title: 'גלים, קרינה וחומר', grade: 'י״ב', groups: [
    { id: 'waves', title: 'גלים ואופטיקה', grade: 'י״ב', color: '#2a8a8c', icon: 'g_waves', sum: 'תכונות של גלים, התאבכות ועקיפה, שבירה והחזרה, עדשות ומראות.', topics: ['wprop', 'intf', 'refr', 'lens'], soon: [] },
    { id: 'modern', title: 'קרינה וחומר', grade: 'י״ב', color: '#8a4a6a', icon: 'g_modern', sum: 'האפקט הפוטואלקטרי, מודל בוהר, רדיואקטיביות.', topics: ['photo', 'bohr', 'radio'], soon: [] }
  ] }
];
C.gunits.forEach(gu => gu.groups.forEach(g => { g.subj = 'math'; }));
C.pgunits.forEach(gu => gu.groups.forEach(g => { g.subj = 'physics'; g.gu = gu; C.G[g.id] = g; g.topics.forEach(id => { if (C.T[id]) C.GOF[id] = g; }); }));
C.pgunits.forEach(gu => gu.groups.forEach(g => {
  C.index.push({ id: 'n-' + g.id, href: '#n-' + g.id, title: g.title, sub: 'פיזיקה · ' + gu.title + ' · נושא גדול', kw: g.sum + ' ' + g.topics.map(id => C.T[id] ? C.T[id].title : '').join(' '), color: g.color });
  g.soon.forEach((n, i) => C.index.push({ id: g.id + 's' + i, href: '#s-' + g.id + '-' + i, title: n, sub: 'פיזיקה · ' + g.title + ' · בקרוב', kw: g.title, color: 'var(--line)', soon: true }));
}));
/* the old unit-level "soon" entries are covered by the big topics now */
for (let i = C.index.length - 1; i >= 0; i--) if (/^#s-(waves|modern|mech2)-/.test(String(C.index[i].href))) C.index.splice(i, 1);
}
