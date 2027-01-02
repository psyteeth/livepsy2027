// «Мой день» для Scriptable: средний виджет на iPhone (и на рабочем столе Mac через iPhone).
// Ключ подставляет страница «Мой день»; он только читает расписание. Отключить его можно там же.
const KEY = '__KEY__';
const API = 'https://api.psyteeth.ru/day/widget', PAGE = 'https://live.psyteeth.ru/karta.html?m=1';
const INK = new Color('#2a2a35'), MUTE = new Color('#5d5d6c'), GREEN = new Color('#12734f'), BG = new Color('#fbfaf5');
const SEG = { f: '#f0a5c6', m: '#8fb4f0', u: '#c9c7cf' }, RING = { f: '#e46aa2', m: '#4a86e8', u: '#9a98a3' };
const now = new Date();

// последнее расписание лежит в телефоне: нет связи — показываем его
const fm = FileManager.local(), file = fm.joinPath(fm.libraryDirectory(), 'moy_den.json');
let data = null, err = '';
try {
  const r = new Request(API);
  r.headers = { Authorization: 'Bearer ' + KEY };
  r.timeoutInterval = 15;
  const j = await r.loadJSON();
  if (r.response.statusCode === 401) err = 'Виджет отключён. Создай его заново в «Моём дне»';
  else if (Array.isArray(j.slots)) { data = j; fm.writeString(file, JSON.stringify(j)); }
} catch (e) { /* нет связи */ }
if (!data && !err) {
  try { data = JSON.parse(fm.readString(file)); } catch (e) { err = 'Нет связи с сервером'; }
}

// сутки и часы всюду бангкокские
const bkk = d => new Date(d.getTime() + 7 * 36e5), day = d => bkk(d).toISOString().slice(0, 10), hm = d => bkk(d).toISOString().slice(11, 16).replace(/^0/, '');
const mins = d => bkk(d).getUTCHours() * 60 + bkk(d).getUTCMinutes();
const all = (data ? data.slots : []).map(s => ({ ...s, a: new Date(s.a), b: new Date(s.b) }));
const next = all.find(s => s.b > now), shown = next ? all.filter(s => day(s.a) === day(next.a)) : all.filter(s => day(s.a) === day(now));
const today = next && day(next.a) === day(now), live = next && next.a <= now;

const pt = (c, m, r) => { const a = m / 360 * Math.PI - Math.PI / 2; return new Point(c + r * Math.cos(a), c + r * Math.sin(a)); };
const line = (x, pts, w, color) => { const p = new Path(); p.move(pts[0]); pts.slice(1).forEach(q => p.addLine(q)); x.addPath(p); x.setLineWidth(w); x.setStrokeColor(new Color(color)); x.strokePath(); };
const circle = (x, cx, cy, r, color, w) => { const q = new Rect(cx - r, cy - r, 2 * r, 2 * r); if (w) { x.setLineWidth(w); x.setStrokeColor(new Color(color)); x.strokeEllipse(q); } else { x.setFillColor(new Color(color)); x.fillEllipse(q); } };
const sheet = (w, h) => { const x = new DrawContext(); x.size = new Size(w, h); x.opaque = false; x.respectScreenScale = true; return x; };

function face(x, cx, cy, s, g) {
  circle(x, cx, cy, 13.7 * s, RING[g] || RING.u); circle(x, cx, cy, 10.3 * s, '#ffd95a');
  for (const i of [-4, 4]) circle(x, cx + i * s, cy - 2.5 * s, 1.3 * s, '#2a2a35');
  const p = []; for (let i = 0; i <= 10; i++) { const t = i / 10; p.push(new Point(cx + (-5 + 10 * t) * s, cy + (3 + 10 * t * (1 - t)) * s)); }
  line(x, p, 1.8 * s, '#2a2a35');
}

