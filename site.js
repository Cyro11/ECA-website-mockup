(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,H=document.documentElement;

// page change: arrive covered, wait until type and the first picture are ready, then lift
const done=()=>H.classList.remove('w','lift');
const lead=$('main img'),cap=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
const ready=cap(Promise.all([document.fonts.load('400 20px News'),lead&&lead.decode?lead.decode().catch(()=>{}):0]),1800);
ready.then(()=>{fit();H.classList.remove('pre');if(location.hash){hd.classList.remove('up');last=scrollY;pin()}requestAnimationFrame(()=>requestAnimationFrame(()=>{if(H.classList.contains('w')){H.classList.add('lift');setTimeout(done,1000)}}))});
addEventListener('pageshow',e=>{if(e.persisted){$('.wipe').classList.remove('in');H.classList.remove('pre');done()}});
const toast=$('.toast');let tt;const say=m=>{toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),3000)};

// header
const WAIT=500,LEAVE=700;
const hd=$('.hd'),pans=$$('.pan'),tabs=$$('.nv [data-pan]'),veil=$('.veil'),nv=$('.nv'),bar=$('.nv i');
let last=scrollY,open=null,byHover=false,openedAt=0,inT,outT;
const line=e=>{e=e||tabs.find(t=>t.dataset.pan===open)||$('.nv [aria-current]');if(e){bar.style.setProperty('--x',e.offsetLeft+'px');bar.style.setProperty('--s',e.offsetWidth+'px')}else bar.style.setProperty('--s','0px')};
const col=()=>{const l=$('.pan ul');if(innerWidth>860)hd.style.setProperty('--mh',l.offsetHeight+'px');hd.style.setProperty('--ax',tabs[0].getBoundingClientRect().left+'px');line()};
function fit(){col();sc()}
addEventListener('resize',col);
const bg=$('.burger');
let held=0,locked=false;
const lockScroll=on=>{if(on){if(locked)return;held=scrollY;locked=true;H.classList.add('lock');document.body.style.position='fixed';document.body.style.top=-held+'px';document.body.style.left='0';document.body.style.right='0';document.body.style.width='100%'}else{if(!locked)return;locked=false;H.classList.remove('lock');document.body.style.position='';document.body.style.top='';document.body.style.left='';document.body.style.right='';document.body.style.width='';scrollTo({top:held,behavior:'instant'});requestAnimationFrame(()=>scrollTo({top:held,behavior:'instant'}))}};
const trap=on=>{['main','footer','.veil'].forEach(s=>{const el=$(s);if(el)el.inert=!!on})};
const close=()=>{const was=open;open=null;bg.setAttribute('aria-expanded',false);bg.textContent='Menu';if(was==='mob'){lockScroll(false);trap(false)}clearTimeout(inT);clearTimeout(outT);hd.classList.remove('open');veil.classList.remove('on');tabs.forEach(t=>t.setAttribute('aria-expanded',false));line($('.nv>a:hover'))};
const show=(k,hover)=>{open=k;byHover=!!hover;openedAt=performance.now();pans.forEach(p=>p.classList.toggle('on',p.id===k));tabs.forEach(t=>t.setAttribute('aria-expanded',t.dataset.pan===k));hd.classList.add('open');veil.classList.add('on');line()};
tabs.forEach(t=>{const k=t.dataset.pan;
  t.addEventListener('focus',()=>line(t));
  // resting on a link for half a second opens it; brushing past does nothing
  t.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;line(t);clearTimeout(inT);if(open!==k)inT=setTimeout(()=>show(k,true),WAIT)});
  t.addEventListener('pointerleave',()=>clearTimeout(inT));
  t.onclick=()=>{clearTimeout(inT);if(open!==k)return show(k);if(byHover&&performance.now()-openedAt<900){byHover=false;return}close()}});
// plain links: the line follows, and an open menu closes if you settle on one
$$('.nv>a').forEach(a=>{a.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;line(a);clearTimeout(inT);if(open)inT=setTimeout(close,WAIT)});a.addEventListener('pointerleave',()=>clearTimeout(inT));a.addEventListener('focus',()=>line(a))});
nv.addEventListener('mouseleave',()=>line());nv.addEventListener('focusout',()=>line());
hd.addEventListener('mouseleave',()=>{clearTimeout(inT);if(open&&byHover)outT=setTimeout(close,LEAVE)});hd.addEventListener('mouseenter',()=>clearTimeout(outT));
veil.onclick=close;addEventListener('click',e=>{if(open==='mob'&&!hd.contains(e.target))close()});
bg.onclick=()=>{if(open)return close();open='mob';byHover=false;bg.setAttribute('aria-expanded',true);bg.textContent='Close';lockScroll(true);hd.classList.remove('up');hd.classList.add('open');trap(true);const first=$('.mob summary,.mob a');if(first)first.focus()};
matchMedia('(max-width:860px)').addEventListener('change',()=>open&&close());
addEventListener('keydown',e=>{if(e.key==='Escape'&&open){const t=tabs.find(t=>t.dataset.pan===open)||bg;close();t.focus()}});
hd.addEventListener('focusout',e=>{if(open&&e.relatedTarget&&!hd.contains(e.relatedTarget))close()});
pans.forEach(p=>{const im=$$('figure img',p);if(im.length>1)$$('li a',p).forEach((a,i)=>a.onmouseenter=a.onfocus=()=>im.forEach((m,j)=>m.classList.toggle('on',i===j)))});
let pinHd=!!location.hash,pinT;
const pin=()=>{pinHd=true;hd.classList.remove('up');clearTimeout(pinT);pinT=setTimeout(()=>{pinHd=false;last=scrollY;hd.classList.remove('up')},700)};
const read=$('.hd .read')||(()=>{const i=document.createElement('i');i.className='read';i.setAttribute('aria-hidden','true');hd.append(i);return i})();
const pace=()=>{if(calm){read.style.setProperty('--r','0');return}const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);read.style.setProperty('--r',max?Math.min(1,scrollY/max).toFixed(4):'0')};
const sc=()=>{const y=scrollY;hd.classList.toggle('solid',y>120||document.body.classList.contains('plain')||document.body.classList.contains('team')||!!$('section.ask:not(.start)'));pace();if(pinHd){hd.classList.remove('up');last=y;return}if(open||Math.abs(y-last)<8)return;hd.classList.toggle('up',y>last&&y>200);last=y};
addEventListener('scroll',sc,{passive:true});addEventListener('hashchange',pin);if(location.hash)pin();hd.addEventListener('focusin',()=>hd.classList.remove('up'));sc();

