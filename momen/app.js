(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,mob=()=>innerWidth<861,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
/* kashida: a bar between two joined letters that can grow smoothly */
$$('.kw').forEach(e=>{const w=e.dataset.w||e.textContent,[a,b]=w.split('|'),v=e.textContent;e.style.setProperty('--k',+e.dataset.k||0);if(b==null)return;e.innerHTML=`<span class="vh">${v}</span><span aria-hidden="true">${a}ـ<i class="k"></i>ـ${b}</span>`});
$$('.drag').forEach(e=>e.insertAdjacentHTML('beforeend','<i class="hd"></i>'));
/* headings fill their row */
function fit(){$$('.fit').forEach(f=>{f.style.fontSize='';const box=f.parentElement,cs=getComputedStyle(box),W=Math.min(Math.min(box.clientWidth,document.documentElement.clientWidth)-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),mob()?600:f.tagName=='H2'?innerWidth*.74:9e9),m=Math.max(...$$('.mk',f).map(x=>x.offsetWidth)),fs=parseFloat(getComputedStyle(f).fontSize);const max=f.tagName=='H2'?(mob()?innerWidth*.2:innerHeight*.27):(mob()?innerHeight*.115:innerHeight*.215);f.style.fontSize=Math.min(fs*W/m*.985,max)+'px'})}
/* whatsapp links carry the message */
const wa=t=>'https://wa.me/9647824313633?text='+encodeURIComponent(t);$$('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
/* backgrounds: each section wipes in as a circle from below */
const secs=$$('section[data-bg]'),bg=$('#bg'),lay=secs.map((s,i)=>{const d=document.createElement('i');d.className=s.dataset.bg;if(i){d.style.clipPath='circle(0 at 50% 100%)'}bg.appendChild(d);return d});
let off=[],vh=innerHeight,sy=scrollY,py=sy,kv=0,deckT=0,sayT=0,reelT=0,modT=[];
const top=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
function measure(){vh=innerHeight;off=secs.map(top);deckT=top($('.deckw'));sayT=top($('#say'));reelT=top($('#reel'));}
/* scroll-lit words */
const words=$('#words');words.innerHTML=words.textContent.split(' ').map(w=>`<span${/آني|تجرّبها|برنامج|تشتغل|أعلّمك/.test(w)?' class="hot"':''}>${w}</span>`).join(' ');const ws=$$('span',words);
/* marquee */
const tr=$('.tr'),TT=['منصات','مواقع','مونتاج موشن','مهارات Claude','مختبرات 3D','دورة من الصفر'].map(x=>`<span>${x}</span>`).join('');tr.innerHTML=TT+TT+TT+TT;let tx=0;
/* deck */
const cards=$$('.card'),frs=cards.map(c=>$('.fr',c)),seen=new Set();
function count(c){if(seen.has(c))return;seen.add(c);$$('[data-n]',c).forEach(b=>{const n=+b.dataset.n,o={v:0};calm||gsap.to(o,{v:n,duration:1.3,ease:'power3.out',onUpdate:()=>b.textContent=Math.round(o.v)})})}
const ptr={x:-999,y:-999,k:0,nx:0,ny:0};addEventListener('pointermove',e=>{ptr.x=e.clientX;ptr.y=e.clientY;ptr.k=1;ptr.nx=e.clientX/innerWidth-.5;ptr.ny=e.clientY/innerHeight-.5},{passive:true});addEventListener('pointerup',e=>{if(e.pointerType!='mouse')ptr.x=-999},{passive:true});
/* particles */
let gi=0,shapes=false;const shot=$('#shot'),price=$('#price'),G=Dust.init(),R=()=>Math.random(),intro={v:calm?1:0};
function build(img){const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},mid=()=>[innerWidth/2,innerHeight/2];
 const a=cv(200,288);a.getContext('2d').drawImage(img,0,0,200,288);const face=Dust.pick(a,true);
 const T=(s,w,h,fs)=>{const c=cv(w,h),x=c.getContext('2d');x.font=`800 ${fs}px CL`;x.textAlign='center';x.textBaseline='middle';x.direction='ltr';x.fillText(s,w/2,h/2+fs*.04);return Dust.pick(c)};const t20=T('$20',560,300,250);
 const rect=e=>e.getBoundingClientRect();
 Dust.add({sz:3.4,f:()=>({p:[(R()-.5)*3.4,(R()-.5)*3.4,(R()-.5)*2]}),at:t=>[...mid(),Math.max(innerWidth,innerHeight)*.6,t*.1,.85]});
 Dust.add({sz:Dust.mob?2.5:4.2,f:face,at:t=>{const r=rect(shot);return[r.left+r.width/2,r.top+r.height/2,r.width,Math.sin(t*.7)*.05,1]}});
 const cy=['#8A5A30','#A8432C','#2B2019'].map(Dust.hx);
 Dust.add({sz:2.5,f:i=>({p:[(R()-.5)*3.2,(R()-.5)*3.2,(R()-.5)*2],c:cy[i%3]}),at:t=>[...mid(),Math.max(innerWidth,innerHeight)*.6,t*.05,.12]});
 Dust.add({sz:2.7,f:i=>{const u=R(),g=R()*6.283,q=.55+Math.pow(R(),1.6)*.9,h=(R()-.5)*.1;if(i%4==0){const z=R()*2-1,s=Math.sqrt(1-z*z);return{p:[s*Math.cos(g)*.33,z*.33,s*Math.sin(g)*.33]}}const y=Math.sin(g)*q*.34+h;return{p:[Math.cos(g)*q,y,Math.sin(g)*q]}},at:t=>[...mid(),Math.min(innerWidth,innerHeight)*(Dust.mob?.62:.72),t*.22,.5]});
 Dust.add({sz:2.3,f:()=>({p:[(R()-.5)*3,(R()-.5)*3,(R()-.5)*2]}),at:t=>[...mid(),Math.max(innerWidth,innerHeight)*.6,t*.05,.3]});

 Dust.add({sz:2.6,f:i=>({p:[(R()-.5)*3.2,(R()-.5)*3.2,(R()-.5)*2],c:cy[i%3]}),at:t=>[...mid(),Math.max(innerWidth,innerHeight)*.6,-t*.05,.13]});
 Dust.add({sz:3,f:i=>{const g=R()*6.283,q=.6+R()*.5;return{p:[Math.cos(g)*q,Math.sin(g)*q,(R()-.5)*.4],c:cy[i%2]}},at:t=>[...mid(),Math.min(innerWidth,innerHeight)*.66,0,.35]});
 Dust.add({sz:Dust.mob?2.6:4,f:t20,at:t=>{const r=rect(price),w=Math.min(r.width*.92,r.height*1.86,980);return[r.left+r.width/2,r.top+r.height/2,w,Math.sin(t*.8)*.32,1]}});
 Dust.add({sz:2.4,f:i=>({p:[(R()-.5)*3.2,(R()-.5)*3.2,(R()-.5)*2],c:cy[i%3]}),at:t=>[...mid(),Math.max(innerWidth,innerHeight)*.6,t*.05,.12]});
 Dust.add({sz:2.4,f:()=>({p:[(R()-.5)*3,(R()-.5)*3,(R()-.5)*2]}),at:t=>[...mid(),Math.max(innerWidth,innerHeight)*.6,-t*.05,.3]});
 Dust.add({sz:3.2,f:()=>{const g=R()*6.283,q=.82+(R()-.5)*(R()<.7?.05:.6);return{p:[Math.cos(g)*q,Math.sin(g)*q,(R()-.5)*.5]}},at:t=>[...mid(),Math.min(innerWidth*.62,innerHeight*.56),Math.sin(t*.3)*.5,Dust.mob?0:.7]});
 shapes=true}
