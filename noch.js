/* Новогодняя ночь на дорожной карте: тёмный фон, снег, фонари, большая ёлка, снежки и петарды. Данные и расстановку не трогает, только рисует поверх готовой карты.
   karta.html вызывает NOCH.scene() после каждой перерисовки. Выключить всё: убрать строку с noch.js из karta.html */
(()=>{
const NS='http://www.w3.org/2000/svg',RM=matchMedia('(prefers-reduced-motion:reduce)').matches,T=Math.PI*2;
let sd=1;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,R=Math.random,pick=a=>a[R()*a.length|0];
const css=document.createElement('style');css.textContent=`
html.noch{background:#141c46 linear-gradient(#090e24,#141c46 55%,#232a60) fixed;--bg:#141c42;--ink:#f1f2ff;--mute:#b4bbe3;--line:transparent;--ok:#35c98f}
.noch body{background:none}.noch #dn{background:none}.noch.nst #dn{background:#0b112b;box-shadow:0 6px 10px -4px #0b112b}
.noch #map .st{fill:#ffe9a8;stroke:#1b2350}.noch #map .sg .st{fill:#ffd45e}.noch #map .cn{fill:#1b2350}.noch #map .op path{stroke:#1b2350}
.noch #map .sd,.noch #map .tx{fill:var(--ink)}.noch #map .sg .tx,.noch #map .tx.pt{fill:#17171f}.noch #map .pq{fill:#fffdf4;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
.noch #map .wy{stroke:#e9efff;filter:drop-shadow(0 0 6px rgba(170,195,255,.4))}.noch #map .wy+.rd{stroke:#4a5688}.noch #map .old{opacity:.7}
.noch #map .ha circle{fill:#8b5cf6;fill-opacity:.5;stroke:#b79bff}.noch #map .ha.y circle{fill:var(--tz,#35c98f);fill-opacity:.5}
.noch #map .isl [fill="#cfe8f3"]{fill:none}.noch #map .isl [stroke="#a9d3e6"]{stroke:#2c3a78}.noch #map .isl [fill="#fdf3bd"]{fill:#262c5e}.noch #map .isl [fill="#ffe3ec"]{fill:#33275f}.noch #map .isl [fill="#dcf4e8"]{fill:#1d3a62}.noch #map .isl [fill="#e1ebff"]{fill:#1e3272}.noch #map [style*="#14714c"]{fill:var(--ok)!important}.noch #map .zn{fill:#ffe39a}
.noch .he,.noch .ice{filter:none}.noch input{background:#fffdf4;color:#17171f}
.noch #dl,.noch #pn{border-color:#55619a}
#nsnow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}
.nl{pointer-events:none}@media(prefers-reduced-motion:no-preference){.nglow{animation:ng 3.4s ease-in-out infinite}.nb{animation:nb 1.8s ease-in-out infinite}@keyframes ng{50%{opacity:.78}}@keyframes nb{50%{opacity:.25}}}`;
document.head.append(css);
// тема только на змейке (просил владелец 01.01.2027): на остальных видах карта обычная. karta.html зовёт NOCH.on(вид===4) перед каждой перерисовкой
let act=false;const on=v=>{act=v;cv.hidden=!v;document.documentElement.classList.toggle('noch',v)};

/* снег идёт за картой: имена и темы он не закрывает */
const cv=document.createElement('canvas');cv.id='nsnow';const cx=cv.getContext('2d');let fl=[];
const size=()=>{const d=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0);fl=Array.from({length:Math.min(230,innerWidth*innerHeight/6500|0)},()=>({x:R()*innerWidth,y:R()*innerHeight,r:.8+R()*2.4,v:14+R()*34,p:R()*T}))};
const snow=(dt,t)=>{cx.clearRect(0,0,innerWidth,innerHeight);cx.fillStyle='#fff';fl.forEach(f=>{f.y+=f.v*dt;f.x+=Math.sin(t/1400+f.p)*12*dt;if(f.y>innerHeight+4){f.y=-4;f.x=R()*innerWidth}cx.globalAlpha=.35+f.r*.2;cx.beginPath();cx.arc(f.x,f.y,f.r,0,T);cx.fill()})};

/* декорации */
const lamp=(x,y,h,k)=>[`<g class="nglow" style="animation-delay:-${(k*.7)%3.4}s"><circle cx="${x}" cy="${y-h+4}" r="${h*1.7}" fill="url(#ngl)"/><ellipse cx="${x}" cy="${y+3}" rx="${h*.9}" ry="${h*.18}" fill="#ffd86b" opacity=".25"/></g>`,
  `<g transform="translate(${x} ${y}) scale(${h/62})"><path d="M0 0V-48M-7 0H7M-6 -47H6" stroke="#94a0d8" stroke-width="3.4" stroke-linecap="round"/><path d="M-7 -65L-5 -48H5L7 -65Z" fill="#ffe28a" stroke="#94a0d8" stroke-width="2"/><path d="M-10 -65Q0 -77 10 -65Z" fill="#fff"/></g>`];
const tree=(x,y,s)=>{ // 0,0 — основание, высота 100
  const C=['#ffd23f','#ff5d5d','#5cc8ff','#ff8ad0','#7be495'],tier=[[-14,37,26],[-34,30,24],[-52,23,22],[-68,16,20]];let h='<ellipse cy="1" rx="46" ry="6" fill="#dfe8ff" opacity=".9"/><path d="M-4 0V-16H4V0Z" fill="#6b4a35"/>',b='';
  tier.forEach(([d,w,t],i)=>{h+=`<path d="M${-w} ${d}Q${-w*.45} ${d-t*.45} 0 ${d-t-6}Q${w*.45} ${d-t*.45} ${w} ${d}Q${w*.75} ${d+4} ${w*.5} ${d+1}T0 ${d+2}T${-w*.5} ${d+1}T${-w} ${d}Z" fill="${['#1b5a4c','#1f6655','#23735f','#287f69'][i]}"/><path d="M${-w} ${d}Q${-w*.72} ${d-5} ${-w*.5} ${d-t*.36}Q${-w*.62} ${d-2} ${-w*.42} ${d-1}Q${-w*.8} ${d+4} ${-w} ${d}ZM${w} ${d}Q${w*.72} ${d-5} ${w*.5} ${d-t*.36}Q${w*.62} ${d-2} ${w*.42} ${d-1}Q${w*.8} ${d+4} ${w} ${d}Z" fill="#f6f9ff"/>`;
    h+=`<path d="M${-w*.62} ${d-t*.3}Q0 ${d+3} ${w*.62} ${d-t*.3}" fill="none" stroke="#f0d487" stroke-width=".7"/>`;const n=6-i;for(let j=0;j<n;j++){const u=n<2?.5:j/(n-1),X=-w*.6+w*1.2*u,Y=d-t*.3+4*u*(1-u)*t*.28;b+=`<g class="nb" style="animation-delay:-${((i*3+j)*.37)%1.8}s"><circle cx="${X}" cy="${Y}" r="4" fill="${C[(i+j)%5]}" opacity=".3"/><circle cx="${X}" cy="${Y}" r="1.9" fill="${C[(i+j)%5]}"/></g>`}});
  h+=b+'<g transform="translate(0 -96)"><circle class="nglow" r="17" fill="url(#ngl)"/><path d="M0 -9L2.6 -3L9 -2.4L4.2 2L5.6 8.4L0 5L-5.6 8.4L-4.2 2L-9 -2.4L-2.6 -3Z" fill="#ffd84a" stroke="#fff3c4" stroke-width=".6"/></g>';
  h+='<g stroke="#fffdf4" stroke-width="1"><path d="M-30 1v-10h12v10z" fill="#e0568f"/><path d="M-24 1v-10"/><path d="M14 1v-8h15v8z" fill="#3f74d8"/><path d="M21.500 1v-8"/><path d="M31 1v-12h9v12z" fill="#d9a400"/><path d="M35.500 1v-12"/></g>';
  return`<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`};
const fir=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-9" stroke="#6b4a35" stroke-width="4"/><path d="M-15 -6L0 -28L15 -6ZM-12 -20L0 -40L12 -20ZM-9 -33L0 -52L9 -33Z" fill="#1d5a4c"/><path d="M-5 -21L0 -28L5 -21Q2 -18 0 -21Q-2 -18 -5 -21ZM-5 -32L0 -40L5 -32Q2 -29 0 -32Q-2 -29 -5 -32ZM-5 -44L0 -52L5 -44Q2 -41 0 -44Q-2 -41 -5 -44Z" fill="#f4f8ff"/></g>`;
const cap=b=>{const {x,y,width:w}=b;return`<path d="M${x-1.5} ${y+2.500}q${w*.05} -7 ${w*.2} -5.500q${w*.13} -4 ${w*.3} -1q${w*.18} -4 ${w*.32} 0q${w*.15} -1.500 ${w*.18+3} 6.500q${-w*.12} 3 ${-w*.25} -1q${-w*.1} 4 ${-w*.22} 1q${-w*.16} 3 ${-w*.28} 0q${-w*.14} 2 ${-w*.25} 0z" fill="#fff"/>`};

let svg=null,top=null,U=1;
let kept=null; // где сегодня стоят ёлки и фонари: на прошлых днях ползунка они на тех же местах
const scene=past=>{svg=document.querySelector('#map svg');if(!svg||!act)return;const vb=svg.viewBox.baseVal,W=vb.width,H=vb.height,mini=innerWidth<900,M=svg.getScreenCTM().inverse();U=mini?.62:1;sd=77;
  const box=e=>{const r=e.getBoundingClientRect(),a=new DOMPoint(r.left,r.top).matrixTransform(M),b=new DOMPoint(r.right,r.bottom).matrixTransform(M);return[a.x,a.y,b.x,b.y]};
  // человечки могут ещё ехать на новое место — считаем по конечному
  const occ=[...svg.querySelectorAll('.pq,.pp,.sd,.dt,.pc,.st,.hd,.nm,.tx,.zn')].filter(e=>!e.closest('.fig')).map(box);svg.querySelectorAll('.fig').forEach(f=>{const t=/translate\(([-\d.]+)[ ,]+([-\d.]+)/.exec(f.getAttribute('transform')),b=f.getBBox();if(t)occ.push([+t[1]+b.x,+t[2]+b.y,+t[1]+b.x+b.width,+t[2]+b.y+b.height])});
  if(mini){const d=document.querySelector('#dn');if(getComputedStyle(d).position==='fixed'||d.classList.contains('g'))occ.push(box(d))}
  const samp=(p,s)=>{const n=p.getTotalLength(),o=[];for(let i=0;i<=n;i+=s)o.push(p.getPointAtLength(i));return o},road=svg.querySelector('.wy'),rp=[...svg.querySelectorAll('.wy')].map(p=>samp(p,6)),ln=[...svg.querySelectorAll('path.rd,line.rd')].flatMap(p=>{const c=p.closest('.fl');return samp(p,9).map(q=>{if(!c)return q;const t=/translate\(([-\d.]+)[ ,]+([-\d.]+)/.exec(c.getAttribute('transform')||'');return t?{x:q.x+ +t[1],y:q.y+ +t[2]}:q})}),all=[...rp.flat(),...ln];
  const free=(a,b,c,d,m=6,rd=12)=>a>4&&b>4&&c<W-4&&d<H-4&&!occ.some(o=>a-m<o[2]&&o[0]<c+m&&b-m<o[3]&&o[1]<d+m)&&!all.some(p=>p.x>a-rd&&p.x<c+rd&&p.y>b-rd&&p.y<d+rd);
  let back='',mid='';const rd0=road&&road.getAttribute('d'),it=[],put1=(b,g,m)=>{it.push({b,g,m});back+=g;mid+=m};
  // прошлый день на той же дороге: ничего не ищем заново, только прячем то, что оказалось под человечком или его веткой
  if(past&&kept&&kept.d===rd0)kept.it.forEach(({b,g,m})=>{if(occ.some(o=>b[0]<o[2]&&o[0]<b[2]&&b[1]<o[3]&&o[1]<b[3]-1)||ln.some(l=>l.x>b[0]&&l.x<b[2]&&l.y>b[1]&&l.y<b[3]-4))return;back+=g;mid+=m});else{
  // самая большая ёлка, какая помещается в свободное место
  let best=null;for(let s=mini?1.7:3.6;s>.7&&!best;s-=.2){let q=null;for(let x=50*s;x<W-50*s;x+=14)for(let y=112*s;y<H-8;y+=14)if(free(x-48*s,y-112*s,x+48*s,y+5*s)){const v=y+x*.25;if(!q||v>q.v)q={x,y,s,v}}best=q}
  if(best){put1([best.x-46*best.s,best.y-110*best.s,best.x+46*best.s,best.y],`<circle class="nglow" cx="${best.x}" cy="${best.y-50*best.s}" r="${78*best.s}" fill="url(#ngl)" opacity=".5"/>`,tree(best.x,best.y,best.s));occ.push([best.x-50*best.s,best.y-114*best.s,best.x+50*best.s,best.y+8])}
  // фонари вдоль дороги
  const h=mini?34:62,step=mini?90:190;let k=0;rp.forEach(P=>{let last=-1e9;P.forEach((p,i)=>{const q=P[i+1]||P[i-1];if(!q||Math.abs(q.y-p.y)>.2||i*6-last<step)return;const y=p.y-(mini?6:9);if(occ.some(o=>p.x-14*U-5<o[2]&&o[0]<p.x+14*U+5&&y-h-12<o[3]&&o[1]<y-1)||ln.some(l=>Math.abs(l.x-p.x)<12*U&&l.y<y-6&&l.y>y-h-14))return;const [a,b]=lamp(p.x,y,h,k++);put1([p.x-14*U,y-h-12,p.x+14*U,y],a,b);occ.push([p.x-14*U,y-h-14,p.x+14*U,y]);last=i*6})});
  const put=[];for(let t=0;t<2500&&put.length<(mini?3:7);t++){const s=(.8+rnd()*.5)*(mini?.6:1),x=30+rnd()*(W-60),y=60+rnd()*(H-70);if(put.some(p=>Math.hypot(p[0]-x,p[1]-y)<(mini?70:150))||!free(x-17*s,y-54*s,x+17*s,y,8,14))continue;put.push([x,y]);put1([x-17*s,y-54*s,x+17*s,y],'',fir(x,y,s))}
  kept={d:rd0,it}}
  const add=(h,f)=>{const e=document.createElementNS(NS,'g');e.setAttribute('class','nl');e.innerHTML=h;f(e);return e};
  const first=svg.children[0],defs='<defs><radialGradient id="ngl"><stop offset="0" stop-color="#ffd873" stop-opacity=".85"/><stop offset=".25" stop-color="#ffc648" stop-opacity=".36"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient></defs>';
  add(defs+`<linearGradient id="nme"><stop offset="0" stop-color="#000"/><stop offset="${50/W}" stop-color="#fff"/><stop offset="${1-50/W}" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="nmk" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#nme)"/></mask><g mask="url(#nmk)">${back}</g>`,e=>svg.classList.contains('isl')?first.append(e):first.prepend(e));add(mid,e=>first.append(e));
  svg.querySelectorAll('.sg').forEach(g=>{const p=g.querySelector('.pq');if(p)add(cap(p.getBBox()),e=>p.after(e))});
  top=add('',e=>svg.append(e))};

/* игра: всё живёт в верхнем слое и не ловит нажатий */
const A=[];const el=(h)=>{const g=document.createElementNS(NS,'g');g.innerHTML=h;top.append(g);return g};
const run=(ms,f,end)=>A.push({t0:performance.now(),ms,f,end,top});
const head=f=>{const m=svg.getScreenCTM().inverse(),r=f.querySelector('.he').getBoundingClientRect(),p=new DOMPoint(r.left+r.width/2,r.top+r.height/2).matrixTransform(m);return{x:p.x,y:p.y,r:r.width/2*m.a}};
const figs=()=>[...svg.querySelectorAll('.fig')].filter(f=>!f.querySelector('.ice')&&f.querySelector('.nm').getAttribute('y')==='12');
const hop=(f,a)=>{const g=f.querySelector('.in');if(g)g.animate([{transform:'none'},{transform:`translate(${a*5}px,-7px) rotate(${a*9}deg)`},{transform:'none'}],{duration:420,easing:'ease-out'})};
const puff=(x,y,c,n,v,g=120,ms=700,r=2.4)=>{const P=Array.from({length:n},()=>{const a=R()*T,s=v*(.4+R()*.6);return{a:Math.cos(a)*s,b:Math.sin(a)*s,r:r*(.6+R()*.8),c:pick(c)}}),e=el(P.map(p=>`<circle r="${p.r}" fill="${p.c}"/>`).join(''));run(ms,k=>{const t=k*ms/1000;[...e.children].forEach((o,i)=>{o.setAttribute('cx',x+P[i].a*t);o.setAttribute('cy',y+P[i].b*t+g*t*t/2);o.setAttribute('opacity',Math.min(1,(1-k)*2))})},()=>e.remove())};
const ball=(a,b,done)=>{const p=head(a),q=head(b),d=Math.hypot(q.x-p.x,q.y-p.y),s=Math.sign(q.x-p.x)||1,H=30+d*.28,ms=420+d*1.1,e=el(`<circle r="${5.5*U}" fill="#fff" stroke="#9fb4e6" stroke-width="1"/>`);hop(a,s);
  const x0=p.x+s*p.r*1.4,y0=p.y+p.r;run(ms,k=>e.setAttribute('transform',`translate(${x0+(q.x-x0)*k} ${y0+(q.y-y0)*k-4*H*k*(1-k)})`),()=>{e.remove();puff(q.x,q.y,['#fff','#dfe9ff'],14,70*U+20,160,650,2.6*U);hop(b,s);
    // снег остаётся на голове и сползает
    const c=el(`<path d="M${-q.r-2} -1Q${-q.r} ${-q.r-3} 0 ${-q.r-4}Q${q.r} ${-q.r-3} ${q.r+2} -1Q${q.r*.5} -4 0 -2T${-q.r-2} -1Z" fill="#fff"/>`);run(2600,k=>{if(!b.isConnected)return;const h=head(b);c.setAttribute('transform',`translate(${h.x} ${h.y-q.r*.35+(k>.7?(k-.7)*30*U:0)})`);c.setAttribute('opacity',k>.7?(1-k)/.3:1)},()=>c.remove());done&&done()})};
const fight=()=>{const F=figs(),L=[];F.forEach((a,i)=>F.slice(i+1).forEach(b=>{const p=head(a),q=head(b),d=Math.hypot(p.x-q.x,p.y-q.y);if(d>50*U&&d<430*U)L.push([a,b])}));if(!L.length)return;let [a,b]=pick(L);if(R()<.5)[a,b]=[b,a];ball(a,b,()=>setTimeout(()=>live()&&a.isConnected&&b.isConnected&&ball(b,a,R()<.5?()=>setTimeout(()=>live()&&a.isConnected&&b.isConnected&&ball(a,b),350):null),450))};
const petard=()=>{const f=pick(figs());if(!f)return;const p=head(f),x=p.x+(R()<.5?-1:1)*p.r*2.4,y=p.y+p.r*3,Y=Math.max(46*U,y-(150+R()*70)*U),C=pick([['#ffd84a','#fff3b0'],['#ff6b6b','#ffc1c1'],['#5cc8ff','#d5f1ff'],['#7be495','#d8ffe3'],['#ff8ad0','#ffe0f2']]);hop(f,x<p.x?1:-1);
  const e=el(`<path d="M-2.500 5V-5L0 -9L2.500 -5V5Z" fill="#ff5d5d" stroke="#fff" stroke-width=".8"/><circle cy="8" r="3.500" fill="#ffd84a"/>`);let n=0;run(850,k=>{const u=1-(1-k)*(1-k),X=x+Math.sin(k*9)*3,W=y+(Y-y)*u;e.setAttribute('transform',`translate(${X} ${W}) scale(${U})`);if(k*14>n){n++;puff(X,W+10*U,['#ffd84a','#ffae42'],2,18,60,420,1.500*U)}},
    ()=>{e.remove();const g=el(`<circle cx="${x}" cy="${Y}" r="${70*U}" fill="url(#ngl)"/>`);run(500,k=>g.setAttribute('opacity',1-k),()=>g.remove());for(let r=1;r<3;r++){const m=r*11,v=(52+r*34)*U,s=el(Array.from({length:m},(_,i)=>`<circle r="${(r>1?2.700:2.100)*U}" fill="${C[i%2]}"/>`).join(''));run(1300,k=>{const t=1-Math.pow(1-k,2.500);[...s.children].forEach((o,i)=>{const a=i/m*T;o.setAttribute('cx',x+Math.cos(a)*v*t);o.setAttribute('cy',Y+Math.sin(a)*v*t+26*k*k*U);o.setAttribute('opacity',k<.55?1:(1-k)/.45)})},()=>s.remove())}})};
// карту двигают, открыто окно или вылез червь — не мешаем
const live=()=>act&&!RM&&!document.hidden&&svg&&svg.isConnected&&!document.querySelector('#map .dr')&&!document.querySelector('#dl[open]')&&!document.querySelector('#wg');
let nx=2500,np=6000,pt=0;
const loop=t=>{const dt=Math.min(.05,(t-pt)/1000);pt=t;if(act&&!document.hidden){snow(dt,t);for(let i=A.length-1;i>=0;i--){const a=A[i];if(!a.top.isConnected){A.splice(i,1);continue}const k=Math.min(1,Math.max(0,(t-a.t0)/a.ms));a.f(k);if(k>=1){A.splice(i,1);a.end&&a.end()}}
  if(t>nx){nx=t+6500+R()*4500;if(live())fight()}if(t>np){np=t+8000+R()*6000;if(live())petard()}}requestAnimationFrame(loop)};
const start=()=>{document.body.append(cv);size();addEventListener('resize',size);const st=()=>{const d=document.querySelector('#dn');d&&document.documentElement.classList.toggle('nst',scrollY>8&&d.getBoundingClientRect().top<=1)};addEventListener('scroll',st,{passive:true});if(RM)snow(0,0);else requestAnimationFrame(t=>{pt=t;nx+=t;np+=t;loop(t)})};
document.body?start():addEventListener('DOMContentLoaded',start);
window.NOCH={on,scene,fight,petard};
})();
