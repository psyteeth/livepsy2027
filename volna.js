/* Саморегуляция: кнопка 🌊 в карточке участника (владелец 28.12). Окно с пояснением и две ссылки на атаки в Телеграме.
   Ссылки лежат только в браузере участника (localStorage): в репозиторий и в таблицы не попадают, другим не видны.
   Короткое нажатие открывает атаку, долгое (или правая кнопка мыши) — меняет ссылку. */
(() => {
  const STRUCT = 'https://t.me/c/1350852666/38046', KINDS = [['t', '🦷', 'По зубам'], ['n', '💬', 'Не по зубам']], HOLD = 550;
  const css = document.createElement('style');
  css.textContent = `
.vl{position:fixed;inset:0;z-index:2147483000;background:rgba(20,20,30,.45);display:flex;padding:12px;overflow-y:auto}
.vl .vc{box-sizing:border-box;position:relative;margin:auto;width:100%;max-width:400px;border:2px solid #2a2a35;border-radius:20px;background:#fafaf6;color:#2a2a35;padding:18px 16px 14px;font:15px/1.45 Inter,system-ui,sans-serif;text-align:left}
.vl p{margin:0 0 12px}.vl .vh{font-size:18px;font-weight:700;line-height:1.3;padding-right:38px}
.vl .vx{position:absolute;top:6px;right:6px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:26px;line-height:1;cursor:pointer}
.vl .vb{border-radius:14px;padding:11px 13px;margin-bottom:10px}.vl .vr{background:#fde3de;font-size:14px}.vl .vg{background:#dff4ec}
.vl .vs{border:2px dashed #2a2a35;border-radius:14px;padding:11px 13px;margin:0;background:#fff;text-align:center}.vl .vs span{display:block}
.vl .vm{display:flex;align-items:center;justify-content:center;width:max-content;max-width:100%;min-height:44px;margin:2px auto 6px;color:inherit;font-size:14px;text-decoration:underline dotted;text-underline-offset:3px}
.vl .v2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.vl .va{min-width:0;min-height:44px;padding:4px 6px;border:2px solid #2a2a35;border-radius:22px;background:#2a2a35;color:#fff;font:600 14px/1.2 Inter,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.vl .va.no{background:#fff;color:#2a2a35;border-style:dashed}
.vl .vn{margin:8px 0 0;text-align:center;font-size:12.5px;color:#5f5f6d}.vl .vn:empty{display:none}
.vl .vf{margin-top:12px}.vl .vf label{display:block;font-weight:600;font-size:14px;margin-bottom:5px}.vl .vf>div{display:flex;gap:8px}
.vl .vf input{flex:1;min-width:0;box-sizing:border-box;height:44px;border:2px solid #2a2a35;border-radius:14px;background:#fff;color:#2a2a35;padding:0 12px;font:16px Inter,system-ui,sans-serif}
.vl .vf button{min-height:44px;border:2px solid #2a2a35;border-radius:14px;background:#2a2a35;color:#fff;font:600 14px Inter,system-ui,sans-serif;padding:0 12px;cursor:pointer}
.vl .vf .vd{display:block;margin:2px auto 0;border:0;background:none;color:#5f5f6d;font-weight:400;text-decoration:underline}
.vl .ve{color:#b3261e;font-size:13px;margin:5px 0 0}.vl .ve:empty{display:none}
.vl :focus-visible{outline:3px solid #6ea8dc;outline-offset:2px}`;
  document.head.append(css);

  const key = n => 'psyVolna:' + n;
  const load = n => { try { const v = JSON.parse(localStorage.getItem(key(n))); return v && typeof v === 'object' ? v : {} } catch (e) { return {} } };
  const save = (n, v) => { try { localStorage.setItem(key(n), JSON.stringify(v)); return true } catch (e) { return false } };
  /* только пост в Телеграме; что угодно другое — пустая строка */
  const clean = s => { try { const t = String(s).trim(), u = new URL(/^https?:\/\//i.test(t) ? t : 'https://' + t);
    return /^(www\.)?(t|telegram)\.me$/i.test(u.hostname) && !u.username && u.pathname.length > 2 ? 'https://t.me' + u.pathname + u.search : '' } catch (e) { return '' } };

  let ov = null, back = null;
  const esc = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close() } }; // раньше страницы: иначе Esc закроет и карточку
  const close = () => { if (!ov) return; if (window.samoreg && samoreg.busy()) { if (!confirm('Идёт запись. Остановить? Записанное останется на телефоне.')) return; samoreg.quit() } ov.remove(); ov = null; removeEventListener('keydown', esc, true); if (back && back.isConnected) back.focus({ preventScroll: true }) };

  window.volnaOpen = p => {
    if (!p || !p.name) return;
    close(); back = document.activeElement;
    const L = load(p.name), must = p.g === 'm' ? 'не должен был' : 'не должна была';
    ov = document.createElement('div'); ov.className = 'vl';
    ov.innerHTML = `<div class="vc" role="dialog" aria-modal="true" aria-labelledby="vlh"><button class="vx" type="button" aria-label="Закрыть">×</button>
<p class="vh" id="vlh">🌊 Триггерит? Не гони волну* – посаморегулируйся, разгрузи лимбическую реактивность.</p>
<div class="vb vr">* <b>Гнать волну (руминация)</b> – это крутить в голове, кто прав, защищать свои чувства («имею право злиться») или ругать себя («${must} срываться»). Это не разгружает лимбическое напряжение и способствует разрушению твоей улыбки.</div>
<div class="vb vg"><b>Саморегуляция</b> – это крутить вслух то, что хочется сказать, озвучивать свои чувства и состояния, которые ситуация поднимает. Это разгружает лимбические реакции и возвращает улыбку.</div>
<p class="vs"><span>Когда я это слышу,</span><span>у меня внутри рождается сказать …,</span><span>потому что я … / потому что мне …</span></p>
<a class="vm" target="_blank" rel="noopener noreferrer" href="${STRUCT}">Подробнее про структуру ↗</a>
<div class="v2" role="group" aria-label="Атаки"></div><p class="vn"></p><div class="vfb"></div></div>`;
    const q = s => ov.querySelector(s), two = q('.v2'), box = q('.vfb');
    const hint = () => { q('.vn').textContent = KINDS.some(k => clean(L[k[0]])) ? 'Подержи кнопку, чтобы поменять ссылку' : 'Нажми и вставь ссылку на атаку в Телеграме' };
    const draws = KINDS.map(([k, ic, t]) => {
      const b = document.createElement('button'); b.type = 'button'; two.append(b);
      const draw = () => { const has = !!clean(L[k]); b.className = 'va' + (has ? '' : ' no'); b.textContent = has ? `${ic} ${t} ↗` : `+ ${t}`; b.setAttribute('aria-label', has ? `Открыть атаку ${t.toLowerCase()}` : `Вставить ссылку на атаку ${t.toLowerCase()}`) };
      const edit = () => {
        const has = !!clean(L[k]);
        box.innerHTML = `<form class="vf" novalidate><label for="vli"></label><div><input id="vli" type="url" inputmode="url" autocomplete="off" placeholder="https://t.me/…"><button type="submit">Сохранить</button></div><p class="ve" role="alert"></p>${has ? '<button class="vd" type="button">убрать ссылку</button>' : ''}</form>`;
        const f = box.firstChild, i = f.querySelector('input'), er = f.querySelector('.ve');
        f.querySelector('label').textContent = `${has ? 'Изменить ссылку' : 'Вставить ссылку'}: атака ${t.toLowerCase()}`;
        i.value = clean(L[k]); i.focus(); i.select(); f.scrollIntoView({ block: 'nearest' });
        const put = v => { const old = L[k]; if (v) L[k] = v; else delete L[k];
          if (!save(p.name, L)) { if (old) L[k] = old; else delete L[k]; er.textContent = 'Браузер не дал сохранить ссылку. Открой страницу не в режиме инкогнито.'; return }
          box.innerHTML = ''; draws.forEach(d => d()); hint(); b.focus({ preventScroll: true }) };
        f.onsubmit = e => { e.preventDefault(); const v = clean(i.value); if (v) put(v); else er.textContent = 'Нужна ссылка на пост в Телеграме: https://t.me/…' };
        if (has) f.querySelector('.vd').onclick = () => put('');
      };
      let tm = 0, held = false, x = 0, y = 0;
      const stop = () => { clearTimeout(tm); tm = 0 }, hold = () => { stop(); if (held) return; held = true; edit() };
      b.onpointerdown = e => { held = false; stop(); if (e.button) return; x = e.clientX; y = e.clientY; if (clean(L[k])) tm = setTimeout(hold, HOLD) };
      b.onpointermove = e => { if (tm && Math.hypot(e.clientX - x, e.clientY - y) > 12) stop() };
      b.onpointerup = b.onpointercancel = b.onpointerleave = stop;
      b.oncontextmenu = e => { e.preventDefault(); hold() };
      b.onclick = e => { stop(); if (held && e.detail) { held = false; return } held = false; const u = clean(L[k]); if (u) window.open(u, '_blank', 'noopener'); else edit() };
      draw(); return draw;
    });
    hint();
    if (window.samoreg && samoreg.ok(p)) { // запись и облако: пока только у пробных участников (владелец 31.12)
      const r = document.createElement('div'); r.className = 'v2'; r.style.marginBottom = '10px';
      [['🎙 Записать', 'setup'], ['☁️ Облако', 'cloud']].forEach(([t, f]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'va'; b.textContent = t; b.onclick = () => samoreg.open(ov.firstChild, p, k => clean(L[k]), () => volnaOpen(p)).then(s => s[f]()); r.append(b) });
      two.before(r);
    }
    q('.vx').onclick = close; ov.onclick = e => { if (e.target === ov) close() };
    addEventListener('keydown', esc, true); document.body.append(ov); q('.vx').focus({ preventScroll: true });
  };
})();
