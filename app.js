/* ===== Nyx — interactions ===== */
(function(){
  // nav scroll state
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});

  // mobile drawer
  const menuBtn = document.querySelector('.menu-btn');
  const drawer = document.querySelector('.drawer');
  const toggle = (open) => {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuBtn && menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn && menuBtn.addEventListener('click', () => toggle(!drawer.classList.contains('open')));
  drawer && drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && drawer.classList.contains('open')) toggle(false);
  });

  // scroll reveal — works in real browsers; degrades to "all visible" if the
  // animation timeline is frozen (e.g. some preview/capture contexts)
  const root = document.documentElement;
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  const checkReveals = () => {
    const trigger = window.innerHeight * 0.92;
    for(let i = reveals.length - 1; i >= 0; i--){
      if(reveals[i].getBoundingClientRect().top < trigger){
        reveals[i].classList.add('in');
        reveals.splice(i, 1);
      }
    }
  };
  let rafFired = false;
  requestAnimationFrame(() => { rafFired = true; checkReveals(); });
  window.addEventListener('scroll', checkReveals, {passive:true});
  window.addEventListener('resize', checkReveals, {passive:true});
  // failsafe: if the timeline is frozen, transitions can't run — show everything
  setTimeout(() => {
    checkReveals();
    const probe = document.querySelector('.reveal.in');
    if(!rafFired || (probe && parseFloat(getComputedStyle(probe).opacity) < 0.05)){
      root.classList.remove('anim');
      root.classList.add('show-all');
    }
  }, 1000);

  // launcher event feed — mirrors the real lifecycle events the launcher
  // streams to its renderer (install / update / launch / close)
  const feed = document.getElementById('feed');
  if(feed){
    const events = [
      {c:'ok', msg:'Login com <b>Discord</b>', tag:'auth'},
      {c:'go', msg:'Instalando <b>TBH Tools</b>', tag:'setup'},
      {c:'ok', msg:'Update <b>v1.4.2</b> aplicado', tag:'sync'},
      {c:'go', msg:'Abrindo <b>TBH Tools</b>', tag:'launch'},
      {c:'ok', msg:'Status <b>Undetected</b>', tag:'ok'},
      {c:'go', msg:'Buscando changelog', tag:'fetch'},
      {c:'ok', msg:'Catálogo atualizado', tag:'ok'},
      {c:'go', msg:'Verificando acesso', tag:'check'},
    ];
    let i = 0;
    const pad = n => String(n).padStart(2,'0');
    const stamp = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
    const push = () => {
      const ev = events[i % events.length]; i++;
      const row = document.createElement('div');
      row.className = 'feed-row ' + ev.c;
      row.innerHTML = `<span class="t">${stamp()}</span><span class="msg">${ev.msg}</span><span class="tag">${ev.tag}</span>`;
      feed.prepend(row);
      while(feed.children.length > 4) feed.lastElementChild.remove();
    };
    push(); push(); push();
    setInterval(push, 2400);
  }

  // demo video — click overlay to play with native controls
  const vid = document.getElementById('vid');
  const vframe = document.getElementById('demoVideo');
  if(vid && vframe){
    const overlay = vframe.querySelector('.overlay');
    const play = () => {
      vframe.classList.add('playing');
      vid.setAttribute('controls','');
      const p = vid.play();
      if(p && p.catch) p.catch(()=>{});
    };
    overlay.addEventListener('click', play);
    overlay.addEventListener('keydown', e => {
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); play(); }
    });
    vid.addEventListener('pause', () => { if(vid.currentTime === 0) vframe.classList.remove('playing'); });
  }
})();
