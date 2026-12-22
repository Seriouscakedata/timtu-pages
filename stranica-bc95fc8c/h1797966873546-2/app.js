import{quad}from'./quad.js';import{clamp,ss,mix,mob}from'./kit.js';import{house}from'./house.js';import{table}from'./table.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],{gsap,ScrollTrigger,Lenis}=window,B=document.body;
gsap.registerPlugin(ScrollTrigger);const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// плавная прокрутка
const lenis=new Lenis({lerp:calm?1:.11,wheelMultiplier:1.05,anchors:false});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.lagSmoothing(0);history.scrollRestoration='manual';
const go=(h,im)=>{const el=$(h);if(!el)return;const t=el.classList.contains('room')?el.offsetTop+(el.offsetHeight-innerHeight)*.74:h=='#write'?el.offsetTop+(el.offsetHeight-innerHeight)*.98:h=='#house'?el.offsetTop+innerHeight*.12:el.offsetTop;const far=Math.abs(t-scrollY)/innerHeight;lenis.scrollTo(t,{immediate:im||calm,duration:clamp(.9+far*.16,1.2,2.8),easing:x=>1-Math.pow(1-x,3.4),force:true})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();menu(false);go(a.getAttribute('href'));history.replaceState(null,'',a.hash)});
$$('[data-l]').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('cp-lang',a.dataset.l)}catch{}if(location.hash)a.href=a.href.split('#')[0]+location.hash}));
// меню
const mEl=$('.menu'),bg=$('.burger'),mi=$$('.menu-pic img');function menu(o){mEl.classList.toggle('open',o);mEl.inert=!o;bg.setAttribute('aria-expanded',o);o?lenis.stop():lenis.start();$('.bar').classList.toggle('m',o)}
bg.onclick=()=>menu(!mEl.classList.contains('open'));const mp=i=>mi.forEach((x,k)=>x.classList.toggle('on',k==i));mp(0);$$('.menu nav a').forEach((a,i)=>{a.onmouseenter=a.onfocus=()=>mp(i)});
// указатель
const M={x:.62,y:.52},Mt={x:.62,y:.52};let used=false;addEventListener('pointermove',e=>{used=true;Mt.x=e.clientX/innerWidth;Mt.y=1-e.clientY/innerHeight},{passive:true});
// секции
const secs=$$('main>section');let geo=[];const measure=()=>{geo=secs.map(el=>({el,t:el.offsetTop,h:el.offsetHeight,d:+el.dataset.dial}))};measure();addEventListener('resize',()=>{measure();ScrollTrigger.refresh()});new ResizeObserver(measure).observe($('main'));
const G=s=>geo.find(g=>g.el==s),prog=g=>clamp((scrollY-g.t)/Math.max(1,g.h-innerHeight)),seen=g=>scrollY+innerHeight>g.t-10&&scrollY<g.t+g.h+10;
const S={},el={hero:$('.hero'),house:$('.house'),r1:$('.r1'),r2:$('.r2'),r3:$('.r3'),table:$('.table'),rules:$('.rules'),write:$('.write')};
const intro={v:0};
async function boot(){
 const ready=quad($('#gl-hero'),'hero',['spring-wide.webp','spring-mask.webp','logo-ivory.svg'],(gl,u,W,H)=>{const a=W/H,lw=a>1?Math.min(.6,.96/a):.9,lh=lw*a/2.236;gl.uniform4f(u('L'),.5,a>1?.975-lh/2:.815,lw,lh);gl.uniform1f(u('FX'),.527)}).catch(()=>null);
 S.hero=await Promise.race([ready,new Promise(r=>setTimeout(r,7000))]);if(!S.hero){B.classList.add('nogl');ready.then(x=>S.hero=x)}
 await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]);
 setTimeout(()=>{B.classList.remove('loading');gsap.to(intro,{v:1,duration:calm?.1:2.8,ease:'power2.inOut'});if(!calm){gsap.from('.leo',{xPercent:46,autoAlpha:0,duration:3.2,delay:.7,ease:'power3.out'});gsap.from('.tag>*',{yPercent:60,autoAlpha:0,duration:1.4,stagger:.16,delay:1.5,ease:'power3.out'});gsap.from('.enter',{autoAlpha:0,duration:1,delay:2.2})}if(location.hash)go(location.hash,true)},calm?0:700);
 const lazy=window.requestIdleCallback||(f=>setTimeout(f,300));
 const mk=(k,f)=>{try{S[k]=f()}catch(e){console.error(k,e);S[k]=null}};
 lazy(()=>{mk('house',()=>house($('#gl-house'),$('.tags'),go));setTimeout(()=>{$$('.paint').forEach(async c=>{const n=c.dataset.p,k={monet:'r1',renoir:'r2',cana:'r3'}[n];S[k]=await quad(c,n,[`${n}-wide.webp`]).catch(()=>null)});setTimeout(()=>mk('table',()=>table($('#gl-table'))),500)},400)});
}
boot();
// чернила: текст проступает по словам
$$('.ink').forEach(p=>{p.setAttribute('aria-label',p.textContent);p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<span class="w" aria-hidden="true">${w}</span>`).join(' ');if(calm)gsap.set(p.children,{opacity:1});else gsap.to(p.children,{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:p,start:'top 86%',end:'bottom 58%',scrub:.5}})});
if(!calm){
 gsap.to('.sign b',{clipPath:'inset(-20% -10% -20% -5%)',duration:1.9,ease:'power1.inOut',scrollTrigger:{trigger:'.sign',start:'top 80%'}});gsap.from('.sign svg',{scale:0,duration:.6,delay:1.7,ease:'back.out(2.4)',scrollTrigger:{trigger:'.sign',start:'top 80%'}});
 gsap.from('.dear',{xPercent:-7,ease:'none',scrollTrigger:{trigger:'.letter',start:'top bottom',end:'top top',scrub:true}});
 $$('.patch').forEach(p=>gsap.fromTo(p,{y:90},{y:-70,ease:'none',scrollTrigger:{trigger:p.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
 gsap.from('.w-n',{y:90,ease:'none',scrollTrigger:{trigger:'.past',start:'top bottom',end:'bottom bottom',scrub:true}});gsap.from('.w-t',{y:230,ease:'none',scrollTrigger:{trigger:'.past',start:'top bottom',end:'bottom bottom',scrub:true}});
 gsap.from('.next',{rotate:7,y:120,transformOrigin:'100% 100%',duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.next',start:'top 92%'}});
 gsap.from('.acts li',{yPercent:34,autoAlpha:0,duration:.9,stagger:.09,ease:'power3.out',scrollTrigger:{trigger:'.acts',start:'top 82%'}});
 gsap.from('.flogo',{clipPath:'inset(0 0 100% 0)',yPercent:22,duration:1.6,ease:'power3.out',scrollTrigger:{trigger:'footer',start:'top 72%'}});
}else gsap.set('.sign b',{clipPath:'none'});
// ставни приоткрываются сами и распахиваются на стук
const wn=$('.w-n');let rest='-16deg';wn.style.setProperty('--o',rest);if(!calm)ScrollTrigger.create({trigger:wn,start:'top 45%',onEnter:()=>{rest='-58deg';sh(rest)},onLeaveBack:()=>{rest='-16deg';sh(rest)}});const sh=o=>gsap.to(wn,{'--o':o,duration:1.1,ease:'power3.out'});wn.onmouseenter=()=>sh('-80deg');wn.onmouseleave=()=>sh(rest);
// альбом-барабан
const al=$('.album'),ring=$('.drum');let ang=0,av=0,step=0,built=false,drag=null,aopen=false;
function build(){built=true;const hv=Math.min(innerHeight*.5,innerWidth*.64),tall=[6,7,10,13,14,17,18],ws=[...Array(20)].map((_,i)=>hv*(tall.includes(i)?.667:1.5)+hv*.09),tot=ws.reduce((a,b)=>a+b),r=tot/6.2832;let a=0;ring.innerHTML='';ws.forEach((w,i)=>{const d=(a+w/2)/tot*360;a+=w;const f=document.createElement('figure');f.innerHTML=`<img alt="" src="n${String(i).padStart(2,'0')}s.webp">`;f.style.transform=`rotateY(${d}deg) translateZ(${r}px)`;ring.append(f)});ring.dataset.r=r;ang=-ws[0]/2/tot*360}
const alb=o=>{aopen=o;if(o&&!built)build();al.classList.toggle('open',o);al.inert=!o;B.classList.toggle('lock',o);if(o){lenis.stop();av=-3.2;sh('-105deg');$('.al-x').focus()}else{lenis.start();sh(rest);wn.focus({preventScroll:true})}};
wn.onclick=()=>{gsap.fromTo(wn.querySelector('.pane'),{x:-3},{x:0,duration:.45,ease:'elastic.out(3,.2)'});setTimeout(()=>alb(true),430)};$('.al-x').onclick=()=>alb(false);addEventListener('keydown',e=>{if(e.key=='Escape'){aopen&&alb(false);menu(false)}if(aopen&&/Arrow(L|R)/.test(e.key))av+=e.key=='ArrowLeft'?1.6:-1.6});
al.onpointerdown=e=>{if(!e.target.closest('button')){drag=e.clientX;al.setPointerCapture(e.pointerId)}};al.onpointermove=e=>{if(drag!=null){av=(e.clientX-drag)*.05*(mob()?1.7:1);drag=e.clientX}};al.onpointerup=al.onpointercancel=()=>drag=null;al.addEventListener('wheel',e=>{av-=clamp((e.deltaY+e.deltaX)*.004,-1.2,1.2)},{passive:true});addEventListener('resize',()=>{built&&build()});
// Magic Maker: картина следует за рукой
const pk=$('.peek'),pi=pk.firstElementChild,PK={x:0,y:0,o:0,to:0};$$('.acts li').forEach(l=>{l.onpointerenter=e=>{if(e.pointerType!='mouse')return;if(PK.o<.05){PK.x=e.clientX;PK.y=e.clientY}PK.to=1;pi.style.setProperty('--x',l.style.getPropertyValue('--x'));pi.style.setProperty('--y',l.style.getPropertyValue('--y'))}});$('.acts').onpointerleave=()=>PK.to=0;
// брелоки качаются от руки
const keys=$$('.keys a').map(e=>({e,a:0,v:0}));$('.keys').addEventListener('pointermove',e=>{const k=keys.find(k=>k.e.contains(e.target));if(k)k.v+=clamp(e.movementX*-.09,-2.2,2.2)});
// сцены, управляемые прокруткой
const q={caps:$$('.caps>*'),track:$('.track'),leo:$('.walk img'),figs:$$('.track figure img'),nums:$$('.track b'),needle:$('.needle'),dial:$$('.dial>a'),where:$('.where'),bar:$('.bar'),aw:$('.awning'),sky:$('.sky'),ht:$('.house-t'),hs:$('.house-s'),hh:$('.hint'),fl:$('.flood'),hl:$('.leo'),tag:$('.tag'),ent:$('.enter')};
const rt=k=>{const e=el[k].querySelector('.room-t');return[e,e.querySelector('h2'),e.querySelector('small'),e.querySelector('em')]},RT={r1:rt('r1'),r2:rt('r2'),r3:rt('r3')};
const env={p:$('.e-letter'),f:$('.e-flap'),s:$('.e-seal'),fr:$('.e-front'),b:$('.e-back'),all:$('.env'),w:$('.wr-t'),t:$('.write .body'),k:$('.keys'),m:$('.mail')};
let nd=-90,px=0,lean=0,F=0;const names=['door','journeys','dinners','magic','write'],lab=$$('.menu nav a').map(a=>a.lastChild.textContent);
q.dial.forEach((a,i)=>{a.onmouseenter=()=>q.where.textContent=lab[i]});
function frame(time){
 lenis.raf(time*1000);const t=time;F++;
 if(!used||mob()){Mt.x=.5+Math.sin(t*.45)*.26;Mt.y=.56+Math.sin(t*.7)*.12}M.x+=(Mt.x-M.x)*.07;M.y+=(Mt.y-M.y)*.07;
 const y=scrollY,vh=innerHeight;B.classList.toggle('top0',y<vh*.7);
 for(const g of geo){const k=Object.keys(el).find(k=>el[k]==g.el);if(!k||!seen(g))continue;const p=k=='house'?clamp((y-g.t)/(g.h-vh*1.6)):prog(g);
  if(k=='hero'){S.hero&&S.hero.draw(t,p,M,intro.v);q.hl.style.transform=`translate3d(${-p*30+(M.x-.5)*-1.6}vw,${p*14+Math.sin(t*1.3)*.25}vh,0) scale(${1+p*.35})`;q.hl.style.opacity=intro.v<1?'':1-ss(.45,.85,p);const o=1-ss(.05,.32,p);q.tag.style.opacity=o;q.ent.style.opacity=o;q.tag.style.visibility=q.ent.style.visibility=o<.02?'hidden':''}
  if(k=='house'){const pre=clamp((y+vh-g.t)/vh);S.house&&S.house.draw(t,p,M);q.sky.style.opacity=1-ss(.8,1,p);q.ht.style.opacity=ss(.3,1,pre)*(1-ss(.2,.42,p));q.ht.style.transform=`translate3d(${(M.x-.5)*-1.2}vw,${(1-pre)*10-ss(0,.45,p)*16}vh,0)`;const o=ss(.85,1,pre)*(1-ss(.1,.26,p));q.hs.style.opacity=q.hh.style.opacity=o;q.fl.style.opacity=ss(.86,.985,p)}
  if(k in RT){S[k]&&S[k].draw(t,p,M);const a=ss(.4,.72,p),R=RT[k];R[1].style.transform=`translate3d(0,${(1-a)*46}%,0)`;R[1].style.opacity=a<.01?0:1;R[1].style.clipPath=a>.999?'none':`inset(-30% -5% ${(1-a)*100}% -5%)`;R[2].style.opacity=R[3].style.opacity=ss(.6,.78,p);if(k=='r2')q.aw.style.transform=`translate3d(0,${-ss(.02,.56,p)*(innerWidth<821?96:89)}%,0)`}
  if(k=='rules'){const w=q.track.scrollWidth-innerWidth+(mob()?0:innerWidth*.02),x=ss(0,1,p)*.12*w+p*.88*w,v=x-px;px=x;q.track.style.transform=`translate3d(${-x}px,0,0)`;lean+=(clamp(v*.05,-1,1)-lean)*.1;const s=x/innerWidth;q.leo.style.transform=`translate3d(${p*(mob()?54:68)}vw,${Math.abs(Math.sin(s*15))*-.9*Math.min(1,Math.abs(lean)*3)}vh,0) scaleX(${-1}) rotate(${Math.sin(s*15)*1.1*lean}deg)`;q.figs.forEach((f,i)=>{const c=(i*(mob()?.92:.78)+.5)-s;f.style.transform=`translate3d(${clamp(c,-1,1)*-9}%,0,0)`})}
  if(k=='table'){S.table&&S.table.draw(t,p,M);[[.03,.24],[.28,.47],[.52,.69],[.78,2]].forEach(([a,b],i)=>{const o=ss(a,a+.05,p)*(1-ss(b-.04,b,p)),c=q.caps[i];c.style.opacity=o;c.style.visibility=o<.01?'hidden':'visible';c.style.transform=`translate3d(0,${(1-ss(a,a+.07,p))*40-ss(b-.04,b,p)*30}px,0)`})}
  if(k=='write'){const f=ss(.1,.3,p),u=ss(.26,.5,p),z=ss(.42,.66,p),o=ss(.6,.76,p);env.s.style.transform=`rotate(${f*24}deg) translateY(${f*30}px) scale(${1-f*.25})`;env.s.style.opacity=1-ss(.12,.24,p);env.f.style.transform=`rotateX(${f*178}deg)`;env.f.style.zIndex=f>.5?0:4;env.fr.style.zIndex=3;env.s.style.zIndex=5;env.b.style.zIndex=0;env.p.style.zIndex=u>.92?6:1;
   const d=ss(.4,.62,p);env.p.style.transform=`translateY(${-u*62+z*50}%) scale(${1+z*4.4})`;[env.fr,env.b,env.f].forEach(e=>{e.style.translate=`0 ${d*110}vh`});env.p.firstElementChild.style.opacity=1-ss(.4,.52,p);
   [env.w,env.t,env.k,env.m].forEach((e,i)=>{const a=ss(.58+i*.05,.74+i*.05,p);e.style.opacity=a;e.style.visibility=a<.01?'hidden':'visible';if(e!=env.k)e.style.transform=`translate3d(0,${(1-a)*50}px,0)`});keys.forEach((k,i)=>{const a=ss(.66+i*.05,.86+i*.05,p);k.v+=-k.a*.05;k.v*=.95;k.a+=k.v;k.e.style.transform=`translate3d(0,${(1-a)*-60}vh,0) rotate(${k.a+(1-a)*16}deg)`})}
 }
 // стрелка лифта
 const dv=y-(frame.y||0);frame.y=y;if(Math.abs(dv)>1.5||F%20==0){const m=y+60;let u=geo[0];for(const g of geo)if(m>=g.t)u=g;const fl=/letter|intro|past|makes/.test(u.el.className);if(!fl)q.bar.classList.remove('away');else if(Math.abs(dv)>1.5)q.bar.classList.toggle('away',dv>0)}const mid=y+vh*.5;let cur=geo[0];for(const g of geo)if(mid>=g.t)cur=g;nd+=(cur.d-nd)*.09;q.needle.style.transform=`rotate(${nd}deg)`;
 if(F%6==0){const top=y+46;let u=geo[0];for(const g of geo)if(top>=g.t)u=g;const c=u.el.classList,dk=(c.contains('letter')||c.contains('intro')||c.contains('past')||c.contains('write')||(c.contains('r1')&&prog(u)<.36)||(c.contains('house')&&prog(u)>.7))&&top<geo.at(-1).t+geo.at(-1).h&&!mEl.classList.contains('open');q.bar.classList.toggle('dark',dk);q.dial.forEach((a,i)=>a.classList.toggle('on',cur.d==-72+i*36))}
 PK.o+=(PK.to-PK.o)*.12;if(PK.o>.01){PK.x+=(M.x*innerWidth-PK.x)*.2;PK.y+=((1-M.y)*vh-PK.y)*.2;pk.style.opacity=PK.o;pk.style.transform=`translate3d(${PK.x+40}px,${PK.y-pk.offsetHeight*.55}px,0) scale(${.7+PK.o*.3}) rotate(${(Mt.x-M.x)*50}deg)`}else pk.style.opacity=0;
 if(aopen){ang+=av;av*=.94;if(drag==null&&Math.abs(av)<.03)av=-.03;ring.style.transform=`translateZ(${-ring.dataset.r}px) rotateY(${ang}deg)`}
}
gsap.ticker.add(frame);window.__cp={S,go,geo,lenis};
