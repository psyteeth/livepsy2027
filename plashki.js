/* Пять плашек презентации (владелец 30.12: «нравятся все 5», нужно переключать). Нажал на плашку — раскрылась.
   Переключение: точки внизу, клавиши 1–5 и стрелки, свайп вбок. Последняя выбранная запоминается в этом браузере. */
(()=>{
const TT='<small>psyteeth.ru</small><b>Психостоматология №1</b><i>Дорожная карта 2027</i>',tt=c=>`<span class="tt ${c||''}">${TT}</span>`;
const TOOTH='M10 8C18 2 26 6 30 9C34 6 42 2 50 8C58 15 56 30 52 40C49 48 49 58 46 66C44 71 39 70 38 64C36 56 35 48 30 48C25 48 24 56 22 64C21 70 16 71 14 66C11 58 11 48 8 40C4 30 2 15 10 8Z';
const RED=matchMedia('(prefers-reduced-motion:reduce)').matches;
// зубы одного ряда: 8..1 | 1..8, режущий край как в зубной формуле сайта
const row=()=>{const W=[0,64,54,58,56,56,76,80,74],o=[];let x=0;for(const n of [8,7,6,5,4,3,2,1,1,2,3,4,5,6,7,8]){const w=W[n]-6,a=x+3,b=a+w,m=a+w/2,h=n>5?92:n==3?104:98;
  const e=n>5?`Q${a+w*.25} ${h+22} ${m} ${h}Q${b-w*.25} ${h+22} ${b} ${h-6}`:n==3?`L${m} ${h+18}L${b} ${h-8}`:n>3?`Q${m} ${h+24} ${b} ${h-4}`:`Q${a} ${h+10} ${a+10} ${h+10}H${b-10}Q${b} ${h+10} ${b} ${h-2}`;
  o.push(`<path d="M${a} 4V${h-6}${e}V4Z" fill="${['','#efeafb','#fff','#fff','#f3effc','#fff','#ded5f6','#e8e1f9','#fff'][n]}" stroke="#2a2a35" stroke-width="3.2" stroke-linejoin="round"/>`);x+=W[n]}return `<svg viewBox="0 0 ${x} 126" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${o.join('')}</svg>`};
const V=[
 ['Матовое стекло',el=>{el.innerHTML=`<span class="pane zoom">${tt()}</span>`}],
 ['Челюсти',el=>{el.innerHTML=`<span class="fr"></span>${tt('zoom')}<span class="jaw up"><span class="gum"></span>${row()}</span><span class="jaw lo"><span class="gum"></span>${row()}</span>`}],
 ['Дорога',el=>{const w=innerWidth,h=innerHeight,P=w<h,y1=h*(P?.2:h<500?.22:.17),y2=h*(P?.76:.79),r=(y2-y1)/2,R=Math.min(r,P?46:120),x=w-(P?13:w*.07),l=P?24:w*.07,k=P||h<500?.62:1;
   const d=`M${-30} ${y1}H${x-R}Q${x} ${y1} ${x} ${y1+R}V${y2-R}Q${x} ${y2} ${x-R} ${y2}H${l}`,st=[];const n=P?4:7;for(let i=0;i<n;i++){const a=l+(x-R-l)*(i+.35)/n;st.push([a,y1]);if(i)st.push([a,y2])}
   el.innerHTML=`<span class="fr"></span><span class="in zoom"><svg aria-hidden="true"><path id="rd" d="${d}" fill="none" stroke="#2a2a35" stroke-width="${34*k}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffe48a" stroke-width="${28*k}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#2a2a35" stroke-width="2" stroke-dasharray="12 12"/>${st.map(([a,b],i)=>`<circle cx="${a}" cy="${b}" r="${9*k}" fill="${['#fff','#f9b4c3','#b5e3cb','#bcd0ff'][i%4]}" stroke="#2a2a35" stroke-width="2.5"/>`).join('')}
   <g transform="translate(${l} ${y2}) scale(${k})"><path d="M0 0V-92" stroke="#2a2a35" stroke-width="4"/><path d="M2 -92L58 -76L2 -58Z" fill="#6b4fd0" stroke="#2a2a35" stroke-width="3" stroke-linejoin="round"/></g>
   </svg><svg class="wk" viewBox="-30 -84 60 90" style="width:${75*k}px;height:${112*k}px;offset-path:path('${d}')" aria-hidden="true"><path d="M0 -8L-9 10M0 -8L9 10M0 -8V-36M-12 -26H12" transform="translate(0 -12)" stroke="#2a2a35" stroke-width="3" fill="none" stroke-linecap="round"/><circle cy="-62" r="15" fill="#ffd95e" stroke="#2a2a35" stroke-width="2.5"/><circle cx="-5" cy="-65" r="1.8"/><circle cx="5" cy="-65" r="1.8"/><path d="M-6 -58Q0 -52 6 -58" fill="none" stroke="#2a2a35" stroke-width="2.2" stroke-linecap="round"/></svg>${tt()}</span>`}],
 ['Рентген',el=>{const P=innerWidth<innerHeight,n=P?4:8,o=[];for(let i=-n;i<n;i++){const t=i+.5,x=t*62,y=-t*t*(P?2.6:1.7),a=t*(P?-3:-2.2),s=1+Math.abs(t)*.02;for(const u of [-1,1])o.push(`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s} ${s*u}) translate(-30 5)"><path d="${TOOTH}" fill="url(#xg)" stroke="#dff0ff" stroke-width="1.6"/><path d="M22 20Q30 15 38 20L36 36Q30 32 24 36Z" fill="#0b1522" opacity=".5"/></g>`)}
   const X=n*68+20,Y=n*n*(P?2.6:1.7)+84;el.innerHTML=`<span class="fr"></span><span class="in zoom"><svg viewBox="${-X} ${-Y} ${2*X} ${Y+84}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><linearGradient id="xg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4faff" stop-opacity=".95"/><stop offset="1" stop-color="#8fb8dc" stop-opacity=".28"/></linearGradient></defs><g style="filter:drop-shadow(0 0 9px #8cc6ff99)">${o.join('')}</g></svg>${tt()}<span class="sc"></span></span><span class="fl"></span>`}],
 ['Окно-зуб',el=>{el.innerHTML=`<span class="veil"></span><svg aria-hidden="true"><path d="${TOOTH}" fill="none" stroke="#2a2a35" vector-effect="non-scaling-stroke" stroke-width="5" stroke-linejoin="round"/></svg>${tt()}`;
   const w=innerWidth,h=innerHeight,P=w<h,s0=Math.min(h*(P?.42:h<500?.45:.5)/72,w*.8/60),cy=h*(P||h>=500?.32:.27),v=el.querySelector('.veil'),p=el.querySelector('path');el.querySelector('.tt').style.top=(cy+36*s0+h*(P?.05:.025))+'px';
   const put=s=>{const X=w/2-30*s,Y=cy-(s>s0?30+6*s0/s:36)*s,q=TOOTH.replace(/([MC ]|(?<=\d)(?=C))?(-?[\d.]+) (-?[\d.]+)/g,(m,c,a,b)=>(c||'')+(X+a*s).toFixed(1)+' '+(Y+b*s).toFixed(1));v.style.clipPath=`path(evenodd,"M0 0H${w}V${h}H0Z${q}")`;p.setAttribute('transform',`translate(${X} ${Y}) scale(${s})`)};put(s0);
   el.go=()=>{const t0=performance.now(),D=1150,f=n=>{const k=Math.min(1,(n-t0)/D);if(!el.isConnected)return;put(s0*Math.pow(14*Math.max(w,h)/(72*s0)/4,k*k*(3-2*k)*k**.3));if(k<1)requestAnimationFrame(f);else el.style.opacity=0};if(RED)el.style.opacity=0;else requestAnimationFrame(f)}}]];

const box=document.getElementById('pq'),N=V.length,KEY='prez.plashka';let cur=4,sx=null,swiped=false,rt;
try{const k=localStorage.getItem(KEY);if(k!==null&&V[+k])cur=+k}catch(e){}
const nav=document.createElement('div');nav.className='pldots';nav.setAttribute('role','group');nav.setAttribute('aria-label','Вид плашки');
nav.innerHTML=V.map((v,i)=>`<button type="button" aria-label="${i+1}. ${v[0]}" title="${v[0]}"></button>`).join('');
const show=i=>{cur=(i+N)%N;const old=box.querySelector('.pl');if(old)old.remove();const b=document.createElement('button');b.className='pl p'+(cur+1);b.type='button';b.setAttribute('aria-label','Психостоматология №1. Дорожная карта 2027. Открыть презентацию');
  V[cur][1](b);box.prepend(b);[...nav.children].forEach((d,k)=>d.setAttribute('aria-pressed',k===cur));b.onclick=()=>{if(swiped){swiped=false;return}open(b)};b.focus({preventScroll:true})};
const pick=i=>{if(box.hidden||box.classList.contains('gone'))return;show(i);try{localStorage.setItem(KEY,cur)}catch(e){}};
const open=b=>{if(box.classList.contains('gone'))return;box.classList.add('gone');b.classList.add('out');if(b.go)b.go();setTimeout(()=>{box.hidden=true;box.textContent=''},1250)};
[...nav.children].forEach((d,i)=>d.onclick=()=>pick(i));
addEventListener('keydown',e=>{if(box.hidden||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key>='1'&&e.key<=String(N))pick(e.key-1);else if(e.key==='ArrowRight')pick(cur+1);else if(e.key==='ArrowLeft')pick(cur-1);else return;e.preventDefault()});
box.addEventListener('pointerdown',e=>{sx=e.clientX;swiped=false});box.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50&&e.target.closest('.pl')){swiped=true;const d=e.clientX<sx?1:-1;setTimeout(()=>{swiped=false;pick(cur+d)},30)}sx=null});
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(!box.hidden&&!box.classList.contains('gone'))show(cur)},200)});
window.PLASHKI={start:()=>{box.hidden=false;box.append(nav);show(cur)}};
})();
