// Полноэкранный шейдер на чистом WebGL: живопись, свет, занавес
const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const HEAD=`precision highp float;varying vec2 v;uniform vec2 R,M;uniform float T,P,I;uniform sampler2D t0,t1,t2;uniform vec2 S;
vec2 cover(vec2 f,float z,vec2 o){float ra=R.x/R.y,ia=S.x/S.y;vec2 s=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);return clamp((v-f)*s/z+o,vec2(0.),vec2(1.));}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
`;
const FR={
hero:`
uniform vec4 L;uniform float FX;
void main(){
 float e=P*P*(3.-2.*P),k=min(1.,e*1.6),ld=step(R.y,R.x);vec2 fo=vec2(FX,.70);
 vec2 u=cover(mix(vec2(.5),R.x>R.y?fo:vec2(.5,.7),k),1.05+e*2.6,mix(R.x>R.y?vec2(.5):vec2(FX,.5),fo,k));
 u.y+=mix(.15,.12,ld)*(1.-k);float over=smoothstep(1.,1.09,u.y);u.y=u.y>1.?2.-u.y:u.y;
 vec2 m=M-.5;float w=smoothstep(.52,1.,u.y);
 vec2 ub=u+m*vec2(.010,.006)+w*vec2(sin(T*.7+u.y*26.+u.x*9.),cos(T*.6+u.x*30.))*.0011;
 vec2 uf=u-m*vec2(.012,.007);
 float cu=smoothstep(.85,.88,uf.y)*(1.-k);float a=smoothstep(.25,.75,texture2D(t1,uf).r)*(1.-cu);float ab=texture2D(t1,ub).r*(1.-cu);
 vec3 bg=texture2D(t0,ub).rgb*mix(1.,.30,ab);bg*=(1.-.5*cu)*(1.-over);vec3 fg=texture2D(t0,uf).rgb;
 vec2 q=(v-M)*vec2(R.x/R.y,1.);float fl=.94+.06*ns(vec2(T*3.,1.));
 float li=exp(-dot(q,q)*5.5)*fl;vec3 warm=vec3(1.12,.95,.72);
 float amb=.44*I;
 bg*=amb*1.05+li*warm*1.25*I;fg*=amb*1.22+li*warm*.85*I;
 vec2 lu=((v-L.xy)/L.zw)/(1.+e*1.4)+.5+m*vec2(.004,.006);
 float in1=step(0.,lu.x)*step(lu.x,1.)*step(0.,lu.y)*step(lu.y,1.);
 float la=texture2D(t2,lu).a*in1;float sh=texture2D(t2,lu+vec2(-.006,.016)).a*in1;
 bg*=1.-sh*.6*(1.-e);
 float sweep=smoothstep(0.,.25,I*1.3-v.x*.9-.02);
 vec3 lc=mix(vec3(.86,.80,.66),vec3(1.,.95,.82),clamp(li*1.4,0.,1.))*(.9+.16*li);
 vec3 c=mix(bg,lc,la*sweep*(1.-smoothstep(.35,.7,e)));
 c=mix(c,fg,a);
 float vg=length((v-vec2(.5,.66))*vec2(R.x/R.y,1.));
 c*=1.-smoothstep(mix(.55,.0,e),mix(1.7,.55,e),vg)*mix(.6,1.,e);
 c=mix(c,vec3(.078,.082,.043),smoothstep(.72,1.,P));
 c+=(hash(v*R+T)-.5)*.022;gl_FragColor=vec4(c,1.);}`,
monet:`
void main(){float e=smoothstep(0.,.62,P);
 vec2 u=cover(vec2(.5),mix(1.45,1.03,e),vec2(.5,.5));u-=(M-.5)*.012;
 float sea=smoothstep(.40,.47,u.y)*(1.-smoothstep(.66,.70,u.y));
 u.x+=sea*sin(u.y*230.+T*1.5+sin(u.x*26.))*.0021;u.y+=sea*sin(u.x*70.+T*1.1)*.0011;
 float sky=smoothstep(.70,.8,u.y);u+=sky*vec2(sin(u.y*20.+u.x*34.-T*2.2),cos(u.x*42.-T*2.6))*.0016;
 vec3 c=texture2D(t0,u).rgb;c+=sea*pow(ns(vec2(u.x*160.,u.y*420.-T*.7)),9.)*.55;
 float asp=R.x/R.y;vec2 q=(v-.5)*vec2(asp,1.);
 float hw=mix(min(.21,asp*.33),asp*1.2,e*e),hh=mix(.31,1.9,e*e);float ky=hh*.18;
 float dd=q.y>ky?length(vec2(q.x/hw,(q.y-ky)/(hh-ky))):max(abs(q.x)/hw,-q.y/hh);
 float ed=(1.-dd)*hw;float in1=smoothstep(-.0015,.0015,ed);
 c*=mix(.45,1.,smoothstep(0.,.05,ed+.012));
 c=mix(c,c*vec3(.42,.44,.36),smoothstep(.62,0.,v.y)*.9*smoothstep(.45,.75,P));
 gl_FragColor=vec4(mix(vec3(.957,.937,.89),c,in1),1.);}`,
renoir:`
void main(){vec2 u=cover(vec2(.5),mix(1.22,1.02,P),vec2(.5,.52));u-=(M-.5)*.014;
 float aw=smoothstep(.72,.9,u.y);u.y+=aw*sin(u.x*24.-T*1.4)*.004;
 vec3 c=texture2D(t0,u).rgb;float g=pow(max(c.r,max(c.g,c.b)),5.);
 c+=g*vec3(.35,.28,.14)*smoothstep(.45,1.,ns(u*vec2(90.,70.)+T*.8));
 c*=mix(1.,.2,smoothstep(.72,.05,v.y)*smoothstep(.35,.7,P));
 c=mix(c,vec3(.055,.059,.031),smoothstep(.86,1.,P));
 gl_FragColor=vec4(c,1.);}`,
cana:`
void main(){float asp=R.x/R.y;float o=smoothstep(.06,.62,P);
 vec2 u=cover(vec2(.5),mix(1.3,1.02,o),vec2(.5,.52));u-=(M-.5)*.014;
 vec3 c=texture2D(t0,u).rgb;c*=mix(1.,.2,smoothstep(.72,.05,v.y)*smoothstep(.35,.7,P));
 float x=abs(v.x-.5)*2.;
 float ed=o*1.04-(1.-v.y)*.06*sin(o*3.14)+.012*sin(v.y*7.+T*.8)*step(.01,o);
 if(x>=ed){float s=(x-ed)/(1.05-ed+.001);float n=mix(9.,7.,o);
  float f=sin(s*n*6.283+sin(v.y*3.+T*.5+x*4.)*.5);float f2=sin(s*n*12.6+1.3);
  vec3 k=mix(vec3(.13,.035,.047),vec3(.47,.16,.19),.5+.5*f)+.05*f2*vec3(.8,.4,.4);
  k*=.72+.45*v.y;k*=.55+.45*smoothstep(0.,.05,x-ed);vec2 q=(v-M)*vec2(asp,1.);k+=vec3(.25,.12,.1)*exp(-dot(q,q)*7.);
  c=k;}
 else c*=mix(.35,1.,smoothstep(0.,.09,ed-x));
 c=mix(c,vec3(.29,.114,.137),smoothstep(.86,1.,P));
 gl_FragColor=vec4(c,1.);}`};
