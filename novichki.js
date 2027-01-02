/* Копии сценок новичков для презентации. Код сценок взят из index.html (newbScene, newbDuo, newbLoop) как есть, имена выдуманные.
   NOVICHKI.make(место,номер,{e:правки,still:мс|null}) → {stop,list}. Правка: {h:1 убрать, t:'строка\nстрока', s:размер, x,y:сдвиг}. */
window.NOVICHKI=(()=>{
const PEOPLE=[
 {n:'Лёва',g:'m',z:'24',f:['','жалкий ноющий (папа - молодец, мама - чувствует себя нужной и важной)','классный успешный достойный офигенный (маму переворачивает)']},
 {n:'Соня',g:'f',z:'36',f:['','тревожная и замороченная (мама😩 - вроде как занимаюсь собой, но вроде как не знаю, реши за меня)','радостная спокойная (мама - та, с кем я не хочу ничего решать)']},
 {n:'Вика и Тимур',g:'f',z:'21',f:['','тревожный (папа поддерживает, мама расстраивается)','самоуверенный разрешающий себе многое']},
 {n:'Рита',g:'f',z:'34',f:['','больная и старая','весёлая жизнерадостная красивая']}];
const RM=false,soft=t=>t,flashTooth=()=>{},ntDrop=()=>{},BODY={style:{setProperty(){},removeProperty(){}},classList:{add(){},remove(){}}};
const scene=(A,P,STILL,CK)=>{const RT=t=>CK?performance.now():t;let NB=null;const newbStop=()=>{if(!NB)return;cancelAnimationFrame(NB.raf);NB.el.remove();NB=null};
const NBLAY={"duo": {"d": {"t": 0.55, "st": 1, "ff": "", "bf": 0, "s": [0, -66, 0.93], "b": [105, 82, 0.9], "a": [57, 82, 0.85], "h": [105, 72, 1], "m": [51, 33, 1], "f": 0.8, "w": 500, "cw": 500}, "m": {"t": 0.7, "st": 1.1, "ff": "", "bf": 0, "s": [0, 0, 1], "b": [0, 8, 0.95], "a": [0, 8, 0.95], "h": [0, 12, 1], "m": [0, 0, 1], "f": 1, "w": 400, "cw": 500}}, "one": {"d": {"t": 0.55, "st": 1, "ff": "", "bf": 0, "s": [0, 0, 1], "b": [69, 65, 1.05], "a": [60, 60, 0.95], "h": [0, 0, 1], "m": [73, 27, 1], "f": 1, "w": 500, "cw": 500}, "m": {"t": 0.7, "st": 1.1, "ff": "", "bf": 0, "s": [0, 0, 1], "b": [0, 6, 1], "a": [0, 6, 0.95], "h": [0, 0, 1], "m": [0, 0, 1], "f": 1, "w": 400, "cw": 500}}, "loop": {"d": {"t": 0.55, "st": 1, "ff": "", "bf": 0, "s": [90, -37, 1], "b": [-40, 124, 1], "a": [-26, 75, 1], "h": [93, -91, 1], "m": [21, 50, 1], "f": 0.85, "w": 500, "cw": 500}, "m": {"t": 0.7, "st": 1.1, "ff": "", "bf": 0, "s": [0, -18, 0.96], "b": [-49, 37, 1], "a": [-30, 46, 1], "h": [63, -52, 1], "m": [31, 69, 1], "f": 0.95, "w": 400, "cw": 500}}};
const nbLay=k=>Object.assign({b:[0,0,1],a:[0,0,1],h:[0,0,1],m:[0,0,1],f:1,w:500,cw:600,t:1,st:1,ff:'',bf:0,s:[0,0,1]},NBLAY[k]['d']);
const nbGrp=(k,L,cx,cy,s)=>{const [x,y,z]=L[k];return `<g data-g="${k}" transform="translate(${x+cx} ${y+cy}) scale(${z}) translate(${-cx} ${-cy})">${s}</g>`};
const nbPrep=(el,L)=>{el._s=L.s;const V=(k,v)=>v&&el.style.setProperty(k,v);V('--nbt',L.t);V('--nbst',L.st);V('--nbf',L.ff);V('--nbbf',L.bf&&L.ff);el.style.setProperty('--nbw',L.w);BODY.style.setProperty('--nbcw',L.cw)};
// узкое окно: если сдвинутые надписи не влезают справа, сцена чуть уменьшается, а не обрезается
const nbFit=(el,G)=>{const s=el.querySelector('svg');if(G){el._g=G;const w=s.querySelector('.nbmw'),q=s.querySelector('.nbq3');if(q)s.insertBefore(q,w);/* хвостик пузыря — под именем */const m=s.getScreenCTM();el._r=m?Math.max(G.w,...[...s.querySelectorAll('[data-g],.nbq2')].map(g=>(g.getBoundingClientRect().right-m.e)/m.a+18)):G.w}
  const g=el._g,k=Math.min(el.clientWidth/g.w,el.clientHeight/g.h),room=k?(el.clientWidth/k+g.w)/2:g.w;const W=el._r-12>room+1?Math.ceil(el._r):g.w,[sx,sy,z]=el._s||[0,0,1];s.setAttribute('viewBox',[W/2-W/2/z-sx,g.h/2-g.h/2/z-sy,W/z,g.h/z].map(v=>+v.toFixed(2)).join(' '))};
const NBG={w:600,h:560,P:[90,340],T:[300,200],A:[440,300],M:[262,372],K:1.5,
  S:['M90 340C170 330 220 205 300 200','M300 200C380 195 435 230 440 300','M440 300C330 320 350 525 290 530C200 535 100 460 90 340']};
const nbWrap=(t,n)=>{const out=[];let cur='';t.split(' ').forEach(w=>{if(cur&&(cur+' '+w).length>n){out.push(cur);cur=w}else cur=cur?cur+' '+w:w});if(cur)out.push(cur);return out};
const nbEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// пузырь-овал, как на рисунке; хвостик к точке [tx,ty]
const nbBubble=(cls,[cx,cy,w,h],lines,[tx,ty])=>{const a=Math.atan2(ty-cy,tx-cx),bx=cx+Math.cos(a)*w*.3,by=cy+Math.sin(a)*h*.3,px=-Math.sin(a)*10,py=Math.cos(a)*10,lh=22,y0=cy-(lines.length-1)*lh/2;
  return `<g class="nbbub ${cls}" data-c="${cx},${cy},${w},${h}" data-t="${tx},${ty}"><path d="M${(bx+px).toFixed(1)} ${(by+py).toFixed(1)}L${tx} ${ty}L${(bx-px).toFixed(1)} ${(by-py).toFixed(1)}Z"/><ellipse cx="${cx}" cy="${cy}" rx="${w/2}" ry="${h/2}"/>`+
    lines.map((l,i)=>`<text x="${cx}" y="${(y0+i*lh).toFixed(1)}">${nbEsc(l)}</text>`).join('')+'</g>'};
// палочки от руки; голова — эмодзи прямо на палочке; мужчине — короткие волосы, женщина — эмодзи целиком
const NBSTK=['M0 -40C1 -28 -1 -12 0 0M-9 -25L9 -23M-8 0L9 1','M0 -40C-1 -26 2 -14 1 0M-8 -23L9 -25M-9 1L8 -1','M0 -40C0 -28 -2 -12 -1 0M-9 -24L8 -24M-9 0L8 0',
  'M0 -40C2 -26 0 -14 -2 0M-8 -26L9 -22M-10 1L6 -1','M0 -40C-1 -28 1 -14 0 0M-9 -23L9 -24M-8 0L9 0'];
const NBHAIR={m:['','M-17 -60C-17 -74 17 -74 17 -60C14 -64 11 -66 7 -64C2 -68 -6 -67 -10 -64C-12 -66 -15 -64 -17 -60Z'],n:['','']};
// Типы мам (и других близких). У каждого новичка своя мама: тип задаётся в карточке смайликом после слова —
// «(мама😩 - здоровье уже не то)». Без смайлика — первый тип. Новый тип — новая строка здесь.
// k — смайлик в карточке; f — лицо у старта, u — пока герой идёт к т. Б, a — у т. А, b — пока герой идёт понизу назад; hair — причёска по полу близкого (иначе без волос)
const NBTYPES=[{k:'',n:'обычная',f:'🙂',u:'🙂',a:'😊',b:'🙂',hair:true},{k:'😩',n:'измученная',f:'🙂',u:'😩',a:'😩',b:'😊',hair:false}];
const NBFEM=/^(мама|бабушка|жена|сестра|дочь|подруга|свекровь|тёща)$/;
const NBNAME={},nmOf=p=>NBNAME[p.name]||p.name||'';
const nbMan=(cls,face,v=0,g='n')=>{const h=NBHAIR[g]||NBHAIR.n;return `<g class="${cls}"><path class="nbd" d="${NBSTK[v%NBSTK.length]}"/><g class="nbhd" transform="translate(0 7)">`+
  (h[0]?`<path class="nbh" d="${h[0]}"/>`:'')+`<text class="nbe" y="-54">${face}</text>${h[1]?`<path class="nbh" d="${h[1]}"/>`:''}</g>`+
  `<g class="nbtooth" transform="translate(0 -47)"><circle r="19"/><text class="nbe nbte">🦷</text></g></g>`};
// близкие из скобок карточки: т. А «жалкий (папа - молодец, мама - чувствует себя нужной и важной)», т. Б «успешный (маму переворачивает)»
const NBREL={мама:'мама',маму:'мама',мамы:'мама',мать:'мама',папа:'папа',папу:'папа',папы:'папа',отец:'папа',отца:'папа',бабушка:'бабушка',бабушку:'бабушка',
  дедушка:'дедушка',дедушку:'дедушка',муж:'муж',мужа:'муж',жена:'жена',жену:'жена',сестра:'сестра',сестру:'сестра',брат:'брат',брата:'брат',
  сын:'сын',сына:'сын',дочь:'дочь',дочка:'дочь',дочку:'дочь',начальник:'начальник',начальника:'начальник',подруга:'подруга',подругу:'подруга',друг:'друг',друга:'друг',
  партнёр:'партнёр',партнёра:'партнёр',партнер:'партнёр',партнера:'партнёр',свекровь:'свекровь',тёща:'тёща',тёщу:'тёща'};
const nbParen=x=>((x||'').match(/\(([^)]*)\)/)||[])[1]||'';
// «чувствует себя нужной» → «я чувствую себя нужной»
const nbFirst=s=>{const w=s.split(' '),v=w[0].toLowerCase();
  const r=[[/ается$/,'аюсь'],[/уется$/,'уюсь'],[/ется$/,'юсь'],[/ится$/,'юсь'],[/ует$/,'ую'],[/ает$/,'аю'],[/яет$/,'яю'],[/ит$/,'ю'],[/ет$/,'ю']].find(([re])=>re.test(v));
  if(r){w[0]=v.replace(r[0],r[1]);return 'я '+w.join(' ')}return s};
const nbRel=x=>nbParen(x).split(/[,;]\s*(?=[а-яё]+\s*(?:\p{Extended_Pictographic}[\u200d\ufe0f\p{Extended_Pictographic}]*)?\s*[-–—:])/iu).map(s=>{const m=s.match(/^\s*([а-яё]+)\s*((?:\p{Extended_Pictographic}[\u200d\ufe0f\p{Extended_Pictographic}]*))?\s*[-–—:]\s*(.+?)\s*$/iu),w=m&&NBREL[m[1].toLowerCase()];
  return w?{w,f:m[2]||'',s:nbFirst(m[3])}:null}).filter(Boolean);
const nbWho=x=>nbParen(x).replace(/(?:\p{Extended_Pictographic}[\u200d\ufe0f\p{Extended_Pictographic}]*)/gu,' ').split(/[\s,;:–—-]+/).map(z=>NBREL[z.toLowerCase()]).find(Boolean)||'';
// прилагательные т. Б: «классный успешный» → «классные успешные» (люди т. Б) и «классным и офигенным» (мечта героя)
const nbAdj=t=>soft(t||'').replace(/\s*\(.*$/,'').split(/[\s,]+/).filter(w=>/^[а-яё-]+$/i.test(w)&&/(ый|ий|ой|ая|яя)$/i.test(w)).map(w=>w.toLowerCase());
const nbPl=w=>w.replace(/(ый|ой|ая)$/,'ые').replace(/(ий|яя)$/,'ие');
const nbIns=(w,f)=>f?w.replace(/(ый|ой|ая)$/,'ой').replace(/(ий|яя)$/,'ей'):w.replace(/(ый|ой|ая)$/,'ым').replace(/(ий|яя)$/,'им');
// Сцены «двое ходят вместе» — по рисунку владельца (27.12): ключ — персонаж из таблицы. Большой и маленький идут к людям т. Б,
// близкий в центре кричит «Не тут-то было!», они спускаются в т. А; чуть позже сверху приходит второй близкий, «транслирует» волнами и догоняет — они уходят под слова т. А.
const NBCAST={'Вика и Тимур':{ib:'самоуверенной и разрешающей себе многое',ia:'тревожной и виноватой',na:'тревожной и виноватой',b:['самоуверенные,','разрешающие себе многое'],a:['тревожные','виноватые'],
  dream:['Так хочется быть','самоуверенной','и разрешать себе многое'],mid:{w:'мама'},top:{w:'муж',note:'опасный',face:'😠'}},
  'Рита':{loop:true,dream:['Интересно,','получится ли сегодня','почувствовать себя','весёлой, жизнерадостной,','красивой?'],no:['Не тут-то было!'],say:'%#@&$!',calm:'Я не одна',mid:{w:'мама'},top:{w:'папа'},does:['взгляд вниз','весь сморщенный','всем телом жалостный']}};
const NBD={w:600,h:590,P:[66,345],T:[318,222],A:[425,352],M:[232,372],H:[532,222],K:1.5,
  S:['M66 345C140 335 230 230 318 222','M318 222C385 220 425 280 425 352','M425 352C430 420 482 470 478 560','M478 560C330 575 90 560 66 345']};
// люди т. Б — те же пятеро, что в живых портретах (portret.js, рисунок один в один); cx — середина, y — где стоят ноги
const nbFree=(cx,y,k)=>`<g transform="translate(${cx} ${y-48*k}) scale(${k})">`+['😁','😎','🤪','🤬','😭'].map((e,i)=>{const x=(i-2)*44;return `<path class="nbd" style="stroke-width:2.4" d="M${x} 18V48M${x-9} 28H${x+9}M${x-10} 48H${x+10}"/><text class="nbe" x="${x}">${e}</text>`}).join('')+'</g>';
const newbDuo=(p,c,tooth)=>{const el=document.createElement('div');el.className='nbs';el.setAttribute('aria-hidden','true');A.append(el);
  const L=nbLay('duo'),[ax,ay]=L.a,X=n=>n+ax,Y=n=>n+ay,G={...NBD,K:NBD.K*L.f,A:[X(425),Y(352)],M:[232+L.m[0],372+L.m[1]],H:[532+L.h[0],222+L.h[1]],
    S:[NBD.S[0],`M318 222C385 220 ${X(425)} ${Y(280)} ${X(425)} ${Y(352)}`,`M${X(425)} ${Y(352)}C${X(430)} ${Y(420)} ${X(482)} ${Y(470)} ${X(478)} ${Y(560)}`,`M${X(478)} ${Y(560)}C${X(330)} ${Y(575)} 90 560 66 345`]},[mx,my]=G.M,[hx,hy]=G.H,arc=r=>{const a=(100*Math.PI)/180,b=(195*Math.PI)/180,u=hx-22,v=hy-72;
    return `M${(u+r*Math.cos(a)).toFixed(1)} ${(v+r*Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(u+r*Math.cos(b)).toFixed(1)} ${(v+r*Math.sin(b)).toFixed(1)}`};nbPrep(el,L);BODY.style.setProperty('--nbx',Math.max(0,L.a[1]-10)+'px');
  const note=(x,y,o)=>`<text class="nbsub nbrl" x="${x}" y="${y}">${nbEsc(o.w)}</text>`+(o.note?`<text class="nbsm" x="${x}" y="${y+19}">[${nbEsc(o.note)}]</text>`:'');
  el.innerHTML=`<svg preserveAspectRatio="xMidYMid meet" viewBox="0 0 ${G.w} ${G.h}">`+G.S.map(d=>`<path class="nbseg" d="${d}"/>`).join('')+
    nbGrp('b',L,430,60,nbFree(430,44,.95)+
    c.b.map((l,i)=>`<text class="nbmid" style="font-size:calc(21px*var(--nbst,1))" x="430" y="${70+(L.st-1)*14+i*24*L.st}">${nbEsc(l)}</text>`).join(''))+
    `<g transform="translate(${mx} ${my}) scale(${G.K})">${nbMan('nbr','🙂',2,'n')}</g>`.replace('<g ','<g data-g="m" ')+note(mx,my+26,c.mid)+
    `<g class="nbtop" data-g="h"><g transform="translate(${hx} ${hy}) scale(${1.35*L.f})">${nbMan('',c.top.face,3,'n')}</g>${note(hx,hy+24,c.top)}${[30,44,58].map(r=>`<path class="nbwv" d="${arc(r)}"/>`).join('')}</g>`+
    `<g class="nbmw">${nbMan('nbm','🙂',0,'n')}<g transform="translate(25 0) scale(.45)">${nbMan('nbk','🙂',1,'n')}</g><text class="nbn" style="font-weight:400" x="12" y="16">${nbEsc(p.name)}</text></g>`+
    // слова т. А — поверх человечков: они уходят под них
    nbGrp('a',L,485,440,`<g class="nbhalo"><text class="nbbig" style="font-size:calc(max(36px*var(--nbt,1),24px*var(--nbst,1)))" x="485" y="432">${nbEsc(c.a[0])}</text><text class="nbmid" x="485" y="${460+(L.st-1)*16}">${nbEsc(c.a[1])}</text></g>`)+
    nbBubble('nbq1',[160,166,312,112],c.dream,[72,240])+nbBubble('nbq3',[Math.min(118+L.m[0],145),150+L.m[1],190,58],['Не тут-то было!'],[mx-10,my-146])+`</svg>`;nbFit(el,G);
  const segs=[...el.querySelectorAll('.nbseg')],lens=segs.map(s=>s.getTotalLength()),mw=el.querySelector('.nbmw'),top=el.querySelector('.nbtop'),wv=[...el.querySelectorAll('.nbwv')];
  const rw=el.querySelector('.nbr'),faces=['.nbm','.nbk'].map(s=>el.querySelector(s+' .nbhd .nbe')),q1=el.querySelector('.nbq1'),q3=el.querySelector('.nbq3');
  const at=(i,x,s=1)=>{const r=segs[i].getPointAtLength(x*lens[i]);mw.setAttribute('transform',`translate(${r.x.toFixed(1)} ${r.y.toFixed(1)}) scale(${(s*G.K).toFixed(3)})`)};
  const name=mw.querySelector('.nbn'),mood=m=>{if(NB.m!==m){NB.m=m;faces.forEach(f=>{f.textContent=m})}};
  const come=(v,d=0)=>{top.setAttribute('transform',`translate(${((1-v)*120-d*34).toFixed(1)} ${(d*62).toFixed(1)})`);top.setAttribute('opacity',v.toFixed(2))};
  const waves=ms=>wv.forEach((w,i)=>w.setAttribute('opacity',ms<0?0:(.25+.75*Math.max(0,Math.sin(ms/260-i*.9))).toFixed(2)));
  NB={el,p:p.name,raf:0,m:'',symT:-1,q:0};at(0,0);mood('🙂');q1.classList.add('on');come(1);waves(-1);
  if(RM)return;
  const eio=x=>x<.5?2*x*x:1-(-2*x+2)**2/2;
  // «Не тут-то было!»: близкий приподнимается, трясётся и опускается
  const shake=now=>{const d=NB.symT>=0?now-NB.symT:-1;if(d<0||d>2400){rw.removeAttribute('transform');return}
    const up=d<300?d/300:d>1900?(2400-d)/500:1,k=d<1600?1:0;
    rw.setAttribute('transform',`translate(${(k*Math.sin(d/30)*4).toFixed(1)} ${(-22*up).toFixed(1)}) rotate(${(k*Math.sin(d/60)*8).toFixed(1)} 0 -20)`)};
  const PH=[['wake',3200],['up',3200],['down',3000],['a',4600],['under',2800],['back',4800]];let ph=0,t0=STILL!=null||!CK?performance.now():CK.start();
  const tick=now=>{const [n,dur]=PH[ph],x=Math.min(1,(now-t0)/dur),ms=now-t0;
    name.style.opacity=n==='under'&&x>.1&&x<.9?0:1; // под словами т. А имя не читается
    if(n==='wake'){at(0,0);mood('🙂');q1.classList.toggle('on',x>.05&&x<.95);come(0);waves(-1)}
    else if(n==='up'){q1.classList.remove('on');at(0,eio(x));mood(x<.85?'😀':'😟');come(0);
      if(x>=.82&&NB.symT<0){NB.symT=RT(now);rw.classList.add('tooth-on');flashTooth(tooth)}q3.classList.toggle('on',x>=.82)}
    else if(n==='down'){at(1,eio(Math.max(0,(x-.25)/.75)));mood('😟');q3.classList.toggle('on',x<.5);if(x>.55)rw.classList.remove('tooth-on')}
    // уже в т. А — и только потом сверху приходит второй близкий
    else if(n==='a'){at(1,1);mood('😟');come(eio(Math.min(1,Math.max(0,(x-.22)/.25))));waves(x>.47?ms:-1)}
    else if(n==='under'){const e=eio(x);at(2,e,1-.28*e);mood('😟');come(1,eio(Math.min(1,x*1.2)));waves(ms)}
    else{NB.symT=-1;waves(-1);come(1-eio(Math.min(1,x/.3)),1);const e=eio(x);at(3,e,.72+.28*e);mood(x<.85?'😟':'🙂')}
    shake(RT(now));if(x>=1){ph=(ph+1)%PH.length;t0+=dur}};
  if(STILL!=null){el.classList.add('nbstill');const s0=t0;for(let t=0;t<=+STILL;t+=40)tick(s0+t);return}
  const step=now=>{if(!NB)return;tick(CK?CK.now():now);NB.raf=requestAnimationFrame(step)};NB.raf=requestAnimationFrame(step)};
// Сцена «круг с мамой и папой» (владелец 29.12): по часовой стрелке, как у остальных новичков. Героиня слева пробует подняться в т. Б,
// мама в центре — «Не тут-то было!» (голова — зуб), справа приволакивается папа (c.does — его поведение из диагностики),
// героиня говорит c.say, спускается к нему в т. А, потом понизу возвращается. Чем дольше она с папой, тем спокойнее мама. Ключ в NBCAST с loop:true.
const NBL={w:600,h:590,K:1.5,P:[80,370],T:[310,192],M:[250,385],A:[385,345],D:[655,497],S:['M80 370C80 270 200 192 310 192','M310 192C375 196 385 260 385 345','M385 345C370 480 330 545 240 545C130 545 76 470 80 370']};
const newbLoop=(p,f,c,tooth)=>{const el=document.createElement('div');el.className='nbs';el.setAttribute('aria-hidden','true');A.append(el);
  const L=nbLay('loop'),ay=NBL.A[1]+L.a[1],G={...NBL,K:NBL.K*L.f,A:[NBL.A[0],ay],M:[NBL.M[0]+L.m[0],NBL.M[1]+L.m[1]],S:[NBL.S[0],`M310 192C310 300 318 ${ay-70} 385 ${ay}`,`M385 ${ay}C372 ${ay+125} 330 545 240 545C130 545 76 470 80 370`]},[mx,my]=G.M,[d0,d1]=G.D,bP=nbWrap(nbAdj(f[2]).map(nbPl).join(' '),22),tA=soft(f[1]||'').replace(/\s*\(.*$/,'').trim();nbPrep(el,L);
  el.innerHTML=`<svg preserveAspectRatio="xMidYMid meet" viewBox="0 0 ${G.w} ${G.h}">`+G.S.map(d=>`<path class="nbseg" d="${d}"/>`).join('')+
    nbGrp('b',L,500,100,`<g class="nbpt">`+nbFree(500,58,.9)+bP.slice(0,2).map((l,i)=>`<text class="nbsm" x="500" y="${80+(L.st-1)*10+i*18*L.st}">${nbEsc(l)}</text>`).join('')+
      `<text class="nbbig" x="500" y="${(bP.length>1?142+(L.st-1)*28:120+(L.st-1)*10)+(L.t-1)*34}">точка Б</text><text class="nbsub" x="500" y="${(bP.length>1?166+(L.st-1)*42:144+(L.st-1)*24)+(L.t-1)*34}">реальность</text></g>`)+
    nbGrp('a',L,500,496,`<g class="nbpt"><text class="nbbig" x="500" y="${496+(L.t-1)*30}">точка А</text>`+nbWrap(tA,22).slice(0,2).map((l,i)=>`<text class="nbsub" x="500" y="${524+(L.t-1)*30+(L.st-1)*16+i*24*L.st}">${nbEsc(l)}</text>`).join('')+`</g>`)+
    `<g data-g="m" transform="translate(${mx} ${my}) scale(${G.K})">${nbMan('nbr','😐',2,'n')}</g><text class="nbsub nbrl" x="${mx}" y="${my+26}">${nbEsc(c.mid.w)}</text>`+
    `<g data-g="h"><path class="nbdrag" style="fill:none;stroke:var(--ink);stroke-width:1.6;stroke-dasharray:14 7"/>`+
    `<g class="nbpa" opacity="0"><g class="nbdad" transform="scale(${-1.42*L.f} ${1.42*L.f})"><path class="nbd"/><text class="nbe">😔</text></g><text class="nbsub nbrl" y="26">${nbEsc(c.top.w)}</text>`+
      c.does.map((l,i)=>`<text class="nbsm nbdo" style="font-size:calc(18px*var(--nbst,1))" y="${50+(L.st-1)*18+i*21*L.st}">${nbEsc(l)}</text>`).join('')+`</g></g>`+
    `<g class="nbmw">${nbMan('nbm','🙂',0,'n')}<text class="nbn" y="16">${nbEsc(nmOf(p))}</text></g>`+
    nbBubble('nbq1',[152,150,286,164],c.dream,[G.P[0]+10,G.P[1]-106])+
    nbBubble('nbq4',[122+L.m[0],186+L.m[1],196,58],c.no,[mx-22,my-134])+
    nbBubble('nbq2',[132+L.m[0],206+L.m[1],168,58],[c.calm],[mx-22,my-106])+
    nbBubble('nbq3',[150,76,212,70],[c.say],[G.T[0]-28,G.T[1]-84])+`</svg>`;nbFit(el,G);
  el.querySelector('.nbq3 text').style.cssText='font-size:30px;font-weight:800;letter-spacing:2px';
  const $=s=>el.querySelector(s),segs=[...el.querySelectorAll('.nbseg')],lens=segs.map(s=>s.getTotalLength()),mw=$('.nbmw'),face=mw.querySelector('.nbe'),mom=$('.nbr'),mf=$('.nbr .nbhd .nbe');
  const pa=$('.nbpa'),dad=$('.nbdad'),db=dad.querySelector('path'),dh=dad.querySelector('text'),does=[...el.querySelectorAll('.nbdo')],drag=$('.nbdrag');
  const at=(i,x,s=1,r=0)=>{const q=segs[i].getPointAtLength(x*lens[i]);mw.setAttribute('transform',`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) scale(${(s*G.K).toFixed(3)}) rotate(${r.toFixed(1)})`)};
  const mood=m=>{if(NB.m!==m){NB.m=m;face.textContent=m}},mm=m=>{if(mf.textContent!==m)mf.textContent=m};
  const on=n=>['1','2','3','4'].forEach(k=>$('.nbq'+k).classList.toggle('on',k===n)),eio=x=>x<.5?2*x*x:1-(-2*x+2)**2/2;
  // папа волочится справа налево: рывок — пауза; t — сколько он уже идёт, ms
  const cm=el.querySelector('svg').getScreenCTM(),lim=cm?(el.getBoundingClientRect().right-cm.e)/cm.a:600,capX=lim-8-98*Math.max(1,L.st),dA=Math.min(d1,lim-60),dB=Math.max(d0,lim+45),yB=Math.min(ay,NBL.A[1]+L.h[1]);
  const DT=12600,ST=1150,walk=(t,o=1)=>{if(t<0){pa.setAttribute('opacity',0);drag.setAttribute('d','');return}
    const k=eio(Math.min(1,(t%ST)/(ST*.6))),go=Math.min(1,(Math.floor(t/ST)+k)*ST/DT),dx=dB+(dA-dB)*go,dy=yB+(ay-yB)*Math.min(1,go*1.25),lean=Math.sin(Math.PI*k)*4;
    pa.setAttribute('transform',`translate(${dx.toFixed(1)} ${dy})`);pa.setAttribute('opacity',o.toFixed(2));
    db.setAttribute('d',`M15 ${(-27+lean*.4).toFixed(1)}C-12 -28 -8 -12 0 0M-1 -5L1 -19L13 -4M-9 0L8 0`);dh.setAttribute('transform',`translate(18 ${(-32+lean*.4).toFixed(1)}) rotate(${(24+lean).toFixed(1)})`);
    drag.setAttribute('d',`M${(dx+16).toFixed(0)} ${dy+3}H${Math.min(lim-4,dx+95).toFixed(0)}`);drag.style.opacity=(.35*o).toFixed(2);
    dad.nextSibling.setAttribute('x',Math.min(0,lim-28-dx).toFixed(1));/* подписи не обрезаются краем */
    does.forEach((d,i)=>{d.setAttribute('x',Math.min(0,capX-dx).toFixed(1));d.setAttribute('opacity',Math.min(1,Math.max(0,(t-1800-i*1100)/500)).toFixed(2))})};
  const shake=now=>{const d=NB.symT>=0?now-NB.symT:-1;if(d<0||d>2400){mom.removeAttribute('transform');return}
    const up=d<300?d/300:d>1900?(2400-d)/500:1,k=d<1600?1:0;mom.setAttribute('transform',`translate(${(k*Math.sin(d/30)*4).toFixed(1)} ${(-22*up).toFixed(1)}) rotate(${(k*Math.sin(d/60)*8).toFixed(1)} 0 -20)`)} // подлетает, трясётся, опускается — как в newbDuo;
  NB={el,p:p.name,raf:0,m:'',symT:-1,q:0};
  at(0,0);mood('🙂');
  if(RM){at(1,0);mood('🤬');mm('😳');walk(6000);on('3');return}
  const PH=[['ask',4400],['up',3000],['no',2600],['dad',3400],['say',2200],['down',3000],['a',6000],['back',4800]],D={dad:0,say:3400,down:5600,a:8600};let ph=0,t0=STILL!=null||!CK?performance.now():CK.start();
  const tick=now=>{const [n,dur]=PH[ph],ms=now-t0,x=Math.min(1,ms/dur);
    if(n!=='back')walk(n in D?D[n]+ms:-1);mom.classList.toggle('tooth-on',n==='no'&&x<.85);
    if(n==='ask'){at(0,0);mood('🙂');mm('😐');on(x>.05&&x<.95?'1':'');NB.symT=-1}
    else if(n==='up'){at(0,eio(x));mood(x<.5?'🙂':'😄');mm('😐');on('')}
    else if(n==='no'){at(0,1);mood(x<.25?'😄':'😟');mm('😳');on(x<.92?'4':'');if(NB.symT<0){NB.symT=RT(now);if(/^[1-4][1-8]$/.test(tooth||''))flashTooth(tooth)}}
    else if(n==='dad'){at(0,1);mood(x<.6?'😟':'😤');mm('😳');on('')}
    else if(n==='say'){at(1,0);mood('🤬');mm('😳');on(x<.95?'3':'')}
    else if(n==='down'){at(1,eio(x));mood(x<.4?'🤬':'😞');mm('😳');on('')}
    // в т. А она рядом с папой, тянется к нему — и мама с каждым шагом спокойнее
    else if(n==='a'){at(1,1,1,7*eio(Math.min(1,x*3)));mood(x<.2?'😞':'😤');mm(x<.22?'😳':x<.48?'😐':x<.75?'🙂':'😌');on(x>.55&&x<.97?'2':'')}
    else{const e=eio(x);at(2,e,1-.22*Math.sin(Math.PI*x),7*(1-Math.min(1,x*5)));mood(x<.4?'😤':x<.85?'😞':'🙂');mm(x<.3?'😌':x<.6?'🙂':'😐');on('');walk(DT-1,Math.max(0,1-x*2.2));NB.symT=-1}
    shake(RT(now));if(x>=1){ph=(ph+1)%PH.length;t0+=dur}};
  if(STILL!=null){el.classList.add('nbstill');const s0=t0;for(let t=0;t<=+STILL;t+=40)tick(s0+t);return}
  const step=now=>{if(!NB)return;tick(CK?CK.now():now);NB.raf=requestAnimationFrame(step)};NB.raf=requestAnimationFrame(step)};
const newbScene=(p,f,tooth)=>{if(NB&&NB.p===p.name)return;newbStop();BODY.classList.add('newb');
  if(NBCAST[p.name])return NBCAST[p.name].loop?newbLoop(p,f,NBCAST[p.name],tooth):newbDuo(p,NBCAST[p.name],tooth);
  const el=document.createElement('div');el.className='nbs';el.setAttribute('aria-hidden','true');A.append(el);const L=nbLay('one'),[ax,ay]=L.a,X=n=>n+ax,Y=n=>n+ay;nbPrep(el,L);
  const G={...NBG,K:NBG.K*L.f,A:[X(440),Y(300)],M:[262+L.m[0],372+L.m[1]],S:[NBG.S[0],`M300 200C380 195 ${X(435)} ${Y(230)} ${X(440)} ${Y(300)}`,`M${X(440)} ${Y(300)}C${X(330)} ${Y(320)} 350 525 290 530C200 535 100 460 90 340`]};
  const fem=p.g==='f',adj=nbAdj(f[2]),relA=nbRel(f[1]),who=nbWho(f[2])||(relA[0]||{}).w||'',sayA=(relA.find(r=>r.w===who)||{}).s||'',mF=(relA.find(r=>r.w===who)||{}).f||'',ty0=NBTYPES.find(x=>x.k===mF)||(mF?{f:mF,u:mF,a:mF,hair:false}:NBTYPES[0]),
    // обычная женщина — готовый эмодзи-брюнетка (владелец 29.12: рисованные волосы не нравятся); бабушка — своя
    lady=ty0.hair&&NBFEM.test(who)?(who==='бабушка'?'👵🏻':'👩🏻'):'',ty=lady?{f:lady,u:lady,a:lady,b:lady,hair:false}:ty0,face0=ty.f,faceU=ty.u||ty.f,faceA=ty.a,faceB=ty.b||ty.f;
  const dream=adj.length?'Так хочется быть '+(adj.length>1?nbIns(adj[0],fem)+' и '+nbIns(adj[adj.length-1],fem):nbIns(adj[0],fem)):'Так хочется в точку Б';
  const bPeople=adj.length?nbWrap(adj.map(nbPl).join(' '),22):nbWrap((f[2]&&!/^уточн/i.test(f[2])?soft(f[2]).replace(/\s*\(.*$/,''):'').trim(),22);
  const tA=f[1]&&!/^уточн/i.test(f[1])?soft(f[1]).replace(/\s*\(.*$/,'').trim():'';
  const say4=/^я /.test(sayA)?'Здесь '+sayA:sayA.charAt(0).toUpperCase()+sayA.slice(1),pc=say4.split(/,\s*/);
  const L4=pc.flatMap((c,i)=>nbWrap(c+(i<pc.length-1?',':''),26)).slice(0,4),w4=Math.min(360,Math.max(240,Math.max(...L4.map(l=>l.length))*10.5+70)),h4=Math.max(70,L4.length*22+50);
  const B4=[Math.max(w4/2+6,215),Math.min(G.h-4-h4/2,430+h4/2),w4,h4];
  const hx=G.P[0],[mx,my]=G.M;
  el.innerHTML=`<svg preserveAspectRatio="xMidYMid meet" viewBox="0 0 ${G.w} ${G.h}">`+G.S.map(d=>`<path class="nbseg" d="${d}"/>`).join('')+
    // т. Б: классные люди, подпись, «точка Б», «реальность»
    nbGrp('b',L,480,100,`<g class="nbpt">`+nbFree(480,58,.85)+
      bPeople.slice(0,2).map((l,i)=>`<text class="nbsm" x="480" y="${78+(L.st-1)*10+i*18*L.st}">${nbEsc(l)}</text>`).join('')+
      `<text class="nbbig" x="480" y="${(bPeople.length>1?140+(L.st-1)*28:118+(L.st-1)*10)+(L.t-1)*34}">точка Б</text><text class="nbsub" x="480" y="${(bPeople.length>1?164+(L.st-1)*42:142+(L.st-1)*24)+(L.t-1)*34}">реальность</text></g>`)+
    // т. А
    nbGrp('a',L,490,412,`<g class="nbpt"><text class="nbbig" x="490" y="${412+(L.t-1)*30}">точка А</text>`+nbWrap(tA,22).slice(0,2).map((l,i)=>`<text class="nbsub" x="490" y="${440+(L.t-1)*30+(L.st-1)*16+i*24*L.st}">${nbEsc(l)}</text>`).join('')+`</g>`)+
    `<g class="nbrw" data-g="m" transform="translate(${mx} ${my}) scale(${G.K})">${nbMan('nbr',face0,2,!ty.hair||!who?'n':'m')}</g>`+
    `<g class="nbmw">${nbMan('nbm','🙂',0,'n')}<text class="nbn" y="16">${nbEsc(nmOf(p))}</text></g>`+
    nbBubble('nbq1',[195,158,250,72],nbWrap(dream,24),[hx+12,G.P[1]-112])+
    nbBubble('nbq3',[Math.min(140+L.m[0],145),96+L.m[1],190,58],['Не тут-то было!'],[mx-10,my-112])+
    nbBubble('nbq2',[X(536),Y(214),124,58],['Здесь','спокойнее'],[G.A[0]+22,G.A[1]-104])+
    (sayA?nbBubble('nbq4',B4,L4,[mx-4,my+6]):'')+`</svg>`;nbFit(el,G);
  const segs=[...el.querySelectorAll('.nbseg')],lens=segs.map(s=>s.getTotalLength()),mw=el.querySelector('.nbmw'),face=mw.querySelector('.nbe');
  const rw=el.querySelector('.nbr'),rface=rw.querySelector('.nbhd .nbe'),q=n=>el.querySelector('.nbq'+n);
  if(lady){rface.style.fontSize='42px';rface.setAttribute('y',-60)}
  // нет близкого в скобках — в центре сразу зуб
  if(!who)rw.classList.add('tooth-on');
  const at=(i,x,s=1)=>{const r=segs[i].getPointAtLength(x*lens[i]);mw.setAttribute('transform',`translate(${r.x.toFixed(1)} ${r.y.toFixed(1)}) scale(${(s*G.K).toFixed(3)})`)};
  const mood=m=>{if(NB.m!==m){NB.m=m;face.textContent=m}};
  const on=(n,v)=>{const g=q(n);if(g)g.classList.toggle('on',!!v)};
  NB={el,p:p.name,raf:0,m:'',symT:-1,q:0};
  at(0,0);mood('🙂');on(1,1);
  if(RM)return;
  const QS=['1','2','4','3'],eio=x=>x<.5?2*x*x:1-(-2*x+2)**2/2;
  const toothHead=v=>{if(who)rw.classList.toggle('tooth-on',v)};
  const flash=()=>{if(/^[1-4][1-8]$/.test(tooth||''))flashTooth(tooth);else{const qd=QS[NB.q++%4];document.querySelectorAll('.tooth').forEach(t=>{if(t.dataset.f[0]===qd)flashTooth(t.dataset.f)})}};
  // голова близкого: обычная ↔ зуб; при «Не тут-то было!» — зуб, его трясёт
  const shake=now=>{const d=NB.symT>=0?now-NB.symT:-1,g=rw;/* rw — внутри масштабированной группы */if(d<0||d>1600){g.removeAttribute('transform');return}
    g.setAttribute('transform',`translate(${(Math.sin(d/30)*4).toFixed(1)} 0) rotate(${(Math.sin(d/60)*8).toFixed(1)} 0 -20)`)};
  const PH=[['wake',3000],['up',3200],['down',2600],['a',3600],['back',5400]];let ph=0,t0=STILL!=null||!CK?performance.now():CK.start();
  const tick=now=>{const [n,dur]=PH[ph],x=Math.min(1,(now-t0)/dur);
    if(n==='wake'){at(0,0);mood('🙂');on(1,x>.05&&x<.95);on(2,0);on(3,0);on(4,0);toothHead(false);rface.textContent=face0}
    else if(n==='up'){on(1,0);at(0,eio(x));if(NB.symT<0)rface.textContent=faceU;mood(x<.85?'😀':'😟');if(x>=.82&&NB.symT<0){NB.symT=RT(now);toothHead(true);flash()}on(3,x>=.82)}
    else if(n==='down'){at(1,eio(x));mood('😟');on(3,x<.45);if(x>.55){toothHead(false);rface.textContent=faceA}}
    else if(n==='a'){at(1,1);mood('😌');on(2,x>.05);on(4,x>.35)}
    else{on(2,0);on(4,0);rface.textContent=faceB;NB.symT=-1;const s=1-.28*Math.sin(Math.PI*x);at(2,eio(x),s);mood(x<.85?'😇':'🙂')}
    shake(RT(now));if(x>=1){ph=(ph+1)%PH.length;t0+=dur}};
  // ?nbt=мс — неподвижный кадр через столько-то мс от начала цикла (для скриншотов)
  if(STILL!=null){el.classList.add('nbstill');const s0=t0;for(let t=0;t<=+STILL;t+=40)tick(s0+t);
    const dt=NB.symT>=0?s0+ +STILL-NB.symT:-1,red=dt>=0&&dt<2000&&Math.floor(dt/500)%2===0;BODY.classList.add('nbstillf');
    if(!red)document.querySelectorAll('.tooth.flash').forEach(t=>t.classList.remove('flash'));return}
  const step=now=>{if(!NB)return;tick(CK?CK.now():now);NB.raf=requestAnimationFrame(step)};
  NB.raf=requestAnimationFrame(step)};
const p={name:P.n,g:P.g};newbScene(p,P.f,P.z);
return {el:NB.el,wrap:nbWrap,bubble:nbBubble,stop:newbStop}};

// что на сценке можно править: ключ, название, элементы, вид (t — надпись, b — пузырь, f — рисунок), когда это видно (мс от начала)
const parts=(el,P)=>{const kind=P.n==='Рита'?'loop':P.n==='Вика и Тимур'?'duo':'one',q=s=>[...el.querySelectorAll(s)],out=[],add=(k,n,els,v,ms,one)=>{if(els.length)out.push({k,n,els,v,ms,one})};
  const T={one:{q1:1500,q3:6000,q2:11600,q4:11600,a:11600},duo:{q1:1500,q3:6500,a:12800},loop:{q1:2000,q4:8600,q3:14600,q2:23000,a:22600}}[kind];
  const NQ={one:{q1:'Мысль героя',q3:'«Не тут-то было!»',q2:'Герой в точке А',q4:'Близкий в точке А'},duo:{q1:'Мысль героев',q3:'«Не тут-то было!»'},loop:{q1:'Мысль героини',q4:'«Не тут-то было!»',q3:'Ругань',q2:'Мама успокоилась'}}[kind];
  Object.keys(NQ).forEach(k=>add(k,'💬 '+NQ[k],q('.nb'+k),'b',T[k]));
  add('nm','Имя',q('.nbn'),'t',T.q1,true);
  const B=el.querySelector('[data-g=b]');add('bp','Пятеро в точке Б',[...B.querySelectorAll('g')].filter(g=>g.querySelector(':scope>.nbd')).slice(0,1),'f',T.a);
  add('bw','Слова точки Б',q('[data-g=b] .nbsm,[data-g=b] .nbmid'),'t',T.a);add('bt','«точка Б»',q('[data-g=b] .nbbig'),'t',T.a);add('br','«реальность»',q('[data-g=b] .nbsub'),'t',T.a);
  add('at',kind==='duo'?'Крупное слово внизу':'«точка А»',q('[data-g=a] .nbbig'),'t',T.a);add('aw',kind==='duo'?'Второе слово внизу':'Слова точки А',q('[data-g=a] .nbsub,[data-g=a] .nbmid'),'t',T.a);
  add('mf','Близкий в центре',q('[data-g=m]'),'f',T.a);add('ml','Подпись близкого',q('.nbrl').filter(e=>!e.closest('[data-g=h]')),'t',T.a);
  add('th','Зуб вместо головы',q('[data-g=m] .nbtooth'),'z',T[kind==='loop'?'q4':'q3']);
  if(kind==='duo'){add('hf','Муж',q('[data-g=h]>g').slice(0,1),'f',T.a);add('wv','Красные волны',q('.nbwv'),'f',T.a);add('hl','Подпись мужа',q('[data-g=h] .nbrl'),'t',T.a);add('hn','«опасный»',q('[data-g=h] .nbsm'),'t',T.a)}
  if(kind==='loop'){add('hf','Папа',q('.nbdad'),'f',T.a);add('dr','След за папой',q('.nbdrag'),'f',T.a);add('hl','Подпись папы',q('.nbpa .nbrl'),'t',T.a,true);q('.nbdo').forEach((e,i)=>add('d'+i,'Папа: '+e.textContent,[e],'t',T.a,true))}
  out.forEach(o=>{if(o.v==='t'||o.v==='b'){const t=o.v==='b'?[...o.els[0].querySelectorAll('text')]:o.els;o.t0=t.map(e=>e.textContent).join('\n');o.fs=parseFloat(getComputedStyle(t[0]).fontSize);o.lh=t.length>1?t[1].getAttribute('y')-t[0].getAttribute('y'):o.fs*1.2}});return out};

const put=(o,e,api)=>{const g=o.els[0];
  if(o.v==='z'){g.closest('svg').classList.toggle('nozub',!!e.h);return}
  o.els.forEach(x=>{x.style.display=e.h?'none':''});if(e.h)return;
  if(o.v==='b'){if(e.t==null&&!e.s&&!e.x&&!e.y)return;
    const [cx,cy,w0,h0]=g.dataset.c.split(',').map(Number),t=g.dataset.t.split(',').map(Number),ls=(e.t??o.t0).split('\n'),s=e.s||1,css=g.querySelector('text').style.cssText;let w=w0,h=h0;
    if(e.t!=null||e.s){const m=document.createElement('canvas').getContext('2d');m.font=`600 ${o.fs*s}px Inter,sans-serif`;w=Math.max(96,Math.max(...ls.map(l=>m.measureText(l).width))*(ls.length>2?1.12:1.08)+52);h=ls.length*22*s+(ls.length>2?50:36)}
    const y=cy+h0/2-h/2+(e.y||0),x=cx+(e.x||0),d=document.createElementNS('http://www.w3.org/2000/svg','g');d.innerHTML=api.bubble('z',[x,y,w,h],ls,t);g.replaceChildren(...d.firstChild.childNodes);
    g.querySelectorAll('text').forEach((n,i)=>{n.style.cssText=css;n.style.fontSize=o.fs*s+'px';n.setAttribute('y',y+(i-(ls.length-1)/2)*22*s)});return}
  o.els.forEach(x=>{x.style.translate=e.x||e.y?`${e.x||0}px ${e.y||0}px`:''});
  if(o.v!=='t')return;const s=e.s||1;if(s!==1)o.els.forEach(x=>{x.style.fontSize=o.fs*s+'px'});
  if(e.t!=null){const ls=o.one?[e.t.replace(/\s*\n\s*/g,' ')]:e.t.split('\n');o.els.slice(1).forEach(x=>{x.textContent=''});g.textContent='';
    if(ls.length===1)g.textContent=ls[0];else ls.forEach((l,i)=>{const n=document.createElementNS('http://www.w3.org/2000/svg','tspan');n.setAttribute('x',g.getAttribute('x')||0);if(i)n.setAttribute('dy',o.lh*s);n.textContent=l;g.append(n)})}
  else if(s!==1)o.els.forEach((x,i)=>{if(i)x.setAttribute('y',+o.els[0].getAttribute('y')+i*o.lh*s)})};

const make=(A,i,{e={},still=null,clock=null}={})=>{const api=scene(A,PEOPLE[i],still,clock),list=parts(api.el,PEOPLE[i]);list.forEach(o=>put(o,e[o.k]||{},api));return {...api,list}};
// правки владельца 30.12 (со страницы «Правка четырёх диагностик»)
const EDITS=[{br:{h:1},bw:{s:1.25},aw:{t:'жалкие ноющие'},nm:{t:'Антоша'},bt:{s:.7},at:{s:.85},q2:{x:15,y:-10}},
 {bt:{s:.75},br:{h:1},aw:{t:'тревожные и\nзамороченные'}},
 {nm:{t:'Света и сын'}},
 {bt:{s:.8},br:{h:1},aw:{t:'больные и старые'}}];

/* Все четыре вместе: у сценок разная длина, поэтому у каждой своё время, сжатое или растянутое под общий круг в 25 с.
   Общие моменты: 3.6 пошли в т. Б, 6.4 «Не тут-то было!», 11.4 пошли в т. А, 14.2 пришли, с 20 обратно. Пары [общее, своё], с. */
const CYC=25,one=[[0,0],[3.6,3],[6.4,5.63],[7,6.15],[11.4,6.2],[14.2,8.8],[20,12.4],[25,17.8]],
 WARP=[one,one,[[0,0],[3.6,3.2],[6.4,5.83],[7,6.35],[11.4,7.15],[14.2,9.4],[18.4,14],[21,16.8],[25,21.6]],
  [[0,0],[3.6,4.4],[6.4,7.4],[8.6,10],[9.9,13.4],[11.4,15.6],[14.2,18.6],[20.5,24.6],[25,29.4]]];
let G=0,last=0;const beat=()=>{const n=performance.now();if(last)G+=Math.min(100,n-last)/1000;last=n;return G}; // вкладка спала — круг продолжается с того же места
const clockOf=i=>{const w=WARP[i],len=w[w.length-1][1];return {start:()=>Math.floor(beat()/CYC)*len*1000,now:()=>{const g=beat(),c=Math.floor(g/CYC),t=g-c*CYC;let k=1;while(k<w.length-1&&t>w[k][0])k++;const [a,A]=w[k-1],[b,B]=w[k];return (c*len+A+(B-A)*(t-a)/(b-a))*1000}}};
// все четыре сразу, в одном темпе; cells — четыре блока на странице
const together=cells=>{const L=[...cells].map((c,i)=>make(c,i,{e:EDITS[i],clock:clockOf(i)}));return ()=>L.forEach(s=>s.stop())};
return {PEOPLE,EDITS,make,together,time:()=>G%CYC}})();
