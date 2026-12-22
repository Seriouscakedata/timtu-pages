export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
export const mob=()=>innerWidth<821;
// общий масштаб резкости: падает сам, если устройству тяжело
export const Q={s:1,dpr:()=>Math.min(devicePixelRatio||1,1.5)*Q.s};
export const Z=()=>new Promise(r=>setTimeout(r));
