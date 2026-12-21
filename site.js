{
/* uvijek početi od vrha (Chrome na mobitelu vraća staru poziciju skrolanja) */
if('scrollRestoration' in history)history.scrollRestoration='manual';
const toTop=()=>{if(!location.hash)window.scrollTo({top:0,left:0,behavior:'instant'})};
toTop();addEventListener('load',()=>{toTop();setTimeout(toTop,150)});addEventListener('pageshow',e=>{if(e.persisted)toTop()});
/* zajednicki dio: izbornik, cijev koja se oblaže dok skrolaš, hero, djelatnosti, brojači, obrasci, kolačići */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SV=['Toplinska izolacija','Šamotiranje i vatrostalni ozid','Vatrozaštita','Hidroizolacija','Ventilirane fasade','Krovne i zidne obloge','Zvučna izolacija','Skela','Termovizijsko snimanje','Nešto drugo'];
const us=$('#usluga');if(us){let pre='';try{const q=new URLSearchParams(location.search).get('usluga');if(q==='toplinska')pre=SV[0]}catch(e){}us.innerHTML=SV.map(s=>`<option${s===pre?' selected':''}>${s}</option>`).join('')}

/* izbornik */
const bg=$('#burger'),ln=$('#links');
if(bg){bg.addEventListener('click',()=>{const o=ln.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
 ln.addEventListener('click',e=>{if(e.target.tagName==='A'){ln.classList.remove('open');bg.setAttribute('aria-expanded','false')}})}

/* hero s izmjenom fotografija */
const sh=$('#stageH');
if(sh&&window.SLIDES){const S=window.SLIDES,cap=$('#cap'),dots=$('#dots');let cur=-1,tm;
 sh.insertAdjacentHTML('afterbegin',S.map((s,i)=>`<div class="sl" style="background-image:url(img/${s.img}.jpg)" role="img" aria-label="${s.alt}"${i?' aria-hidden="true"':''}></div>`).join(''));
 dots.innerHTML=S.map((s,i)=>`<button aria-label="Fotografija ${i+1}: ${s.cap}"><span></span></button>`).join('');
 const sl=$$('.sl',sh),db=$$('button',dots);
 const show=i=>{if(i===cur)return;cur=i;sl.forEach((d,j)=>{d.classList.toggle('on',j===i);d.setAttribute('aria-hidden',j!==i)});
  db.forEach((b,j)=>j===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));cap.textContent=S[i].cap};
 const next=()=>show((cur+1)%S.length);
 dots.addEventListener('animationend',e=>{if(e.animationName==='prog')next()});
 db.forEach((b,j)=>b.addEventListener('click',()=>show(j)));
 show(0)}

/* djelatnosti */
const tb=$('#tabs'),stg=$('#stage');
if(tb&&window.IND){const T=window.IND,arrow='<svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
 tb.innerHTML=T.map((t,i)=>`<button role="tab" id="t${i}" aria-controls="stage" aria-selected="${i===0}" tabindex="${i?-1:0}">${t.n}<span>${arrow}</span></button>`).join('');
 const show=i=>{const t=T[i];[...tb.children].forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});stg.setAttribute('aria-labelledby','t'+i);
  stg.innerHTML=`<span class="ph" role="img" aria-label="${t.alt}" style="background-image:url(img/${t.img}.jpg)"></span><div class="stage-in"><h3>${t.n}</h3><p>${t.d}</p><ul class="tags">${t.l.map(x=>`<li>${x}</li>`).join('')}</ul><small>Projekti: <b>${t.r}</b></small></div>`;
};
 tb.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show([...tb.children].indexOf(b))});
 tb.addEventListener('keydown',e=>{const c=[...tb.children].findIndex(b=>b.getAttribute('aria-selected')==='true');let n;
  if(['ArrowDown','ArrowRight'].includes(e.key))n=(c+1)%T.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))n=(c-1+T.length)%T.length;else return;e.preventDefault();show(n);tb.children[n].focus()});
 show(0)}

/* ulazne animacije */
const rv=$$('.head,.s,.p,.st,.n,.about-ph,.about-tx,.faq details,.jobs,.fbox,.ask-l,.stage,.tabs,.cta,.mat,.gal,.ticks li,.rv-me');
rv.forEach(el=>{el.classList.add('rv');const k=[...el.parentElement.children].indexOf(el);el.style.transitionDelay=(Math.min(k,4)*80)+'ms'});
const io2=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io2.unobserve(en.target)}}),{threshold:.12,rootMargin:'0px 0px -40px'});
rv.forEach(el=>io2.observe(el));