// smooth expand and condense for every details accordion, including FAQ and the mobile About submenu
const foldBody=d=>[...d.children].find(c=>c.tagName!=='SUMMARY');
const foldH=d=>{const s=$('summary',d);return s?s.offsetHeight:0};
const foldDone=(d,open)=>{d.open=open;d.classList.remove('folding');d.style.height='';d.style.overflow='';d.style.transition='';const b=foldBody(d);if(b){b.style.opacity='';b.style.transition=''}delete d.dataset.folding};
const foldTo=(d,open)=>{
  if(d.dataset.folding)return;
  if(calm){if(open&&d.getAttribute('name'))$$('details[name="'+d.getAttribute('name')+'"]').forEach(o=>{if(o!==d)o.open=false});d.open=open;return}
  d.dataset.folding='1';d.classList.add('folding');d.style.overflow='hidden';
  const b=foldBody(d);
  if(open){
    if(d.getAttribute('name'))$$('details[name="'+d.getAttribute('name')+'"]').forEach(o=>{if(o!==d&&o.open)foldTo(o,false)});
    d.open=true;
    const start=foldH(d),end=d.scrollHeight;
    d.style.height=start+'px';if(b)b.style.opacity='0';
    requestAnimationFrame(()=>{d.style.transition='height .42s cubic-bezier(.22,.8,.2,1)';if(b)b.style.transition='opacity .28s cubic-bezier(.22,.8,.2,1)';d.style.height=end+'px';if(b)b.style.opacity='1'});
    const fin=()=>{if(d.dataset.folding)foldDone(d,true)};
    d.addEventListener('transitionend',e=>{if(e.target===d&&e.propertyName==='height')fin()},{once:true});
    setTimeout(fin,520);
  }else{
    const start=d.offsetHeight;
    d.style.height=start+'px';if(b){b.style.transition='opacity .22s ease';b.style.opacity='0'}
    requestAnimationFrame(()=>{d.style.transition='height .38s cubic-bezier(.22,.8,.2,1)';d.style.height=foldH(d)+'px'});
    const fin=()=>{if(d.dataset.folding)foldDone(d,false)};
    d.addEventListener('transitionend',e=>{if(e.target===d&&e.propertyName==='height')fin()},{once:true});
    setTimeout(fin,480);
  }
};
$$('details').forEach(d=>{const sum=$('summary',d);if(!sum)return;sum.addEventListener('click',e=>{e.preventDefault();foldTo(d,!d.open)})});

// links
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;
  if(a.dataset.soon!==undefined){e.preventDefault();say(a.dataset.soon);return}
  const u=a.getAttribute('href');if(!u||u[0]==='#'||a.target||e.metaKey||e.ctrlKey||e.shiftKey||!/\.html/.test(u))return;
  const here=location.pathname.split('/').pop()||'index.html';
  if(u.split('#')[0]===here){close();e.preventDefault();const t=u.includes('#')&&$('#'+u.split('#')[1]);history.replaceState(null,'',u);scrollTo({top:t?t.getBoundingClientRect().top+scrollY:0,behavior:'instant'});pin();if(t){t.tabIndex=-1;t.focus({preventScroll:true})}return}
  if(calm)return;e.preventDefault();
  const name={history:'Experience and history',values:'Mission and values',building:'How we build companies',team:'Our team',offer:'What we offer',careers:'Careers',accelerator:'Accelerator',investors:'Investors',partner:'Partner with us',privacy:'Privacy',terms:'Terms'}[u.split('.')[0]]||(u.includes('#questions')?'Common questions':'ExecCap Advisors');
  try{sessionStorage.setItem('w',name)}catch(_){}
  $('.wipe em').textContent=name;$('.wipe').classList.add('in');setTimeout(()=>location.href=u,680)});

// no hover on a touch screen: portraits take their color as they pass the middle
if(matchMedia('(hover:none)').matches){const o=new IntersectionObserver(e=>e.forEach(x=>x.target.classList.toggle('lit',x.isIntersecting)),{rootMargin:'-42% 0px -42% 0px'});$$('.p').forEach(p=>o.observe(p))}