const load=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
export async function quad(cv,name,srcs,extra){
 const gl=cv.getContext('webgl',{antialias:false,powerPreference:'high-performance'});if(!gl)return null;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(name,gl.getShaderInfoLog(o));return o};
 const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,HEAD+FR[name]));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const U={},u=n=>n in U?U[n]:(U[n]=gl.getUniformLocation(p,n));let sz=[1,1];
 const ims=await Promise.all(srcs.map(load));
 ims.forEach((im,k)=>{if(k==0)sz=[im.width,im.height];let s=im;if(/svg/.test(srcs[k])){s=document.createElement('canvas');s.width=1800;s.height=805;s.getContext('2d').drawImage(im,0,0,1800,805)}
  gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);
  for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.uniform1i(u('t'+k),k)});
 let W=0,H=0;const size=()=>{const d=Math.min(devicePixelRatio||1,innerWidth<821?1.6:1.5);W=cv.width=Math.round(cv.clientWidth*d);H=cv.height=Math.round(cv.clientHeight*d);gl.viewport(0,0,W,H)};size();addEventListener('resize',size);
 return{draw(t,P,m,I=1){gl.uniform2f(u('R'),W,H);gl.uniform2f(u('S'),...sz);gl.uniform2f(u('M'),m.x,m.y);gl.uniform1f(u('T'),t%600);gl.uniform1f(u('P'),P);gl.uniform1f(u('I'),I);extra&&extra(gl,u,W,H);gl.drawArrays(gl.TRIANGLES,0,3)}};
}
