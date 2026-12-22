// Дом: настоящая 3D-сцена. Фасад собран из рельефных слоёв, двери, холл и двор смоделированы
import{THREE,clamp,ss,mix,mob,cvs,glowTex,flat,env,renderer,leafy,leaves as foliage,adder,strip,lathe,inst,tex as TX,Z}from'./kit.js';
export async function house(R,E,st,tagsEl,go){
 const cv=R.domElement,S=new THREE.Scene,C=new THREE.PerspectiveCamera(35,1,.05,90),V2=THREE.Vector2;S.environment=E;S.environmentIntensity=.35;S.fog=new THREE.Fog('#cf9b8c',24,60);
 const H=10,W=8.92,X=p=>(p/1300-.5)*W,Y=p=>(1-p/1457)*H,add=adder(S);
 const TT=[],tex=s=>{const t=TX(s);TT.push(t);return t};
 const fm=new THREE.MeshBasicMaterial({map:tex('facade.webp'),transparent:true,alphaTest:.4,fog:false,side:2});
 const basic=c=>new THREE.MeshBasicMaterial({color:c,fog:false,side:2}),trims=[],trim=c=>{const m=basic(c);m.userData=new THREE.Color(c);trims.push(m);return m};
 add(new THREE.PlaneGeometry(W,H),fm,0,H/2,0);
 const layer=(pts,z,fz)=>{const g=new THREE.ShapeGeometry(new THREE.Shape(pts.map(p=>new V2(X(p[0]),Y(p[1]))))),a=g.attributes.position,u=g.attributes.uv;for(let i=0;i<a.count;i++){u.setXY(i,a.getX(i)/W+.5,a.getY(i)/H);if(fz)a.setZ(i,fz(a.getY(i)))}return add(g,fm,0,0,z)};
 const cream=trim('#cfae94'),dark=trim('#4b4f38');
 const side=(px,y0,y1,z)=>add(strip([[X(px),Y(y0),z],[X(px),Y(y1),z]],[[X(px),Y(y0),0],[X(px),Y(y1),0]]),cream);
 layer([[478,356],[540,182],[545,128],[640,10],[700,10],[755,128],[762,182],[822,356],[808,380],[808,1008],[492,1008],[492,380]],.26);side(492,380,1008,.26);side(808,380,1008,.26);
 for(const[a,b,c]of[[20,228,140],[1075,1282,1150]]){layer([[a,362],[a+20,290],[c-60,190],[c-10,40],[c+60,40],[c+52,190],[b,290],[b,1010],[a,1010]],.17);side(a==20?b:a,362,1010,.17)}
 const top=[[466,1078],[500,1040],[550,1012],[600,1002],[650,985],[700,1002],[750,1012],[800,1040],[836,1078]],bot=[[836,1100],[800,1098],[750,1074],[700,1063],[650,1060],[600,1063],[550,1074],[505,1098],[466,1100]];
 layer([...top,...bot],.5);add(strip(top.map(p=>[X(p[0]),Y(p[1]),.5]),top.map(p=>[X(p[0]),Y(p[1])+.03,0])),dark);
 const sl=y=>mix(.55,.02,clamp((y-Y(1190))/(Y(1073)-Y(1190))));layer([[64,1073],[182,1073],[180,1130],[166,1182],[158,1192],[24,1188],[18,1168]],.02,sl);layer([[1118,1073],[1236,1073],[1282,1168],[1276,1188],[1142,1192],[1134,1182],[1120,1130]],.02,sl);
 await Z();
 // окна-комнаты
 const arch=(x0,x1,yt,yb)=>{const r=(x1-x0)/2,p=[[x0,yb]];for(let i=0;i<=18;i++){const a=Math.PI*(1-i/18);p.push([(x0+x1)/2+Math.cos(a)*r,yt-r+Math.sin(a)*r])}p.push([x1,yb]);return p};
 const reveal=(p,d)=>add(strip(p.map(q=>[...q,0]),p.map(q=>[...q,-d])),cream);
 const velvet=cvs(256,64,(g,w,h)=>{for(let x=0;x<w;x++){const f=.5+.5*Math.sin(x/w*50);g.fillStyle=`rgb(${60+f*70},${16+f*30},${24+f*32})`;g.fillRect(x,0,1,h)}});
 const defs=[[.1928,.2825,.75,.915,'monet-tall','ch-leo'],[.7152,.8072,.75,.915,'renoir-tall','ch-coupe'],[.1973,.2691,.554,.69,'cana-m','ch-girl'],[.7287,.8004,.554,.69,null,null]];
 const wins=defs.map((d,i)=>{const x0=(d[0]-.5)*W,x1=(d[1]-.5)*W,yt=(1-d[2])*H,yb=(1-d[3])*H,w=x1-x0,h=yt-yb,cx=(x0+x1)/2,cy=(yt+yb)/2;reveal(arch(x0-.02,x1+.02,yt+.02,yb),.34);
  const m=new THREE.MeshBasicMaterial({map:d[4]?tex(`${d[4]}.webp`):velvet,fog:false}),pic=add(new THREE.PlaneGeometry(w*1.5,h*1.3),m,cx,cy,-.36);
  if(d[4]=='cana-m'){m.map.repeat.set(.886,1);m.map.offset.set(.078,0)}
  let ch=null;if(d[5]){const r={'ch-leo':[443/520,.72,.22,-.17],'ch-coupe':[520/254,.36,-.22,-.02],'ch-girl':[157/520,1.02,.27,0]}[d[5]],hh=h*r[1];ch=add(new THREE.PlaneGeometry(hh*r[0],hh),new THREE.MeshBasicMaterial({map:tex(`${d[5]}.webp`),transparent:true,fog:false}),0,cy+h*r[3],-.14);ch.userData={x:cx+w*r[2],out:cx+(r[2]>0?1:-1)*(w*.5+hh*r[0]*.55)}}
  const hit=add(new THREE.PlaneGeometry(w*1.25,h*1.15),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),cx,cy,.3);hit.userData.i=i;return{m,ch,hit,cx,yb,k:0,pic}});
 await Z();
 // двери
 const dx0=(.4462-.5)*W-.02,dx1=(.5516-.5)*W+.02,dyt=2.52,dyb=.92,dc=(dx0+dx1)/2,dr=(dx1-dx0)/2;reveal(arch(dx0,dx1,dyt,dyb),.22);
 const brass=flat('#d2ab62',{metalness:1,roughness:.24});S.add(new THREE.HemisphereLight('#ffe9cf','#59513a',1.5));
 const leaf=(r,b,y0,y1,h)=>{const s=[],x1=r-b*.45,q=r-b;s.push([b,y0],[x1,y0]);if(y1)s.push([x1,y1],[b,y1]);else{for(let i=0;i<=16;i++){const a=Math.PI/2+i/16*Math.PI/2,x=r+Math.cos(a)*q,y=h-r+Math.sin(a)*q;if(x<=x1)s.push([x,y])}if(b)s.splice(2,0,[x1,h-r+Math.sqrt(q*q-(r-x1)**2)])}return new THREE.Shape(s.map(p=>new V2(...p)))};
 const leaves=[1,-1].map(k=>{const g=new THREE.Group,h=dyt-dyb;g.position.set(k>0?dx0:dx1,dyb,-.2);g.scale.x=k;
  const o2=flat('#474b20',{roughness:.42,side:2}),o3=flat('#62672f',{roughness:.36,side:2}),ex=(s,d,m,z,b)=>add(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:!!b,bevelSize:b,bevelThickness:b,bevelSegments:2}),m,0,0,z,g);
  ex(leaf(dr,0,0,0,h),.05,o2,0,0);ex(leaf(dr,.075,.74,0,h),.012,o3,.05,.01);ex(leaf(dr,.075,.08,.3),.012,o3,.05,.01);ex(leaf(dr,.075,.38,.66),.012,o3,.05,.01);
  add(new THREE.SphereGeometry(.032,20,14),brass,dr-.055,.7,.13,g);add(new THREE.CylinderGeometry(.018,.026,.06,16),brass,dr-.055,.7,.09,g).rotation.x=Math.PI/2;if(k>0)add(new THREE.BoxGeometry(.035,h-.01,.03),o3,dr,h/2-.01,.06,g);add(new THREE.BoxGeometry(.04,.19,.012),brass,dr-.055,.7,.075,g);S.add(g);return g});
 await Z();
 // холл
 const chk=cvs(256,256,g=>{g.fillStyle='#e8dcc4';g.fillRect(0,0,256,256);g.fillStyle='#4a4d27';g.fillRect(0,0,128,128);g.fillRect(128,128,128,128)});chk.wrapS=chk.wrapT=1000;chk.repeat.set(3,6);
 add(new THREE.PlaneGeometry(3,6),flat('#fff',{map:chk,roughness:.22}),dc,dyb-.005,-3.2).rotation.x=-Math.PI/2;
 const pan=cvs(512,256,(g,w,h)=>{g.fillStyle='#d9a294';g.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(const[c,l,o]of[['#b27d6f',5,0],['#f4d9cb',3,4]]){g.strokeStyle=c;g.lineWidth=l;g.strokeRect(14+i*128+o,26+o,100-o*2,150-o*2);g.strokeRect(14+i*128+o,196+o,100-o*2,44-o*2)}});
 for(const k of[-1,1])add(new THREE.PlaneGeometry(6,2.9),flat('#fff',{map:pan}),dc+k*1.5,dyb+1.45,-3.2).rotation.y=-k*Math.PI/2;
 add(new THREE.PlaneGeometry(3,6),flat('#ecdcc6'),dc,dyb+2.9,-3.2).rotation.x=Math.PI/2;
 const cur=[1,-1].map(k=>{const g=new THREE.PlaneGeometry(1.6,2.9,90,8),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*33)*.05+Math.sin(p.getX(i)*13)*.03);g.translate(.8,0,0);g.computeVertexNormals();const c=add(g,flat('#6d2632',{side:2,roughness:.6}),dc-k*1.52,dyb+1.45,-4.6);c.scale.x=k;return c});
 add(new THREE.PlaneGeometry(3.4,3),basic('#f7f1e2'),dc,dyb+1.45,-5.6);
 const ch=new THREE.Group;ch.position.set(dc,dyb+2.2,-2.6);S.add(ch);[.42,.26].forEach((r,j)=>{add(new THREE.TorusGeometry(r,.012,8,48),brass,0,j*.2,0,ch).rotation.x=Math.PI/2;for(let i=0;i<10-j*3;i++){const a=i/(10-j*3)*6.283;add(new THREE.SphereGeometry(.026,10,8),basic('#fff0cc'),Math.cos(a)*r,j*.2+.05,Math.sin(a)*r,ch)}});add(new THREE.CylinderGeometry(.008,.008,.7),brass,0,.45,0,ch);
 const hl=new THREE.PointLight('#ffe3c2',0,9,1.4);hl.position.set(dc,dyb+2,-2.4);S.add(hl);
 await Z();
 // двор: гравий, дорожка, апельсиновые деревья из рощи Боттичелли
 const grav=cvs(256,256,(g,w,h)=>{g.fillStyle='#a88b72';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.fillStyle=`hsla(${22+Math.random()*16},${20+Math.random()*18}%,${38+Math.random()*32}%,.5)`;g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*2,Math.random()*3,0,7);g.fill()}});grav.wrapS=grav.wrapT=1000;grav.repeat.set(22,16);
 add(new THREE.PlaneGeometry(90,60),flat('#d9b9a2',{map:grav,roughness:1,envMapIntensity:.2}),0,-.01,14).rotation.x=-Math.PI/2;
 const red=cvs(128,64,(g,w,h)=>{g.fillStyle='#8e2424';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){g.fillStyle=`rgba(${i%2?0:255},${i%2?0:90},60,.06)`;g.fillRect(Math.random()*w,Math.random()*h,3,1)}g.fillStyle='#c39a4e';g.fillRect(8,0,3,h);g.fillRect(w-11,0,3,h)});red.wrapT=1000;red.repeat.set(1,14);
 {const g=new THREE.PlaneGeometry(.98,26,1,130),p=g.attributes.position;for(let i=0;i<p.count;i++){const z=13-p.getY(i)+.03;p.setXYZ(i,p.getX(i),mix(.285,.012,ss(0,.55,z)),z)}g.computeVertexNormals();add(g,flat('#fff',{map:red,roughness:.95,envMapIntensity:.15,side:2}),-.005,0,0)}
 const pt=cvs(128,128,g=>{g.fillStyle='#e9c983';g.scale(128/24,128/24);const e=(x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};e(12,16.4,5.4,4.3);e(4.4,10.6,2.1,2.9,-.4);e(9,6,2.2,3.1,-.1);e(15,6,2.2,3.1,.1);e(19.6,10.6,2.1,2.9,.4)});
 const paws=[...Array(14)].map((_,i)=>{const m=new THREE.MeshBasicMaterial({map:pt,transparent:true,opacity:0,depthWrite:false,fog:false});add(new THREE.PlaneGeometry(.21,.21),m,i%2?.13:-.13,.03,7.6-i*.5).rotation.x=-Math.PI/2;return m});
 await Z();
 const stone=flat('#cdb49c'),pot=lathe([[0,0],[.2,0],[.2,.05],[.12,.1],[.2,.28],[.29,.46],[.27,.5],[0,.5]],28),fol=leafy(.52,2,28),orgs=inst(S,new THREE.SphereGeometry(.039,10,8),flat('#e08a35',{roughness:.5}),90),OM=new THREE.Matrix4;let on=0;const lm=foliage('#262d10','#8b9447'),trunk=flat('#6b4c34');
 for(const z of[2.1,4.7,7.6])for(const k of[-1,1]){const g=new THREE.Group;add(pot,stone,0,0,0,g);add(new THREE.CylinderGeometry(.03,.045,.9,8),trunk,0,.9,0,g);add(fol,lm,0,1.65,0,g);for(let i=0;i<15;i++){const a=i*2.4,y=1-i/14*2,r=Math.sqrt(1-y*y);orgs.setMatrixAt(on++,OM.makeTranslation(k*1.72+Math.cos(a)*r*.392,1.221+y*.385,z+Math.sin(a)*r*.392))}g.position.set(k*1.72,0,z);g.scale.setScalar(.74);S.add(g)}
 await Z();
 const cy=new THREE.ConeGeometry(.75,5.4,16,24),cp=cy.attributes.position;for(let i=0;i<cp.count;i++){const n=1+.13*Math.sin(cp.getY(i)*9+cp.getX(i)*7)*Math.sin(cp.getZ(i)*9);cp.setX(i,cp.getX(i)*n);cp.setZ(i,cp.getZ(i)*n)}cy.computeVertexNormals();{const u=cy.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*5,u.getY(i)*9)}const im=new THREE.InstancedMesh(cy,foliage('#1c2412','#5d6a38'),22),M=new THREE.Matrix4;for(let i=0;i<22;i++){const k=i%2?1:-1,j=i>>1,s=.7+((j*37)%10)/16;M.makeScale(s,s*1.12,s).setPosition(k*(5.6+j*1.25),2.7*s*1.12,-2.2+((j*53)%7)*.55-j*.3);im.setMatrixAt(i,M)}S.add(im);
 // огни
 const gt=glowTex(),gl=[],glow=(x,y,z,s,k)=>{const o=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,blending:THREE.AdditiveBlending,transparent:true,opacity:0,depthWrite:false,fog:false}));o.position.set(x,y,z);o.scale.setScalar(s);S.add(o);gl.push([o,k])};
 for(const[x,y,s,k]of[[506,1185,2.1,0],[793,1185,2.1,.08],[51,1213,1.2,.2],[194,1210,1.2,.24],[1105,1210,1.2,.28],[1248,1213,1.2,.32]])glow(X(x),Y(y),.3,s,k);
 for(const[i,x]of[138,298,433,865,998,1161].entries())glow(X(x),Y(i%5?316:308),.3,.75,.4+i*.05);
 const lamps=[-1.1,1.1].map(x=>{const l=new THREE.PointLight('#ffb766',0,7,1.6);l.position.set(x,2.1,.9);S.add(l);return l});
 let w,h,z0;const size=(a,b)=>{w=a;h=b;C.aspect=w/h;C.updateProjectionMatrix();z0=Math.max(22.6,9.5/(.63*C.aspect))};size(innerWidth,innerHeight);
 const ray=new THREE.Raycaster,ptr=new V2;let hov=-1,last=0,mx=0,my=0;
 const pick=e=>{const r=cv.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(ptr,C);const i=ray.intersectObjects(wins.map(o=>o.hit))[0];return i?i.object.userData.i:-1};
 st.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){hov=pick(e);st.style.cursor=hov>=0&&hov<3?'pointer':''}});st.addEventListener('pointerleave',()=>hov=-1);st.addEventListener('click',e=>{if(e.target.closest('a'))return;const i=pick(e);if(i>=0&&i<3&&last<.5)go(['#journeys','#dinners','#magic'][i])});
 const tags=[...tagsEl.children],v=new THREE.Vector3,A=new THREE.Color('#8f7680'),B=new THREE.Color('#fff3e6'),tint=new THREE.Color;
 for(const t of TT){await t.ready;await Z();R.initTexture(t)}
 return{S,C,size,draw(t,p,m){last=p;mx+=(m.x-.5-mx)*.05;my+=(m.y-.5-my)*.05;
  const e1=ss(0,.62,p),e2=ss(.58,.97,p),e3=ss(.58,.75,p),near=Math.max(5.2,2.6/(.63*C.aspect)),z=mix(mix(z0,near,e1),-3.3,e2),y=mix(mix(mob()?7.2:6.2,1.95,e1),dyb+.98,e3);
  const sw=(1-e2)*(1-e1*.55);C.position.set(mx*3.2*sw+dc*e1,y+my*1.1*sw,z);C.lookAt(mx*-.4*sw+dc*e1,mix(mix(mob()?6.4:6.75,2.15,e1),dyb+.98,e3),Math.min(0,z-3));
  S.fog.near=z+3;S.fog.far=z+17;const lit=ss(.1,.34,p);tint.copy(A).lerp(B,lit);fm.color.copy(tint);trims.forEach(q=>q.color.copy(q.userData).multiply(tint));
  gl.forEach(([o,k])=>o.material.opacity=ss(.06+k*.35,.13+k*.35,p)*(.88+.12*Math.sin(t*9+k*40)*Math.sin(t*5.3+k*9))*(1-ss(.8,.9,p)));
  lamps.forEach(l=>l.intensity=lit*4.5);hl.intensity=ss(.45,.65,p)*9;
  paws.forEach((q,i)=>q.opacity=ss(.24+i*.018,.27+i*.018,p)*.95);
  const o=ss(.52,.72,p);leaves[0].rotation.y=o*1.75;leaves[1].rotation.y=-o*1.75;
  const co=ss(.68,.9,p);cur.forEach((c,i)=>{c.scale.x=(i?-1:1)*mix(1,.24,co)});ch.rotation.y=t*.12;
  const auto=p<.5&&p>0?Math.floor(t/2.6)%4:-1,act=p>.55?-1:hov>=0?hov:auto;
  wins.forEach((q,i)=>{const on=i==act?(hov>=0||mob()?1:.55):0;q.k+=(on-q.k)*.075;q.m.color.setScalar(mix(.66,1.12,Math.max(lit*.75,q.k)));if(q.ch){q.ch.position.x=mix(q.ch.userData.out,q.ch.userData.x,q.k);q.ch.material.color.setScalar(mix(.8,1.05,q.k));q.ch.visible=q.k>.01}q.pic.position.x=q.cx-mx*.12;
   const show=i==act&&(hov>=0||mob())&&p<.5;tags[i].classList.toggle('on',show);if(show){v.set(q.cx,q.yb-.12,.2).project(C);tags[i].style.transform=`translate(${clamp((v.x*.5+.5)*w,106,w-106)}px,${Math.min((.5-v.y*.5)*h,h-96)}px) translate(-50%,0)`}});
  R.render(S,C)}}}
