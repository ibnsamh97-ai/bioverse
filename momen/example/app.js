/* Folder site behaviour. No outside libraries. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,UI=JSON.parse($('#ui').textContent);
/* tiny tween: fn receives the eased progress; returns a stop function */
const E={out:p=>1-Math.pow(1-p,4),io:p=>p<.5?8*p**4:1-Math.pow(-2*p+2,4)/2,inn:p=>p**4,lin:p=>p,back:p=>1+2.8*Math.pow(p-1,3)+1.8*Math.pow(p-1,2),el:p=>p==0||p==1?p:Math.pow(2,-10*p)*Math.sin((p*10-.75)*2.0944)+1};
const tw=(d,fn,o={})=>{const t0=performance.now()+(o.at||0)*1e3,e=E[o.ease||'out'];let on=true;if(o.first!==false)fn(e(0),0);const f=n=>{if(!on)return;const p=cl((n-t0)/(d*1e3));if(n>=t0)fn(e(p),p);if(p<1)requestAnimationFrame(f);else o.done&&o.done()};requestAnimationFrame(f);return()=>{on=false}};
/* kashida: the stroke between two joined letters stretches */
$$('.kw').forEach(e=>{const[a,b]=(e.dataset.w||'').split('|'),v=e.textContent;e.style.setProperty('--k',+e.dataset.k||0);if(b==null)return;e.textContent='';const h=document.createElement('span');h.className='vh';h.textContent=v;const s=document.createElement('span'),i=document.createElement('i');s.setAttribute('aria-hidden','true');i.className='k';s.append(a+'ـ',i,'ـ'+b);e.append(h,s)});
/* folders: each one sticks once its end has been read, then the next slides over it */
const files=$$('.file'),tabs=$('#tabs'),ta=$$('a',tabs);let bar=56,vh=innerHeight,tops=[],cur=-1;const V={};
function measure(){vh=innerHeight;bar=tabs.offsetHeight;let y=$('.files').offsetTop;tops=files.map(f=>{const h=f.offsetHeight;f.style.setProperty('--st',Math.min(0,vh-bar-h)+'px');const t=y;y+=h+parseFloat(getComputedStyle(f).marginBottom);return t});scroll()}
const go=i=>scrollTo({top:tops[i]-bar+1,behavior:calm?'auto':'smooth'});
$$('a[href^="#"]').forEach(a=>{const i=files.findIndex(f=>'#'+f.id==a.getAttribute('href'));if(i>=0)a.addEventListener('click',e=>{e.preventDefault();go(i)})});
let ly=scrollY,kv=0,raf=0;function scroll(){if(!raf)raf=requestAnimationFrame(tick)}
function tick(){raf=0;const y=scrollY,v=Math.abs(y-ly);ly=y;kv+=((calm?0:cl(v/300,0,.18))-kv)*.2;if(kv<.002)kv=0;root.style.setProperty('--kv',kv.toFixed(3));if(kv)raf=requestAnimationFrame(tick);
 let c=-1;tops.forEach((t,i)=>{if(y+bar+vh*.42>=t)c=i;if(y+vh*.82>=t)files[i].classList.add('seen')});
 if(c!=cur){cur=c;ta.forEach((a,i)=>a.classList.toggle('on',i==c));tabs.classList.toggle('rest',c<0);if(wheel)c<0?wheel.play():wheel.pause();for(const k in V)V[k].vis(c==+k);dock()}
 if(wheel&&!calm)wheel.playbackRate=1+cl(v/14,0,9)}