function clock(S) {
  const x = sheet(S, S), c = S / 2, k = S / 150, R = 60 * k;
  const arc = (a, b, color) => { const p = []; for (let m = a; m <= b; m += .5) p.push(pt(c, m, R)); if (p.length > 1) line(x, p, 13 * k, color); };
  circle(x, c, c, 67 * k, '#ffffff'); circle(x, c, c, R, '#efece1', 13 * k);
  const t = shown.map(s => [mins(s.a), Math.max(mins(s.a) + 5, mins(s.b)), s]);
  t.forEach((s, i) => { const n = t[i + 1]; if (n && n[0] - s[1] >= 10) arc(s[1] + 1, n[0] - 1, '#ffe07a'); });
  t.forEach(([a, b, s]) => arc(a + 1, b - 1, s.b <= now ? '#d5d2c5' : s === next ? '#1D9E75' : SEG[s.g] || SEG.u));
  circle(x, c, c, 67 * k, '#2a2a35', 2 * k); circle(x, c, c, 53 * k, '#2a2a35', 2 * k);
  x.setFont(Font.semiboldRoundedSystemFont(14 * k)); x.setTextColor(INK); x.setTextAlignedCenter();
  for (const n of [12, 3, 6, 9]) { const q = pt(c, n * 60, 41 * k); x.drawTextInRect(String(n), new Rect(q.x - 12 * k, q.y - 9 * k, 24 * k, 18 * k)); }
  if (!next || today) line(x, [pt(c, mins(now), 48 * k), pt(c, mins(now), 73 * k)], 4 * k, '#d8452e');
  return x.getImage();
}

function heads(list) {
  const W = 41, x = sheet(W * 4, 44);
  x.setFont(Font.semiboldRoundedSystemFont(12)); x.setTextColor(INK); x.setTextAlignedCenter();
  list.forEach((s, i) => { face(x, W * i + W / 2, 14, .95, s.g); x.drawTextInRect(hm(s.a), new Rect(W * i, 29, W, 15)); });
  return x.getImage();
}

const w = new ListWidget();
w.backgroundColor = BG; w.url = PAGE; w.setPadding(10, 10, 10, 12);
const text = (to, s, font, color, lines = 1) => { const t = to.addText(s); t.font = font; t.textColor = color; t.lineLimit = lines; t.minimumScaleFactor = .7; return t; };
if (err) {
  text(w, 'Мой день', Font.boldRoundedSystemFont(18), INK); w.addSpacer(6); text(w, err, Font.systemFont(14), MUTE, 3);
} else {
  const small = config.widgetFamily === 'small', row = w.addStack();
  row.centerAlignContent();
  if (!small) { const im = row.addImage(clock(141)); im.imageSize = new Size(141, 141); row.addSpacer(12); }
  const col = row.addStack();
  col.layoutVertically();
  if (next) {
    const big = Font.boldRoundedSystemFont(24);
    if (live || today) { // отсчёт тикает сам, без обновления виджета
      const l = col.addStack(); l.centerAlignContent(); text(l, live ? 'ещё ' : 'через ', big, GREEN);
      const d = l.addDate(live ? next.b : next.a); d.applyTimerStyle(); d.font = big; d.textColor = GREEN; d.lineLimit = 1; d.minimumScaleFactor = .6; d.leftAlignText();
    } else text(col, (day(next.a) === day(new Date(now.getTime() + 864e5)) ? 'завтра, ' : day(next.a).slice(8) + '.' + day(next.a).slice(5, 7) + ', ') + hm(next.a), big, GREEN);
    text(col, `${next.who}, ${hm(next.a)}`, Font.boldRoundedSystemFont(16), INK, 2);
    const note = next.plan || (next.prev && 'было: ' + next.prev);
    if (note) text(col, note, Font.systemFont(12), MUTE, small ? 3 : next.who.length > 14 ? 1 : 2);
    const rest = shown.filter(s => s.a > next.a).slice(0, 4);
    if (rest.length && !small) { col.addSpacer(); const im = col.addImage(heads(rest)); im.imageSize = new Size(164, 44); im.leftAlignImage(); }
  } else text(col, 'Эфиров нет', Font.boldRoundedSystemFont(22), GREEN, 2);
  if (!small) row.addSpacer();
}
// просим обновить через 5 минут или к началу и концу эфира; когда именно, решает iPhone
const edge = next ? (live ? next.b : next.a).getTime() + 2000 : Infinity;
w.refreshAfterDate = new Date(Math.min(now.getTime() + 5 * 6e4, edge));
Script.setWidget(w);
if (!config.runsInWidget) await w.presentMedium();
Script.complete();
