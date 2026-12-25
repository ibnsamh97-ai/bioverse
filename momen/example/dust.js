// One particle system for the whole page. Shapes are static buffers; scrolling only blends between two of them.
window.Dust=(()=>{
const cv=document.getElementById('gl');if(!cv)return{init:()=>false};const mob=innerWidth<861,N=mob?7000:13000;let gl,pr,U={},A={},S=[],W=1,H=1,D=1,ok=false;
const VS=`attribute vec3 a0,a1,c0,c1;attribute vec2 r;uniform float m,t,d;uniform vec2 R,al,sz;uniform vec4 o0,o1;uniform vec3 ms;varying vec4 v;
vec3 P(vec3 p,vec4 o){float c=cos(o.w),s=sin(o.w);vec3 q=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s);float k=2.6/(2.6+q.z);return vec3(o.xy+q.xy*k*o.z,k);}
void main(){float e=smoothstep(r.x*.42,r.x*.42+.58,m);vec3 A=P(a0,o0),B=P(a1,o1);vec2 p=mix(A.xy,B.xy,e);float b=sin(3.14159*e),an=r.y*6.283+t*.25;
p+=vec2(cos(an),sin(an*1.4))*b*(.05+.42*r.x)*min(R.x,R.y)*.55;p+=vec2(sin(t*.9+r.x*50.),cos(t*.8+r.y*50.))*1.3;
vec2 q=p-ms.xy;float l=length(q)+.01;p+=q/l*smoothstep(130.,0.,l)*46.*ms.z;
float k=mix(A.z,B.z,e);gl_Position=vec4(p.x/R.x*2.-1.,1.-p.y/R.y*2.,0.,1.);gl_PointSize=max(1.,mix(sz.x,sz.y,e)*k*(.55+r.y*.9)*(1.+b*.5)*d);v=vec4(mix(c0,c1,e),mix(al.x,al.y,e)*clamp(k*k,.25,1.3));}`;
const FS=`precision mediump float;varying vec4 v;void main(){float l=length(gl_PointCoord-.5);float a=smoothstep(.5,.36,l)*v.a;gl_FragColor=vec4(v.rgb*a,a);}`;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),PAL=(cv.dataset.pal||'#F7DCA9,#D9AE6F,#F7F0E4,#E08058,#C98548').split(',').map(hx);
function init(){gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return false;const mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.log(gl.getShaderInfoLog(x));return x};pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,VS));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 for(const n of['m','t','d','R','al','sz','o0','o1','ms'])U[n]=gl.getUniformLocation(pr,n);for(const n of['a0','a1','c0','c1','r']){A[n]=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(A[n])}
 const r=new Float32Array(N*2);for(let i=0;i<N*2;i++)r[i]=Math.random();const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,r,gl.STATIC_DRAW);gl.vertexAttribPointer(A.r,2,gl.FLOAT,false,0,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);size();ok=true;return true}
function size(){D=Math.min(devicePixelRatio||1,mob?1.75:2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;gl&&gl.viewport(0,0,cv.width,cv.height)}
const buf=a=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);return b};
function add(o){const p=new Float32Array(N*3),c=new Float32Array(N*3);for(let i=0;i<N;i++){const q=o.f(i,N),k=q.c||PAL[i%5];p.set(q.p,i*3);c.set(k,i*3)}S.push({p:buf(p),c:buf(c),...o});return S.length-1}
// sample opaque pixels of a canvas
function pick(c,own){const x=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height).data,L=[];for(let i=0;i<x.length;i+=4)if(x[i+3]>120)L.push(i/4);return()=>{const j=L[Math.random()*L.length|0],px=j%c.width,py=j/c.width|0,k=j*4,l=(x[k]+x[k+1]+x[k+2])/765;return{p:[(px+Math.random())/c.width-.5,((py+Math.random())/c.height-.5)*c.height/c.width,own?(.5-l)*.16:(Math.random()-.5)*.09],c:own?[Math.min(1,x[k]/255*1.12+.03),x[k+1]/255*1.08+.02,x[k+2]/255*1.05]:null}}}
function draw(i,m,t,ms){if(!ok)return;const a=S[i],b=S[Math.min(i+1,S.length-1)],pa=a.at(t),pb=b.at(t);gl.clear(gl.COLOR_BUFFER_BIT);if((pa[4]*(1-m)+pb[4]*m)<.01)return;
 for(const[n,x]of[['a0',a.p],['c0',a.c],['a1',b.p],['c1',b.c]]){gl.bindBuffer(gl.ARRAY_BUFFER,x);gl.vertexAttribPointer(A[n],3,gl.FLOAT,false,0,0)}
 gl.uniform1f(U.m,m);gl.uniform1f(U.t,t);gl.uniform1f(U.d,D);gl.uniform2f(U.R,W,H);gl.uniform2f(U.al,pa[4],pb[4]);gl.uniform2f(U.sz,a.sz||3,b.sz||3);gl.uniform4f(U.o0,pa[0],pa[1],pa[2],pa[3]);gl.uniform4f(U.o1,pb[0],pb[1],pb[2],pb[3]);gl.uniform3f(U.ms,ms[0],ms[1],ms[2]);gl.drawArrays(gl.POINTS,0,N)}
return{init,size,add,pick,draw,hx,N,mob}})();
