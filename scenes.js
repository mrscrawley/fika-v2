/* FIKA v2 — scroll scenes. No libraries. Needs window.FIKA from index.html. */
(function(){
  'use strict';
  var F=window.FIKA, root=document.documentElement, page=document.getElementById('fika');
  var STAGES=['morning','day','evening'];

  /* Dishes on the scene. Found in menu.js by category + the start of the Russian name, so names,
     translations and prices always come from the menu itself. A dish taken off the menu just disappears. */
  var DISHES={
    morning:[['eggs','Завтрак FIKA'],['sweet','Сырники'],['healthy','Гора масла']],
    day:[['appetizers','Тартар из коня'],['soups','Щавелевый суп'],['main','Бургер FIKA']],
    evening:[['appetizersWine','Тарелка сыров'],['main','Фланк стейк'],['pasta','Лингвини']]
  };
  function find(time,ref){
    var group=MENUS[time].food.filter(function(g){return g[0]===ref[0]})[0];
    return group&&group[1].filter(function(i){return i.price!=null&&i.name.ru.indexOf(ref[1])===0})[0];
  }
  function renderDishes(){
    STAGES.forEach(function(time){
      document.querySelector('.tp[data-stage="'+time+'"] .tp-dishes').innerHTML=
        DISHES[time].map(function(r){return find(time,r)}).filter(Boolean).map(F.dish).join('');
    });
  }

  var times=document.getElementById('times'), scene=times.querySelector('.times-scene');
  var panels=[].slice.call(times.querySelectorAll('.tp')), names=[].slice.call(times.querySelectorAll('.times-names button'));
  var facade=document.getElementById('facade'), clip=facade.querySelector('.facade-clip'), title=facade.querySelector('h2');

  /* Scroll positions in screens from the start of the track. 0–1: the room slides away over the scene. */
  var TRIGGERS=[1.55,2.25], CENTRES=[1.15,1.9,2.65], HYSTERESIS=.02;
  var stage=0, live=false, frame=0;

  function setStage(n){
    stage=n;
    scene.setAttribute('data-theme',STAGES[n]);
    panels.forEach(function(p,i){p.classList.toggle('is-on',i===n)});
    names.forEach(function(b,i){if(i===n)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
  }
  function stageAt(pos){
    var n=stage;
    while(n<2&&pos>=TRIGGERS[n]+HYSTERESIS)n++;
    while(n>0&&pos<=TRIGGERS[n-1]-HYSTERESIS)n--;
    return n;
  }

  /* The opening is the real portal, measured on facade-dusk.jpg (1600×900): door axis at x=803, apex of the
     carved moulding at y=227, half-width 170, the curve ends 125 below the apex. A new photograph needs new numbers. */
  var PHOTO={w:1600,h:900,axis:803,apex:227,half:170,head:125}, photo=clip.querySelector('img');
  function place(W,H){ /* cover the stage with the door exactly on its axis */
    var k=Math.max(W/2/Math.min(PHOTO.axis,PHOTO.w-PHOTO.axis),H/PHOTO.h), top=(H-PHOTO.h*k)/2;
    photo.style.cssText='position:absolute;max-width:none;width:'+PHOTO.w*k+'px;height:'+PHOTO.h*k+'px;left:'+(W/2-PHOTO.axis*k)+'px;top:'+top+'px';
    return {k:k,top:top};
  }
  /* c: centre, y: apex, u: scale of the measured profile, H: floor */
  function portal(c,y,u,H){
    function p(dx,dy){return (c+dx*u).toFixed(1)+' '+(y+dy*u).toFixed(1)}
    return 'path("M'+p(0,0)+'Q'+p(55,22)+' '+p(110,44)+'C'+p(140,57)+' '+p(169,83)+' '+p(170,125)+
      'L'+(c+170*u).toFixed(1)+' '+H+'L'+(c-170*u).toFixed(1)+' '+H+
      'L'+p(-170,125)+'C'+p(-169,83)+' '+p(-140,57)+' '+p(-110,44)+'Q'+p(-55,22)+' '+p(0,0)+'Z")';
  }
  function setClip(v){clip.style.webkitClipPath=v;clip.style.clipPath=v}
  function drawFacade(){
    var r=facade.getBoundingClientRect(), screen=scene.offsetHeight;
    if(r.top>screen||r.bottom<0)return;
    var p=Math.max(0,Math.min(1,-r.top/((r.height-screen)*.82)));
    var W=clip.offsetWidth, H=clip.offsetHeight, at=place(W,H);
    facade.classList.toggle('is-open',p===1);
    title.style.opacity=Math.max(0,Math.min(1,(.35-p)/.2)); /* gone before the arch reaches it */
    if(p===1){setClip('none');return}
    /* the profile keeps its proportions while it grows; at the end its shoulders leave the top edge */
    var u1=W/2/PHOTO.half, u=at.k+(u1-at.k)*p, y0=at.top+PHOTO.apex*at.k;
    setClip(portal(W/2,y0-(y0+PHOTO.head*u1)*Math.pow(p,2.2),u,H));
  }

  /* Colour belongs to what is on screen: the scene while it fills the screen, otherwise the menu tab
     the guest has chosen. The scene never changes that choice, so ?t= and the tabs survive scrolling. */
  function update(){
    frame=0;
    var theme=F.theme();
    if(live){
      var r=times.getBoundingClientRect(), screen=scene.offsetHeight, n=stageAt(-r.top/screen);
      if(n!==stage)setStage(n);
      if(r.top<-screen*.5&&r.bottom>screen*.5)theme=STAGES[stage];
      drawFacade();
    }
    if(page.getAttribute('data-theme')!==theme)page.setAttribute('data-theme',theme);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update)}

  var canPin=window.CSS&&CSS.supports&&(CSS.supports('position','sticky')||CSS.supports('position','-webkit-sticky'))&&
    CSS.supports('clip-path','path("M0 0L1 0L1 1Z")');
  var media=window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 480px)');
  function mode(){
    live=!!(canPin&&media.matches);
    root.classList.toggle('fx',live);
    if(!live){setClip('');photo.style.cssText='';title.style.opacity='';scene.removeAttribute('data-theme')}else setStage(stage);
    update();F.highlight();
  }

  names.forEach(function(b,i){b.addEventListener('click',function(){
    window.scrollTo(0,times.getBoundingClientRect().top+window.pageYOffset+scene.offsetHeight*CENTRES[i]);
  })});
  [].forEach.call(times.querySelectorAll('a[data-menu]'),function(a){a.addEventListener('click',function(){F.setTheme(a.getAttribute('data-menu'))})});

  document.addEventListener('fika:lang',function(){renderDishes();schedule()});
  document.addEventListener('fika:theme',schedule);
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  window.addEventListener('pageshow',schedule);
  if(media.addEventListener)media.addEventListener('change',mode);else media.addListener(mode);

  renderDishes();
  mode();
  /* the page got taller after the browser had already jumped to the anchor */
  if(live&&location.hash.length>1){var el=document.getElementById(location.hash.slice(1));if(el)el.scrollIntoView()}
})();
