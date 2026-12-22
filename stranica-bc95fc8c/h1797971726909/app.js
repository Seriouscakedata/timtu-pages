import{quads}from'./quad.js';import{clamp,ss,mix,mob,Q}from'./util.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],B=document.body;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(pointer:coarse)').matches;history.scrollRestoration='manual';
// мышь: мягкая прокрутка; палец: родная прокрутка телефона, её никто не тормозит
const lenis=!touch&&!calm&&window.Lenis?new window.Lenis({lerp:.17,wheelMultiplier:1.1,anchors:false}):null;
// размеры меряются один раз, а не на каждом кадре
const secs=$$('main>section'),hero=$('.hero .stick');let geo=[],V=1,Wd=0,end=0;
function measure(){V=hero.offsetHeight;Wd=innerWidth;geo=secs.map(e=>{const t=e.offsetTop,h=e.offsetHeight;return{e,k:e.dataset.k,t,h,d:+e.dataset.dial,s:t+(e.dataset.k=='r3'?V*.55:0)}});end=geo.at(-1).t+geo.at(-1).h}
const by=k=>geo.find(g=>g.k==k);
// один холст на картины, один на объёмные сцены
const qs=quads(),slots={};$$('.gl').forEach(e=>slots[e.dataset.g]=e);let R3=null,sc={};
const put=(cv,slot)=>{if(cv.parentNode!=slot)slot.append(cv)};
function resize(){measure();qs&&qs.size(Wd,V);if(R3){R3.setPixelRatio(Q.dpr());R3.setSize(Wd,V,false);for(const k in sc)sc[k].size(Wd,V)}}
let lw=innerWidth,rt=0;addEventListener('resize',()=>{if(touch&&innerWidth==lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(resize,120)});new ResizeObserver(()=>measure()).observe($('main'));
// переходы: рядом — плавно, далеко — занавес закрылся и открылся уже в нужной комнате
const at={'#house':['house',.02],'#journeys':['r1',.46],'#dinners':['r2',.62],'#seat':['table',.84],'#magic':['r3',.76],'#write':['write',.97]};
function where(h){const a=at[h];if(a){const g=by(a[0]);return g.t+(a[0]=='house'?V*.12:a[0]=='table'?(g.h-V*1.4)*a[1]:(g.h-V)*a[1])}const e=$(h);return e?e.getBoundingClientRect().top+scrollY-(h=='#past'||h=='#makes'?V*.03:h=='#next'?V*.22:h=='#order'?V*.4:0):null}
const veil=$('.veil');let busy=false;
function jump(y){lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y)}
function go(h,im){const y=where(h);if(y==null||busy)return;const far=Math.abs(y-scrollY)/V;
 if(im||calm)return jump(y);
 if(far<2.2)return lenis?lenis.scrollTo(y,{duration:clamp(.7+far*.25,.8,1.3),force:true}):scrollTo({top:y,behavior:'smooth'});
 busy=true;veil.classList.add('shut');setTimeout(()=>{jump(y);setTimeout(()=>{veil.classList.remove('shut');busy=false},140)},520)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();menu(false);go(a.getAttribute('href'));history.replaceState(null,'',a.hash)});