// people: the portrait moves the moment it is clicked; the sharper photo follows
const dl=$('dialog'),shutBy=()=>innerWidth<=640?'inset(0 0 100% 0)':'inset(0 100% 0 0)';
if(dl){const di=$('.pro>img',dl),ini=$('.pro>.ini',dl),tx=$('.pro>div:not(.ini)',dl),inn=$('a.in',dl),E='cubic-bezier(.22,.8,.2,1)';let from,busy=false,turn=0;
  const hold=on=>lockScroll(on);
  const photo=k=>$('.co',k);
  const big=k=>{const s=photo(k);return s?s.src.replace(/w=\d+&h=\d+/,'w=1000&h=1250'):''};
  const face=()=>from&&from.classList.contains('mono')?ini:di;
  const path=()=>{const a=from.getBoundingClientRect(),b=face().getBoundingClientRect();return`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width},${a.height/b.height})`};
  const link=k=>{const u=k.dataset.in;if(u){inn.hidden=false;inn.href=u;inn.target='_blank';inn.rel='noopener noreferrer';inn.removeAttribute('data-soon')}else{inn.hidden=true;inn.removeAttribute('href');inn.removeAttribute('target');inn.removeAttribute('rel')}};
  $$('button.p').forEach(k=>{
    k.addEventListener('pointerenter',()=>{const u=big(k);if(u)new Image().src=u},{once:true});
    k.onclick=()=>{if(busy||dl.open)return;from=k;const n=++turn,s=photo(k),mono=k.classList.contains('mono');
      $('.pro',dl).classList.toggle('mono',mono);
      if(mono){di.removeAttribute('src');di.alt='';ini.hidden=false;ini.textContent=k.dataset.i||k.dataset.n.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase()}
      else{ini.hidden=true;ini.textContent='';di.src=s.currentSrc||s.src;di.alt='Portrait of '+k.dataset.n}
      $('h2',dl).textContent=k.dataset.n;$('.meta',dl).textContent=k.dataset.m;$('.bio',dl).textContent=k.dataset.b;$('.bio',dl).scrollTop=0;link(k);
      dl.classList.remove('bye');hold(true);dl.showModal();
      const sharp=()=>{if(mono)return;const u=big(k);if(!u)return;const h=new Image();h.src=u;h.decode().then(()=>{if(n===turn&&dl.open)di.src=h.src}).catch(()=>{})};
      if(calm)return sharp();
      face().animate([{transform:path()},{transform:'none'}],{duration:480,easing:E}).finished.then(sharp,()=>{});
      tx.animate([{clipPath:shutBy()},{clipPath:'inset(0)'}],{duration:520,delay:110,easing:E,fill:'backwards'})}});
  const shut=()=>{if(busy||!dl.open)return;turn++;if(calm){dl.close();hold(false);if(from)from.focus({preventScroll:true});return}busy=true;dl.classList.add('bye');
    tx.animate([{clipPath:'inset(0)'},{clipPath:shutBy()}],{duration:220,easing:'ease-in',fill:'forwards'});
    const m=face().animate([{transform:'none'},{transform:path()}],{duration:400,delay:90,easing:E,fill:'forwards'});
    const end=()=>{dl.close();dl.classList.remove('bye');di.getAnimations().concat(ini.getAnimations(),tx.getAnimations()).forEach(a=>a.cancel());busy=false;hold(false);if(from)from.focus({preventScroll:true})};
    m.finished.then(end,end)};
  $('.x',dl).onclick=shut;dl.addEventListener('cancel',e=>{e.preventDefault();shut()});dl.addEventListener('close',()=>hold(false));dl.onclick=e=>{if(e.target===dl)shut()}}

// home: the headline parts once and the next picture opens between its halves
const film=$('.film'),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3);
if(film&&calm)H.classList.add('still');
if(film&&!calm){const S=$$('.sc',film).map(e=>({e,im:$('img',e),a:$('.a',e),b:$('.b',e),w:$$('.with',e),t:$$('b,.fin p',e),cut:e.dataset.cut}));let cur=0,run=false,W,Hh;
  const size=()=>{const st=$('.stage');W=st.clientWidth;Hh=st.clientHeight;
    S.forEach(s=>{s.a.style.transform=s.b.style.transform='';s.a.style.opacity=s.b.style.opacity='';s.w.forEach(q=>{q.style.transform='';q.style.opacity=''});const st0=st.getBoundingClientRect(),a=s.a.getBoundingClientRect(),b=s.b.getBoundingClientRect();s.at=s.cut==='x'?(a.right+b.left)/2-st0.left:(a.bottom+b.top)/2-st0.top;s.aTop=a.top-st0.top;s.aLeft=a.left-st0.left;s.bRight=b.right-st0.left;s.wBot=s.w.reduce((m,q)=>Math.max(m,q.getBoundingClientRect().bottom-st0.top),b.bottom-st0.top);s.wRight=s.w.reduce((m,q)=>Math.max(m,q.getBoundingClientRect().right-st0.left),s.bRight)});draw()};
  const draw=()=>{S.forEach((s,i)=>{
      const o=i?io(clamp((cur-(i-1)-.16)/.6)):1,x=i<S.length-1?io(clamp((cur-i-.16)/.6)):0,p=S[i-1];
      s.e.style.visibility=o>0&&x<1?'visible':'hidden';
      if(i){const c=p.at,k=1-o;s.e.style.clipPath=o===1?'none':p.cut==='x'?`inset(0 ${(W-c)*k}px 0 ${c*k}px)`:`inset(${c*k}px 0 ${(Hh-c)*k}px 0)`;
        const n=clamp((o-.18)/.42);s.t.forEach((t,m)=>{const q=out(clamp(n*1.25-m*.25));t.style.transform=`translateY(${(1-q)*.7}em)`;t.style.opacity=q})}
      s.im.style.transform=`scale(${1+(i?(1-o)*.28:0)+x*.12})`;
      if(s.cut){const fade=String(1-clamp((x-.42)/.28));
        if(s.cut==='x'){const left=Math.min(s.at*x,Math.max(0,s.aLeft-12)),right=Math.min((W-s.at)*x,Math.max(0,W-s.wRight-12));s.a.style.transform=`translateX(${-left}px)`;s.b.style.transform=`translateX(${right}px)`}
        else{const up=Math.min(s.at*x,Math.max(0,s.aTop-12)),down=Math.min((Hh-s.at)*x,Math.max(0,Hh-s.wBot-12));s.a.style.transform=`translateY(${-up}px)`;s.b.style.transform=`translateY(${down}px)`;s.w.forEach(q=>{q.style.transform=s.b.style.transform;q.style.opacity=fade})}
        s.a.style.opacity=s.b.style.opacity=fade}})};
  const goal=()=>clamp(-film.getBoundingClientRect().top/Math.max(1,film.offsetHeight-innerHeight)/.94)*(S.length-1);
  const tick=()=>{const g=goal(),d=g-cur;cur=Math.abs(d)<.0008?g:cur+d*(film.getBoundingClientRect().bottom<innerHeight+4?.45:.2);draw();if(cur!==g)requestAnimationFrame(tick);else run=false};
  const wake=()=>{if(!run){run=true;requestAnimationFrame(tick)}};
  addEventListener('scroll',wake,{passive:true});new ResizeObserver(()=>{size();wake()}).observe($('.stage'));ready.then(()=>{size();cur=goal();draw()});size();
  $('.fin').addEventListener('focusin',()=>{if(goal()<S.length-1.02)scrollTo(0,film.offsetTop+film.offsetHeight-innerHeight)})}

