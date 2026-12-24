/* Lokalna pretraga, navigacija, video i prikaz fotografija. */
(() => {
  'use strict';
  const $ = (q, n = document) => n.querySelector(q);
  const root = document.documentElement;
  const input = $('#q'), results = $('#results'), theme = $('#theme');
  const toggle = $('#nav-toggle'), nav = $('#site-nav');
  const media = matchMedia('(max-width: 700px)');
  const dialog = $('#vista');
  let opened = false, current = 0, gallery = [];
  const offline = !!$('#sadrzaj');
  const pages = offline ? JSON.parse($('#sadrzaj').textContent) : {};
  const path = key => offline ? '#' + key : key === 'pocetna' ? '/en/' : '/en/' + key + '/';
  function color(value) {
    root.dataset.theme = value;
    const label = value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    theme.title = label;
    theme.setAttribute('aria-label', label);
    $('meta[name="theme-color"]').content = value === 'dark' ? '#0a1118' : '#f4f7f9';
  }
  color(root.dataset.theme);
  theme.addEventListener('click', () => {
    color(root.dataset.theme === 'dark' ? 'light' : 'dark');
    try { localStorage.setItem('diyaudio-linux-tema', root.dataset.theme); } catch {}
  });
  const backToTop = $('.back-to-top');
  if (backToTop) {
    const header = $('.site-header');
    const visibility = new IntersectionObserver(([entry]) => {
      backToTop.hidden = entry.isIntersecting;
    });
    visibility.observe(header);
    backToTop.addEventListener('click', () => {
      $('.brand', header).focus({preventScroll:true});
      window.scrollTo({top:0});
    });
  }
  function menu(on) {
    opened = on && media.matches;
    toggle.hidden = !media.matches;
    nav.hidden = media.matches && !opened;
    toggle.setAttribute('aria-expanded', String(opened));
  }
  media.addEventListener('change', () => menu(false));
  toggle.addEventListener('click', () => menu(!opened));
  nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  menu(false);
  const normalize = str => str.toLowerCase().replace(/đ/g,'dj').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g,' ').trim();
  const index = (window.indeks || []).map(([key, anchor, label, group, body]) =>
    ({key, anchor, label, group, heading:normalize(label), text:normalize(label+' '+group+' '+body)}));
  function hide(clear = false) {
    results.hidden = true;
    if (clear) input.value = '';
  }
  function search() {
    const value = normalize(input.value);
    if (!value) {hide();return;}
    const terms = value.split(' ');
    const hits = index.filter(d => terms.every(t => d.text.includes(t)))
      .map(d => ({...d, score: (d.heading.includes(value) ? 12 : 0) +
        terms.reduce((n,t) => n + (d.heading.includes(t) ? 4 : 0) +
        (d.text.split(' ').includes(t) ? 2 : 0),0)})).sort((a,b) => b.score-a.score).slice(0,7);
    results.replaceChildren();
    for (const d of hits) {
      const a=document.createElement('a');
      a.href = path(d.key) + (d.anchor ? (offline ? '/' : '#') + d.anchor : '');
      a.textContent=d.label;
      if(d.anchor){const sm=document.createElement('small');sm.textContent=d.group;a.append(sm);}
      results.append(a);
    }
    if (!hits.length) {
      const msg=document.createElement('p');
      msg.textContent='No results. Try a shorter search.';
      results.append(msg);
    }
    results.hidden=false;
  }
  input.addEventListener('input',search);
  input.addEventListener('focus',search);
  input.addEventListener('click',search);
  input.addEventListener('search',search);
  $('.search').addEventListener('keydown', e=>{
    if (e.key==='Enter' && e.target===input && !results.hidden){
      const hit=$('a',results);if(hit){e.preventDefault();hit.click();}
    }
    if (['ArrowUp','ArrowDown'].includes(e.key) && !results.hidden){
      e.preventDefault();
      const nodes=[input,...results.querySelectorAll('a')];
      nodes[(nodes.indexOf(e.target)+(e.key==='ArrowUp'?-1:1)+nodes.length)%nodes.length].focus();
    }
  });
  results.addEventListener('click',e=>{if(e.target.closest('a'))hide(true);});
  document.addEventListener('focusin',e=>{if(!e.target.closest('.search'))hide();});
  function show(i){
    current=(i+gallery.length)%gallery.length;
    const chosen=gallery[current];
    $('#vista-img').src=$('img',chosen).src;
    $('#vista-img').alt=$('img',chosen).alt;
    $('#vista-title').textContent=chosen.dataset.photo;
    $('#prev').hidden=$('#next').hidden=gallery.length<2;
    if(!dialog.open)dialog.showModal();
  }
  $('#prev').addEventListener('click',()=>show(current-1));
  $('#next').addEventListener('click',()=>show(current+1));
  $('#close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
  document.addEventListener('click',e=>{
    if(!e.target.closest('.search'))hide();
    const a=e.target.closest('a[data-photo]');
    if(a && typeof dialog.showModal==='function' && !e.metaKey && !e.ctrlKey && !e.shiftKey){
      e.preventDefault();gallery=[...document.querySelectorAll('#main a[data-photo]')];show(gallery.indexOf(a));
    }
    if(offline && !a){
      const link=e.target.closest('a');
      if(link && link.hash==='#main'){e.preventDefault();$('#main').focus();$('#main').scrollIntoView();return;}
      if(link && link.hash && link.hash===location.hash && link.origin===location.origin) render();
    }
  });
  document.addEventListener('keydown',e=>{
    if(dialog.open) {
      if(e.key==='ArrowRight') show(current+1);
      if(e.key==='ArrowLeft') show(current-1);
      return;
    }
    if(e.key==='Escape'){
      if(!results.hidden || e.target===input){input.focus(); hide(true);}
      else if(opened){menu(false);toggle.focus();}
    }
  });
  function bootPlayer(){
    const clip=$('.boot-screen video');
    if(!clip)return;
    const play=$('.boot-play',clip.parentElement);
    function fallback(){
      if(!play.isConnected)return;
      const file=document.createElement('a');
      file.href=clip.src;
      file.download='diyaudio-linux-r54-boot.mp4';
      file.textContent='Save video as MP4';
      file.className='boot-save';
      play.replaceWith(file);
    }
    if(clip.error || !clip.canPlayType('video/mp4')){fallback();return;}
    clip.addEventListener('error',fallback,{once:true});
    clip.controls=false;
    play.hidden=false;
    function showControls(){
      play.hidden=true;
      clip.controls=true;
    }
    clip.addEventListener('play',showControls,{once:true});
    play.addEventListener('click',()=>{
      showControls();
      clip.focus({preventScroll:true});
      clip.play().catch(()=>{if(clip.error)fallback();});
    },{once:true});
  }
  bootPlayer();
  let displayed='pocetna';
  function render(){
    const [p,id]=location.hash.slice(1).split('/');
    const key=Object.hasOwn(pages,p)?p:'pocetna';
    const item=pages[key];
    if(dialog.open) dialog.close();
    menu(false);hide(true);
    document.title=item.title;
    if(displayed!==key){
      $('#main video')?.pause();
      $('#main').innerHTML=item.html;
      bootPlayer();
      displayed=key;
    }
    nav.querySelectorAll('a').forEach(a=>{
      if(a.hash===path(key))a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    const dest=id && document.getElementById(id);
    $('#main').focus({preventScroll:true});
    if(dest)dest.scrollIntoView({behavior:'instant'});
    else window.scrollTo({top:0,behavior:'instant'});
  }
  if(offline){
    window.addEventListener('hashchange',render);
    if(location.hash)render();
  }
})();