addEventListener('scroll',scroll,{passive:true});
/* viewer: same frame for photos and videos */
function viewer(el){const B=$$('.seg button',el),S=$$('.set',el),C=$$('.cap',el),ind=$('.ind',el),seg=$('.seg',el),st=$('.stage',el),vids=$$('video',el),snd=$$('.snd',el),auto=vids.length||S.length<2?0:4.6;let i=-1,on=false,tm,touched=false,stop;
 const place=()=>{const b=B[i];if(!b)return;ind.style.width=b.offsetWidth+'px';ind.style.transform=`translateX(${b.offsetLeft}px)`;if(seg.scrollWidth>seg.clientWidth+2)seg.scrollTo({left:b.offsetLeft-(seg.clientWidth-b.offsetWidth)/2,behavior:'smooth'})};
 const lab=()=>snd.forEach(b=>{const m=vids[+b.dataset.v].muted;$('span',b).textContent=m?UI.on:UI.off;const w=$('.w',b);if(w)w.style.opacity=m?.35:1});
 const play=n=>vids.forEach(v=>{if(S[n].contains(v)){load(v);v.play().catch(()=>{})}else{v.pause();v.muted=true}});
 function show(n,user){n=(n+S.length)%S.length;if(user)touched=true;if(n==i)return;S.forEach((s,k)=>{s.classList.toggle('out',k==i);s.classList.toggle('on',k==n)});C.forEach((c,k)=>c.classList.toggle('on',k==n));B.forEach((b,k)=>{b.classList.toggle('on',k==n);b.setAttribute('aria-pressed',k==n)});[n,n+1].forEach(k=>$$('img',S[k%S.length]).forEach(m=>m.loading='eager'));const kw=$('.cap.on .kw',el);if(kw&&!calm&&kw.dataset.w.includes('|'))tw(.9,p=>kw.style.setProperty('--k',p*.5),{ease:'back'});i=n;place();if(on&&vids.length)play(n);lab();arm()}
 function arm(){clearTimeout(tm);stop&&stop();ind.style.setProperty('--pg',0);if(!on||touched||calm||!auto)return;stop=tw(auto,p=>ind.style.setProperty('--pg',p),{ease:'lin'});tm=setTimeout(()=>show(i+1),auto*1000)}
 B.forEach((b,k)=>b.onclick=()=>show(k,true));let x0,y0;if(S.length>1){st.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});st.addEventListener('pointerup',e=>{const d=e.clientX-x0;if(Math.abs(d)>36&&Math.abs(d)>Math.abs(e.clientY-y0))show(i+(d>0?1:-1),true)})}st.addEventListener('dragstart',e=>e.preventDefault());
 vids.forEach(v=>v.addEventListener('timeupdate',()=>{if(v.currentTime>.05)v.parentElement.classList.add('live')}));
 snd.forEach(b=>b.onclick=()=>{const v=vids[+b.dataset.v];load(v);v.muted=!v.muted;if(!v.muted){v.currentTime=0;v.play().catch(()=>{})}lab()});
 $$('.q0',el).forEach(q=>q.addEventListener('click',()=>{const v=$('video',q);if(v.paused){load(v);v.play().catch(()=>{})}else{const b=snd.find(b=>vids[+b.dataset.v]==v);b&&b.click()}}));
 show(0);return{place,vis(v){on=v;arm();if(!vids.length)return;if(v)play(i);else{vids.forEach(x=>{x.pause();x.muted=true});lab()}}}}
