/* Homworks homepage interactions (Landing 5) */
(function(){
  'use strict';
  window.__hw5=true;
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* Sub-pages are not part of the review build: links stay inert (href="#") until SUBPAGES is switched on. */
  /*LIVE*/var LIVE=["30-day-delivery.html", "about-us.html", "bedrooms.html", "faqs.html", "full-home-interiors.html", "how-it-works.html", "interiors.html", "kitchen-galley.html", "kitchen-island.html", "kitchen-l-shaped.html", "kitchen-one-wall.html", "kitchen-peninsular.html", "kitchen-u-shaped.html", "living-rooms.html", "locations.html", "modular-kitchens.html", "projects.html", "quality-factory.html", "wardrobes.html", "warranty-after-sales.html", "why-homworks.html"];function lk(u){return LIVE.indexOf(u)>-1?u:'#'}$$('a[data-href]').forEach(function(a){var u=a.getAttribute('data-href');if(LIVE.indexOf(u.split('#')[0])>-1)a.setAttribute('href',u)});/*/LIVE*/
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(a&&a.getAttribute('href')==='#')e.preventDefault()});

  /* nav */
  var nav=$('#nav'),burger=$('#burger'),mnav=$('#mnav');
  var lastY=window.scrollY,userAt=0;
  ['wheel','touchstart','touchmove','keydown','mousedown','click'].forEach(function(ev){window.addEventListener(ev,function(){userAt=performance.now()},{passive:true,capture:true})});
  function onScroll(){
    var y=Math.max(0,window.scrollY),dy=y-lastY,mine=performance.now()-userAt<900;
    nav.classList.toggle('scrolled',y>10);
    if(y<=10||mnav.classList.contains('show'))nav.classList.remove('hide');
    else if(mine){
      if(dy>4&&y>nav.offsetHeight)nav.classList.add('hide');
      else if(dy<-4)nav.classList.remove('hide');
    }
    lastY=y;
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  burger.addEventListener('click',function(){var o=mnav.classList.toggle('show');burger.setAttribute('aria-expanded',o);nav.classList.toggle('menu-open',o);nav.classList.remove('hide')});
  $$('.mi-b',mnav).forEach(function(b){b.addEventListener('click',function(){var m=b.parentNode,o=!m.classList.contains('open');$$('.mi',mnav).forEach(function(x){x.classList.remove('open');$('.mi-b',x).setAttribute('aria-expanded','false')});if(o){m.classList.add('open');b.setAttribute('aria-expanded','true')}})});
  $$('a',mnav).forEach(function(a){a.addEventListener('click',function(){mnav.classList.remove('show');nav.classList.remove('menu-open');burger.setAttribute('aria-expanded','false')})});


  /* hero: cursor-follow before / after reveal (organic blob mask) */
  (function(){
    var hero=$('#hero'),svg=$('#heroSvg');if(!hero||!svg)return;
    var hc=$('.hero-copy'),img=$('#hImg'),mask=$('#hMask'),filt=$('#hGoo'),disp=$('feDisplacementMap',svg);
    var c=[$('#hc0'),$('#hc1'),$('#hc2')],W=0,H=0,R=0,home={x:0,y:0};
    var pts=[{x:0,y:0,k:.16},{x:0,y:0,k:.085},{x:0,y:0,k:.05}],tgt={x:0,y:0};
    var pointer=false,lastMove=0,grow=0,raf=0,visible=true,t0=performance.now(),small=false,handle=$('#heroDrag'),line=$('#heroLine'),dragging=false,smallInit=false;
    function size(){
      var r=hero.getBoundingClientRect();W=r.width;H=r.height;
      svg.setAttribute('width',W);svg.setAttribute('height',H);
      [img,mask].forEach(function(n){n.setAttribute('width',W);n.setAttribute('height',H)});
      small=W<860;
      img.setAttribute('preserveAspectRatio','xMidYMid slice');
      R=small?W*.42:Math.max(150,Math.min(W*.205,H*.46));
      home=small?{x:W*.5,y:Math.min(H-34,hc.offsetTop+hc.offsetHeight+44)}:{x:W*.74,y:H*.5};
      disp.setAttribute('scale',Math.round(R*.42));
      if(!pts[0].x){pts.forEach(function(q){q.x=home.x;q.y=home.y});tgt.x=home.x;tgt.y=home.y}
      if(small){
        if(!smallInit){tgt.x=home.x;tgt.y=home.y;smallInit=true}
        tgt.x=Math.min(W,tgt.x);tgt.y=Math.min(H,tgt.y);
        img.removeAttribute('mask');
      }else{
        img.setAttribute('mask','url(#hMask)');svg.style.clipPath='';
      }
      draw();
    }
    function draw(){
      if(handle)handle.style.transform='translate('+tgt.x+'px,'+tgt.y+'px)';
      if(small){
        /* diagonal split through the handle: before on the left, after on the right */
        var sl=.3,x0=tgt.x+sl*tgt.y,x1=tgt.x-sl*(H-tgt.y),E=W+80;
        svg.style.clipPath='polygon('+x0+'px 0,'+E+'px 0,'+E+'px '+H+'px,'+x1+'px '+H+'px)';
        if(line)line.style.clipPath='polygon('+(x0-1.5)+'px 0,'+(x0+1.5)+'px 0,'+(x1+1.5)+'px '+H+'px,'+(x1-1.5)+'px '+H+'px)';
        return;
      }
      var rr=[R*grow,R*.7*grow,R*.46*grow];
      for(var i=0;i<3;i++){c[i].setAttribute('cx',pts[i].x);c[i].setAttribute('cy',pts[i].y);c[i].setAttribute('r',Math.max(0,rr[i]))}
      var m=R*2.3;
      filt.setAttribute('x',pts[0].x-m);filt.setAttribute('y',pts[0].y-m);filt.setAttribute('width',m*2);filt.setAttribute('height',m*2);
    }
    function tick(now){
      raf=0;
      var t=now-t0;
      grow+=((pointer?1:0)-grow)*(pointer?.09:.06);
      pts.forEach(function(q,i){var to=i?pts[i-1]:tgt;q.x+=(to.x-q.x)*q.k;q.y+=(to.y-q.y)*q.k});
      draw();
      var moving=Math.abs(pts[2].x-tgt.x)+Math.abs(pts[2].y-tgt.y)>.4;
      if(visible&&((pointer&&(grow<.996||moving))||(!pointer&&grow>.004)))raf=requestAnimationFrame(tick);else{if(!pointer)grow=0;draw()}
    }
    function start(){if(!raf&&!reduce)raf=requestAnimationFrame(tick)}
    function place(e){if(small&&!dragging)return;var r=hero.getBoundingClientRect();tgt.x=e.clientX-r.left;tgt.y=e.clientY-r.top;if(small){tgt.x=Math.max(0,Math.min(W,tgt.x));tgt.y=Math.max(0,Math.min(H,tgt.y));draw();return}if(!pointer){pts.forEach(function(q){q.x=tgt.x;q.y=tgt.y})}pointer=true;lastMove=performance.now();start()}
    hero.addEventListener('pointermove',place);
    hero.addEventListener('pointerdown',place);
    hero.addEventListener('pointerleave',function(){if(small)return;pointer=false;start()});
    hero.addEventListener('pointerup',function(e){if(e.pointerType!=='mouse'&&!small){pointer=false;start()}});
    if(handle){handle.addEventListener('pointerdown',function(e){dragging=true;try{handle.setPointerCapture(e.pointerId)}catch(_){}});['pointerup','pointercancel'].forEach(function(n){handle.addEventListener(n,function(){dragging=false})})}
    window.addEventListener('resize',size);
    size();
    if(reduce){return}
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)start()},{threshold:0}).observe(hero);
    }
    start();
  })();

  /* reveal on scroll */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    $$('.rv').forEach(function(el){io.observe(el)});
  }else $$('.rv').forEach(function(el){el.classList.add('in')});

  /* how it works: scroll-driven steps (desktop) / click accordion (mobile) */
  var stages=$$('.stage'),views=$$('.gsv'),viewHome=$('#gsvHome'),cur3=-1;
  function openStage(i){
    if(i===cur3)return;cur3=i;
    stages.forEach(function(s,k){var on=k===i;s.classList.toggle('open',on);$('.stage-btn',s).setAttribute('aria-expanded',on)});
    views.forEach(function(v,k){v.classList.toggle('on',k===i)});
  }
  /* one of a stage's five steps: its line in the list, the large picture, the thumbnail and the dot */
  function pick(i,k){
    var view=views[i],imgs=$$('.gsv-main img',view);k=(k+imgs.length)%imgs.length;
    $$('.bul li',stages[i]).forEach(function(li,n){li.classList.toggle('on',n===k);$('button',li).setAttribute('aria-pressed',n===k)});
    [imgs,$$('.gsv-thumbs button',view),$$('.gsv-dots button',view)].forEach(function(set){set.forEach(function(el,n){el.classList.toggle('on',n===k)})});
    /* on a narrow screen the thumbnails scroll sideways: bring the chosen one to the middle without moving the page */
    var rail=$('.gsv-thumbs',view),li=$$('li',rail)[k];
    if(rail.scrollWidth>rail.clientWidth)rail.scrollTo({left:li.offsetLeft-(rail.clientWidth-li.offsetWidth)/2,behavior:'smooth'});
  }
  views.forEach(function(view,i){
    view.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      var now=$$('.gsv-thumbs button',view).findIndex(function(t){return t.classList.contains('on')});
      pick(i,b.dataset.step?now+Number(b.dataset.step):Number(b.dataset.k));
    });
    $$('.bul button',stages[i]).forEach(function(b){b.addEventListener('click',function(){pick(i,Number(b.dataset.k))})});
  });
  var track=$('#stepsTrack'),stepsEl=$('#steps'),headEl=$('.hiw-head'),deskQ=window.matchMedia('(min-width:981px)');
  function layoutSteps(){
    var hh=headEl.offsetHeight;document.documentElement.style.setProperty('--hh',hh+'px');
    var ph=Math.max(560,window.innerHeight-hh);
    document.documentElement.style.setProperty('--ph',ph+'px');
  }
  function stepScroll(){
    if(!deskQ.matches)return;
    var r=track.getBoundingClientRect(),stuck=stepsEl.offsetHeight,range=track.offsetHeight-stuck;
    var navH=headEl.offsetHeight;
    var p=(navH-r.top)/range; /* r.top reaches navH when pinned */
    p=Math.min(.9999,Math.max(0,p));
    openStage(Math.floor(p*3));
  }
  stages.forEach(function(s,i){
    $('.stage-btn',s).addEventListener('click',function(){
      if(deskQ.matches){
        var range=track.offsetHeight-stepsEl.offsetHeight,navH=headEl.offsetHeight;
        var start=track.getBoundingClientRect().top+scrollY-navH;
        window.scrollTo({top:start+range*((i+.5)/3),behavior:'smooth'});
      }else openStage(i);
    });
  });
  function placeViews(){
    views.forEach(function(v,i){(deskQ.matches?viewHome:$('.stage-more>div',stages[i])).appendChild(v)});
  }
  placeViews();
  layoutSteps();window.addEventListener('resize',function(){layoutSteps();stepScroll()});
  window.addEventListener('load',function(){layoutSteps();stepScroll()});
  window.addEventListener('scroll',stepScroll,{passive:true});
  deskQ.addEventListener&&deskQ.addEventListener('change',function(){placeViews();cur3=-1;openStage(0);stepScroll()});
  stepScroll();
  /* what we design: expanding cards (autoplay) that also drive the lower showcase */
  var P=[
    {h:'Custom designs for each room',p:'A cohesive plan for every space, with one team accountable from the first design to final handover.',pills:['Kitchen','Bedrooms','Living room','Pooja room','Home office','Dining'],link:['Explore full home interiors','full-home-interiors.html'],cards:[
      ['full-home-interiors.html','renders/home-office.webp','Home office','A bright, light place to think and create – a minimal, stylish and elegant office with sleek interiors of your choice.'],
      ['foyer-pooja-units.html','renders/pooja-room.webp','Pooja room','Designed with vastu for prayer and meditation – a peaceful interior that brings a positive vibration to your home.'],
      ['full-home-interiors.html','renders/dining.webp','Dining','“The family that eats together stays together.” Spacious or compact, with every inch detailed and well designed.'],
      ['full-home-interiors.html','renders/vanity.webp','Vanity','A perfectly blended vanity brings out the beauty of the room – a timeless contemporary style for your home.']]},
    {h:'Enhancing your entertainment space.',p:'Console units, partitions, wall panels and TV units - let custom cabinets become style statements.',pills:['Console units','Living partitions','Wall panels','TV units'],link:['Explore living rooms','living-rooms.html'],cards:[
      ['living-rooms.html','renders/living-console.webp','Console unit','A definite eye-catcher, in many styles.'],
      ['living-rooms.html','renders/living-partition.webp','Living partition','Decor at its finest – it can make or break your living room’s style.'],
      ['living-rooms.html','renders/living-wall-panel.webp','Wall panel','Exquisite panelling that ties the whole room together.'],
      ['tv-units.html','renders/tv-floor-standing.webp','TV unit · floor-standing','Low cabinets on a baseboard, for a contemporary look.'],
      ['tv-units.html','renders/tv-wall-hung.webp','TV unit · wall-hung','Floating cabinets that leave the floor clear; a plinth can be added.']]},
    {h:'The kitchen of your dreams',p:'Once only a place to cook, the kitchen is now where families gather. Choose from six layouts in six styles, shaped around the people who use it.',pills:['Indian Classic','Contemporary','Indian Traditional','Minimalistic','Modern','English Classic'],link:['Explore modular kitchens','modular-kitchens.html'],cards:[
      ['kitchen-l-shaped.html','renders/kitchen-l-shaped.webp','L-shaped','A popular corner layout with an efficient work triangle and room for an island.'],
      ['kitchen-u-shaped.html','renders/kitchen-u-shaped.webp','U-shaped','Three-sided cabinetry saves space and adds storage for shared cooking.'],
      ['kitchen-galley.html','renders/kitchen-galley.webp','Galley','Facing walls maximize storage and create an efficient work triangle in narrow spaces.'],
      ['kitchen-one-wall.html','renders/kitchen-straight.webp','One-wall','Every workstation along a single wall – simple, unobstructed and ideal for a smaller villa or condo.'],
      ['kitchen-peninsular.html','renders/kitchen-peninsular.webp','Peninsular','A U-shape with a connected extension – extra counter, a breakfast corner and a defined open-plan space.'],
      ['kitchen-island.html','renders/kitchen-island.webp','Island','Any layout, plus a freestanding island for prep, socialising and appliances.']]},
    {h:'Cots crafted for comfort',p:'Made from quality materials, our cots are the foundation for your dreams – styled to suit your interior.',pills:['Indian Classic','Contemporary','Indian Traditional','Minimalistic','Modern','English Classic'],link:['Explore bedrooms','bedrooms.html'],cards:[
      ['bedrooms.html','renders/bedroom-indian-classic.webp','Indian Classic Style','Luxury and sophistication, with rich textured fabrics, intricate patterns and warm cream and beige tones.'],
      ['bedrooms.html','renders/bedroom-contemporary.webp','Contemporary Style','A calm, contemporary look with clean lines, sleek surfaces and minimal aesthetics.'],
      ['bedrooms.html','renders/bedroom-indian-traditional.webp','Indian Traditional Style','A celebration of colour, texture and pattern, with natural wood, stone and marble.'],
      ['bedrooms.html','renders/bedroom-minimalistic.webp','Minimalistic Style','Simple and functional, with neutral colours, understated furniture and built-in storage.'],
      ['bedrooms.html','renders/bedroom-modern.webp','Modern Style','Practical, open spaces using glass, metal and concrete, with large windows and natural light.'],
      ['bedrooms.html','renders/bedroom-english-classic.webp','English Classic Style','Sophisticated and timeless, with light, airy colours, cream and beige furniture and solid wood.']]}
  ];
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
  var kitIn=$('.kit-in'),kt=$('#ktrack'),kp=$('#kprev'),kn=$('#knext'),kcards=[],ki=0;
  function perView(){var w=kcards[0].getBoundingClientRect().width,rw=kt.parentNode.getBoundingClientRect().width;return Math.max(1,Math.round(rw/(w+21)))}
  function kUpdate(){
    if(!kcards.length)return;
    var pv=perView(),max=Math.max(0,kcards.length-pv);ki=Math.min(Math.max(ki,0),max);
    var step=kcards[0].getBoundingClientRect().width+21;
    kt.style.transform='translateX('+(-ki*step)+'px)';
    kp.disabled=ki<=0;kn.disabled=ki>=max;
  }
  function renderKit(d){
    $('#kitH').textContent=d.h;$('#kitP').textContent=d.p;
    $('#kitPills').innerHTML=d.pills.map(function(t){return '<a href="'+lk('design-styles.html')+'">'+esc(t)+'</a>'}).join('');
    var l=$('#kitLink');l.href=lk(d.link[1]);l.innerHTML='<span>'+esc(d.link[0])+'</span><span>›</span>';
    kt.innerHTML=d.cards.map(function(c){
      return '<a class="kcard" href="'+lk(c[0])+'"><figure><img src="assets/'+c[1]+'" alt="'+esc(c[2])+'" loading="lazy"></figure><div><h3>'+esc(c[2])+'</h3><p>'+esc(c[3])+'</p></div></a>'}).join('');
    kcards=$$('.kcard',kt);ki=0;kUpdate();
  }
  var cards=$('#cards'),cats=$$('.cat',cards),cur=cats.findIndex(function(c){return c.classList.contains('on')}),timer,shown=cur,DUR=6000;
  /* mobile: the examples panel sits inside the open card, like an accordion */
  var kitSec=$('#kitchens'),kitHome=document.createComment('kit-home'),mobQ=window.matchMedia('(max-width:860px)');
  kitSec.parentNode.insertBefore(kitHome,kitSec);
  function placeKit(){
    if(mobQ.matches){var on=cats[cur];if(on.nextSibling!==kitSec)on.parentNode.insertBefore(kitSec,on.nextSibling);kitSec.classList.add('in-cards')}
    else if(kitSec.classList.contains('in-cards')){kitHome.parentNode.insertBefore(kitSec,kitHome.nextSibling);kitSec.classList.remove('in-cards')}
    kUpdate();
  }
  function showPanel(i){
    if(i===shown)return;shown=i;kitIn.classList.add('swap');
    setTimeout(function(){renderKit(P[i]);kitIn.classList.remove('swap')},280);
  }
  function setCat(i){
    cur=(i+cats.length)%cats.length;
    placeKit();
    cats.forEach(function(c,k){c.classList.toggle('on',k===cur);var pr=$('.prog i',c);if(pr){pr.style.animation='none';void pr.offsetWidth;pr.style.animation=''}});
    showPanel(cur);
  }
  function play(){clearInterval(timer);if(reduce)return;timer=setInterval(function(){setCat(cur+1)},DUR)}
  cards.style.setProperty('--dur',DUR+'ms');
  cats.forEach(function(c,i){c.addEventListener('click',function(e){if(i!==cur){e.preventDefault();setCat(i);if(!hold)play()}})});
  var hold=false;
  function pause(){hold=true;cards.classList.add('paused');clearInterval(timer)}
  function resume(){hold=false;cards.classList.remove('paused');setCat(cur);play()}
  var hoverQ=window.matchMedia('(hover:hover)');
  /* reading any part of What we design (the cards or the showcase under them) holds the autoplay */
  var zones=[cards,kitSec],leaveT=0,idleT=0;
  function inZone(){return zones.some(function(z){return z.matches(':hover')||(z.contains(document.activeElement)&&document.activeElement.matches(':focus-visible'))})}
  function holdOn(){clearTimeout(leaveT);if(!hold)pause()}
  function holdOff(wait,force){clearTimeout(leaveT);leaveT=setTimeout(function(){if(hold&&(force||!inZone()))resume()},wait)}
  zones.forEach(function(z){
    z.addEventListener('mouseenter',function(){if(hoverQ.matches)holdOn()});
    z.addEventListener('mouseleave',function(){if(hoverQ.matches)holdOff(160)});
    z.addEventListener('focusin',holdOn);
    z.addEventListener('focusout',function(){holdOff(160)});
    z.addEventListener('pointerdown',function(e){if(e.pointerType==='touch'){holdOn();clearTimeout(idleT);idleT=setTimeout(function(){holdOff(0,true)},15000)}},{passive:true});
  });
  if('IntersectionObserver' in window){
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!hold){setCat(cur);play()}}else clearInterval(timer)})},{threshold:.12});
    cio.observe(cards);
  }else play();
  kp.addEventListener('click',function(){ki--;kUpdate()});
  kn.addEventListener('click',function(){ki++;kUpdate()});
  window.addEventListener('resize',kUpdate);
  renderKit(P[cur]);placeKit();
  mobQ.addEventListener&&mobQ.addEventListener('change',placeKit);
  var tx=null;
  kt.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
  kt.addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40){ki+=d<0?1:-1;kUpdate()}tx=null});

  /* philosophy quote: words light up as you scroll */
  (function(){
    var q=$('.quote blockquote'),sec=$('.quote');if(!q)return;
    var words=q.textContent.trim().split(/\s+/);
    q.innerHTML=words.map(function(w){return '<span class="wd">'+esc(w)+'</span> '}).join('');
    var spans=$$('.wd',q),tick=0;
    function upd(){
      tick=0;var r=sec.getBoundingClientRect(),vh=window.innerHeight;
      var pr=Math.min(1,Math.max(0,(vh*.9-r.top-r.height*.15)/(r.height*.55)));
      var n=Math.round(pr*spans.length);
      spans.forEach(function(w,i){w.classList.toggle('lit',i<n)});
    }
    window.addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(upd)},{passive:true});
    window.addEventListener('resize',upd);upd();
  })();

  /* factory film: takes the photo's place and plays silently while it is on screen */
  (function(){
    var frame=$('#facPhoto');if(!frame)return;
    var photo=$('img',frame),button=$('#facSound'),label=$('span',button),film=frame.getAttribute('data-film');
    var v=document.createElement('video'),source=document.createElement('source'),watching=false;
    var quiet=!reduce&&!(navigator.connection&&navigator.connection.saveData)&&'IntersectionObserver' in window; /* no self-starting film for less-motion or data-saver visitors */
    v.className='fac-video';v.muted=v.defaultMuted=v.loop=true;v.preload='none';
    v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-label','Film: inside the Homworks factory');
    v.poster=photo.getAttribute('src');
    source.src=film;source.type='video/mp4';v.appendChild(source);
    source.addEventListener('error',function(){                /* the film did not load: show the photo, but keep a way to play */
      if(v.parentNode!==frame)return;
      watching=false;v.controls=false;
      frame.replaceChild(photo,v);frame.classList.remove('has-video');
      label.textContent='Play the film';button.hidden=false;
    });
    function play(){var p=v.play();if(p&&p.catch)p.catch(function(){})}
    function fullScreen(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
    frame.replaceChild(v,photo);frame.classList.add('has-video');button.hidden=false;
    if(!quiet)label.textContent='Play the film';
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){
      var on=es[es.length-1].isIntersecting;
      if(!on){if(!fullScreen())v.pause()}
      else if(!watching&&quiet&&v.parentNode===frame)play();
    },{threshold:.25}).observe(frame);
    button.addEventListener('click',function(){                /* from the start, with sound and the usual controls */
      if(v.parentNode!==frame){source.src=film+'?v='+Date.now();frame.replaceChild(v,photo);frame.classList.add('has-video');v.load()}
      watching=true;button.hidden=true;
      v.loop=false;v.muted=false;v.controls=true;
      if(v.readyState)v.currentTime=0;
      pauseStories(v);play();v.focus({preventScroll:true});
    });
  })();

  /* testimonial videos: pressing a frame plays that video inside it */
  var YT='https://www.youtube-nocookie.com';
  function pauseStories(except){
    $$('.vid video,.fac-video').forEach(function(v){if(v!==except&&!v.muted)v.pause()});
    $$('.vid iframe').forEach(function(f){if(f!==except&&f.contentWindow)f.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}',YT)});
  }
  function playInFrame(btn){
    var holder=btn.parentNode,id=btn.getAttribute('data-youtube'),el;
    if(id){
      el=document.createElement('iframe');
      el.title=btn.getAttribute('aria-label').replace('Play video: ','');
      el.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen');
      el.setAttribute('allowfullscreen','');
      el.referrerPolicy='strict-origin-when-cross-origin';     /* YouTube refuses to play without it */
      el.src=YT+'/embed/'+encodeURIComponent(id)+'?autoplay=1&playsinline=1&rel=0&enablejsapi=1';
    }else{
      var file=btn.getAttribute('data-video'),s=document.createElement('source');
      el=document.createElement('video');el.controls=true;el.autoplay=true;el.setAttribute('playsinline','');
      s.src=btn.hasAttribute('data-failed')?file+'?v='+Date.now():file;s.type='video/mp4';el.appendChild(s);
      el.poster=$('img',btn).getAttribute('src');
      el.addEventListener('play',function(){pauseStories(el)});
      s.addEventListener('error',function(){                   /* it did not load: give the frame back, ready to try again */
        if(el.parentNode!==holder)return;
        btn.setAttribute('data-failed','');holder.replaceChild(btn,el);
      });
    }
    pauseStories(el);
    holder.replaceChild(el,btn);
    el.focus({preventScroll:true});
  }
  $$('.vid-play').forEach(function(btn){btn.addEventListener('click',function(){playInFrame(btn)})});
  /* a testimonial that is scrolled out of sight stops talking */
  if('IntersectionObserver' in window){
    var away=new IntersectionObserver(function(es){es.forEach(function(en){
      if(en.isIntersecting||document.fullscreenElement||document.webkitFullscreenElement)return;
      var v=$('video',en.target),f=$('iframe',en.target);
      if(v)v.pause();
      if(f&&f.contentWindow)f.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}',YT);
    })});
    $$('.vid').forEach(function(li){away.observe(li)});
  }

  /* arriving with a section in the address (index.html#contact from another page): the page above is
     still settling while it loads, so land on the section again until the visitor takes over */
  (function(){
    var el=location.hash.length>1&&document.getElementById(location.hash.slice(1));
    if(!el||el.tagName==='DIALOG')return;
    var taken=false;
    ['wheel','touchstart','keydown','mousedown'].forEach(function(ev){window.addEventListener(ev,function(){taken=true},{passive:true,once:true})});
    function land(){if(!taken)el.scrollIntoView({behavior:'instant',block:'start'})}
    window.addEventListener('load',function(){[0,350,1000,2200].forEach(function(t){setTimeout(land,t)})});
  })();

  /* FAQ */
  $$('.qa button').forEach(function(b){b.addEventListener('click',function(){var q=b.parentNode,o=q.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
  $$('.qa').forEach(function(q){q.classList.add('open');$('button',q).setAttribute('aria-expanded','true')});

  /* lead form (front-end only, as on the previous homepage): a wrong entry turns the box stroke red */
  var form=$('#leadForm');
  var NAME_RE=/^[\p{L}][\p{L}\p{M} .'’-]*$/u;
  function okField(f){
    var v=f.value.trim();
    if(!v)return !f.required;
    if(f.name==='name')return v.length>1&&NAME_RE.test(v);
    if(f.name==='email')return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if(f.name==='phone'){
      if(/[^\d\s()+-]/.test(v))return false;
      var d=v.replace(/\D/g,'');
      if(v.charAt(0)==='+'&&d.indexOf('91')!==0)return d.length>=8&&d.length<=15;
      if(d.length===12&&d.indexOf('91')===0)d=d.slice(2);
      if(d.length===11&&d.charAt(0)==='0')d=d.slice(1);
      return /^[6-9]\d{9}$/.test(d);
    }
    return true;
  }
  function flag(f){var ok=okField(f);f.classList.toggle('invalid',!ok);if(ok)f.removeAttribute('aria-invalid');else f.setAttribute('aria-invalid','true');return ok}
  $$('input,select',form).forEach(function(f){
    f.addEventListener('input',function(){if(f.classList.contains('invalid'))flag(f)});
    f.addEventListener('change',function(){if(f.classList.contains('invalid'))flag(f)});
    f.addEventListener('blur',function(){if(f.value.trim())flag(f)});
  });
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=$$('input,select',form).filter(function(f){return f.name!=='company'&&!flag(f)});
    if(bad.length){bad[0].focus();return}
    /* same intake as the WordPress landing page (commonscripts.in, brand "homworks"); an Indian number goes out as its 10 digits */
    var ph=form.elements.phone,d=ph.value.replace(/\D/g,'');
    if(ph.value.charAt(0)!=='+'||d.indexOf('91')===0){
      if(d.length===12&&d.indexOf('91')===0)d=d.slice(2);
      if(d.length===11&&d.charAt(0)==='0')d=d.slice(1);
      if(/^[6-9]\d{9}$/.test(d))ph.value=d;
    }
    var ok=$('#ok');
    function say(m,err){ok.textContent=m;ok.classList.toggle('err',!!err);ok.classList.add('show')}
    if(typeof window.newsAd2026Submit!=='function'){say('Please refresh the page and try again.',true);return}
    window.newsAd2026Submit(form,'homworks',function(m){say(m,/could not|refresh/i.test(m))});
  });
})();

/* images: keep native lazy loading for the first paint, then pull every remaining image in
   (nearest to the viewport first) so nothing is still loading when you scroll to it */
(function(){
  var imgs=[].slice.call(document.querySelectorAll('img[loading="lazy"]'));
  if(!imgs.length)return;
  function top(i){return i.getBoundingClientRect().top+window.scrollY}
  function pull(im){if(im.loading!=='eager'){im.loading='eager';im.decoding='async'}}
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){pull(e.target);io.unobserve(e.target)}})},{rootMargin:'2400px 0px'});
    imgs.forEach(function(i){io.observe(i)});
  }
  function pump(){var n=0;while(imgs.length&&n<3){pull(imgs.shift());n++}if(imgs.length)setTimeout(pump,140)}
  function start(){imgs.sort(function(a,b){return top(a)-top(b)});pump()}
  if(document.readyState==='complete')setTimeout(start,150);else window.addEventListener('load',function(){setTimeout(start,150)});
})();