/* floating button: says what it does for the section on screen, hides when a chat button is already visible */
const DK={guide:['اسألني','هلو مؤمن، عندي سؤال: '],say:['اسألني','هلو مؤمن، عندي سؤال: '],work:['أريد منصة مثلها','هلو مؤمن، شفت المنصات وأريد وحدة مثلها. فكرتي: '],skill:['ساعدني بالمهارة','هلو مؤمن، أحتاج مساعدة بمهارة الموشن: '],reel:['أريد إعلان مثله','هلو مؤمن، أريد إعلان موشن مثل اللي بالصفحة. الموضوع: '],course:['احجز الدورة، 20$','هلو مؤمن، أريد أحجز بدورة الـ 20 دولار.'],services:['اطلب خدمتك','هلو مؤمن، أريد أطلب خدمة: ']},seenWa=new Set(),dkt=$('#dkt');let dkS='';
{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?seenWa.add(e.target):seenWa.delete(e.target)),{threshold:.6});$$('main [data-wa],#go,#cp,#pf').forEach(e=>o.observe(e))}
function dockTo(id,d){dkS=id;$('#dock').href=wa(d[1]);const old=$$('span',dkt),n=document.createElement('span');n.textContent=d[0];gsap.killTweensOf([dkt,...old]);old.slice(0,-1).forEach(x=>x.remove());const p=old.at(-1);if(p.textContent==d[0]||calm){p.textContent=d[0];return}const w=dkt.offsetWidth;dkt.appendChild(n);const w1=n.offsetWidth;gsap.fromTo(dkt,{width:w},{width:w1,duration:.6,ease:'expo.out'});gsap.to(p,{yPercent:-110,duration:.45,ease:'expo.in',onComplete:()=>{p.remove()}});gsap.fromTo(n,{yPercent:110},{yPercent:0,duration:.6,delay:.3,ease:'expo.out'})}
/* frame */
const photo=$('#shot img'),hd=$('#top'),dock=$('#dock'),snd=$('#snd'),V=$('#vid video'),bx=$('#bx'),box={r:-24,v:0,d:false,x:0};let on=true,photoA=0;document.addEventListener('visibilitychange',()=>on=!document.hidden);
const dark=secs.map(s=>s.classList.contains('dark'));let lastTop=0;
function frame(n){requestAnimationFrame(frame);if(!on)return;const t=n/1000,y=scrollY;sy=calm?y:lerp(sy,y,.16);if(Math.abs(sy-y)<.2)sy=y;const v=Math.abs(y-py);py=y;kv=lerp(kv,calm?0:cl(v/420,0,.2),.12);root.style.setProperty('--kv',kv.toFixed(4));
 let idx=0,mix=0,cur=0;for(let i=1;i<secs.length;i++){const p=cl((vh-(off[i]-sy))/(vh*.82));if(lay[i]._p!==p){lay[i]._p=p;lay[i].style.clipPath=p>=1?'none':p<=0?'circle(0 at 50% 100%)':`circle(${Math.pow(p,1.35)*155}% at 50% 104%)`;}if(p>0){idx=i-1;mix=p;if(p>=1){idx=i;mix=0}}if(off[i]-y<60)cur=i}
 hd.classList.toggle('lt',!dark[cur]);if(Math.abs(y-lastTop)>6){hd.classList.toggle('up',y>lastTop&&y>vh*.35);lastTop=y}
 const c=secs[cur].id;{const d=DK[c];dock.classList.toggle('on',!!d&&!seenWa.size&&y>vh*.5);if(d&&dkS!=c)dockTo(c,d)}
 // hero
 const hp=cl(sy/(vh*.75));photo.style.opacity=photoA*(1-cl(hp*3.2));shot.style.setProperty('--ph',photoA*(1-cl(hp*3)));if(hp<1){shot.style.transform=`translate3d(${ptr.nx*(fine?-22:0)}px,${sy*.18}px,0)`}
 tx-=(1+v*.05);const tw=tr.scrollWidth/4;if(tw&&-tx>tw)tx+=tw;if(y<vh)tr.style.transform=`translate3d(${-tx}px,0,0)`;
 // words
 const wp=cl((sy-sayT+vh*.25)/(vh*1.25));ws.forEach((w,i)=>w.classList.toggle('on',i/ws.length<wp));
 // deck
 const dq=(sy-deckT)/(vh*1.05)+0;if(dq>-1.2&&dq<6.5)cards.forEach((k,i)=>{const q=dq-i;let tf,d=0;if(q<0){const z=cl(-q);tf=`translate3d(0,${z*106}%,0) rotateX(${-z*32}deg) scale(${1-.08*z})`;if(i==0)tf=`translate3d(0,${z*30}%,0) rotateX(${-z*24}deg) scale(${1-.12*z})`}else{const z=Math.min(q,2.2);tf=i==cards.length-1?'none':`translate3d(0,${-z*3.2}%,0) scale(${1-.065*z})`;d=i==cards.length-1?0:cl(z*.62,0,.85)}k.style.transform=tf;k.style.setProperty('--d',d);k.style.visibility=q>2.3||q<-1.05?'hidden':'visible';if(q>-.35)count(k);if(fine&&Math.abs(q)<1)frs[i].style.transform=`perspective(1400px) rotateY(${11+ptr.nx*13}deg) rotateX(${3-ptr.ny*10}deg) scale(${1+.04*cl(1+q)})`});
 // reel
 const rq=cl((sy-reelT+vh*.55)/(vh*1.5));if(sy>reelT-vh*1.2&&sy<reelT+vh*2.6){const e=1-Math.pow(1-rq,2.4),m=mob();vidEl.style.transform=`perspective(1500px) rotateX(${(1-e)*34}deg) scale(${(m?.6:.5)+e*(m?.34:.5)}) translateY(${(1-e)*16}%)`;s1.style.transform=`translate3d(${(1-e)*60}vw,0,0)`;s2.style.transform=`translate3d(${-(1-e)*60}vw,0,0)`}
 // box
 if(!box.d){box.v*=.95;box.r+=box.v+(calm?0:.22)}bx.style.transform=`rotateX(-12deg) rotateY(${box.r}deg)`;
 phone.style.transform=fine?`perspective(1200px) rotateY(${ptr.nx*16}deg) rotateX(${-ptr.ny*10}deg)`:'';
 if(shapes){const iv=intro.v;ptr.k*=.96;if(iv<1)Dust.draw(0,iv,t,[0,0,0]);else Dust.draw(1+idx,mix,t,[ptr.x,ptr.y,cl(ptr.k*1.4)])}
}
const vidEl=$('#vid'),s1=$('.s1'),s2=$('.s2'),phone=$('#phone');
if(!G||calm){price.insertAdjacentHTML('beforeend','<b aria-hidden="true">$20</b>');if(calm)$('#gl').style.display='none'}
/* reveals + lazy media */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});$$('.rv').forEach(e=>io.observe(e));
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){V.play().catch(()=>{})}else V.pause()}),{threshold:.15}).observe(vidEl);
snd.onclick=()=>{V.muted=!V.muted;if(!V.muted){V.currentTime=0;V.play()}snd.textContent=V.muted?'شغّل الصوت':'اكتم الصوت'};
/* loader → hero */
const hero=()=>{const q=$$('h1 .mk'),k=$$('h1 .kw');if(calm){$('#load').remove();photoA=1;return}
 const L=$('#load .kw'),tl=gsap.timeline();tl.to(L,{'--k':Math.min(9,innerWidth/parseFloat(getComputedStyle(L).fontSize)*1.4),duration:.75,ease:'expo.in'}).to('#load',{clipPath:'inset(50% 0 50% 0)',duration:.6,ease:'expo.inOut',onComplete:()=>$('#load').remove()},'-=.05');
 gsap.set('#load',{clipPath:'inset(0% 0 0% 0)'});tl.fromTo(intro,{v:0},{v:1,duration:2.1,ease:'power2.inOut'},.55).fromTo('.sun',{scale:0},{scale:1,duration:1.3,ease:'back.out(1.5)'},.95).fromTo('.orb',{scale:.4,opacity:0},{scale:1,opacity:1,duration:1.4,stagger:.12,ease:'expo.out'},1.1)
 .fromTo(q,{yPercent:120,rotate:5},{yPercent:0,rotate:0,duration:1.15,stagger:.13,ease:'expo.out'},1).fromTo(k,{'--k':0},{'--k':(i,e)=>+e.dataset.k,duration:1.3,stagger:.12,ease:'back.out(1.8)'},1.35).fromTo('.sub,.cta .btn',{y:46,opacity:0},{y:0,opacity:1,duration:1,stagger:.1,ease:'expo.out',clearProps:'transform'},1.55).to({},{duration:.7,onUpdate(){photoA=this.progress()}},2.35)};