// a canvas that only draws while it is on screen. cb.size(ctx,w,h) then cb.draw(ctx,seconds,w,h)
const paint=(box,cls,cb,fps)=>{const cv=document.createElement('canvas'),c=cv.getContext('2d');cv.setAttribute('aria-hidden','true');if(cls)cv.className=cls;box.prepend(cv);let W=0,Hh=0,seen=false,raf=0,lt=-1e9;
  const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=Math.max(1,box.clientWidth);Hh=Math.max(1,cls?box.scrollHeight:box.clientHeight);cv.width=W*d;cv.height=Hh*d;c.setTransform(d,0,0,d,0,0);cb.size&&cb.size(W,Hh);c.clearRect(0,0,W,Hh);cb.draw(c,performance.now()/1000,W,Hh)};
  const loop=t=>{if(t-lt>=1000/fps-3){lt=t;c.clearRect(0,0,W,Hh);cb.draw(c,t/1000,W,Hh)}raf=seen&&!calm?requestAnimationFrame(loop):0};
  new ResizeObserver(size).observe(box);new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen&&!raf&&!calm)raf=requestAnimationFrame(loop)}).observe(box)};

// engraved lines: evenly spaced, bent by three slow waves so they gather and open like folds in cloth
$$('[data-lines]').forEach((b,k)=>paint(b,'',{draw(c,s,W,H_){const G=13,A=62;c.lineWidth=1;c.strokeStyle='rgba(0,61,121,.13)';c.beginPath();const t=s*.09+k*2.1;
  for(let y0=-A*1.6;y0<H_+A*1.6;y0+=G){for(let x=-20;x<=W+20;x+=20){const u=x/520,v=y0/430,y=y0+A*Math.sin(u*1.7+v*1.3+t)+A*.5*Math.sin(u*3.1-v*2.2-t*1.4+1)+A*.22*Math.sin(u*6.3+v*3.4+t*.8);x===-20?c.moveTo(x,y):c.lineTo(x,y)}}c.stroke()}},24));

const cs=$('.cs');
if(cs){const word=$('h1 b',cs);
  // starlight ceiling: hundreds of still points, a few of them breathing, and now and then one that falls
  let S=[],Q=[],mx=-1e4,my=-1e4,fall=null,next=5,seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  addEventListener('pointermove',e=>{mx=e.pageX;my=e.pageY},{passive:true});
  paint(document.body,'sky',{size(W,Hh){seed=7;S=[];Q=$$('.cs small,.cs .ln,.end .mark,.end li,.end p').map(e=>{const r=e.getBoundingClientRect();return[r.left-10,r.top+scrollY-6,r.right+10,r.bottom+scrollY+6]});const n=Math.round(W*Hh/620);for(let i=0;i<n;i++){const q=rnd(),big=q>.972,mid=q>.8;const x=rnd()*W,y=rnd()*Hh;if(Q.some(z=>x>z[0]&&x<z[2]&&y>z[1]&&y<z[3]))continue;S.push({x,y,r:big?1.25+rnd()*.55:mid?.75+rnd()*.35:.4+rnd()*.3,a:big?1:mid?.55+rnd()*.35:.3+rnd()*.35,w:.25+rnd()*.9,p:rnd()*6.28,big,b:rnd()>.7})}},
    draw(c,s,W,Hh){const F=cs.classList.contains('listing')&&$('form',cs),z=F&&F.getBoundingClientRect();for(const o of S){if(z&&o.x>z.left-16&&o.x<z.right+16&&o.y>z.top+scrollY+70&&o.y<z.bottom+scrollY)continue;const tw=calm?1:.62+.38*Math.sin(s*o.w+o.p),d=Math.hypot(o.x-mx,o.y-my),near=d<210?(1-d/210)**2:0,a=Math.min(1,o.a*tw+near*.75),r=o.r*(1+near*.5);
        if(o.big){c.fillStyle=`rgba(143,214,245,${a*.13})`;c.beginPath();c.arc(o.x,o.y,r*3.6,0,7);c.fill()}
        c.fillStyle=o.b?`rgba(143,214,245,${a})`:`rgba(255,255,255,${a})`;c.beginPath();c.arc(o.x,o.y,r,0,7);c.fill()}
      if(calm)return;if(!fall&&s>next){if(next<6&&s>30)next=s+3;else fall={t:s,x:W*(.12+Math.random()*.6),y:innerHeight*(.06+Math.random()*.3),l:300+Math.random()*260,g:.32+Math.random()*.22}}
      if(fall){const q=(s-fall.t)/1.25;if(q>=1){fall=null;next=s+6+Math.random()*7}else{const e=1-(1-q)**2,hx=fall.x+Math.cos(fall.g)*fall.l*e,hy=fall.y+Math.sin(fall.g)*fall.l*e,L=130*Math.sin(q*Math.PI),tx=hx-Math.cos(fall.g)*L,ty=hy-Math.sin(fall.g)*L,g=c.createLinearGradient(hx,hy,tx,ty);g.addColorStop(0,`rgba(255,255,255,${.95*Math.sin(q*Math.PI)})`);g.addColorStop(1,'rgba(143,214,245,0)');c.strokeStyle=g;c.lineWidth=1.6;c.lineCap='round';c.beginPath();c.moveTo(hx,hy);c.lineTo(tx,ty);c.stroke()}}}},40);
  // each letter keeps one width, so its weight can breathe without anything shifting
  const t=word.textContent;word.textContent='';const rd=document.createElement('span');rd.className='sr';rd.textContent=t;word.after(rd);word.setAttribute('aria-hidden','true');const I=[...t].map(ch=>{const i=document.createElement('i');i.textContent=ch===' '?'\u00a0':ch;word.append(i);return i});let P=null,R=[];
  const fix=()=>{I.forEach(i=>{i.style.width='';i.style.fontVariationSettings='"wght" 500'});const w=I.map(i=>i.getBoundingClientRect().width);I.forEach((i,k)=>i.style.width=w[k]+'px');R=I.map(i=>{const r=i.getBoundingClientRect();return r.left+r.width/2})};
  const V=I.map(()=>400),go=t=>{I.forEach((i,k)=>{const base=430+230*Math.sin(t/900-k*.55),near=P==null?0:Math.max(0,1-Math.abs(P-R[k])/(innerWidth*.16)),v=base+(800-base)*near;V[k]+=(v-V[k])*.12;i.style.fontVariationSettings=`"wght" ${V[k].toFixed(0)}`});if(!calm)requestAnimationFrame(go)};
  ready.then(()=>{fix();addEventListener('resize',fix);requestAnimationFrame(go)});cs.addEventListener('pointermove',e=>P=e.clientX);cs.addEventListener('pointerleave',()=>P=null);
  const jo=$('[data-join]',cs),fm=$('form',cs);if(jo){const flip=on=>{cs.classList.toggle('listing',on);if(on&&fm.resetFields&&fm.classList.contains('done'))fm.resetFields();setTimeout(()=>quietFocus(on?$('input',fm):jo),calm?0:420)};jo.onclick=()=>flip(true);$('.quiet',fm).onclick=()=>{if(fm.resetFields)fm.resetFields();flip(false)};if(location.hash==='#list')cs.classList.add('listing')}}