$$('[data-l]').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('cp-lang',a.dataset.l)}catch{}if(location.hash)a.href=a.href.split('#')[0]+location.hash}));
// меню — план дома
const mEl=$('.menu'),bg=$('.burger'),mi=$$('.menu-pic img'),rows=$$('.menu nav>div');
function menu(o){if(o==mEl.classList.contains('open'))return;if(o)mi.forEach(x=>x.dataset.src&&(x.src=x.dataset.src,delete x.dataset.src));mEl.classList.toggle('open',o);mEl.inert=!o;bg.setAttribute('aria-expanded',o);lenis&&(o?lenis.stop():lenis.start());$('.bar').classList.toggle('m',o)}
bg.onclick=()=>menu(!mEl.classList.contains('open'));const mp=i=>mi.forEach((x,k)=>x.classList.toggle('on',k==i));mp(0);rows.forEach((a,i)=>{a.onmouseenter=()=>mp(i);a.addEventListener('focusin',()=>mp(i))});
// часы: на телефоне касание открывает план дома, на компьютере цифра ведёт в комнату
const dial=$('.dial'),dA=$$('.dial>a'),wh=$('.where'),names=rows.map(r=>{const a=r.querySelector('a');return a.dataset.n});
dial.addEventListener('click',e=>{if(touch||mob()){e.preventDefault();e.stopPropagation();menu(!mEl.classList.contains('open'))}},true);
let room=-2,hovd=-1;const label=()=>{const i=hovd>=0?hovd:room;if(i>=0)wh.textContent=names[i]};dA.forEach((a,i)=>{a.onmouseenter=()=>{hovd=i;label()};a.onmouseleave=()=>{hovd=-1;label()}});
// указатель
const M={x:.62,y:.52},Mt={x:.62,y:.52};let used=false,px=0,py=0;addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;used=true;px=e.clientX;py=e.clientY;Mt.x=px/Wd;Mt.y=1-py/V},{passive:true});
// появление: один раз, силами видеокарты
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('.rv').forEach(e=>io.observe(e));
const io2=new IntersectionObserver(l=>l.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)));$$('.gobo').forEach(e=>io2.observe(e));
// загрузка: сначала первый экран, остальное тихо подвозится, пока он на виду
let intro=0,t0=0;const idle=()=>new Promise(r=>(window.requestIdleCallback||(f=>setTimeout(f,60)))(r,{timeout:400}));
async function boot(){
 resize();const m=mob()?'-m':'';
 const ready=qs?qs.add('hero',m?['spring-m.webp','spring-mask-m.webp','logo-ivory.svg']:['spring-wide.webp','spring-mask.webp','logo-ivory.svg'],(gl,u,W,H)=>{const a=W/H,lw=a>1?Math.min(.6,.96/a):.9,lh=lw*a/2.236;gl.uniform4f(u('L'),.5,a>1?.975-lh/2:.815,lw,lh);gl.uniform1f(u('FX'),m?.5:.527)}).catch(()=>null):null;
 await Promise.race([Promise.all([ready,Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1200))])]),new Promise(r=>setTimeout(r,6000))]);
 if(!qs)B.classList.add('nogl');
 B.classList.remove('loading');t0=performance.now();if(location.hash){measure();go(location.hash,true)}
 await new Promise(r=>{setTimeout(r,location.hash?50:2500);addEventListener('scroll',r,{once:true,passive:true})});
 try{const[k,{house}]=await Promise.all([import('./kit.js'),import('./house.js')]);await idle();
  const cv=document.createElement('canvas'),R=k.renderer(cv);R.setPixelRatio(Q.dpr());R.setSize(Wd,V,false);await idle();const E=k.env(R);await idle();
  const h=await house(R,E,slots.house.parentElement,$('.tags'),go);h.size(Wd,V);await R.compileAsync(h.S,h.C);R3=R;sc.house=h;slots.house.classList.add('on');await idle();
  if(qs)await qs.add('monet',[`monet${m||'-wide'}.webp`],(gl,u,W,H)=>{const a=W/H;a>1?gl.uniform4f(u('W'),.25,.35,a*.5-.4,-.01):gl.uniform4f(u('W'),Math.min(a*.355,.19),H/W>1.8?.195:.175,0,H/W>1.8?.15:.17)});await idle();
  const{table}=await import('./table.js');const t=await table(R,E,slots.table.parentElement);t.size(Wd,V);await R.compileAsync(t.S,t.C);sc.table=t;slots.table.classList.add('on');await idle();
 }catch(e){console.error(e);B.classList.add('no3d')}
 if(qs)for(const n of['renoir','cana']){await qs.add(n,[`${n}${m||'-wide'}.webp`]);await idle()}
}
// ставни
const wn=$('.w-n');wn.addEventListener('click',()=>{wn.classList.add('knock');setTimeout(()=>{alb(true);wn.classList.remove('knock')},420)});
// альбом-барабан
const al=$('.album'),ring=$('.drum');let ang=0,av=0,built=false,drag=null,aopen=false,rr=0;
function build(){built=true;const hv=Math.min(innerHeight*.5,innerWidth*.64),tall=[6,7,10,13,14,17,18],ws=[...Array(20)].map((_,i)=>hv*(tall.includes(i)?.667:1.5)+hv*.09),tot=ws.reduce((a,b)=>a+b);rr=tot/6.2832;let a=0;ring.innerHTML='';ws.forEach((w,i)=>{const d=(a+w/2)/tot*360;a+=w;const f=document.createElement('figure');f.innerHTML=`<img alt="" decoding="async" src="n${String(i).padStart(2,'0')}s.webp">`;f.style.transform=`rotateY(${d}deg) translateZ(${rr}px)`;ring.append(f)});ang=-ws[0]/2/tot*360}
const alb=o=>{aopen=o;if(o&&!built)build();al.classList.toggle('open',o);al.inert=!o;B.classList.toggle('lock',o);if(o){lenis&&lenis.stop();av=-3.2;$('.al-x').focus()}else{lenis&&lenis.start();wn.focus({preventScroll:true})}};
$('.al-x').onclick=()=>alb(false);addEventListener('keydown',e=>{if(e.key=='Escape'){aopen&&alb(false);menu(false)}if(aopen&&/Arrow(L|R)/.test(e.key))av+=e.key=='ArrowLeft'?1.6:-1.6});
al.onpointerdown=e=>{if(!e.target.closest('button')){drag=e.clientX;al.setPointerCapture(e.pointerId)}};al.onpointermove=e=>{if(drag!=null){av=(e.clientX-drag)*.05*(mob()?1.7:1);drag=e.clientX}};al.onpointerup=al.onpointercancel=()=>drag=null;al.addEventListener('wheel',e=>{av-=clamp((e.deltaY+e.deltaX)*.004,-1.2,1.2)},{passive:true});
// Magic Maker: мышью картина идёт за рукой, пальцем строка раскрывается
const pk=$('.peek'),pi=pk.firstElementChild,PK={x:0,y:0,o:0,to:0},acts=$$('.acts li');acts.forEach(l=>{const g=n=>l.style.getPropertyValue(n);l.onpointerenter=e=>{if(e.pointerType!='mouse')return;if(PK.o<.05){PK.x=px;PK.y=py}PK.to=1;pi.style.setProperty('--x',g('--x'));pi.style.setProperty('--y',g('--y'))};l.onclick=()=>{if(!mob())return;const o=l.classList.contains('open');acts.forEach(x=>x.classList.remove('open'));l.classList.toggle('open',!o)}});$('.acts').onpointerleave=()=>PK.to=0;
// брелоки качаются от руки и от прокрутки
const keys=$$('.keys a').map(e=>({e,a:0,v:0}));$('.keys').addEventListener('pointermove',e=>{const k=keys.find(k=>k.e.contains(e.target));if(k)k.v+=clamp(e.movementX*-.09,-2.2,2.2)});
// леопард: идёт с тобой, оборачивается, если листать назад, прыгает от касания
const leo={x:0,f:1,to:1,hop:-9,ph:0,on:0};const lE=$('.walk .cat'),lS=$('.walk .shade');lE.onclick=()=>leo.hop=T;
const fl=$('.f-leo img');
const q={wall:$('.wall'),floor:$('.floor i'),track:$('.track'),figs:$$('.track figure img'),needle:$('.needle'),bar:$('.bar'),aw:$('.awning'),sky:$('.sky'),ht:$('.house-t'),hs:$('.house-s'),hh:$('.hint'),fl:$('.flood'),hl:$('.leo'),tag:$('.tag'),ent:$('.enter'),caps:$$('.caps>*'),jt:$('.jtext'),sheet:$('.sheet')};
const RT={};for(const k of['r1','r2','r3']){const e=$('.'+k+' .room-t');RT[k]=[e.querySelector('h2'),e.querySelector('small'),e.querySelector('em')]}
const env={p:$('.e-letter'),f:$('.e-flap'),s:$('.e-seal'),fr:$('.e-front'),b:$('.e-back'),fill:$('.fillp'),eb:$('.write .eyebrow'),w:$('.wr-t'),t:$('.write .body'),k:$('.keys'),m:$('.mail')};
const o=(e,v)=>{v=Math.round(v*200)/200;if(e._o!==v){e._o=v;e.style.opacity=v;e.style.visibility=v<.01?'hidden':'visible'}},tf=(e,s)=>{if(e._t!==s){e._t=s;e.style.transform=s}};
const title=(k,a,b)=>{const R=RT[k];tf(R[0],`translate3d(0,${((1-a)*46).toFixed(1)}%,0)`);R[0].style.clipPath=a>.999?'none':`inset(-30% -5% ${((1-a)*100).toFixed(1)}% -5%)`;const v=ss(.5,1,a)*b;o(R[1],v);o(R[2],v);o(R[0],a<.02?0:b)};
let T=0,F=0,ly=0,nd=-90,still=0,slow=0,lt=0,dkw=null;
function frame(now){
 requestAnimationFrame(frame);const dt=now-lt;lt=now;lenis&&lenis.raf(now);T=now/1000;F++;const t=T,y=scrollY,dv=y-ly;ly=y;
 // стоим на месте: телефон рисует через кадр и не греется
 still=Math.abs(dv)<.5?still+1:0;const skip=touch&&still>40&&F%2;
 if(!used){Mt.x=.5+Math.sin(t*.45)*.26;Mt.y=.56+Math.sin(t*.7)*.12}M.x+=(Mt.x-M.x)*.09;M.y+=(Mt.y-M.y)*.09;
 let heavy=0;const vis=g=>y+V>g.t-4&&y<g.t+g.h+4,q3=(k,p)=>{if(!sc[k]||skip)return;put(R3.domElement,slots[k]);sc[k].draw(t,p,M);heavy=1},q2=(k,p,I)=>{if(!qs||!qs.has(k)||skip)return;put(qs.cv,slots[k]);qs.draw(k,t,p,M,I);heavy=1};
 if(t0&&!aopen&&!mEl.classList.contains('full'))for(const g of geo){if(!vis(g))continue;const p=clamp((y-g.t)/Math.max(1,g.h-V));
  switch(g.k){
  case'hero':{const I=calm?1:ss(0,2400,now-t0);q2('hero',p,I);tf(q.hl,`translate3d(${(-p*30+(M.x-.5)*-1.6).toFixed(2)}vw,${(p*14+Math.sin(t*1.3)*.25).toFixed(2)}vh,0) scale(${(1+p*.35).toFixed(3)})`);o(q.hl,1-ss(.45,.85,p));const v=1-ss(.05,.32,p);o(q.tag,v);o(q.ent,v);break}
  case'house':{const pre=clamp((y+V-g.t)/V),p=clamp((y-g.t)/(g.h-V*1.6));q3('house',p);o(q.sky,1-ss(.8,1,p));o(q.ht,ss(.3,1,pre)*(1-ss(.2,.42,p)));tf(q.ht,`translate3d(${((M.x-.5)*-1.2).toFixed(2)}vw,${((1-pre)*10-ss(0,.45,p)*16).toFixed(2)}vh,0)`);const v=ss(.85,1,pre)*(1-ss(.1,.26,p));o(q.hs,v);o(q.hh,v);o(q.fl,ss(.86,.985,p));break}
  case'letter':{const a=1-clamp((y+V-g.t-V*.35)/(V*.75));tf(q.sheet,`perspective(1400px) translate3d(0,${(a*9).toFixed(2)}vh,0) rotateX(${(a*a*34).toFixed(2)}deg)`);break}
  case'r1':q2('monet',p);title('r1',ss(.28,.42,p),1-ss(.6,.7,p));{const a=ss(.8,.94,p);o(q.jt,a);tf(q.jt,`translate3d(0,${((1-a)*40).toFixed(1)}px,0)`)}break;
  case'rules':{const n=q.figs.length-1,f=Math.min(p*n,n-.0001),i=Math.floor(f),s=i+ss(.2,.8,f-i),cw=Wd,x=s*cw;tf(q.track,`translate3d(${(-x).toFixed(1)}px,0,0)`);tf(q.wall,`translate3d(${(-(x%68)).toFixed(1)}px,0,0)`);const c=V*.13;tf(q.floor,`rotateX(74deg) translate3d(${(-(x%(c*2))).toFixed(1)}px,0,0)`);
   q.figs.forEach((e,j)=>{const d=clamp(j-s,-1,1);tf(e,`translate3d(${(d*-9).toFixed(2)}%,0,0)`)});
   if(Math.abs(dv)>1)leo.to=dv>0?1:-1;leo.f+=(leo.to-leo.f)*.14;leo.on+=(Math.min(1,Math.abs(dv)/6)-leo.on)*.12;leo.ph+=dv/V*9;const h=clamp((t-leo.hop)/.75),J=h<1?Math.sin(h*Math.PI):0,lx=p*(mob()?49:69)+J*4*leo.to,st=Math.sin(leo.ph*2);
   tf(lE,`translate3d(${lx.toFixed(2)}vw,${(-Math.abs(st)*.9*leo.on-J*13).toFixed(2)}vh,0) scaleX(${(-leo.f).toFixed(3)}) rotate(${(st*1.3*leo.on+(h<1?Math.cos(h*Math.PI)*9:0)).toFixed(2)}deg)`);tf(lS,`translate3d(${lx.toFixed(2)}vw,0,0) scale(${(1-J*.35).toFixed(3)})`);break}
  case'r2':q2('renoir',p);title('r2',ss(.3,.54,p),1);tf(q.aw,`translate3d(0,${(-ss(0,.44,p)*(mob()?96:89)).toFixed(2)}%,0)`);break;
  case'table':{const p=clamp((y-g.t)/(g.h-V*1.4)),n=by('r3');if(y<n.t+(n.h-V)*.27)q3('table',p);[[.0,.17],[.2,.37],[.4,.57],[.62,9]].forEach(([a,b],i)=>{const v=ss(a,a+.06,p)*(1-ss(b-.05,b,p));o(q.caps[i],v);tf(q.caps[i],`translate3d(0,${((1-ss(a,a+.08,p))*40-ss(b-.05,b,p)*30).toFixed(1)}px,0)`)});break}
  case'r3':if(y>g.t-4||p>0){q2('cana',p)}title('r3',ss(.5,.7,p),1);break;
  case'write':{const f=ss(.06,.28,p),u=ss(.24,.46,p),z=ss(.4,.64,p),d=ss(.38,.6,p);tf(env.s,`rotate(${(f*24).toFixed(1)}deg) translateY(${(f*30).toFixed(1)}px) scale(${(1-f*.25).toFixed(3)})`);o(env.s,1-ss(.08,.2,p));tf(env.f,`translate3d(0,${(d*110).toFixed(1)}vh,0) rotateX(${(f*178).toFixed(1)}deg)`);env.f.style.zIndex=f>.5?0:4;env.p.style.zIndex=u>.92?6:1;tf(env.fr,`translate3d(0,${(d*110).toFixed(1)}vh,0)`);tf(env.b,env.fr._t);
   tf(env.p,`translate3d(0,${(-u*62+z*50).toFixed(2)}%,0) scale(${(1+z*4.6).toFixed(3)})`);o(env.p.firstElementChild,1-ss(.38,.5,p));o(env.fill,ss(.56,.64,p));o(env.eb,1-ss(.3,.45,p));
   [env.w,env.t,env.k,env.m].forEach((e,i)=>{const a=ss(.58+i*.04,.72+i*.04,p);o(e,a);if(e!=env.k)tf(e,`translate3d(0,${((1-a)*50).toFixed(1)}px,0)`)});keys.forEach((k,i)=>{const a=ss(.64+i*.05,.84+i*.05,p);k.v+=-k.a*.05+clamp(dv*.004,-.25,.25)*(i-1||.6);k.v*=.95;k.a+=k.v;tf(k.e,`translate3d(0,${((1-a)*-60).toFixed(1)}vh,0) rotate(${(k.a+(1-a)*16).toFixed(2)}deg)`)})}
  }}
 // тяжело устройству — снижаем резкость сцен, а не плавность
 if(heavy&&still<30&&dt<200){slow=slow*.94+dt*.06;if(slow>21&&Q.s>.62&&F>90){Q.s*=.85;slow=12;resize()}}
 // часы и шапка
 const m=y+V*.5;let cur=geo[0],top=geo[0];for(const g of geo){if(m>=g.s)cur=g;if(y+40>=g.s)top=g}
 nd+=(cur.d-nd)*.12;tf(q.needle,`rotate(${nd.toFixed(1)}deg)`);
 if(F%5==0){B.classList.toggle('top0',y<by('house').t+V*.36);const i=cur.d<-80?-1:Math.round((cur.d+72)/36);if(i!=room){room=i;label();wh.style.opacity=i<0?0:1;dA.forEach((a,k)=>a.classList.toggle('on',k==i))}
  const flat=/letter|past|makes/.test(top.k);if(!flat)q.bar.classList.remove('away');else if(Math.abs(dv)>1.5)q.bar.classList.toggle('away',dv>0);
  const pp=(y-top.t)/Math.max(1,top.h-V),dk=!mEl.classList.contains('open')&&(y>end-40||top.k=='letter'||(top.k=='r1'&&pp<.2)||(top.k=='house'&&pp>.72)||(top.k=='write'&&pp>.6));if(dk!==dkw){dkw=dk;q.bar.classList.toggle('dark',dk)}}
 if(y+V>end)tf(fl,`translate3d(${(clamp((y+V-end)/V)*(mob()?58:76)).toFixed(2)}vw,${(-Math.abs(Math.sin(y/V*16))*.6).toFixed(2)}vh,0) scaleX(-1)`);
 if(!touch){PK.o+=(PK.to-PK.o)*.14;if(PK.o>.01){PK.x+=(px-PK.x)*.2;PK.y+=(py-PK.y)*.2;pk.style.opacity=PK.o;tf(pk,`translate3d(${PK.x+40}px,${PK.y-V*.24}px,0) scale(${.7+PK.o*.3}) rotate(${(Mt.x-M.x)*50}deg)`)}else if(pk._o!==0)o(pk,0)}
 if(aopen){ang+=av;av*=.94;if(drag==null&&Math.abs(av)<.03)av=-.03;ring.style.transform=`translateZ(${-rr}px) rotateY(${ang}deg)`}
}
measure();requestAnimationFrame(frame);boot();
window.__cp={go,sc,Q,by,where,get V(){return V},get R3(){return R3},jump};
