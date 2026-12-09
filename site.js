
(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const bar=document.createElement('div');bar.className='prog';document.body.prepend(bar);
const nav=$('.nav'),tt=$('.totop');
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?y/h:0)+')';
  nav.classList.toggle('solid',y>50);tt.classList.toggle('show',y>500);
  if(!still){const b=$('.bgp');if(b&&y<900)b.style.transform='translate3d(0,'+(y*.16)+'px,0)';}};
addEventListener('scroll',onScroll,{passive:true});onScroll();
tt.addEventListener('click',()=>scrollTo({top:0,behavior:still?'auto':'smooth'}));
const bg=$('.burger'),menu=$('#menu');
bg.addEventListener('click',()=>bg.setAttribute('aria-expanded',menu.classList.toggle('open')));
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');bg.setAttribute('aria-expanded','false');}));
/* reveal + count up */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
  $$('[data-count]',e.target).forEach(c=>{const to=+c.dataset.count,t0=performance.now();if(still){c.textContent=to.toLocaleString();return;}
    const f=n=>{const p=Math.min(1,(n-t0)/1400),v=Math.round(to*(1-Math.pow(1-p,3)));c.textContent=v.toLocaleString();if(p<1)requestAnimationFrame(f);};requestAnimationFrame(f);});}),{threshold:.15});
$$('.rv').forEach(e=>io.observe(e));
/* hero carousel */
const ims=$$('.bgp img');if(ims.length>1&&!still){let k=0;setInterval(()=>{ims[k].classList.remove('on');k=(k+1)%ims.length;ims[k].classList.add('on');},5200);}
/* tilt + spotlight */
$$('.tilt').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');if(!still&&e.pointerType==='mouse')c.style.transform='perspective(800px) rotateX('+((.5-y)*7)+'deg) rotateY('+((x-.5)*9)+'deg) translateY(-4px)';});
  c.addEventListener('pointerleave',()=>{c.style.transform='';});});
/* gold dust + steam */
const cv=$('.fx');if(cv&&!still){const g=cv.getContext('2d');let w,h,P=[],S=[],on=false,last=0;
  const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);w=r.width;h=r.height;cv.width=w*d;cv.height=h*d;g.setTransform(d,0,0,d,0,0);};
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const spark=()=>({x:rnd(0,w),y:h+10,r:rnd(.8,2.6),vy:rnd(14,46),vx:rnd(-8,8),ph:rnd(0,6.28),a:rnd(.4,1)});
  const steam=()=>({x:w*(w>900?rnd(.55,.9):rnd(.2,.9)),y:h*rnd(.7,1),r:rnd(40,110),vy:rnd(12,30),a:rnd(.04,.1),ph:rnd(0,6.28)});
  size();new ResizeObserver(size).observe(cv);for(let i=0;i<60;i++){const p=spark();p.y=rnd(0,h);P.push(p);}for(let i=0;i<9;i++){const s=steam();s.y=rnd(0,h);S.push(s);}
  const loop=n=>{if(!on)return;const dt=Math.min(.05,(n-last)/1000||0);last=n;g.clearRect(0,0,w,h);
    S.forEach((s,i)=>{s.y-=s.vy*dt;s.x+=Math.sin(n/1800+s.ph)*10*dt;s.r+=6*dt;if(s.y<-s.r)S[i]=steam();const gr=g.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r);gr.addColorStop(0,'rgba(255,244,222,'+s.a+')');gr.addColorStop(1,'rgba(255,244,222,0)');g.fillStyle=gr;g.fillRect(s.x-s.r,s.y-s.r,s.r*2,s.r*2);});
    P.forEach((p,i)=>{p.y-=p.vy*dt;p.x+=p.vx*dt+Math.sin(n/900+p.ph)*.25;if(p.y<-10)P[i]=spark();const tw=.55+.45*Math.sin(n/380+p.ph);g.globalAlpha=p.a*tw;const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);gr.addColorStop(0,'rgba(255,236,170,1)');gr.addColorStop(.35,'rgba(201,162,75,.55)');gr.addColorStop(1,'rgba(201,162,75,0)');g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,p.r*4,0,6.283);g.fill();});
    g.globalAlpha=1;requestAnimationFrame(loop);};
  new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(loop);}else if(!v)on=false;},{threshold:.02}).observe(cv);}
/* booking form -> WhatsApp */
$$('form.form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
  const L=[f.dataset.intro,...$$('[data-l]',f).filter(i=>i.value.trim()).map(i=>i.dataset.l+': '+i.value.trim())];
  window.open('https://wa.me/254723554916?text='+encodeURIComponent(L.join('\n')),'_blank','noopener');}));
/* lightbox */
const box=$('.box');if(box){const shots=$$('.shot');let cur=0;const im=$('img',box);
  const show=i=>{cur=(i+shots.length)%shots.length;im.src=shots[cur].dataset.full;im.alt=shots[cur].getAttribute('aria-label');box.hidden=false;};
  shots.forEach((s,i)=>s.addEventListener('click',()=>show(i)));
  $('.x',box).onclick=()=>box.hidden=true;$('.pv',box).onclick=()=>show(cur-1);$('.nx',box).onclick=()=>show(cur+1);
  box.addEventListener('click',e=>{if(e.target===box)box.hidden=true;});
  addEventListener('keydown',e=>{if(box.hidden)return;if(e.key==='Escape')box.hidden=true;if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);});}
})();
