// Ужин: длинный стол в саду накрывается по мере прокрутки. Вся посуда смоделирована
import{THREE,clamp,ss,mix,mob,cvs,glowTex,flat,env,renderer,leafy,leaves as foliage,adder,lathe,merge,inst,Z}from'./kit.js';
export async function table(R,E,st){
 const S=new THREE.Scene,C=new THREE.PerspectiveCamera(38,1,.05,70),add=adder(S);S.environment=E;S.environmentIntensity=.42;S.fog=new THREE.Fog('#15160b',7,24);
 const linen=cvs(512,512,(g,w,h)=>{g.fillStyle='#efe7d6';g.fillRect(0,0,w,h);g.globalAlpha=.05;for(let i=0;i<w;i+=2){g.fillStyle=i%4?'#000':'#fff';g.fillRect(i,0,1,h);g.fillRect(0,i,w,1)}});linen.wrapS=linen.wrapT=1000;linen.repeat.set(2,14);
 const LEN=22,HW=1.15;{const N=26,Zn=220,v=[],u=[],ix=[];for(let j=0;j<=Zn;j++)for(let i=0;i<=N;i++){const s=i/N*2-1,a=Math.abs(s)*1.95,z=-j/Zn*LEN+1.4,d=Math.max(0,a-HW),x=d?HW+.03+d*.16*(1+Math.sin(z*7+Math.sign(s))*1.1):a;v.push(x*Math.sign(s),-d,z);u.push(i/N,j/Zn);if(i<N&&j<Zn){const k=j*(N+1)+i;ix.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1)}}const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();add(g,flat('#fff',{map:linen,side:2,roughness:.95,envMapIntensity:.6}))}
 await Z();
 // фарфор: рисунок борта в палитре бренда
 const plateTex=cvs(512,512,(g,w)=>{g.scale(.5,.5);w=1024;const c=w/2,ring=(r,l,s)=>{g.strokeStyle=s;g.lineWidth=l;g.beginPath();g.arc(c,c,r,0,7);g.stroke()};g.fillStyle='#fbf8ef';g.fillRect(0,0,w,w);ring(498,14,'#b8924a');ring(425,96,'#5b6030');ring(372,6,'#b8924a');ring(480,5,'#b8924a');
  for(let i=0;i<28;i++){g.save();g.translate(c,c);g.rotate(i/28*6.283);g.translate(0,-425);g.fillStyle=i%2?'#e2a196':'#efe6cf';g.beginPath();g.ellipse(0,0,i%2?17:9,i%2?17:26,0,0,7);g.fill();g.restore()}
  g.fillStyle='#5b6030';g.font='400 300px "Pinyon Script"';g.textAlign='center';g.fillText('P',c-14,c+90)});
 await Z();
 const pg=lathe([[0,.012],[.2,.012],[.225,.018],[.25,.034],[.315,.05],[.32,.046],[.25,.024],[.2,0],[0,0]],48);{const p=pg.attributes.position,u=pg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/.64,.5-p.getZ(i)/.64)}
 const pm=flat('#fff',{map:plateTex,roughness:.16,envMapIntensity:1.1,side:2}),brass=flat('#e3bd74',{metalness:.62,roughness:.3,envMapIntensity:2.2,side:2}),charger=lathe([[0,.004],[.3,.004],[.385,.016],[.39,.008],[.3,-.002],[0,-.002]],44);
 const gm=flat('#fff7e6',{transparent:true,opacity:.26,roughness:.03,envMapIntensity:3.4,side:2,depthWrite:false}),wm=flat('#f0c25a',{transparent:true,opacity:.72,roughness:.06,envMapIntensity:1.4});
 const coupe=lathe([[0,.005],[.1,.004],[.1,.01],[.012,.02],[.009,.09],[.009,.26],[.02,.285],[.09,.315],[.135,.36],[.142,.405],[.138,.405],[.13,.363],[.085,.322],[0,.296]],28),wine=lathe([[0,.3],[.082,.324],[.126,.362],[.13,.378],[0,.378]],24);
 const candle=lathe([[0,0],[.09,0],[.09,.012],[.03,.03],[.018,.06],[.024,.1],[.014,.14],[.014,.24],[.034,.27],[.03,.28],[0,.28]],18),wax=new THREE.CylinderGeometry(.017,.02,.42,14),wmx=flat('#f3e3c4',{emissive:'#a8622a',emissiveIntensity:.35});
 let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const gt=glowTex();
 // каждая вещь на столе — один вызов на все копии: телефон рисует 20 групп вместо 700 предметов
 const kinds=[],kind=parts=>{const k={parts,it:[]};kinds.push(k);return(x,y,z,ry=0,d=0,l=1.4,rx=0)=>k.it.push({x,y,z,ry,rx,k:clamp((-z+1)/LEN)+d,l,r:(rn()-.5)*.9})};
 const napT=flat('#c98079',{roughness:.95,side:2}),napG=(()=>{const g=new THREE.PlaneGeometry(.17,.5,8,20),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setX(i,x*(1-.55*Math.exp(-y*y*60)));p.setZ(i,.018+.016*Math.sin(x*60))}g.computeVertexNormals();g.rotateX(-Math.PI/2);return g})();
 const bar=(w,l)=>new THREE.CapsuleGeometry(w,l,2,6),q=Math.PI/2,forkG=merge([[bar(.008,.24),0,.012,.06,q],...[-1,0,1].map(i=>[bar(.004,.09),i*.017,.014,-.13,q]),[new THREE.SphereGeometry(.024,10,6),0,.012,-.075,0,0,0,1.1,.25,1]]),knifeG=merge([[bar(.009,.15),0,.012,.11,q],[bar(.018,.2),0,.012,-.08,q,0,0,1,1,.2]]);
 const plate=kind([[charger,brass],[pg.translate(0,.016,0),pm]]),nap=kind([[napG,napT]]),fork=kind([[forkG,brass]]),knife=kind([[knifeG,brass]]),cup=kind([[coupe,gm],[wine,wm]]),cand=kind([[candle,brass],[wax.translate(0,.48,0),wmx]]);
 for(let i=0;i<9;i++){const z=.1-i*2.15;for(const k of[-1,1]){const ry=k*q;plate(k*.73,.006,z,ry);nap(k*.72,.07,z,ry,.05,1);fork(k*.74,.004,z+k*.47,ry,.03);knife(k*.74,.004,z-k*.47,ry,.03);cup(k*.31,.002,z-.42,0,.045,1.7)}
  cand(-.06,.002,z-.05,0,.02,1.1);cand(.06,.002,z-.98,0,.02,1.1)}
 const candles=kinds[5].it,NF=candles.length;
 await Z();
 // апельсины и зелень вдоль центра
 const om=flat('#e2873a',{roughness:.46}),lf=flat('#5c6b30',{side:2,roughness:.7}),lg=(()=>{const s=new THREE.Shape;s.moveTo(0,0);s.quadraticCurveTo(.075,.1,0,.24);s.quadraticCurveTo(-.075,.1,0,0);const g=new THREE.ShapeGeometry(s,5),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,-Math.abs(p.getX(i))*.5+Math.sin(p.getY(i)*12)*.012);g.computeVertexNormals();return g})();
 const orange=kind([[new THREE.SphereGeometry(.075,16,12),om]]),leafK=kind([[lg,lf]]);
 for(let i=0;i<64;i++){const z=.6-i*.3;if(rn()<.55)orange((rn()-.5)*.26,.07,z,0,.06,1.2);for(let j=0;j<4;j++)leafK((rn()-.5)*.2,.012+rn()*.03,z+rn()*.2,rn()*6.28,.055,.6,-1.25+rn()*.5)}
 for(const k of kinds)k.m=k.parts.map(([g,m])=>inst(S,g,m,k.it.length));
 // огоньки свечей
 const fg=new THREE.BufferGeometry,fp=new Float32Array(NF*3),fc=new Float32Array(NF*3);fg.setAttribute('position',new THREE.BufferAttribute(fp,3));fg.setAttribute('color',new THREE.BufferAttribute(fc,3));
 const fpt=new THREE.Points(fg,new THREE.PointsMaterial({map:gt,size:1.8,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));fpt.frustumCulled=false;S.add(fpt);
 const fl=inst(S,new THREE.SphereGeometry(.018,8,8),new THREE.MeshBasicMaterial({color:'#ffe9b0',fog:false}),NF);
 // стулья
 const cm=flat('#8b8350',{roughness:.6}),vel=flat('#7a3039',{roughness:.9,side:2}),leg=new THREE.CylinderGeometry(.018,.018,.7,6);
 const cG=merge([[new THREE.TorusGeometry(.27,.02,6,20,Math.PI),0,.42,.32],[leg,-.27,.08,.32],[leg,.27,.08,.32]]),vG=merge([[new THREE.CircleGeometry(.24,20,0,Math.PI),0,.42,.32],[new THREE.PlaneGeometry(.48,.3),0,.27,.32],[new THREE.CylinderGeometry(.3,.3,.05,18),0,-.25,0]]);
 {const A=inst(S,cG,cm,18),B=inst(S,vG,vel,18),m=new THREE.Matrix4;let n=0;for(let i=0;i<9;i++)for(const k of[-1,1]){m.makeRotationY(k*q).setPosition(k*1.78,-.12,.1-i*2.15);A.setMatrixAt(n,m);B.setMatrixAt(n++,m)}}
 await Z();
 // сад: шпалеры, огоньки, светлячки
 const im=new THREE.InstancedMesh(leafy(1,3,18),foliage('#141a0b','#4c5a2a'),60),M=new THREE.Matrix4;for(let i=0;i<60;i++){const k=i%2?1:-1,s=.9+rn()*1.1;M.makeScale(s,s*1.5,s).setPosition(k*(4.1+rn()*2.4),-.4+rn()*1.2,2-i*.42);im.setMatrixAt(i,M)}S.add(im);
 add(new THREE.PlaneGeometry(30,50),flat('#2b3017',{roughness:1}),0,-1.02,-10).rotation.x=-Math.PI/2;
 const pts=(a,sz)=>{const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));const p=new THREE.Points(g,new THREE.PointsMaterial({map:gt,size:sz,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));p.frustumCulled=false;S.add(p);return p},bulbs=[],ff=[];
 for(let s=0;s<7;s++)for(let i=0;i<=16;i++){const x=(i/16-.5)*8.4;bulbs.push(x,1.5+Math.pow(x/4.2,2)+.35*(s%2),1-s*3.1)}const bl=pts(bulbs,.34);for(let i=0;i<90;i++)ff.push((rn()-.5)*9,-.6+rn()*2.6,2-rn()*22);const fly=pts(ff.slice(),.13);
 S.add(new THREE.HemisphereLight('#9a9a72','#3a2c18',.75));const cl=(mob()?[0,1]:[0,1,2]).map(()=>{const l=new THREE.PointLight('#ffb668',3.4,7,1.5);S.add(l);return l});
 let w,h,mx=0,my=0;const size=(a,b)=>{w=a;h=b;C.aspect=w/h;C.fov=w<h?56:38;C.updateProjectionMatrix();fpt.material.size=.62/Math.tan(C.fov*Math.PI/360)};size(innerWidth,innerHeight);
 let wt=-9,was=-9,tn=0;const MX=new THREE.Matrix4,PV=new THREE.Vector3,QV=new THREE.Quaternion,EV=new THREE.Euler(0,0,0,'YXZ'),SV=new THREE.Vector3,O1=new THREE.Vector3(1,1,1),O0=new THREE.Vector3(0,0,0);
 // коснулись стола — по посуде бежит волна
 st.addEventListener('pointerdown',e=>{if(!e.target.closest('a'))wt=tn});
 return{S,C,size,draw(t,p,m){tn=t;mx+=(m.x-.5-mx)*.05;my+=(m.y-.5-my)*.05;const z=mix(3.5,-8.4,ss(0,1,p)),y=mix(1.35,1.9,ss(0,.4,p))-ss(.45,.72,p)*.6+ss(.74,1,p),sd=mob()?0:-1.05*ss(0,.03,p)*(1-ss(.23,.31,p))+1.05*ss(.23,.31,p)*(1-ss(.44,.53,p)),px=(mob()?0:ss(.74,1,p)*.75)+sd,up=ss(.44,.54,p)*(1-ss(.68,.76,p));
  C.position.set(mx*1.1+Math.sin(p*5)*.18+px,y+my*.4,z);C.lookAt(px*1.5,mix(mob()?.72:-.02,.28,ss(.4,.7,p))+up*(mob()?.75:.62)-ss(.75,1,p)*.5,z-3.1);
  const lay=ss(0,.52,p)*1.29+.01,wv=(t-wt)*.9;if(Math.abs(lay-was)>1e-4||wv<1.6){was=lay;for(const K of kinds){K.it.forEach((d,i)=>{const e=clamp((lay+.17-d.k)/.13),f=1-Math.pow(1-e,3),hop=wv<1.6?Math.sin(clamp((wv-Math.abs(d.z-z+2.4)*.09)/.32)*Math.PI)*.1:0;
    PV.set(d.x,d.y+(1-f)*d.l+hop,d.z);QV.setFromEuler(EV.set(d.rx,d.ry,(1-f)*d.r+hop*d.r*2));MX.compose(PV,QV,e>0?O1:O0);for(const o of K.m)o.setMatrixAt(i,MX)});for(const o of K.m)o.instanceMatrix.needsUpdate=true}}
  candles.forEach((d,i)=>{const k=clamp((lay+.04-d.k)/.05),b=k*(1-.75*ss(3,12,z-d.z))*(.8+.2*Math.sin(t*11+i*4)*Math.sin(t*7+i))*(z-d.z>.25?1:0);fp[i*3]=d.x;fp[i*3+1]=.762;fp[i*3+2]=d.z;fc[i*3]=fc[i*3+1]=fc[i*3+2]=b;MX.compose(PV.set(d.x,.737,d.z),QV.identity(),SV.set(k+.001,2.1*k*(1+.12*Math.sin(t*13+i))+.001,k+.001));fl.setMatrixAt(i,MX)});fg.attributes.position.needsUpdate=fg.attributes.color.needsUpdate=fl.instanceMatrix.needsUpdate=true;
  cl.forEach((l,i)=>{l.position.set(0,.85,z-1.7-i*2.1);l.intensity=(1.25+.25*Math.sin(t*9+i*2))*ss(.02+i*.05,.14+i*.05,p+.06)});
  bl.material.opacity=.75+.15*Math.sin(t*1.3);const q=fly.geometry.attributes.position;for(let i=0;i<q.count;i++)q.setY(i,ff[i*3+1]+Math.sin(t*.7+i)*.18);q.needsUpdate=true;R.render(S,C)}}}
