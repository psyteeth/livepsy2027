/* Запись саморегуляции и облако состояний в окне 🌊 (владелец 31.12). Пока только у пробных участников: их сервер помечает sr:true.
   Речь в текст переводит сам телефон (asr/, TinyASR). На сервер уходит то, что человек проверил и отправил кнопкой. */
(() => {
  const API = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? `http://${location.hostname}:8787` : 'https://api.psyteeth.ru';
  const KIND = { 'слышу': 'слышу', 'реакция': 'рождается сказать', 'состояние': 'потому что я', 'чувство': 'потому что мне' };
  const css = document.createElement('style');
  css.textContent = `
.srk{display:block;min-height:44px;margin:10px 0;padding:4px 16px;border:2px solid #2a2a35;border-radius:22px;background:#dff4ec;color:#2a2a35;font:600 15px/1.2 Inter,system-ui,sans-serif;cursor:pointer}
.sr h3{margin:0 0 10px;font-size:18px;line-height:1.3;padding-right:38px}.sr .sl{margin:0 0 6px;font-weight:600;font-size:14px}
.sr .sc{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.sr .sc button,.sr .bt{box-sizing:border-box;min-height:44px;min-width:44px;padding:4px 14px;border:2px solid #2a2a35;border-radius:22px;background:#fff;color:#2a2a35;font:600 14px/1.2 Inter,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
.sr .sc button[aria-pressed=true],.sr .bt.on{background:#2a2a35;color:#fff}.sr .bt{display:block;width:100%;margin:0 0 8px}.sr .bt:disabled{opacity:.45;cursor:default}
.sr .bt.rec{background:#c8372d;border-color:#c8372d;color:#fff}.sr .ln{border:0;background:none;color:#5f5f6d;font:14px Inter,system-ui,sans-serif;text-decoration:underline;min-height:44px;cursor:pointer;display:block;margin:0 auto}
.sr .tm{font-size:34px;font-weight:700;text-align:center;font-variant-numeric:tabular-nums;margin:0}.sr .st{text-align:center;color:#5f5f6d;font-size:13px;margin:2px 0 10px;min-height:18px}
.sr .tx{height:150px;overflow-y:auto;border:2px dashed #2a2a35;border-radius:14px;background:#fff;padding:10px 12px;margin-bottom:10px;overflow-wrap:anywhere}.sr .tx i{color:#74747f;font-style:normal}
.sr .hn{min-height:44px;border-radius:14px;background:#fff1c9;padding:10px 12px;margin-bottom:10px;font-size:14px}
.sr textarea,.sr input{box-sizing:border-box;width:100%;border:2px solid #2a2a35;border-radius:12px;background:#fff;color:#2a2a35;font:16px/1.4 Inter,system-ui,sans-serif;padding:9px 11px}.sr textarea{height:130px;margin-bottom:8px;resize:vertical}
.sr .rw{display:grid;grid-template-columns:104px 1fr 44px;gap:6px;align-items:center;margin-bottom:6px;font-size:13px}.sr .rw input{min-width:0;height:44px}.sr .rw button{width:44px;height:44px;border:0;background:none;font-size:20px;color:#5f5f6d;cursor:pointer}
.sr .rw.s{color:#14684b;font-weight:700}.sr .er{color:#b3261e;font-size:14px;margin:6px 0}.sr .er:empty{display:none}
.sr .cl{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;justify-content:center;border-radius:16px;background:#fff;border:2px solid #2a2a35;padding:14px 10px;min-height:90px;margin-bottom:8px}
.sr .cl button{border:0;background:none;padding:6px 2px;min-height:44px;cursor:pointer;font-family:inherit;font-weight:700;line-height:1.1;overflow-wrap:anywhere}
.sr .c0{color:#b3261e}.sr .c1{color:#5f5f6d}.sr .c2{color:#14684b}.sr .lg{font-size:12.5px;text-align:center;margin:0 0 12px}
.sr .dy{margin:0;padding:0;list-style:none}.sr .dy li{border-top:1px solid #d9d9d2;padding:8px 0;font-size:14px;overflow-wrap:anywhere}.sr .dy small{color:#5f5f6d;display:block}`;
  document.head.append(css);

  const nk = s => String(s).normalize('NFD').replace(/\u0301/g, '').normalize('NFC').toLowerCase().replace(/_/g, ' ').trim();
  let on = false; if (window.ME_READY) ME_READY.then(m => { on = m && m.sr ? m.nick : false }).catch(() => {});
  const el = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; if (t === 'button') e.type = 'button'; return e };
  const api = async (path, body) => { let r; try { r = await fetch(API + path, { credentials: 'include', cache: 'no-store', ...(body === undefined ? {} : { method: 'POST', body: body instanceof ArrayBuffer ? body : JSON.stringify(body) }) }) } catch (e) { throw new Error('Нет связи. Запись сохранена на телефоне, попробуй ещё раз.') }
    const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(r.status === 401 ? 'Нужно заново войти на сайт через бота.' : r.status === 413 ? 'Сервер пока не принимает звук такого размера.' : d.err && d.err !== 'сбой' ? d.err : 'Не получилось, попробуй ещё раз.'); return d };

  /* черновик записи лежит на телефоне кусками: звонок или закрытая вкладка съедят только последние секунды */
  const idb = f => new Promise((ok, no) => { const r = indexedDB.open('psySamoreg', 1); r.onupgradeneeded = () => { r.result.createObjectStore('au', { autoIncrement: true }); r.result.createObjectStore('me') };
    r.onerror = () => no(r.error); r.onsuccess = () => { const t = r.result.transaction(['au', 'me'], 'readwrite'), q = f(t.objectStore('au'), t.objectStore('me')); t.oncomplete = () => { r.result.close(); ok(q && q.result) }; t.onerror = t.onabort = () => { r.result.close(); no(t.error) } } });
  const dSave = m => idb((a, b) => { b.put(m, 'd') }).catch(() => {}), dChunk = b => idb(a => { a.add(b) }).catch(() => {});
  const dLoad = async () => { try { const m = await idb((a, b) => b.get('d')), c = m && await idb(a => a.getAll()); return m && c && c.length ? { ...m, chunks: c } : null } catch (e) { return null } };
  const dDrop = () => idb((a, b) => { a.clear(); b.clear() }).catch(() => {});

  /* подсказчик: смотрит только на последние слова и говорит одно */
  const tip = t => { const s = t.toLowerCase().slice(-160), last = s.slice(-60);
    if (/имею (полное )?право|могу и /.test(last)) return '«Имею право» – это защита, а не чувство. Скажи: потому что я… какая? какой?';
    if (/сказать (ему|ей|им)(?![а-яё])/.test(last)) return 'Говори напрямую: не «ему», а «тебе».';
    if (/потому,? что (он|она|они|ты|вы)(?![а-яё])/.test(last)) return 'Это про другого. Скажи про себя: потому что я… / потому что мне…';
    if (/рождается сказать(?!.*потому)/.test(s) && s.length - s.lastIndexOf('рождается сказать') > 110) return 'Теперь заземли: потому что я… / потому что мне…';
    if (/потому,? что (я|мне)\s+\S+/.test(last)) return 'Есть. Побудь в этом и веди дальше: когда я это слышу…';
    return t ? '' : 'Когда я это слышу, у меня внутри рождается сказать …' };

  let live = null; // идущая запись
  const quit = () => { const r = live; live = null; if (!r) return; clearInterval(r.iv); try { r.mr.state !== 'inactive' && r.mr.stop() } catch (e) {} r.st.getTracks().forEach(t => t.stop()); r.ac && r.ac.close().catch(() => {}); r.wk && r.wk.terminate(); r.lock && r.lock.release().catch(() => {}); document.removeEventListener('visibilitychange', r.vis) };

  const WORKLET = `class P extends AudioWorkletProcessor{constructor(){super();this.r=sampleRate/16000;this.t=0;this.p=0;this.q=0;this.o=[]}process(i){const c=i[0][0];if(!c)return true;const r=this.r,n=c.length,x=new Float32Array(n);for(let j=0;j<n;j++){const a=j>0?c[j-1]:this.p,b=c[j],d=j+1<n?c[j+1]:c[j];x[j]=r>=2?(a+b+d)/3:b}let t=this.t;while(t<n-1){const k=Math.floor(t),f=t-k,a=k<0?this.q:x[k];this.o.push(a+(x[k+1]-a)*f);t+=r}this.t=t-n;this.p=c[n-1];this.q=x[n-1];if(this.o.length>=4000){const o=Float32Array.from(this.o);this.o=[];this.port.postMessage(o,[o.buffer])}return true}}registerProcessor('p',P)`;

  window.samoreg = {
    ok: p => !!on && nk(p.name) === nk(on), // на сцене у ников бывают ударения
    quit,
    knob(p) { const b = el('button', 'srk', '🌊 Саморегуляция'); b.onclick = () => volnaOpen(p); return b },
    busy: () => !!live,
    /* box — окно 🌊, back() — вернуть его прежний вид, link(k) — сохранённая ссылка на атаку */
    async open(box, p, link, back) {
      box.classList.add('sr');
      // связка зубов («25/26») — одна кнопка: подписи зубов даёт index.html (srTeeth), владелец 01.01
      const own = window.srTeeth ? srTeeth(p) : [...new Set([...(p.teeth || p.t || []), ...((p.w && p.w.T) || [])].map(String))];
      const teeth = own.filter(t => /^[1-4][1-8](\/[1-4][1-8])?$/.test(t) && !own.some(x => x !== t && x.split('/').includes(t)));
      const whole = t => teeth.find(x => x.split('/').includes(t)) || t; // «25» и «26» — та же связка «25/26»
      const S = { tooth: '', attack: '', chunks: [], text: '', dur: 0, mime: '' };
      const view = title => { [...box.children].forEach(c => c.classList.contains('vx') || c.remove()); const h = el('h3', '', title); h.id = 'vlh'; box.append(h); box.scrollIntoView({ block: 'start' }) };
      const add = (...n) => box.append(...n), btn = (t, f, c = 'bt') => { const b = el('button', c, t); b.onclick = f; return b };
      const chips = (list, cur, f) => { const d = el('div', 'sc'), draw = () => [...d.children].forEach((b, i) => b.setAttribute('aria-pressed', list[i][0] === cur)); list.forEach(([v, t]) => { const b = el('button', '', t); b.onclick = () => { cur = v; draw(); f(v) }; d.append(b) }); draw(); return d };

      const setup = async () => {
        view('🎙 Саморегуляция');
        const go = btn('Начать запись', () => start(go, er), 'bt rec'), er = el('p', 'er'); er.setAttribute('role', 'alert');
        const chk = () => { go.disabled = !(S.tooth && S.attack) };
        add(el('p', 'sl', 'По какому зубу?'));
        if (teeth.length) add(chips(teeth.map(t => [t, t]), S.tooth, v => { S.tooth = v; inp.value = ''; chk() }));
        const inp = el('input'); inp.inputMode = 'numeric'; inp.maxLength = 2; inp.placeholder = teeth.length ? 'другой зуб' : 'номер зуба, например 36'; inp.setAttribute('aria-label', 'Номер зуба'); inp.style.marginBottom = '14px';
        inp.oninput = () => { S.tooth = /^[1-4][1-8]$/.test(inp.value) ? whole(inp.value) : ''; box.querySelectorAll('.sc:first-of-type button').forEach(b => b.setAttribute('aria-pressed', b.textContent === S.tooth)); chk() };
        add(inp, el('p', 'sl', 'Какая атака?'), chips([['по зубам', '🦷 По зубам'], ['не по зубам', '💬 Не по зубам']], S.attack, v => { S.attack = v; chk() }), er, go, btn('← Назад', back, 'ln')); chk();
        const d = await dLoad(); if (d && go.isConnected && !live) { const b = btn('Есть незаконченная запись: открыть', () => { Object.assign(S, d); check() }); go.before(b) } };

      const start = async (go, er) => {
        go.disabled = true; er.textContent = '';
        let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }) }
        catch (e) { go.disabled = false; er.textContent = e && e.name === 'NotAllowedError' ? 'Телефон не дал доступ к микрофону. Разреши его в настройках сайта.' : 'Здесь микрофон недоступен. Открой карточку в обычном браузере: Safari или Chrome.'; return }
        if (!box.isConnected) { st.getTracks().forEach(t => t.stop()); return }
        const mime = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/webm;codecs=opus'].find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
        if (!mime) { st.getTracks().forEach(t => t.stop()); go.disabled = false; er.textContent = 'Этот браузер не умеет записывать звук.'; return }
        await dDrop(); Object.assign(S, { chunks: [], text: '', dur: 0, mime: mime.split(';')[0], ts: Date.now() });
        const mr = new MediaRecorder(st, { mimeType: mime, audioBitsPerSecond: 32000 }), r = live = { mr, st };
        const meta = () => dSave({ tooth: S.tooth, attack: S.attack, text: S.text, dur: S.dur, mime: S.mime, ts: S.ts });
        mr.ondataavailable = e => { if (e.data.size) { S.chunks.push(e.data); dChunk(e.data); meta() } };
        const wake = async () => { try { if (navigator.wakeLock && document.visibilityState === 'visible') r.lock = await navigator.wakeLock.request('screen') } catch (e) {} };
        r.vis = wake; document.addEventListener('visibilitychange', wake); wake();
        view('🎙 Зуб ' + S.tooth + ', атака ' + S.attack);
        const tm = el('p', 'tm', '0:00'), sta = el('p', 'st', 'Готовлю подсказчика. Говори, запись уже идёт.'), tx = el('div', 'tx'), hn = el('div', 'hn', tip(''));
        const end = btn('■ Закончить', () => fin(), 'bt rec'); add(tm, sta, hn, tx, end);
        const t0 = performance.now(); let shown = '', done = [], tail = '';
        r.iv = setInterval(() => { S.dur = Math.round((performance.now() - t0) / 1000); tm.textContent = Math.floor(S.dur / 60) + ':' + String(S.dur % 60).padStart(2, '0') }, 500);
        const words = a => (a || []).map(w => typeof w === 'string' ? w : w.word || w.text || w.w || '').join(' ').replace(/\s+/g, ' ').trim();
        const draw = () => { S.text = done.filter(Boolean).join(' '); const all = (S.text + ' ' + tail).trim(); tx.textContent = S.text + ' '; tx.append(el('i', '', tail)); tx.scrollTop = tx.scrollHeight; const h = tip(all); if (h && h !== shown) hn.textContent = shown = h };
        let bye = null;
        const fin = async () => { if (r.fin || live !== r) return; r.fin = true; end.disabled = true; end.textContent = 'Дописываю текст…'; clearInterval(r.iv);
          await new Promise(k => { if (mr.state === 'inactive') return k(); mr.onstop = k; mr.stop() }); st.getTracks().forEach(t => t.stop());
          if (!r.dead) await new Promise(k => { bye = k; r.wk.postMessage({ stop: true }); setTimeout(k, 60000) });
          if (live !== r) return; if (tail) { done.push(tail); tail = ''; draw() } await meta(); quit(); if (box.isConnected) check() };
        st.getAudioTracks()[0].onended = fin; // звонок или другой звук забрал микрофон
        mr.start(5000);
        try { r.wk = new Worker('asr/worker.js'); r.wk.onmessage = e => { const m = e.data;
          if (m.ready) sta.textContent = 'Слушаю. Экран не погаснет.';
          if (m.error) { sta.textContent = 'Подсказчик не загрузился. Запись идёт, текст впишешь руками.'; r.dead = true; bye && bye() }
          for (const v of m.ev || []) { if (v.type === 'commit') { done.push(words(v.words)); tail = '' } else if (v.type === 'replace') { done = [...done.slice(0, -1), words(v.words)]; tail = '' } else if (v.type === 'partial') tail = (words(v.open) + ' ' + words(v.tail)).trim() }
          if (m.ev) draw(); if (m.done) bye && bye() };
          r.wk.onerror = () => { r.dead = true; sta.textContent = 'Подсказчик не загрузился. Запись идёт, текст впишешь руками.'; bye && bye() };
          r.ac = new (window.AudioContext || webkitAudioContext)(); await r.ac.audioWorklet.addModule(URL.createObjectURL(new Blob([WORKLET], { type: 'text/javascript' })));
          const nd = new AudioWorkletNode(r.ac, 'p'); nd.port.onmessage = e => { if (live !== r) return; if (r.quiet !== null) { r.quiet = (r.quiet || 0) + 1; if (e.data.some(v => Math.abs(v) > .003)) { if (r.quiet > 24) sta.textContent = 'Слышу. Говори дальше.'; r.quiet = null } else if (r.quiet === 24) sta.textContent = 'Не слышу звука. Проверь микрофон.' } r.wk.postMessage({ pcm: e.data }, [e.data.buffer]) }; r.ac.createMediaStreamSource(st).connect(nd); r.ac.state === 'suspended' && r.ac.resume();
        } catch (e) { r.dead = true; sta.textContent = 'Подсказчик здесь не работает. Запись идёт, текст впишешь руками.' }
      };

      const check = () => {
        view('Проверь, что я услышал');
        const ta = el('textarea'); ta.value = S.text; ta.setAttribute('aria-label', 'Текст саморегуляции');
        const list = el('div'), er = el('p', 'er'); er.setAttribute('role', 'alert'); let items = [];
        const row = i => { const d = el('div', 'rw' + (i.kind === 'состояние' ? ' s' : '')), t = el('input'); t.value = i.text; t.setAttribute('aria-label', KIND[i.kind]); t.oninput = () => { i.text = t.value }; const x = el('button', '', '×'); x.setAttribute('aria-label', 'Убрать строку'); x.onclick = () => { items = items.filter(k => k !== i); d.remove(); sync() }; d.append(el('span', '', KIND[i.kind]), t, x); return d };
        const parse = async () => { er.textContent = ''; S.text = ta.value; if (!S.text.trim()) { items = []; list.textContent = ''; er.textContent = 'Текста нет: впиши, что говорил.'; return sync() }
          try { items = (await api('/sr/parse', { text: S.text })).items; list.replaceChildren(...items.map(row)); if (!items.length) er.textContent = 'Не нашёл структуру. Нужно: «Когда я это слышу, рождается сказать …, потому что я …»' } catch (e) { er.textContent = e.message } sync() };
        const url = () => link(S.attack === 'по зубам' ? 't' : 'n');
        const send = dest => async () => { er.textContent = ''; [me, chat].forEach(b => b.disabled = true);
          try { const buf = await new Blob(S.chunks).arrayBuffer(); const { id } = await api('/sr/new', { tooth: S.tooth, attack: S.attack, dest, link: url(), dur: S.dur, mime: S.mime, items: items.map(i => ({ kind: i.kind, text: i.text })) });
            await api('/sr/audio?id=' + id, buf); await dDrop(); sent(dest) } catch (e) { er.textContent = e.message; sync() } };
        const me = btn('Прислать мне в бота', send('me'), 'bt on'), chat = btn('Отправить в чат ответом на атаку', send('chat'));
        const sync = () => { me.disabled = !items.length; chat.disabled = !items.length || !url() };
        add(ta, btn('Разобрать заново', parse), list, er, me, chat);
        if (!url()) add(el('p', 'vn', 'Чтобы отправить в чат, сначала вставь ссылку на атаку в окне 🌊.'));
        add(btn('Стереть запись', () => { if (confirm('Стереть запись? Вернуть её будет нельзя.')) dDrop().then(setup) }, 'ln')); sync(); parse() };

      const sent = dest => { view('🌊 Отправлено'); add(el('p', '', dest === 'me' ? 'Бот пришлёт запись тебе в личку в течение минуты. Ответь на неё «зачёт» или «незачёт», чтобы проверить.' : 'Бот положит запись ответом на атаку. Когда тренер ответит «зачёт» или «незачёт», бот напишет тебе.'), btn('☁️ Моё облако состояний', cloud, 'bt on'), btn('← Назад', back, 'ln')) };

      const cloud = async () => {
        view('☁️ Облако состояний'); const w = el('p', 'st', 'Загружаю…'); add(w, btn('← Назад', back, 'ln')); const last = box.lastChild;
        let d; try { d = await api('/sr') } catch (e) { w.textContent = e.message; return } if (!w.isConnected) return; w.remove();
        const by = {}; d.recs.forEach(r => { if (r.states.length) (by[whole(r.tooth)] = by[whole(r.tooth)] || []).push(r) }); const ts = Object.keys(by).sort((a, b) => by[b].at(-1).ts - by[a].at(-1).ts);
        if (!ts.length) { last.before(el('p', '', 'Пока пусто. Облако появится после первой саморегуляции: в нём будут слова после «потому что я…».')); return }
        const body = el('div'); last.before(chips(ts.map(t => [t, 'Зуб ' + t]), ts[0], t => draw(t)), body);
        const draw = t => { const rs = by[t], m = new Map(); rs.forEach(r => r.states.forEach((s, i) => { const o = m.get(s) || { n: 0, pos: 0 }; o.n++; o.pos += r.states.length > 1 ? i / (r.states.length - 1) : .5; m.set(s, o) }));
          const max = Math.max(...[...m.values()].map(o => o.n)), c = el('div', 'cl'), say = el('p', 'lg', 'Нажми на слово, чтобы узнать, сколько раз оно было.'); say.setAttribute('aria-live', 'polite');
          [...m].sort((a, b) => b[1].n - a[1].n).slice(0, 40).forEach(([s, o]) => { const a = o.pos / o.n, b = el('button', a < .34 ? 'c0' : a > .66 ? 'c2' : 'c1', s); b.style.fontSize = 15 + 17 * Math.sqrt(o.n / max) * (max > 1 ? 1 : .4) + 'px'; b.onclick = () => { const k = rs.filter(r => r.states.includes(s)), z = k.filter(r => r.attack === 'по зубам').length; say.textContent = `«${s}»: раз – ${o.n}, саморегуляций – ${k.length}, из них по зубам – ${z}` }; c.append(b) });
          const lg = el('p', 'lg'); [['c0', 'с чего начинаю'], ['c1', 'по пути'], ['c2', 'к чему прихожу']].forEach(([k, s], i) => { if (i) lg.append(' · '); lg.append(el('b', k, s)) });
          const ul = el('ul', 'dy'); rs.slice(-10).reverse().forEach(r => { const li = el('li'), dt = new Date(r.ts * 1000); li.append(el('small', '', `${String(dt.getDate()).padStart(2, '0')}.${String(dt.getMonth() + 1).padStart(2, '0')}, ${r.attack}${r.verdict ? ', ' + (r.verdict === 'зачёт' ? '✅ ' : '↩️ ') + r.verdict : ''}`)); r.states.forEach((s, i) => { if (i) li.append(' → '); li.append(el('b', i === 0 ? 'c0' : i === r.states.length - 1 ? 'c2' : 'c1', s)) }); ul.append(li) });
          body.replaceChildren(lg, c, say, el('p', 'sl', 'Куда я двигаюсь'), ul) }; draw(ts[0]) };

      return { setup, cloud } } };
})();