const img=new Image();img.src='a/me-s.png';const fonts=Promise.all(['500 20px C','600 20px C','800 20px C','900 20px C'].map(f=>document.fonts.load(f,'مؤمن')).concat(document.fonts.load('800 20px CL','$20')));
Promise.race([Promise.all([img.decode().catch(()=>{}),fonts,photo.decode().catch(()=>{})]),new Promise(r=>setTimeout(r,5000))]).then(()=>{fit();measure();if(G)try{build(img)}catch(e){console.log(e)}hero();requestAnimationFrame(frame);setTimeout(measure,600)});
let rw=innerWidth;addEventListener('resize',()=>{if(mob()&&innerWidth==rw){vh=innerHeight;Dust.size();return}rw=innerWidth;fit();measure();Dust.size()});new ResizeObserver(()=>measure()).observe($('main'));
/* drag the word */
$$('.drag').forEach(e=>{let x=0,b=0,d=false;const base=+e.dataset.k;e.addEventListener('pointerdown',v=>{d=true;x=v.clientX;b=parseFloat(getComputedStyle(e).getPropertyValue('--k'))||base;gsap.killTweensOf(e);e.setPointerCapture(v.pointerId)});e.addEventListener('pointermove',v=>{if(!d)return;const fs=parseFloat(getComputedStyle(e).fontSize);e.style.setProperty('--k',cl(b+(x-v.clientX)/fs,0,6))});const u=()=>{if(!d)return;d=false;gsap.to(e,{'--k':base,duration:1.4,ease:'elastic.out(1,.32)'})};e.addEventListener('pointerup',u);e.addEventListener('pointercancel',u)});
/* magnetic buttons */
if(fine)$$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px');b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.34}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
$$('.srv a').forEach(a=>a.addEventListener('pointerenter',e=>{const r=a.getBoundingClientRect();a.style.setProperty('--oy',e.clientY-r.top<r.height/2?'0%':'100%')}));
/* skill box */
const bs=$('.bxs');bs.addEventListener('pointerdown',e=>{box.d=true;box.x=e.clientX;bs.setPointerCapture(e.pointerId)});bs.addEventListener('pointermove',e=>{if(!box.d)return;const d=(e.clientX-box.x)*.45;box.x=e.clientX;box.r+=d;box.v=d});['pointerup','pointercancel'].forEach(k=>bs.addEventListener(k,()=>box.d=false));
/* live preview */
const f=$('#f'),dm=$('#dm');let pend=false,ac,bufs={},src,ends=15,prog;const extra={k:'منتجات',i:'cam,star'};
const url=()=>{const d=new FormData(f),g=n=>(d.get(n)||'').trim();return'demo/?'+new URLSearchParams({a:g('a')||'أحمد',b:g('b')||'الجبوري',j:g('j')||'مصور أعراس',k:extra.k,i:extra.i,p:d.get('p')||'m'})};
const ld=n=>bufs[n]||(bufs[n]=fetch(`demo/s${n}.m4a`).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)));
function run(sound){pend=sound?2:1;if(sound){ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();ld(1);ld(2)}dm.src=url()+'&t='+Date.now()}
addEventListener('message',async e=>{if(e.source!=dm.contentWindow||!e.data)return;if(e.data.demo=='ready'){ends=e.data.end;const snd2=pend==2;if(src){try{src.stop()}catch(x){}src=null}let b;if(snd2)try{b=await ld(e.data.n)}catch(x){}dm.contentWindow.postMessage('play','*');if(b){src=ac.createBufferSource();src.buffer=b;src.connect(ac.destination);src.start()}prog&&prog.kill();prog=gsap.fromTo(phone,{'--p':0},{'--p':1,duration:ends,ease:'none'})}if(e.data.demo=='end')$('#go').textContent='شغّله مرة ثانية'});
f.addEventListener('submit',e=>{e.preventDefault();document.activeElement.blur();run(true);if(mob())phone.scrollIntoView({behavior:'smooth',block:'center'})});
$$('#chips button').forEach(b=>b.onclick=()=>{$$('#chips .on').forEach(x=>x.classList.remove('on'));b.classList.add('on');f.j.value=b.dataset.j;extra.k=b.dataset.k;extra.i=b.dataset.i});f.j.addEventListener('input',()=>{extra.k='';extra.i='star';$$('#chips .on').forEach(x=>x.classList.remove('on'))});
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();if(!pend)run(false)}}),{threshold:.3}).observe(phone);
/* course animations */
const loops=[];if(!calm){
 const a=$('.a1 .pr span'),tx1='سوي انترو باسمي',o={n:0};loops.push([$('.m1'),gsap.timeline({repeat:-1,repeatDelay:.6,paused:true}).set('.sp',{scale:0,rotate:-90,y:0}).set('.a1 .pr',{y:0,scale:1}).fromTo(o,{n:0},{n:tx1.length,duration:1.5,ease:'none',onUpdate:()=>a.textContent=tx1.slice(0,Math.round(o.n))}).to('.a1 .pr',{y:-58,duration:.5,ease:'expo.inOut'},'+=.25').to('.sp',{scale:1,rotate:0,y:52,duration:.8,ease:'back.out(1.9)'},'<.1').to('.sp svg',{rotate:180,duration:1.3,ease:'expo.inOut'},'<.3').to('.sp',{scale:0,duration:.35,ease:'back.in(2)'},'+=.5').to('.a1 .pr',{y:0,duration:.4,ease:'expo.out'},'<')]);
 loops.push([$('.m2'),gsap.timeline({repeat:-1,repeatDelay:1.2,paused:true}).fromTo('.wb u',{scaleX:0,transformOrigin:'100% 50%'},{scaleX:1,duration:.5,ease:'expo.out'}).fromTo('.wb s',{scale:0,rotate:()=>gsap.utils.random(-40,40),x:()=>gsap.utils.random(-120,120),y:()=>gsap.utils.random(-140,140)},{scale:1,rotate:0,x:0,y:0,duration:.8,stagger:.13,ease:'back.out(1.5)'},.2).to('.b4',{rotate:360,duration:1.2,ease:'expo.inOut'},'+=.1').to('.b3',{scale:.82,duration:.12,yoyo:true,repeat:1},'-=.4').to('.wb s',{scale:0,duration:.35,stagger:.04,ease:'back.in(1.6)'},'+=.7')]);
 loops.push([$('.m3'),gsap.timeline({repeat:-1,paused:true}).fromTo('.tl s',{scaleX:.12,transformOrigin:'100% 50%'},{scaleX:1,duration:.9,stagger:.12,ease:'expo.out'}).fromTo('.tl u',{right:'0%'},{right:'98.8%',duration:2.6,ease:'none'},.2).to('.tl s',{scaleY:1.35,duration:.12,stagger:{each:.42},yoyo:true,repeat:1},.5).to('.tl s',{scaleX:.12,transformOrigin:'0% 50%',duration:.5,stagger:.05,ease:'expo.in'},2.9)]);
 const pt=$('.pt'),gh=$('.gh'),LN=pt.getTotalLength(),w={u:0};pt.style.strokeDasharray=LN;const mv=()=>{const p=pt.getPointAtLength(LN*w.u);gh.setAttribute('cx',p.x);gh.setAttribute('cy',p.y);pt.style.strokeDashoffset=LN*(1-w.u)};mv();loops.push([$('.m4'),gsap.timeline({repeat:-1,repeatDelay:1.1,paused:true}).set('.fl',{scaleY:0,transformOrigin:'50% 100%'}).fromTo(w,{u:0},{u:1,duration:2,ease:'power2.inOut',onUpdate:mv}).to('.fl',{scaleY:1,duration:.7,ease:'back.out(2.4)'}).to('.fg',{skewY:9,duration:.3,yoyo:true,repeat:5,ease:'sine.inOut'},'<.3')]);
 const lo=new IntersectionObserver(es=>es.forEach(e=>{const l=loops.find(x=>x[0]==e.target);e.isIntersecting?l[1].play():l[1].pause()}),{threshold:.2});loops.forEach(l=>lo.observe(l[0]))}