/* in the single-file version videos travel as text and become files on first use */
function load(v){const id=v.dataset.b;if(!id)return;delete v.dataset.b;const s=atob(document.getElementById(id).textContent.trim()),u=new Uint8Array(s.length);for(let k=0;k<s.length;k++)u[k]=s.charCodeAt(k);v.src=URL.createObjectURL(new Blob([u],{type:'video/mp4'}))}
files.forEach((f,k)=>{const e=$('.vw',f);if(e)V[k]=viewer(e)});
/* floating contact button: only while the open folder shows no button of its own */
const seen=new Set(),dk=$('#dock'),dkt=$('#dkt');{const o=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));dock()},{threshold:.6});$$('main .wa,main .srv a,.doc,.dl').forEach(e=>o.observe(e))}
function dock(){const f=files[cur],d=f&&f.dataset.dock,own=[...seen].some(e=>f&&f.contains(e));dk.classList.toggle('on',!!d&&!own);if(d&&dkt.textContent!=d){dkt.textContent=d;dk.href=f.dataset.href}}
/* download feedback */
$$('.dl[download]').forEach(b=>b.addEventListener('click',()=>{const s=$('span',b),t=s.textContent;b.classList.remove('ok');void b.offsetWidth;b.classList.add('ok');s.textContent=UI.dl;setTimeout(()=>s.textContent=t,3200)}));
const cp=$('#cp');if(cp)cp.onclick=async()=>{const s=$('span',cp),t=UI.copy;try{await navigator.clipboard.writeText(cp.dataset.v);s.textContent=UI.copied}catch(e){s.textContent=UI.hold}setTimeout(()=>s.textContent=t,2200)};
/* drag the stretched word in the headline */
$$('.drag').forEach(e=>{let x=0,b=0,d=false,stop;const base=+e.dataset.k,get=()=>parseFloat(getComputedStyle(e).getPropertyValue('--k'))||base;e.addEventListener('pointerdown',v=>{d=true;x=v.clientX;stop&&stop();b=get();e.setPointerCapture(v.pointerId)});e.addEventListener('pointermove',v=>{if(d)e.style.setProperty('--k',cl(b+(x-v.clientX)/parseFloat(getComputedStyle(e).fontSize),0,2.4))});const u=()=>{if(!d)return;d=false;const a=get();stop=tw(1.3,p=>e.style.setProperty('--k',a+(base-a)*p),{ease:'el'})};e.addEventListener('pointerup',u);e.addEventListener('pointercancel',u)});
if(fine)$$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px');b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
/* opening: dust gathers into the portrait, the wheel of work opens around it */
const we=$('#wheel'),wheel=calm?null:we.getAnimations?.()[0],img=$('#shot img'),G=!calm&&img&&Dust.init();
/* a title may never be wider than the screen, whatever the words */
function guard(){$$('h2,h1 .mk').forEach(e=>{e.style.fontSize='';const q=document.createRange();q.selectNodeContents(e);const w=q.getBoundingClientRect().width,h=e.closest('.htx'),m=h?h.clientWidth-2*parseFloat(getComputedStyle(h).paddingLeft):e.parentElement.clientWidth,b=!h&&innerWidth>=900&&e.closest('.fh')?innerWidth*.6:m;if(w>b)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*b/w*.985+'px'})}
function start(){guard();measure();for(const k in V)V[k].place();const L=$('#load');if(calm){L.remove();if(img)img.style.opacity=1;return}
 const cards=$$('#wheel i'),ks=$$('h1 .kw'),sun=$('.sun'),lt=$('.letter');let run=G,mv=0;
 if(G){const c=document.createElement('canvas'),r=img.naturalHeight/img.naturalWidth;c.width=200;c.height=Math.round(200*r);c.getContext('2d').drawImage(img,0,0,c.width,c.height);let face;try{face=Dust.pick(c,true)}catch(e){run=false}const cv=$('#gl'),R=Math.random;
  if(run){Dust.add({sz:3.2,f:()=>({p:[(R()-.5)*3,(R()-.5)*3,(R()-.5)*2]}),at:t=>[cv.clientWidth/2,cv.clientHeight/2,Math.max(cv.clientWidth,cv.clientHeight)*.6,t*.1,.8]});Dust.add({sz:Dust.mob?2.3:4,f:face,at:()=>{const r=img.getBoundingClientRect(),o=cv.getBoundingClientRect();return[r.left-o.left+r.width/2,r.top-o.top+r.height/2,r.width,0,1]}});
   const dr=n=>{if(!run){cv.remove();return}Dust.draw(0,mv,n/1000,[0,0,0]);requestAnimationFrame(dr)};requestAnimationFrame(dr)}}
 if(!run)$('#gl')&&$('#gl').remove();
 const lk=$('#load .kw'),wide=Math.min(7,innerWidth/parseFloat(getComputedStyle(L).fontSize)*1.3);tw(.6,p=>lk.style.setProperty('--k',p*wide),{ease:'inn'});tw(.5,p=>L.style.clipPath=`inset(${p*50}% 0 ${p*50}% 0)`,{at:.56,ease:'io',done:()=>L.remove()});
 tw(1.7,p=>mv=p,{at:.45,ease:'io'});[sun,lt].forEach(x=>x&&tw(1.1,p=>x.style.transform=`scale(${p})`,{at:.8,ease:'back',done:()=>x.style.transform=''}));
 cards.forEach((c,k)=>tw(.9,p=>c.style.setProperty('--s',p),{at:1.05+k*.05,ease:'back'}));
 $$('h1 .mk').forEach((m,k)=>tw(1,p=>m.style.transform=`translateY(${(1-p)*120}%)`,{at:.85+k*.12,done:()=>m.style.transform=''}));ks.forEach((k,j)=>tw(1.2,p=>k.style.setProperty('--k',p*+k.dataset.k),{at:1.15+j*.1,ease:'back'}));
 $$('.sub,.cta .btn').forEach((x,k)=>tw(.9,p=>{x.style.opacity=p;x.style.transform=`translateY(${(1-p)*36}px)`},{at:1.3+k*.08,done:()=>{x.style.opacity='';x.style.transform=''}}));ta.forEach((x,k)=>tw(.8,p=>x.style.transform=`translateY(${(1-p)*60}px)`,{at:1.4+k*.06,ease:'back',done:()=>x.style.transform=''}));
 if(img)tw(.6,p=>img.style.opacity=p,{at:run?2:.9});setTimeout(()=>run=false,2750)}
tabs.classList.add('rest');
Promise.race([Promise.all([img?img.decode().catch(()=>{}):0,...['500 20px C','600 20px C','800 20px C','900 20px C'].map(x=>document.fonts.load(x,'مؤمن'))]),new Promise(r=>setTimeout(r,4000))]).then(()=>{start();setTimeout(()=>{measure();const i=files.findIndex(f=>'#'+f.id==location.hash);if(i>=0)go(i)},500)});
let rw=innerWidth;addEventListener('resize',()=>{const w=innerWidth!=rw;rw=innerWidth;if(w)guard();measure();if(w)for(const k in V)V[k].place()});new ResizeObserver(()=>measure()).observe($('.files'));
window.__ready=true;
})();