// our own dropdown over a real select, with the keys people expect
$$('.sel select').forEach(s=>{const w=s.parentNode,lab=$(`label[for="${s.id}"]`),b=document.createElement('button'),u=document.createElement('ul'),O=[...s.options];let at=s.selectedIndex,typed='',tt;
  b.type='button';b.id=s.id+'-b';lab.id=s.id+'-l';lab.htmlFor=b.id;s.tabIndex=-1;s.setAttribute('aria-hidden','true');u.id=s.id+'-u';u.setAttribute('role','listbox');u.setAttribute('aria-labelledby',lab.id);
  for(const[k,v]of[['role','combobox'],['aria-haspopup','listbox'],['aria-controls',u.id],['aria-expanded','false'],['aria-labelledby',lab.id+' '+b.id]])b.setAttribute(k,v);
  const L=O.map((o,i)=>{const l=document.createElement('li');l.id=u.id+i;l.setAttribute('role','option');l.textContent=o.text;l.onpointermove=()=>mark(i);l.onclick=()=>{choose(i);shut()};u.append(l);return l});
  const mark=i=>{at=(i+L.length)%L.length;L.forEach((l,j)=>l.classList.toggle('at',j===at));b.setAttribute('aria-activedescendant',L[at].id)},choose=i=>{s.selectedIndex=i;b.textContent=O[i].text;L.forEach((l,j)=>l.setAttribute('aria-selected',j===i));s.dispatchEvent(new Event('input',{bubbles:true}))};
  const isOpen=()=>w.classList.contains('open');
  const dropH=()=>{u.style.height='auto';const h=u.scrollHeight;u.style.height='';return h};
  const show=()=>{w.classList.toggle('above',b.getBoundingClientRect().bottom+dropH()+16>innerHeight&&b.getBoundingClientRect().top>dropH()+80);w.classList.add('open');b.setAttribute('aria-expanded','true');mark(s.selectedIndex);if(calm){u.style.height='';return}u.style.height='0px';u.style.opacity='0';requestAnimationFrame(()=>{u.style.transition='height .38s cubic-bezier(.22,.8,.2,1),opacity .28s';u.style.height=dropH()+'px';u.style.opacity='1';setTimeout(()=>{if(w.classList.contains('open')){u.style.height='';u.style.transition=''}},420)})};
  const shut=()=>{if(!w.classList.contains('open'))return;b.setAttribute('aria-expanded','false');b.removeAttribute('aria-activedescendant');if(calm){w.classList.remove('open');u.style.height='';return}u.style.height=u.offsetHeight+'px';u.style.opacity='1';requestAnimationFrame(()=>{u.style.transition='height .32s cubic-bezier(.22,.8,.2,1),opacity .22s';u.style.height='0px';u.style.opacity='0'});setTimeout(()=>{w.classList.remove('open');u.style.height='';u.style.opacity='';u.style.transition=''},340)};
  b.onclick=()=>isOpen()?shut():show();b.onblur=shut;u.onpointerdown=e=>e.preventDefault();
  b.onkeydown=e=>{const k=e.key,o=isOpen();if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();o?mark(at+(k==='ArrowDown'?1:-1)):show()}else if(k==='Home'||k==='End'){e.preventDefault();if(!o)show();mark(k==='Home'?0:L.length-1)}else if((k==='Enter'||k===' ')&&o){e.preventDefault();choose(at);shut()}else if(k==='Tab'&&o)choose(at);else if(k==='Escape'&&o){e.stopPropagation();shut()}
    else if(k.length===1&&k!==' '&&!e.ctrlKey&&!e.metaKey){clearTimeout(tt);typed+=k.toLowerCase();tt=setTimeout(()=>typed='',600);const i=O.findIndex(x=>x.text.toLowerCase().startsWith(typed));if(i>-1)o?mark(i):choose(i)}};
  w.append(b,u);choose(at)});

