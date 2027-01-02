/* Драма Киллер: кружок 😎 в шапке пути → попап «что это» и ссылка в Telegram (владелец 28.12).
   Шаги A–E — те же, по которым ведёт сам бот (ABCDE Альберта Эллиса). */
(() => {
  const URL_BOT = 'https://t.me/dramakiller_bot?start=live';
  const STEPS = [
    ['A', 'Событие', 'Он не ответил на сообщение'],
    ['B', 'Глюк', '«Он должен был ответить сразу»'],
    ['C', 'Чувство', 'Обида, сжалась челюсть'],
    ['D', 'Спор с глюком', '«А точно должен? Кто это сказал?»'],
    ['E', 'Разглючило', '«Хочу, чтобы отвечал. Но я в порядке и так»'],
  ];
  const css = `.dk{width:min(420px,calc(100vw - 24px));max-height:calc(100dvh - 24px);margin:auto;padding:20px;overflow:auto;box-sizing:border-box;border:2px solid var(--ink);border-radius:20px;background:var(--bg);color:var(--ink);font:400 15px/1.45 Inter,system-ui,sans-serif}
.dk::backdrop{background:rgba(30,28,40,.45)}
.dk header{display:flex!important;align-items:center;gap:14px;margin:0 0 14px;padding:0 44px 0 0}
.dk header img{flex:none;width:72px;height:72px;border-radius:50%}
.dk h2{margin:0;font:400 28px/1.1 Neucha,Inter,sans-serif;color:var(--ink)}
.dk header p{margin:4px 0 0;color:var(--mute);font-size:14px}
.dk p{margin:0 0 12px}
.dk ol{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:10px}
.dk li{display:grid;grid-template-columns:32px 1fr;gap:0 12px;align-items:start}
.dk li i{grid-row:span 2;width:32px;height:32px;box-sizing:border-box;border:2px solid var(--ink);border-radius:50%;display:grid;place-items:center;font:700 15px/1 Inter,system-ui,sans-serif}
.dk li:last-child i{background:#9FE1CB;color:#2a2a35}
.dk li b{font-weight:700;line-height:1.3}.dk li span{color:var(--mute);line-height:1.35}
.dk .go{display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 18px;border-radius:999px;background:#c8322b;color:#fff;font:700 16px Inter,system-ui,sans-serif;text-decoration:none}
.dk .go:hover{background:#ad2720}
.dk small{display:block;margin-top:8px;text-align:center;color:var(--mute);font-size:13px}
.dk .x{position:absolute;right:12px;top:12px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:none;color:var(--ink);font:400 26px/1 Inter,system-ui,sans-serif;cursor:pointer}
.dk .x:hover{background:rgba(120,110,160,.15)}
.dk :focus-visible{outline:3px solid #8b7fd0;outline-offset:2px}`;
  let d;
  const build = () => {
    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    d = document.createElement('dialog'); d.className = 'dk'; d.setAttribute('aria-labelledby', 'dkh');
    d.innerHTML = `<button class="x" type="button" aria-label="Закрыть">×</button>
<header><img src="dramakiller.webp" alt="" width="72" height="72"><div><h2 id="dkh">Драма Киллер</h2><p>бот, который убивает любую драму</p></div></header>
<p>Тебя кто-то триггерит? Муж, мама, начальник, соседка. Напиши боту, что случилось. Он проведёт тебя по пяти шагам Альберта Эллиса, и ты немного разглючишься.</p>
<ol>${STEPS.map(([l, t, e]) => `<li><i aria-hidden="true">${l}</i><b>${t}</b><span>${e}</span></li>`).join('')}</ol>
<a class="go" href="${URL_BOT}" target="_blank" rel="noopener">Убить драму</a><small>Откроется Telegram: @dramakiller_bot</small>`;
    d.querySelector('.x').onclick = () => d.close();
    d.addEventListener('click', e => { if (e.target !== d) return; const r = d.getBoundingClientRect(); // мимо окна — закрыть
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); });
    document.body.append(d);
  };
  window.dramaOpen = () => { if (!d) build(); if (!d.open) { d.showModal(); d.scrollTop = 0; } };
})();
