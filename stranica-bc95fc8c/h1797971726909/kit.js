import * as THREE from './three.module.min.js';
import{Q}from'./util.js';
export{THREE};export*from'./util.js';
export function cvs(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
export const glowTex=()=>cvs(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,240,205,1)');r.addColorStop(.18,'rgba(255,205,130,.6)');r.addColorStop(.5,'rgba(255,170,90,.16)');r.addColorStop(1,'rgba(255,150,70,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
export const flat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.75,...o});
export const lathe=(p,n=40)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),n);
// мягкий «студийный» свет для фарфора и латуни
export function env(R){const s=new THREE.Scene,b=(x,y,z,w,h,c,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.1),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.background=new THREE.Color('#1a1810');b(0,6,2,7,3,'#ffe0b0',5);b(-6,1,3,2,5,'#ffc9a0',3);b(6,2,-2,2,6,'#c8d0b0',2.5);b(0,-5,0.01,9,9,'#4a3a28',1);const p=new THREE.PMREMGenerator(R),t=p.fromScene(s,.03).texture;p.dispose();return t}
export function renderer(cv){const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,stencil:false,powerPreference:'high-performance'});R.setClearColor(0,0);R.debug.checkShaderErrors=false;return R}
export const leaves=(a,b)=>{const t=cvs(256,256,(g,w)=>{g.fillStyle=a;g.fillRect(0,0,w,w);const A=new THREE.Color(a),B=new THREE.Color(b);for(let i=0;i<1300;i++){const k=i/1300;g.fillStyle='#'+A.clone().lerp(B,k*(.55+.45*Math.random())).getHexString();const x=Math.random()*w,y=Math.random()*w,r=Math.random()*6.3;for(const ox of[0,w,-w]){g.beginPath();g.ellipse(x+ox,y,8,3.2,r,0,7);g.fill()}}});t.wrapS=t.wrapT=1000;return new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:2.4,roughness:.9,envMapIntensity:.5})};
export function leafy(r,seed=1,det=40){const g=new THREE.SphereGeometry(r,det,Math.round(det*.7)),p=g.attributes.position,u=g.attributes.uv,v=new THREE.Vector3;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=Math.sin(v.x*9/r+seed)*Math.sin(v.y*8/r+seed*2)*Math.sin(v.z*9/r)+.5*Math.sin(v.x*21/r)*Math.sin(v.y*19/r+seed)*Math.sin(v.z*20/r);v.multiplyScalar(1+n*.085);p.setXYZ(i,v.x,v.y,v.z);u.setXY(i,u.getX(i)*4,u.getY(i)*2)}g.computeVertexNormals();return g}
export const adder=S=>(g,m,x=0,y=0,z=0,p=S)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
export const strip=(a,b)=>{const v=[],ix=[];a.forEach((p,i)=>{v.push(...p,...b[i]);if(i)ix.push(i*2-2,i*2,i*2-1,i*2-1,i*2,i*2+1)});const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g};

// склейка деталей в одну геометрию: [[geo,x,y,z,rx,ry,rz,sx,sy,sz]]
export function merge(L){const P=[],N=[],U=[],m=new THREE.Matrix4;for(const[g,x=0,y=0,z=0,a=0,b=0,c=0,sx=1,sy=1,sz=1]of L){const q=(g.index?g.toNonIndexed():g.clone()).applyMatrix4(m.compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(a,b,c)),new THREE.Vector3(sx,sy,sz)));P.push(q.attributes.position.array);N.push(q.attributes.normal.array);U.push(q.attributes.uv.array)}
 const cat=(A,n)=>{const o=new Float32Array(A.reduce((s,a)=>s+a.length,0));let i=0;for(const a of A){o.set(a,i);i+=a.length}return new THREE.BufferAttribute(o,n)},g=new THREE.BufferGeometry;g.setAttribute('position',cat(P,3));g.setAttribute('normal',cat(N,3));g.setAttribute('uv',cat(U,2));return g}
export const inst=(S,g,m,n)=>{const o=new THREE.InstancedMesh(g,m,n);o.frustumCulled=false;S.add(o);return o};
export const tex=s=>{const t=new THREE.Texture,i=new Image;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.ready=new Promise(r=>{i.onload=async()=>{try{await i.decode()}catch{}t.image=i;t.needsUpdate=true;r(t)};i.onerror=()=>r(t)});i.src=s;return t};
