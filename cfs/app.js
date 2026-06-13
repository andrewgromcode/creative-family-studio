/* ===========================================================
   CFS — interactions (vanilla)
=========================================================== */
(function(){
  "use strict";
  const $ = (s,c)=> (c||document).querySelector(s);
  const $$ = (s,c)=> [...(c||document).querySelectorAll(s)];

  /* ---------- nav: solid on scroll + progress ---------- */
  const nav = $('#nav'), progress = $('#progress');
  function onScroll(){
    const y = window.scrollY;
    nav.classList.toggle('solid', y > 60);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h>0 ? (y/h*100) : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* ---------- burger / mobile menu ---------- */
  const burger = $('#burger'), navmenu = $('#navmenu');
  function setMenu(open){
    navmenu.classList.toggle('open', open);
    burger.classList.toggle('on', open);
    nav.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', ()=> setMenu(!navmenu.classList.contains('open')));
  $$('#navmenu a').forEach(a=> a.addEventListener('click', ()=> setMenu(false)));
  window.addEventListener('resize', ()=>{ if(window.innerWidth > 860) setMenu(false); });

  /* ---------- marquee ---------- */
  const words = ["Original oils","Painted with love","Impasto","En plein air","Pointillism","Floral still life","Master classes","Worldwide shipping","Color your life"];
  const track = $('#marquee');
  const make = ()=> words.map(w=> `<span>${w} <span class="dot">✦</span></span>`).join('');
  track.innerHTML = make() + make();

  /* ---------- artist bios ---------- */
  $$('.artist').forEach(a=>{
    const bio = $('.bio', a);
    if(bio) bio.textContent = a.dataset.bio || '';
    const ig = $('.ig', a);
    if(ig && a.dataset.ig){
      a.addEventListener('click', ()=> window.open(a.dataset.ig,'_blank','noopener'));
      a.style.cursor='pointer';
    }
  });

  /* ---------- reveal on scroll (robust: scroll/load + safety fallback) ---------- */
  function checkReveals(){
    const vh = window.innerHeight;
    $$('.reveal:not(.in)').forEach(el=>{
      if(el.getBoundingClientRect().top < vh*0.88) el.classList.add('in');
    });
  }
  const observeReveals = checkReveals; // alias used after dynamic builds
  window.addEventListener('scroll', checkReveals, {passive:true});
  window.addEventListener('resize', checkReveals);
  window.addEventListener('load', ()=> setTimeout(checkReveals,60));

  /* ---------- gallery data + build ---------- */
  const ART = [
    {id:"1541961017774-22349e4a1262", t:"Carnival of Color", a:"Oksana Fedorova", c:"abstract", h:1.3},
    {id:"1579783902614-a3fb3927b6a5", t:"Night Bouquet", a:"Oksana Fedorova", c:"floral", h:1.3},
    {id:"1536924940846-227afb31e2a5", t:"Blue Hour", a:"Tanya Fedorova", c:"abstract", h:.68},
    {id:"1502082553048-f009c37129b9", t:"Lone Pine", a:"Dmitry Fedorov", c:"landscape", h:.68},
    {id:"1547826039-bfc35e0f1ea8", t:"Inner Weather", a:"Tanya Fedorova", c:"abstract", h:.9},
    {id:"1578321272176-b7bbc0679853", t:"The Lament", a:"Alexander Gromovoy", c:"classic", h:1.25},
    {id:"1578926375605-eaf7559b1458", t:"Tideline", a:"Tanya Fedorova", c:"abstract", h:.78},
    {id:"1490750967868-88aa4486c946", t:"Field of Gold", a:"Dmitry Fedorov", c:"floral", h:.7},
    {id:"1531913764164-f85c52e6e654", t:"Fragments", a:"Oksana Fedorova", c:"abstract", h:.82},
    {id:"1513475382585-d06e58bcb0e0", t:"Knife & Light", a:"Oksana Fedorova", c:"abstract", h:.68},
    {id:"1487530811176-3780de880c2d", t:"Garden Romance", a:"Oksana Fedorova", c:"floral", h:.95},
    {id:"1444703686981-a3abbc4d4fe3", t:"Under the Cosmos", a:"Dmitry Fedorov", c:"landscape", h:.68}
  ];
  const masonry = $('#masonry');
  function imgURL(id,w){ return `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`; }
  function buildGallery(){
    masonry.innerHTML = ART.map((p,i)=>`
      <figure class="tile reveal" data-c="${p.c}" data-i="${i}">
        <span class="plus">+</span>
        <img src="${imgURL(p.id,700)}" alt="${p.t}" loading="lazy">
        <figcaption class="cap"><b>${p.t}</b><span>${p.a}</span></figcaption>
      </figure>`).join('');
    observeReveals();
  }
  buildGallery();

  /* ---------- filters ---------- */
  $('#filters').addEventListener('click', e=>{
    const b = e.target.closest('button'); if(!b) return;
    $$('#filters button').forEach(x=> x.classList.remove('on'));
    b.classList.add('on');
    const f = b.dataset.f;
    $$('.tile').forEach(t=>{
      const show = f==='all' || t.dataset.c===f;
      t.style.display = show ? '' : 'none';
    });
  });

  /* ---------- lightbox ---------- */
  const lb=$('#lb'), lbimg=$('#lbimg'), lbcap=$('#lbcap');
  let cur=0, visible=[];
  function openLB(i){
    visible = $$('.tile').filter(t=> t.style.display!=='none');
    cur = visible.findIndex(t=> +t.dataset.i === i);
    if(cur<0) cur=0;
    showLB();
    lb.classList.add('open');
    document.body.style.overflow='hidden';
  }
  function showLB(){
    const idx = +visible[cur].dataset.i;
    const p = ART[idx];
    lbimg.src = imgURL(p.id, 1400);
    lbcap.innerHTML = `<b>${p.t}</b> — ${p.a}`;
  }
  function closeLB(){ lb.classList.remove('open'); document.body.style.overflow=''; }
  function step(d){ cur=(cur+d+visible.length)%visible.length; showLB(); }
  masonry.addEventListener('click', e=>{
    const t=e.target.closest('.tile'); if(t) openLB(+t.dataset.i);
  });
  $('#lbx').addEventListener('click', closeLB);
  $('#lbprev').addEventListener('click', ()=> step(-1));
  $('#lbnext').addEventListener('click', ()=> step(1));
  lb.addEventListener('click', e=>{ if(e.target===lb) closeLB(); });
  document.addEventListener('keydown', e=>{
    if(!lb.classList.contains('open')) return;
    if(e.key==='Escape') closeLB();
    if(e.key==='ArrowLeft') step(-1);
    if(e.key==='ArrowRight') step(1);
  });

  /* ---------- kick off reveals (+ safety so nothing stays hidden) ---------- */
  checkReveals();
  setTimeout(checkReveals, 400);
  setTimeout(()=> $$('.reveal').forEach(e=>{ e.style.transition='none'; e.classList.add('in'); }), 1500);
  document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) checkReveals(); });

  /* ---------- hero parallax (subtle) ---------- */
  const f2=$('.hero-art .f2'), f3=$('.hero-art .f3');
  window.addEventListener('scroll', ()=>{
    const y=window.scrollY;
    if(y<900 && f2){ f2.style.transform=`translateY(${y*.06}px)`; f3.style.transform=`translateY(${y*-.04}px)`; }
  }, {passive:true});

  /* ---------- form validation ---------- */
  const form=$('#form');
  const rules={
    name: v=> v.trim().length>1,
    email: v=> /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    topic: v=> v.trim().length>1,
    message: v=> v.trim().length>3
  };
  form.addEventListener('submit', e=>{
    e.preventDefault();
    let ok=true;
    Object.keys(rules).forEach(k=>{
      const input=form.elements[k];
      const field=input.closest('.field');
      const valid=rules[k](input.value);
      field.classList.toggle('err', !valid);
      if(!valid) ok=false;
    });
    if(ok){
      $$('.field',form).forEach(f=> f.style.display='none');
      form.querySelector('button[type=submit]').style.display='none';
      $('#formok').classList.add('show');
    }
  });
  $$('#form input, #form textarea').forEach(el=>{
    el.addEventListener('input', ()=> el.closest('.field').classList.remove('err'));
  });

})();
