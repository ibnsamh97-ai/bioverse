// Live browser preview of the skill: same scenes and timeline, played in real time.
(async()=>{
const P={m:['#EFE6D6','#1E1712','#A8432C','#D9AE6F'],b:['#EEF2F3','#0F1A20','#1F6F8B','#8FC1D4'],g:['#EDF3EC','#0E1F1A','#1E8A66','#E2C58A'],o:['#FFF3E2','#1B1426','#E0532F','#F2B84B']};
const q=new URLSearchParams(location.search),clean=(s,n)=>(s||'').replace(/[^\p{L}\p{M}\p{N} .\-]/gu,'').replace(/\s+/g,' ').trim().slice(0,n);
const NJ='اأإآٱدذرزژوؤةىء',ar=c=>c>='\u0620'&&c<='\u06ff'&&!/[\u064b-\u065f\u0670\u0640]/.test(c);
// put the stretch mark at the last place where two letters really join
const cut=w=>{w=w.replace(/[\u064b-\u065f\u0640]/g,'');for(let i=w.length-1;i>0;i--){const a=w[i-1],b=w[i];if(ar(a)&&ar(b)&&!NJ.includes(a)&&b!='ء'&&!(a=='ل'&&'اأإآ'.includes(b)))return w.slice(0,i)+'|'+w.slice(i)}return w};
const pal=P[q.get('p')]?q.get('p'):'m',C=P[pal],first=clean(q.get('a'),14)||'مؤمن',last=clean(q.get('b'),16)||'العبيدي',job=(clean(q.get('j'),30)||'مصور أعراس').split(' ');
let verb='أشتغل',roles=[job.join(' ')];if(job.length>1){verb=job[0];roles=[job.slice(1).join(' ')]}const r2=clean(q.get('k'),22);if(r2)roles.push(r2);
const ic=(q.get('i')||'star').split(',').map(x=>x.replace(/[^a-z]/g,''));
window.CFG={hello:'أه|لاً',me:'أن|ا',withYou:'مع|ك',verb:cut(verb),first:cut(first),last:cut(last),roles:roles.map((t,i)=>({text:t.split(' ').map((w,k,a)=>k==a.length-1?cut(w):w).join(' '),icon:ic[i]||'star',stretch:.45})),final:null,tags:roles.slice(0,2),helix:false,cell:false};
const mix=(a,b,k)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=f(a),y=f(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const [paper,ink,acc,gold]=C,S={'#EFE6D6':paper,'#1E1712':ink,'#A8432C':acc,'#D9AE6F':gold};
if(pal!='m')Object.assign(S,{'#E08058':mix(acc,'#ffffff',.35),'#B94A2F':acc,'#7A2A1A':mix(acc,'#000000',.4),'#4A1810':mix(acc,'#000000',.65),'#F0CD92':mix(gold,'#ffffff',.3),'#B0683C':mix(gold,'#000000',.25),'#B07842':mix(gold,'#000000',.25),'#DCC6A6':mix(gold,'#ffffff',.4),'#7A4A2C':mix(ink,gold,.35),'#3A281D':mix(ink,gold,.12),'#4a3a2e':mix(ink,paper,.2)});
const rx=new RegExp(Object.keys(S).join('|'),'g'),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(','),O=P.m;
const theme=s=>{s=s.replace(rx,m=>S[m]);[1,2,3].forEach(i=>s=s.split(`rgba(${rgb(O[i])},`).join(`rgba(${rgb(C[i])},`));return s};
const [b,js]=await Promise.all(['body.txt','main.txt'].map(u=>fetch(u).then(r=>r.text())));
const root=document.getElementById('root');['--paper','--ink','--rust','--gold'].forEach((v,i)=>root.style.setProperty(v,C[i]));
root.innerHTML=theme(b).replace('src="sil.png"',`src="sil_${pal}.webp" width="1500" height="1838"`).replace('src="me.png"',`src="me_${pal}.webp" width="1500" height="1838"`);
const sc=document.createElement('script');sc.textContent=theme(js);document.body.appendChild(sc);
const T=await window.ready,fit=()=>root.style.transform=`scale(${Math.max(innerWidth/1080,innerHeight/1920)})`;fit();addEventListener('resize',fit);
let t0=0,on=false,last_=-1;const post=(k,x)=>parent.postMessage({demo:k,...x},'*');
const tick=n=>{if(!on)return;const t=(n-t0)/1000;if(t>=T.end){on=false;seek(T.T7+1.9);post('end');return}seek(t);requestAnimationFrame(tick)};
addEventListener('message',e=>{if(e.data=='play'){seek(0);t0=performance.now();if(!on){on=true;requestAnimationFrame(tick)}}if(e.data=='stop'){on=false}});
seek(q.has('still')?T.T7+1.9:0);post('ready',{end:T.end,n:roles.length});
if(q.has('auto')){t0=performance.now();on=true;requestAnimationFrame(tick)}
})();
