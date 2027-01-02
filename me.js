/* Кто смотрит страницу. ME_READY → данные вошедшего ({nick, all, live, companions, attacks, talk, portret, duo, ef}) или null (гость).
   Полную карточку отдаёт только сервер (psybot, bot/site_api.py) и только её владельцу; на сайте лежат одни открытые данные.
   Вход — кнопка в Telegram-боте: ссылка live.psyteeth.ru/#in=<одноразовый код>. */
window.PSYBOT_LINK='https://t.me/dramakiller_bot?start=card';
window.ME_READY=(async()=>{
  const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const API=local?`http://${location.hostname}:8787`:location.hostname==='live.psyteeth.ru'?'https://api.psyteeth.ru':'';
  const m=/^#in=([\w-]{20,80})$/.exec(location.hash);
  if(m)history.replaceState(null,'',location.pathname+location.search); // код не должен остаться в адресе
  if(!API)return null;
  const go=(path,o={})=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);return fetch(API+path,{credentials:'include',cache:'no-store',signal:c.signal,...o}).finally(()=>clearTimeout(t))};
  window.psyOut=()=>go('/out',{method:'POST'}).catch(()=>{}).then(()=>{location.hash='';location.reload()});
  let bad='';
  if(m)try{const r=await go('/in',{method:'POST',body:JSON.stringify({code:m[1]})});if(!r.ok)bad='old'}catch(e){bad='net'}
  let me=null;try{const r=await go('/me');if(r.ok)me=await r.json()}catch(e){if(m)bad='net'}
  if(me&&m)window.ME_NEW=true;
  if(!me&&bad)window.ME_BAD=bad;
  return me})();