// resume: drop or choose, check it, show its name
const sizeOf=n=>n<1e6?Math.max(1,Math.round(n/1e3))+' KB':(n/1e6).toFixed(1)+' MB';
$$('.drop').forEach(d=>{const i=$('input',d),t=$('.zone b',d),h=$('.zone small',d),rm=$('.rm',d),T=t.textContent,Hh=h.textContent,msg=$('.msg',d.closest('form'));let deep=0;
  const clear=()=>{i.value='';d.classList.remove('has');rm.hidden=true;t.textContent=T;h.textContent=Hh},check=()=>{const f=i.files[0];if(!f)return clear();const bad=!/\.(pdf|docx?)$/i.test(f.name)?'Please choose a PDF or Word file.':f.size>1e7?'That file is over 10 MB. Please choose a smaller one.':f.size===0?'That file is empty. Please choose another.':'';if(bad){clear();msg.textContent=bad;return}msg.textContent='';d.classList.add('has');rm.hidden=false;t.textContent=f.name;h.textContent=sizeOf(f.size)};
  i.onchange=check;rm.onclick=()=>{clear();i.focus()};
  d.addEventListener('dragenter',e=>{e.preventDefault();deep++;d.classList.add('over')});d.addEventListener('dragover',e=>e.preventDefault());d.addEventListener('dragleave',()=>{if(--deep<=0){deep=0;d.classList.remove('over')}});
  d.addEventListener('drop',e=>{e.preventDefault();deep=0;d.classList.remove('over');if(e.dataTransfer.files.length){const x=new DataTransfer();x.items.add(e.dataTransfer.files[0]);i.files=x.files;check()}})});
// a file dropped beside the box should not replace the page
if($('.drop'))['dragover','drop'].forEach(n=>addEventListener(n,e=>e.preventDefault()));

// short forms: check, explain, confirm. Nothing is sent from the mockup
const quietFocus=el=>{if(el)el.focus({preventScroll:true})};
$$('form.short').forEach((f,n)=>{const m=$('.msg',f);m.id='msg'+n;
  const again=document.createElement('button');again.type='button';again.className='again';again.textContent='Start again';again.hidden=true;m.after(again);
  const reset=()=>{f.classList.remove('done');f.style.minHeight='';f.reset();syncSel();m.textContent='';again.hidden=true;$$('[aria-invalid]',f).forEach(i=>i.removeAttribute('aria-invalid'));$$('.drop',f).forEach(d=>{d.classList.remove('has');const rm=$('.rm',d),t=$('.zone b',d),h=$('.zone small',d);if(rm)rm.hidden=true;if(t&&d.dataset.t)t.textContent=d.dataset.t;if(h&&d.dataset.h)h.textContent=d.dataset.h});quietFocus($('input,select,textarea,button',f));f.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})};
  again.onclick=reset;f.resetFields=reset;
  $$('.drop',f).forEach(d=>{const t=$('.zone b',d),h=$('.zone small',d);if(t)d.dataset.t=t.textContent;if(h)d.dataset.h=h.textContent});
  const syncSel=()=>$$('.sel',f).forEach(w=>{const s=$('select',w),b=$('button',w);if(s&&b)b.textContent=s.options[s.selectedIndex].text});
  f.onsubmit=e=>{e.preventDefault();if(f.classList.contains('done'))return;const R=$$('[required]',f),bad=R.find(i=>!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value.trim())));R.forEach(i=>{i.setAttribute('aria-invalid',i===bad);if(i.type!=='file')i===bad?i.setAttribute('aria-describedby',m.id):i.removeAttribute('aria-describedby')});
    if(bad){m.textContent=bad.type==='email'&&bad.value?'Please enter a full email address so we can reply.':bad.type==='file'?'Please add your resume.':`Please fill in “${bad.labels[0].textContent}”.`;quietFocus(bad);return}
    f.style.minHeight=f.offsetHeight+'px';f.classList.add('done');m.textContent=f.dataset.ok+' This is a mockup, so nothing was sent or saved.';again.hidden=false;quietFocus(again);m.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})};
  f.addEventListener('input',e=>{if(!f.classList.contains('done')&&e.target.type!=='file')m.textContent=''})});