else{$('.a1 .pr span').textContent='سوي انترو باسمي'}
/* how to buy: the chat plays itself, the steps follow it and can be tapped */
const chat=$('#chat'),st=$$('.stp li'),lit=i=>st.forEach((l,j)=>l.classList.toggle('on',i==j));if(calm){st.forEach(l=>l.classList.add('on'));$('.dt').remove()}else{const cs=$('.ci span'),m='هلو مؤمن، أريد أحجز بدورة الـ 20 دولار.',o={n:0},ty=()=>{cs.textContent=m.slice(0,Math.round(o.n));cs.scrollLeft=-999};
 const B=gsap.timeline({repeat:-1,paused:true,onUpdate:()=>ty(),defaults:{ease:'back.out(1.7)'}});
 B.addLabel('s0').call(lit,[0]).set('.cv',{clipPath:'circle(0% at 50% 50%)'}).set('.q1,.q2,.q3,.dt',{scale:0}).set(o,{n:0,onComplete:ty}).fromTo('.cb .btn',{scale:0,rotate:-8},{scale:1,rotate:0,duration:.7},.1).fromTo('.cur',{x:130,y:170,opacity:0,scale:1},{x:0,y:16,opacity:1,duration:.9,ease:'power3.inOut'},.6).to('.cur',{scale:.7,duration:.13,yoyo:true,repeat:1,ease:'none'},1.6).to('.cb .btn',{scale:.92,duration:.13,yoyo:true,repeat:1,ease:'none'},1.6).to('.cv',{clipPath:'circle(75% at 50% 50%)',duration:.8,ease:'expo.inOut'},1.8).to('.cur',{opacity:0,duration:.2},1.9)
 .addLabel('s1',2.7).call(lit,[1],2.7).fromTo(o,{n:0},{n:m.length,duration:1.7,ease:'none',immediateRender:false},2.8).to('.ci i',{scale:.8,duration:.12,yoyo:true,repeat:1,ease:'none'},4.8).set(o,{n:0},4.95).call(()=>{o.n=0;ty()},null,4.95).fromTo('.q1',{scale:0,y:150},{scale:1,y:0,duration:.6,immediateRender:false},4.95)
 .addLabel('s2',5.7).call(lit,[2],5.7).to('.dt',{scale:1,duration:.4},5.8).to('.dt',{scale:0,duration:.2,ease:'power2.in'},7).fromTo('.q2',{scale:0},{scale:1,duration:.6,immediateRender:false},7.1).fromTo('.q3',{scale:0,y:60},{scale:1,y:0,duration:.6,immediateRender:false},8.5).to('.cv',{clipPath:'circle(0% at 50% 50%)',duration:.7,ease:'expo.inOut'},10.8);
 lit(0);st.forEach((l,i)=>$('button',l).onclick=()=>{B.play('s'+i)});new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?B.play():B.pause()),{threshold:.2}).observe(chat)}
$('#cp').onclick=async()=>{const s=$('#cp span');try{await navigator.clipboard.writeText('+9647824313633');s.textContent='انتسخ'}catch(e){s.textContent='اضغط مطوّل على الرقم'}setTimeout(()=>s.textContent='انسخ الرقم',2200)};
/* the one-sentence form */
const pi=$('#pi'),ex=['أريد منصة لطلابي','أريد مونتاج موشن لصوتي','أريد أسجّل بالدورة','أريد مهارة لشغلي'];if(!calm){let i=0,n=0,dir=1;setInterval(()=>{if(document.activeElement==pi||pi.value)return;const s=ex[i];n+=dir;if(n>s.length+14)dir=-1,n=s.length;if(n<0){dir=1;n=0;i=(i+1)%ex.length}pi.placeholder=s.slice(0,Math.min(n,s.length))||' '},75)}
$('#pf').addEventListener('submit',e=>{e.preventDefault();const v=pi.value.trim();if(!v){pi.focus();return}open(wa(v),'_blank','noopener')});
window.__ready=true;
})();
