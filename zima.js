/* Зима на главной: ночь, снег, ёлка, фонари, снежки в толпе и снежки в конце стычек с альфа-жертвами. Данных не трогает.
   Ночь видна только на общей площадке: карточки, путь и сцены героя остаются на обычном блокноте. Выключается точкой в шапке.
   Убрать совсем (ночь и снежки): удалить строку с zima.js из index.html, остальное работает и без неё. */
(()=>{
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,R=Math.random,T=Math.PI*2,NS='http://www.w3.org/2000/svg';
const OFF=':not(.focus):not(.uwon):not(.newb):not(.portr):not(.hasway):not(.emb)',N='body.zima'+OFF;
const css=document.createElement('style');css.textContent=`
${N}{--cs:dark;--bg:#141c42;--ink:#f1f2ff;--mute:#b4bbe3;--fig:#dbe2ff;--tink:#1b2350;--tnum:#c9d1f7;--tooth:#fffdf4;--accs:#ffd9cf;background:linear-gradient(#090e24,#141c46 45%,#2a3270) fixed}
#zsnow,.zdec{display:none}${N} #zsnow{display:block;position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}
${N} .arena{background:radial-gradient(ellipse 50% 42% at 50% 57%,rgba(214,225,255,.34),rgba(200,214,255,.2) 50%,transparent)}
${N} .zdec{display:block;position:absolute;pointer-events:none;overflow:visible;transition:opacity .8s}${N} .scene-on .zdec{opacity:.45}
${N} .p.old{--fig:#8d9ad6}
.zball{position:absolute;left:0;top:0;border-radius:50%;background:#fff;box-shadow:0 0 0 1px #8ea5dd,0 1px 3px rgba(20,30,80,.35);pointer-events:none;z-index:320}
.zbit{position:absolute;left:0;top:0;border-radius:50%;background:#fff;box-shadow:0 0 0 .7px #9fb4e6;pointer-events:none;z-index:320}
.zface{transition:transform 1.3s ease-in,opacity 1.3s ease-in}.zface.off{transform:translateY(13px);opacity:0}
@media(prefers-reduced-motion:no-preference){.zglow{animation:zg 3.4s ease-in-out infinite}.zb{animation:zb 1.8s ease-in-out infinite}@keyframes zg{50%{opacity:.75}}@keyframes zb{50%{opacity:.25}}}`;
document.head.append(css);

const DEF='<defs><radialGradient id="zgl"><stop offset="0" stop-color="#ffd873" stop-opacity=".8"/><stop offset=".3" stop-color="#ffc648" stop-opacity=".3"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient></defs>';
// у всех картинок 0,0 — место на снегу
const TREE=(()=>{const C=['#ffd23f','#ff5d5d','#5cc8ff','#ff8ad0','#7be495'];let h='<circle class="zglow" cy="-52" r="82" fill="url(#zgl)" opacity=".5"/><ellipse cy="1" rx="46" ry="6" fill="#dfe8ff" opacity=".9"/><path d="M-4 0V-16H4V0Z" fill="#6b4a35"/>',b='';
  [[-14,37,26],[-34,30,24],[-52,23,22],[-68,16,20]].forEach(([d,w,t],i)=>{h+=`<path d="M${-w} ${d}Q${-w*.45} ${d-t*.45} 0 ${d-t-6}Q${w*.45} ${d-t*.45} ${w} ${d}Q${w*.5} ${d+5} 0 ${d+2}Q${-w*.5} ${d+5} ${-w} ${d}Z" fill="${['#1b5a4c','#1f6655','#23735f','#287f69'][i]}"/><path d="M${-w} ${d}Q${-w*.7} ${d-5} ${-w*.5} ${d-t*.36}Q${-w*.55} ${d-1} ${-w} ${d}ZM${w} ${d}Q${w*.7} ${d-5} ${w*.5} ${d-t*.36}Q${w*.55} ${d-1} ${w} ${d}Z" fill="#f4f8ff"/><path d="M${-w*.62} ${d-t*.3}Q0 ${d+3} ${w*.62} ${d-t*.3}" fill="none" stroke="#f0d487" stroke-width=".7"/>`;
    for(let j=0,n=6-i;j<n;j++){const u=j/(n-1),X=-w*.6+w*1.2*u,Y=d-t*.3+4*u*(1-u)*t*.28;b+=`<g class="zb" style="animation-delay:-${((i*3+j)*.37)%1.8}s"><circle cx="${X}" cy="${Y}" r="4" fill="${C[(i+j)%5]}" opacity=".3"/><circle cx="${X}" cy="${Y}" r="1.9" fill="${C[(i+j)%5]}"/></g>`}});
  return h+b+'<path transform="translate(0 -96)" d="M0 -9L2.6 -3L9 -2.4L4.2 2L5.6 8.4L0 5L-5.6 8.4L-4.2 2L-9 -2.4L-2.6 -3Z" fill="#ffd84a" stroke="#fff3c4" stroke-width=".6"/><g stroke="#fffdf4"><path d="M-30 1v-10h12v10zM-24 1v-10" fill="#e0568f"/><path d="M14 1v-8h15v8zM21.5 1v-8" fill="#3f74d8"/><path d="M31 1v-12h9v12zM35.5 1v-12" fill="#d9a400"/></g>'})();
const LAMP='<circle class="zglow" cy="-58" r="62" fill="url(#zgl)"/><ellipse cy="2" rx="44" ry="8" fill="#ffd86b" opacity=".22"/><path d="M0 0V-48M-7 0H7M-6 -47H6" stroke="#94a0d8" stroke-width="3.4" stroke-linecap="round"/><path d="M-7 -65L-5 -48H5L7 -65Z" fill="#ffe28a" stroke="#94a0d8" stroke-width="2"/><path d="M-10 -65Q0 -77 10 -65Z" fill="#fff"/>';
const FIR='<path d="M0 0v-9" stroke="#6b4a35" stroke-width="4"/><path d="M-15 -6L0 -28L15 -6ZM-12 -20L0 -40L12 -20ZM-9 -33L0 -52L9 -33Z" fill="#1d5a4c"/><path d="M-5 -21L0 -28L5 -21Q2 -18 0 -21Q-2 -18 -5 -21ZM-5 -32L0 -40L5 -32Q2 -29 0 -32Q-2 -29 -5 -32ZM-5 -44L0 -52L5 -44Q2 -41 0 -44Q-2 -41 -5 -44Z" fill="#f4f8ff"/>';

let H=null,A=null; // H — что даёт страница: {arena, free(): свободные человечки, calm(): можно ли играть в снежки}
const on=()=>document.body.matches(N);
const decor=()=>{A.querySelectorAll('.zdec').forEach(e=>e.remove());const W=A.clientWidth,h=A.clientHeight;if(!W||!h)return;const mini=W<600;
  const put=(svg,x,y,s)=>{const e=document.createElementNS(NS,'svg');e.setAttribute('class','zdec');e.setAttribute('aria-hidden','true');e.setAttribute('width',1);e.setAttribute('height',1);
    e.style.cssText=`left:${x*W}px;top:${104+y*(h-118)}px;z-index:${Math.round(y*100)}`;e.innerHTML=DEF+`<g transform="scale(${s})">${svg}</g>`;A.prepend(e)};
  put(TREE,.5,.2,Math.min(mini?1.45:2,(90+.2*(h-118))/104));
  (mini?[.14,.86]:[.08,.28,.72,.92]).forEach(x=>put(LAMP,x,.1,mini?.8:1.15));
  (mini?[[.27,.03,.7],[.74,.05,.8]]:[[.15,.05,1],[.19,.12,1.3],[.385,.06,1],[.63,.05,1.1],[.82,.11,1.35],[.87,.04,.9]]).forEach(([x,y,s])=>put(FIR,x,y,s))};

/* снег позади всего */
const cv=document.createElement('canvas');cv.id='zsnow';cv.setAttribute('aria-hidden','true');const cx=cv.getContext('2d');let fl=[],pt=0;
const size=()=>{const d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0);
  fl=Array.from({length:Math.min(200,innerWidth*innerHeight/6500|0)},()=>({x:R()*innerWidth,y:R()*innerHeight,r:.8+R()*2.2,v:14+R()*32,p:R()*T}));if(RM)snow(0,0)};
const snow=(dt,t)=>{cx.clearRect(0,0,innerWidth,innerHeight);cx.fillStyle='#fff';fl.forEach(f=>{f.y+=f.v*dt;f.x+=Math.sin(t/1400+f.p)*12*dt;if(f.y>innerHeight+4){f.y=-4;f.x=R()*innerWidth}cx.globalAlpha=.35+f.r*.2;cx.beginPath();cx.arc(f.x,f.y,f.r,0,T);cx.fill()})};
const loop=t=>{const dt=Math.min(.05,(t-pt)/1000);pt=t;if(on()&&!document.hidden)snow(dt,t);requestAnimationFrame(loop)};

/* снежок из руки a в лицо b (a, b — человечки страницы) */
const head=o=>{const r=o.el.querySelector('.hd').getBoundingClientRect(),q=A.getBoundingClientRect();return{x:r.left+r.width/2-q.left,y:r.top+r.height/2-q.top,r:r.width/2}};
const fly=(cls,d,frames,o,end)=>{const e=document.createElement('div');e.className=cls;e.style.width=e.style.height=d+'px';A.append(e);const a=e.animate(frames,{fill:'forwards',...o});let k=0;const f=()=>{if(k++)return;e.remove();end&&end()};a.onfinish=f;a.oncancel=f};
const splat=(b,big)=>{const q=head(b),n=big?26:13,sv=b.el.querySelector('svg');
  if(!RM)for(let i=0;i<n;i++){const a=R()*T,v=(big?1.9:1)*(18+R()*34),d=3+R()*(big?6:4),X=q.x-d/2,Y=q.y-d/2,x=Math.cos(a)*v,y=Math.sin(a)*v;
    fly('zbit',d,[{transform:`translate(${X}px,${Y}px)`},{transform:`translate(${X+x*.8}px,${Y+y*.8}px)`,offset:.45},{transform:`translate(${X+x}px,${Y+y+34}px)`,opacity:0}],{duration:520+R()*360,easing:'ease-out'})}
  const old=sv.querySelector('.zface');if(old)old.remove();
  const g=document.createElementNS(NS,'g');g.setAttribute('class','zface');g.innerHTML='<path d="M9 9Q10 3 16 5Q20 0 25 5Q32 4 31 11Q35 16 29 19Q28 25 22 22Q16 27 13 21Q6 20 9 9Z" fill="#fff" stroke="#9fb4e6" stroke-width="1"/><path d="M14 11q2 -3 5 -1M21 17q3 1 5 -2" fill="none" stroke="#c9d6f6" stroke-width="1.4" stroke-linecap="round"/>';
  sv.append(g);setTimeout(()=>g.classList.add('off'),big?700:380);setTimeout(()=>g.remove(),big?2100:1750)};
const ball=(a,b,o={})=>{if(!a.el.isConnected||!b.el.isConnected)return;const hit=()=>{if(!b.el.isConnected)return;splat(b,o.big);o.hit&&o.hit()};if(RM)return hit();
  const p=head(a),q=head(b),s=Math.sign(q.x-p.x)||1,d=Math.max(9,p.r*(o.big?1.5:.95)),x0=p.x+s*p.r*1.3-d/2,y0=p.y+p.r*1.3-d/2,x1=q.x-d/2,y1=q.y-d/2,L=Math.hypot(x1-x0,y1-y0),h=18+L*.16;
  a.el.querySelector('svg').animate([{rotate:'0deg'},{rotate:-s*13+'deg',offset:.35},{rotate:s*15+'deg',offset:.6},{rotate:'0deg'}],{duration:480,easing:'ease-out'});
  setTimeout(()=>{if(a.el.isConnected&&b.el.isConnected)fly('zball',d,Array.from({length:13},(_,i)=>{const k=i/12;return{transform:`translate(${(x0+(x1-x0)*k).toFixed(1)}px,${(y0+(y1-y0)*k-4*h*k*(1-k)).toFixed(1)}px)`}}),{duration:260+L*.7},hit)},200)};
/* залп в конце стычки: по снежку каждому, последний — самый большой. Возвращает, сколько это длится */
const volley=(at,t,p,foes,hit)=>{const n=Math.max(3,foes.length+1),st=900;
  for(let i=0;i<n;i++)at(t+i*st,()=>{const big=i===n-1;(big?foes:[foes[i%foes.length]]).forEach((f,k)=>ball(p,f,{big,hit:()=>{if(!k)hit(i,big)}}))});return n*st+1700};

/* в толпе: двое рядом перекидываются снежками */
const play=()=>{setTimeout(play,4200+R()*4200);if(RM||document.hidden||!on()||!H.calm())return;const F=H.free(),L=[];
  F.forEach((a,i)=>F.slice(i+1).forEach(b=>{const p=head(a),q=head(b),d=Math.hypot(p.x-q.x,p.y-q.y);if(d>60&&d<380)L.push([a,b])}));if(!L.length)return;
  let [a,b]=L[R()*L.length|0];if(R()<.5)[a,b]=[b,a];const ok=()=>on()&&H.calm()&&[a,b].every(o=>H.free().includes(o));
  ball(a,b,{hit:()=>setTimeout(()=>ok()&&ball(b,a,{hit:()=>R()<.5&&setTimeout(()=>ok()&&ball(a,b),500)}),650)})};

const start=h=>{H=h;A=h.arena;document.body.append(cv);size();decor();addEventListener('resize',size);new ResizeObserver(decor).observe(A);if(!RM)requestAnimationFrame(loop);setTimeout(play,3000)};
window.ZIMA={start,volley,ball,night:v=>document.body.classList.toggle('zima',v)};
})();