// six steps: the page holds while the timeline fills; a click jumps to that step
$$('.trek').forEach(s=>{const I=$$('.pics img',s),L=$$('ol li',s),T=$$('.tell article',s),N=L.length;let now=-1;
  const flow=()=>s.classList.contains('split')&&innerWidth<=860;
  const slide=(box,open)=>{if(!box)return;if(calm){box.style.height=open?'':'0px';box.style.opacity=open?'1':'0';return}box.style.overflow='hidden';if(open){box.style.height='0px';box.style.opacity='0';const end=box.scrollHeight;requestAnimationFrame(()=>{box.style.transition='height .45s cubic-bezier(.22,.8,.2,1),opacity .3s';box.style.height=end+'px';box.style.opacity='1'});setTimeout(()=>{if(box.parentElement.classList.contains('on')){box.style.height='';box.style.transition=''}},480)}else{box.style.height=box.scrollHeight+'px';box.style.opacity='1';requestAnimationFrame(()=>{box.style.transition='height .38s cubic-bezier(.22,.8,.2,1),opacity .24s';box.style.height='0px';box.style.opacity='0'})}};
  const paint=n=>{[L,T].forEach(A=>A.forEach((l,i)=>{l.classList.toggle('on',i===n);l.classList.toggle('past',i<n)}));I.forEach((m,i)=>{m.classList.toggle('on',i===n);if(Math.abs(i-n)<3)m.loading='eager'});L.forEach((l,i)=>{const b=$('button',l);i===n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')})};
  const span=()=>Math.max(1,s.offsetHeight-$('.pin',s).offsetHeight),upd=()=>{
    if(flow()){L.forEach(l=>{const box=$(':scope>div',l);if(box){box.style.height='';box.style.opacity='1';box.style.overflow='visible';box.style.transition=''}});const mid=innerHeight*.62;let n=0,best=1e9;L.forEach((l,i)=>{const r=l.getBoundingClientRect(),d=Math.abs((r.top+r.bottom)/2-mid);if(d<best){best=d;n=i}});L.forEach((l,i)=>l.style.setProperty('--f',i<=n?'1':'0'));if(n===now)return;now=n;paint(n);return}
    const x=clamp(-s.getBoundingClientRect().top/span())*N,n=Math.min(N-1,Math.floor(x));L.forEach((l,i)=>l.style.setProperty('--f',clamp(x-i).toFixed(3)));if(n===now)return;const prev=now;now=n;paint(n);if(prev>=0)L.forEach((l,i)=>{const box=$(':scope>div',l);if(i===n)slide(box,true);else if(i===prev)slide(box,false)});else L.forEach((l,i)=>{const box=$(':scope>div',l);if(box){box.style.height=i===n?'':'0px';box.style.opacity=i===n?'1':'0'}})};
  L.forEach((l,i)=>$('button',l).onclick=()=>{if(flow())return l.scrollIntoView({behavior:calm?'auto':'smooth',block:'center'});scrollTo({top:s.getBoundingClientRect().top+scrollY+span()*(i+.3)/N,behavior:calm?'auto':'smooth'})});
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',()=>{now=-1;upd()});upd()});

// portraits and values: no hover on a touch screen, so color arrives as they pass the middle
if(matchMedia('(hover:none)').matches){const o=new IntersectionObserver(e=>e.forEach(x=>{const c=$('.co',x.target);if(c)c.style.opacity=x.isIntersecting?1:''}),{rootMargin:'-42% 0px -42% 0px'});$$('.six article').forEach(p=>o.observe(p))}

// partner with us: every answer writes the next line of a letter
const ask=$('form.q');
if(ask){const qq=$('.qq',ask),bk=$('.back',ask),let_=$('.let'),sheet=$('.sheet'),pics=$$('.side figure img'),A={},box=$('section.ask'),who=$('.who'),doors=$('.doors');let step=0,sent=false,T=[];
  const low=s=>/^[A-Z][a-z]/.test(s)?s[0].toLowerCase()+s.slice(1):s,dot=s=>s.replace(/[.\s]+$/,'');
  const first={k:'who',q:'What brings you here?',o:[['I own a company','own'],['I want to buy one','buy'],['Something else','other']]};
  const paths={own:[{k:'does',q:'What does your company do?',ph:'Commercial roofing',l:['My company does ','.'],f:low},{k:'where',q:'Where is it based?',ph:'Tulsa, Oklahoma',l:['We are based in ','.']},{k:'when',q:'When would you like to hand it over?',l:['I ','.'],o:[['Within a year','would like to hand it over within a year'],['In a few years','would like to hand it over in a few years'],['I’m only thinking about it','am only starting to think about handing it over']]}],
    buy:[{k:'ran',q:'What have you run so far?',ph:'A distribution center with 60 people',l:['So far I have run ','.'],f:low},{k:'want',q:'What kind of company would you like to own?',ph:'Something in home services',l:['I am looking for ','.'],f:low},{k:'start',q:'When could you start?',l:['I ','.'],o:[['Now','could start now'],['Within a year','could start within a year'],['I’m still exploring','am still exploring']]}],
    other:[{k:'as',q:'Which of these is closest?',l:['I am writing as ','.'],o:[['Broker or intermediary','a broker or intermediary'],['Investor inquiry','an investor'],['Lender or capital provider','a lender'],['Operating partner or industry expert','an operating partner or industry expert'],['Service provider','a service provider'],['University or student group','a university or student group'],['Media or speaking','a member of the media'],['None of these','someone who would like to talk']]},{k:'msg',q:'What would you like to talk about?',ph:'A few lines is plenty',area:1,l:['','']}]};
  const tail=[{k:'name',q:'What is your name?',ph:'Dana Whitfield',auto:'name'},{k:'reach',q:'How should we reach you?'}];
  const steps=()=>[first,...(paths[A.who]||paths.own),...tail];
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  const slot=(i,val,cls)=>{if(i===step&&!val)return el('span','v gap');const b=el(i===step?'span':'button','v'+(cls||''),val);if(i!==step&&!sent){b.type='button';b.title='Change this';b.onclick=()=>go(i)}return b};
  const letter=fresh=>{let_.textContent='';if(!A.who)return;const S=steps();let_.append(el('p',0,'Hello ExecCap,'));
    const p=el('p');p.append(slot(0,{own:'I own a company',buy:'I want to buy a company and run it',other:'I would like to talk'}[A.who]),'.');let_.append(p);let body=p;
    if(step===1&&fresh)p.className='new';
    S.forEach((s,i)=>{if(!i||i>step&&!A[s.k]&&!(s.k==='reach'&&A.email))return;
      if(s.l){const v=A[s.k]||'';const n=el('p');n.append(s.l[0],slot(i,v?(s.f?s.f(dot(v)):s.area?v:dot(v)):''),s.l[1]);if(i===step&&fresh)n.className='new';let_.append(n)}});
    const ri=S.length-1,ni=S.length-2;
    if(step>=ri||A.email){const n=el('p');n.append('You can reach me at ',slot(ri,A.email||''));if(A.phone)n.append(' or ',slot(ri,A.phone));n.append('.');if(step===ri&&fresh)n.className='new';let_.append(n)}
    if(step>=ni||A.name){const n=el('p','sig');n.append(slot(ni,A.name||''));if(step===ni&&fresh)n.classList.add('new');let_.append(n)}};
  const pic=i=>pics.forEach((m,j)=>m.classList.toggle('on',j===i));
  const view=focus=>{const S=steps(),s=S[step];qq.textContent='';qq.classList.remove('out');qq.style.animation='none';qq.offsetWidth;qq.style.animation='';
    bk.hidden=sent;$('.side').style.setProperty('--p',sent?1:step/S.length);
    const h=el(step?'h2':'h1');h.tabIndex=-1;qq.append(h);let first_=h;
    const err=el('p','err');err.setAttribute('role','alert');
    const field=(k,lab,o)=>{const d=el('div','fld'),i=el(o.area?'textarea':'input');if(lab){const l=el('label',0,lab);l.htmlFor='f-'+k;d.append(l)}else i.setAttribute('aria-label',s.q);i.id='f-'+k;i.value=A[k]||'';i.placeholder=o.ph||'';if(o.type)i.type=o.type;if(o.auto)i.autocomplete=o.auto;else i.autocomplete='off';i.maxLength=o.area?600:90;if(o.area)i.rows=3;i.oninput=()=>{A[k]=i.value.trim();err.textContent='';letter()};d.append(i);qq.append(d);return i};
    const next=t=>{const b=el('button','go',t);b.type='submit';qq.append(err,b)};
    if(sent){h.textContent=`Thank you, ${A.name.split(' ')[0]}.`;qq.append(el('p','note','This is a mockup, so your letter was not sent or saved. On the live site it would go to ExecCap.'));const b=el('button','go','Start again');b.type='button';b.onclick=()=>{for(const k in A)delete A[k];sent=false;home()};qq.append(b);box.classList.add('sent')}
    else if(!s){h.textContent='Does that sound right?';qq.append(el('p','note','Tap any blue words in your letter to change them.'));next('Send the letter')}
    else{h.textContent=s.q;
      if(s.o){const d=el('div','opts');s.o.forEach(([t,v],i)=>{const b=el('button',0,t);b.type='button';b.setAttribute('aria-pressed',A[s.k]===v);b.onclick=()=>{A[s.k]=v;forward()};d.append(b)});qq.append(d)}
      else if(s.k==='reach'){first_=field('email','Email',{type:'email',auto:'email',ph:'dana@example.com'});field('phone','Phone, if you prefer a call',{type:'tel',auto:'tel',ph:'(214) 555-0142'});next('Next')}
      else{first_=field(s.k,'',s);next('Next')}}
    letter(true);if(focus)quietFocus(first_);if(!sheet.matches(':hover'))sheet.scrollTop=sheet.scrollHeight};
  // the opening screen: the chosen picture fills the page, then makes room for the question and the letter
  const later=(f,ms)=>T.push(setTimeout(f,calm?0:ms));
  const home=()=>{T.forEach(clearTimeout);T=[];step=0;sent=false;box.classList.remove('sent');who.classList.remove('off');who.classList.add('fade');who.offsetWidth;who.classList.remove('fade');
    later(()=>{box.classList.add('start');sheet.classList.remove('up','gone');sheet.scrollTop=0;let_.textContent='';$('.side').style.setProperty('--p','0');pic(0);doors.classList.remove('go-in');$$('button',doors).forEach(b=>b.classList.remove('pick'));if(location.hash)history.replaceState(null,'',location.pathname);scrollTo(0,0);sc();quietFocus($('button',doors))},400)};
  const enter=k=>{if(A.who!==k){const keep={name:A.name,email:A.email,phone:A.phone};for(const q in A)delete A[q];for(const q in keep)if(keep[q])A[q]=keep[q];A.who=k}
    pic({own:0,buy:1,other:2}[k]);step=full()?steps().length:1;view(false)};
  $$('button',doors).forEach(b=>b.onclick=()=>{if(doors.classList.contains('go-in'))return;enter(b.dataset.k);b.classList.add('pick');doors.classList.add('go-in');
    later(()=>{box.classList.remove('start');sc()},260);later(()=>{sheet.classList.add('up');letter(true)},620);later(()=>{who.classList.add('off');const i=$('input,textarea',qq);if(i)i.focus({preventScroll:true})},1560)});
  const swap=n=>{if(!n&&!sent)return home();step=n;if(calm)return view(true);qq.classList.add('out');setTimeout(()=>view(true),180)};
  const go=n=>swap(n);let ret=false;
  // after changing one answer in a finished letter, return to the end
  const full=()=>steps().every(s=>s.k==='reach'?A.email:A[s.k]);
  const forward=()=>swap(full()?steps().length:step+1);
  bk.onclick=()=>swap(step-1);
  ask.onsubmit=e=>{e.preventDefault();if(sent)return;const S=steps(),s=S[step],err=$('.err',ask);
    if(!s){sent=true;pic(3);sheet.classList.add('gone');scrollTo(0,0);swap(step);return}
    if(s.o)return;
    if(s.k==='reach'){if(!/^\S+@\S+\.\S+$/.test(A.email||'')){err.textContent='Please enter a full email address so we can reply.';quietFocus($('#f-email'));return}}
    else if(!A[s.k]){err.textContent=s.k==='name'?'Please tell us your name.':'A few words is enough.';quietFocus($('.fld :is(input,textarea)',ask));return}
    forward()};
  const hs=location.hash.slice(1),inv=hs==='investor',at=inv?'other':hs;if(paths[at]){box.classList.remove('start');who.classList.add('off');sheet.classList.add('up');enter(at);if(inv){A.as='an investor';step=2;view(false)}sc()}}

// pictures: keep a navy/paper slot if a file fails, and never leave a broken-image icon
const miss=img=>{if(!img||img.dataset.miss)return;img.dataset.miss='1';img.classList.add('miss');const slot=img.closest('figure,.pics,.sc,.lead,.lane,.join-us,.shot,.pair2,article,.doors button,.p,.side,.pro,.logo,.mark');if(slot)slot.classList.add('img-miss')};
$$('img').forEach(img=>{
  img.addEventListener('error',()=>miss(img));
  img.addEventListener('load',()=>{img.classList.remove('miss');delete img.dataset.miss;const slot=img.closest('.img-miss');if(slot&&![...slot.querySelectorAll('img')].some(m=>m.classList.contains('miss')))slot.classList.remove('img-miss')});
  if(img.getAttribute('src')&&img.complete&&img.naturalWidth===0)miss(img);
});
})();
