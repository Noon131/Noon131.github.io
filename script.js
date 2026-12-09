(function(){
  const root=document.documentElement, $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
  $('#yr').textContent=new Date().getFullYear();

  // theme + accent
  $('#themeBtn').addEventListener('click',()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;save('theme',t);toast(t==='dark'?'Dark mode':'Light mode');});
  const sw=$$('.swatches button');
  const markSw=()=>sw.forEach(b=>b.classList.toggle('on',b.dataset.accent===root.dataset.accent));
  sw.forEach(b=>b.addEventListener('click',()=>{root.dataset.accent=b.dataset.accent;save('accent',b.dataset.accent);markSw();}));
  markSw();

  // menu
  $('#menuBtn').addEventListener('click',()=>document.body.classList.toggle('menu-open'));
  $$('nav a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));

  // typing
  const words=['CSE student, majoring in AI.','Research Assistant at DazDream.','QRARG researcher.','builder of smart health devices.','problem solver.'];
  const el=$('#typed');let w=0,i=0,del=false;
  function type(){const cur=words[w];el.textContent=cur.slice(0,i);
    if(!del&&i<cur.length){i++;setTimeout(type,55)}else if(!del){del=true;setTimeout(type,1700)}
    else if(i>0){i--;setTimeout(type,28)}else{del=false;w=(w+1)%words.length;setTimeout(type,300)}}
  if(reduce)el.textContent=words[0];else type();

  // scroll: progress, nav shadow, to-top, active link
  const secs=[...$$('main section[id]')], links=$$('nav a');
  function onScroll(){const h=document.body.scrollHeight-innerHeight;$('#progress').style.width=(scrollY/h*100)+'%';
    $('#nav').classList.toggle('scrolled',scrollY>20);$('#toTop').classList.toggle('show',scrollY>700);
    let cur='';secs.forEach(s=>{if(scrollY>=s.offsetTop-140)cur=s.id});
    links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  $('#toTop').addEventListener('click',()=>scrollTo({top:0}));

  // reveal + counters
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(count);io.unobserve(e.target)}),{threshold:.12});
  $$('.reveal').forEach((r,k)=>{r.style.transitionDelay=(k%4)*70+'ms';io.observe(r)});
  function count(b){const end=parseFloat(b.dataset.count),dec=+(b.dataset.dec||0),t0=performance.now(),d=1400;
    (function step(t){const p=Math.min((t-t0)/d,1),v=end*(1-Math.pow(1-p,3));b.textContent=v.toFixed(dec)+(p===1&&!dec&&end>2?'+':'');if(p<1)requestAnimationFrame(step)})(t0);}

  // skill tabs
  $$('.tabs button').forEach(b=>b.addEventListener('click',()=>{$$('.tabs button').forEach(x=>x.classList.toggle('active',x===b));
    $$('.tab-panel').forEach(p=>p.classList.toggle('show',p.dataset.panel===b.dataset.tab));}));

  // filters
  $$('.filters button').forEach(b=>b.addEventListener('click',()=>{$$('.filters button').forEach(x=>x.classList.toggle('active',x===b));
    const f=b.dataset.f;$$('.project').forEach(p=>{const show=f==='all'||p.dataset.cat.split(' ').includes(f);p.classList.toggle('hide',!show);
      if(show&&!reduce)p.animate([{opacity:0,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})});}));

  // card spotlight
  $$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));

  // photo tilt
  const ph=$('#tiltPhoto'),hv=$('.hero-visual');
  if(!reduce&&matchMedia('(pointer:fine)').matches){hv.addEventListener('pointermove',e=>{const r=hv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    ph.style.transform=`rotateY(${x*16}deg) rotateX(${-y*16}deg)`});hv.addEventListener('pointerleave',()=>ph.style.transform='');}

  // copy email
  $('#copyBtn').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#emailTxt').textContent);toast('Email copied ✓')}catch(e){toast('Copy failed, please select it')}});
  let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),1800)}
})();