/* brojači */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);
 $$('b[data-n]',en.target).forEach(b=>{const n=+b.dataset.n,suf=b.dataset.s?`<sup>${b.dataset.s}</sup>`:'';if(rm){b.innerHTML=n.toLocaleString('hr-HR')+suf;return}let t0;
  const f=ts=>{t0??=ts;const k=Math.min(1,(ts-t0)/1400);b.innerHTML=Math.round(n*(1-Math.pow(1-k,3))).toLocaleString('hr-HR')+(k===1?suf:'');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}),{threshold:.4});
$$('[data-count]').forEach(e=>io.observe(e));

/* cijev: vruća linija koja se oblaže izolacijom dok skrolaš */
const main=$('#main'),foot=$('#foot');
if(main&&foot){
document.body.insertAdjacentHTML('beforeend','<svg id="pipe" aria-hidden="true"><path id="pMk" fill="none" stroke="none"/><path class="hot" id="pHot"/><g><path class="j1" id="pJ1"/><path class="j2" id="pJ2"/><path class="j3" id="pJ3"/><path class="bd" id="pBd"/></g><g id="nodes"></g><g id="head"><circle class="halo" r="20"/><circle class="core" r="11"/><circle class="dot" r="4"/></g></svg>');
const svg=$('#pipe'),mk=$('#pMk'),head=$('#head'),nodesG=$('#nodes'),P=['pHot','pJ1','pJ2','pJ3','pBd','pMk'].map(id=>document.getElementById(id));
let L=0,y0=0,y1=1,nodes=[],TY=[],TX=[],TS=1,bdN=-1;
const build=()=>{
 const secs=[...main.children].filter(s=>s.offsetHeight>0),W=document.documentElement.clientWidth,H=document.documentElement.scrollHeight,mob=W<640,k=mob?.55:1;
 svg.setAttribute('height',H);svg.style.height=H+'px';svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const g=mob?9:Math.max(16,(W-Math.min(W,1280))/2+Math.max(W*.04,20)/2),xl=g,xr=W-g,R=mob?16:30;
 const top=main.getBoundingClientRect().top+scrollY;
 const ys=secs.map(s=>s.getBoundingClientRect().top+scrollY).concat(foot.getBoundingClientRect().top+scrollY+40);
 let d=`M${xr} ${top-40}`,side=1,pts=[];y0=top-40;
 for(let i=1;i<ys.length;i++){const y=ys[i],x=side?xr:xl,nx=side?xl:xr,dir=side?-1:1;
  d+=` V${y-R} Q${x} ${y} ${x+dir*R} ${y} H${nx-dir*R} Q${nx} ${y} ${nx} ${y+R}`;pts.push([x,y-R*3]);side=1-side}
 y1=ys[ys.length-1];
 P.forEach(p=>p.setAttribute('d',d));
 [['pJ1',14],['pJ2',9],['pJ3',2.4],['pBd',18]].forEach(([id,w])=>document.getElementById(id).setAttribute('stroke-width',w*k));
 L=mk.getTotalLength();TS=Math.max(2,L/3000);TY=[];TX=[];for(let l=0;l<=L+TS;l+=TS){const q=mk.getPointAtLength(Math.min(l,L));TX.push(q.x);TY.push(q.y)}bdN=-1;
 nodesG.innerHTML=pts.map(p=>`<circle class="node" r="${7*k+1}" cx="${p[0]}" cy="${p[1]}"/>`).join('');nodes=[...nodesG.children].map((c,i)=>({c,y:pts[i][1]}));
 tick()};
const tick=()=>{
 const y=document.documentElement.scrollTop,vh=innerHeight;
 if(L){const target=y+vh*.62;let p=(target-y0)/(y1-y0);p=Math.max(0,Math.min(1,p));
  let lo=0,hi=TY.length-1;while(lo<hi){const mm=(lo+hi)>>1;TY[mm]<target?lo=mm+1:hi=mm}
  const len=p>=1?L:Math.min(L,lo*TS);
  const sg=`${len} ${L+10}`;['pJ1','pJ2','pJ3'].forEach(id=>document.getElementById(id).style.strokeDasharray=sg);
  const n=Math.ceil(len/55)+1;if(n!==bdN){bdN=n;document.getElementById('pBd').style.strokeDasharray='3 52 '.repeat(n)+'0 '+(L+60)}
  const i=Math.min(lo,TY.length-1);const pt={x:TX[i],y:TY[i]};head.setAttribute('transform',`translate(${pt.x} ${pt.y}) scale(${innerWidth<640?.6:1})`);head.style.opacity=(target<y0||p>=1)?0:1;
  nodes.forEach(n=>n.c.classList.toggle('on',n.y<target))}};
window.pipeTick=tick;
let raf;addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)},{passive:true});
const ro=new ResizeObserver(()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(build)});ro.observe(document.body);
addEventListener('load',build);build()}

/* jedan poziv na ponudu po vidnom polju: gumb u izborniku i donja traka skrivaju se dok se vidi poziv na stranici */
const navCta=$('.nav-cta'),navR=$('#navR'),mbar=$('.mbar'),ctas=$$('[data-cta]');
if(ctas.length){const vis=new Set(),io3=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));const on=vis.size>0;navCta&&navCta.classList.toggle('off',on);mbar&&mbar.classList.toggle('off',on);},{threshold:0});ctas.forEach(c=>io3.observe(c))}

/* izbornik dobiva sjenu, tok postupka */
const nav=$('#nav'),steps=$('#steps');
const onScroll=()=>{const y=document.documentElement.scrollTop;nav&&nav.classList.toggle('solid',y>40);
 if(steps){const r=steps.getBoundingClientRect();$('#flow').style.width=Math.min(100,Math.max(0,(innerHeight*.8-r.top)/(r.height+innerHeight*.3)*100))+'%'}};
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* obrasci: demo, ništa se ne šalje */
$$('form[data-msg]').forEach(fm=>fm.addEventListener('submit',e=>{e.preventDefault();if(!fm.checkValidity()){fm.reportValidity();return}
 const ok=$('.ok',fm);ok.style.display='block';ok.textContent=fm.dataset.msg;ok.scrollIntoView({block:'nearest',behavior:rm?'auto':'smooth'})}));

/* kartice obrasca na kontaktu */
const ft=$('#ftabs');
if(ft){const bs=$$('button',ft),show=i=>{bs.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=j!==i})};
 bs.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
 ft.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;const c=bs.findIndex(b=>b.getAttribute('aria-selected')==='true'),n=(c+1)%2;show(n);bs[n].focus()});
 const box=$('#upit'),de=document.documentElement;
 const goBox=()=>{if(!box)return;de.style.scrollBehavior='auto';const nh=$('#nav'),off=(nh?nh.offsetHeight:80)+8;window.scrollTo(0,Math.max(0,box.getBoundingClientRect().top+scrollY-off));de.style.scrollBehavior=''};
 const fromHash=()=>{const h=location.hash;if(h!=='#posao'&&h!=='#upit')return;show(h==='#posao'?1:0);goBox()};
 fromHash();addEventListener('hashchange',fromHash);addEventListener('load',()=>{fromHash();[150,400,900].forEach(t=>setTimeout(fromHash,t))});addEventListener('pageshow',fromHash)}

/* karta tek uz privolu */
const mb=$('#mapBtn');if(mb)mb.addEventListener('click',()=>{$('#mapNote').textContent='Na pravoj stranici ovdje se sada učitava Google karta. Bez privole za kolačiće karta se ne učitava i Google ne dobiva podatke o posjetitelju.';mb.remove()});

/* kolačići */
const ck=document.createElement('div');ck.id='ck';ck.setAttribute('role','dialog');ck.setAttribute('aria-label','Postavke kolačića');
ck.innerHTML='<b>Kolačići</b><p>Nužne kolačiće koristimo za rad stranice. Google Analytics i Google kartu uključujemo samo uz vašu privolu.</p><div><button class="y" data-v="sve">Prihvaćam sve</button><button data-v="nuzni">Samo nužni</button></div>';
document.body.appendChild(ck);
let seen=null;try{seen=localStorage.getItem('izl-ck')}catch(e){}
if(!seen)setTimeout(()=>ck.classList.add('on'),1200);
ck.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;try{localStorage.setItem('izl-ck',b.dataset.v)}catch(e){}ck.classList.remove('on')});
$$('[data-ck]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();ck.classList.add('on')}));
}
