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
  var lastY=window.scrollY,userAt=0,stackPin=false,fine=window.matchMedia?matchMedia('(hover:hover) and (pointer:fine)'):{matches:false};
  ['wheel','touchstart','touchmove','keydown','mousedown','click'].forEach(function(ev){window.addEventListener(ev,function(){userAt=performance.now()},{passive:true,capture:true})});
  function onScroll(){
    var y=Math.max(0,window.scrollY),dy=y-lastY,mine=performance.now()-userAt<900;
    nav.classList.toggle('scrolled',y>10);
    if(y<=10||mnav.classList.contains('show'))nav.classList.remove('hide');
    else if(mine){
      if(dy>4&&y>nav.offsetHeight)nav.classList.add('hide');
      else if(dy<-4&&!(stackPin&&fine.matches))nav.classList.remove('hide');
    }
    lastY=y;
  }
  /* while the GET / SET / GO cards are pinned, their strips sit where the menu would drop down: with a mouse the menu then waits for the pointer at the top edge */
  window.addEventListener('mousemove',function(e){
    if(!stackPin||!fine.matches||mnav.classList.contains('show')||window.scrollY<=10)return;
    if(e.clientY<22)nav.classList.remove('hide');
    else if(e.clientY>nav.offsetHeight+24)nav.classList.add('hide');
  },{passive:true});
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

  /* how it works: three stacked cards; each card walks through its own steps */
  function gcPick(card,k){
    var steps=$$('.gc-step',card),n=steps.length;k=Math.max(0,Math.min(n-1,k));
    var reached=(gcSt.get(card)||{reached:0}).reached;
    steps.forEach(function(s,j){s.classList.toggle('on',j===k);s.setAttribute('aria-hidden',j===k?'false':'true')});
    $$('.gc-art img',card).forEach(function(im,j){im.classList.toggle('on',j===k)});
    $$('.gc-nav li',card).forEach(function(li,j){
      $('button',li).setAttribute('aria-pressed',j===k?'true':'false');
      /* done / on / next: the finished steps stay maroon, only fainter; a step two or more ahead of the furthest one reached is locked (it is a linear path) */
      li.setAttribute('data-s',j===k?'on':j<=reached?'done':'next');
      li.setAttribute('data-l',j>reached+1?'1':'');
    });
    /* on a narrow screen the step list scrolls sideways: bring the chosen step to the middle without moving the page */
    var nav=$('.gc-nav',card),cur=$$('.gc-nav li',card)[k];
    if(nav.scrollWidth>nav.clientWidth&&getComputedStyle(nav).flexDirection==='row')
      nav.scrollTo({left:cur.offsetLeft-(nav.clientWidth-cur.offsetWidth)/2,behavior:'smooth'});
  }
  var gcCur=new WeakMap();
  /* the path is linear: a step can only be opened once the one before it has been reached. Reaching the last step completes the card (and unlocks the next one). */
  var GC_MS=5000,gcSt=new WeakMap();
  function gcDone(card){var s=gcSt.get(card);return !!s&&s.reached>=$$('.gc-step',card).length-1}
  function gcGo(card,k,manual){
    var n=$$('.gc-step',card).length,st=gcSt.get(card);k=Math.max(0,Math.min(n-1,k));
    if(!st){st={k:0,reached:0,t:0};gcSt.set(card,st)}
    if(k>st.reached+1){if(manual)gcHint('Take the steps in order: finish "'+$$('.gc-nav span',card)[st.reached].textContent+'" first.');return false}
    var was=gcDone(card);
    st.k=k;st.reached=Math.max(st.reached,k);st.t=0;gcCur.set(card,k);
    card.style.setProperty('--ap','0');
    gcPick(card,k);
    if(!was&&gcDone(card)&&window.gcCapsDirty)window.gcCapsDirty();
    return true;
  }
  var gcHintEl=null,gcHintT=0;
  function gcHint(msg){
    if(!gcHintEl){gcHintEl=document.createElement('p');gcHintEl.className='gc-lock-hint';gcHintEl.setAttribute('role','status');document.body.appendChild(gcHintEl)}
    gcHintEl.textContent=msg;gcHintEl.classList.add('on');clearTimeout(gcHintT);gcHintT=setTimeout(function(){gcHintEl.classList.remove('on')},2800);
  }
  $$('.gc').forEach(function(card){
    var steps=$$('.gc-step',card),navs=$$('.gc-nav button',card);
    /* a small "Step 1 · Understand Your Needs" line above each title (shown on phones, where the step list is just numbers) */
    steps.forEach(function(s,j){var t=navs[j]&&$('span',navs[j]);if(t){var k=document.createElement('span');k.className='gc-k';k.textContent='Step '+(j+1)+' · '+t.textContent;s.insertBefore(k,s.firstChild)}});
    navs.forEach(function(b){
      var bar=document.createElement('b');bar.className='gc-prog';bar.setAttribute('aria-hidden','true');b.appendChild(bar);
      b.addEventListener('click',function(){gcGo(card,Number(b.dataset.k),true)})});
    /* previous / next arrows (phones) */
    var tab=$('.gc-tab',card),ar=document.createElement('div');ar.className='gc-arrows';
    ar.innerHTML='<button type="button" aria-label="Previous step"><svg viewBox="0 0 14 14" fill="none"><path d="M9 2 4 7l5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" aria-label="Next step"><svg viewBox="0 0 14 14" fill="none"><path d="m5 2 5 5-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
    tab.appendChild(ar);
    var bs=$$('button',ar);
    bs[0].addEventListener('click',function(){gcGo(card,(gcCur.get(card)||0)-1,true)});
    bs[1].addEventListener('click',function(){gcGo(card,(gcCur.get(card)||0)+1,true)});
    /* swipe the card sideways to change step */
    var main=$('.gc-main',card),x0=0,y0=0,t0=0;
    main.addEventListener('touchstart',function(e){var t=e.touches[0];x0=t.clientX;y0=t.clientY;t0=Date.now()},{passive:true});
    main.addEventListener('touchend',function(e){var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;
      if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.4&&Date.now()-t0<700)gcGo(card,(gcCur.get(card)||0)+(dx<0?1:-1),true)},{passive:true});
    gcGo(card,0);
  });
  /* stacking: as the next card slides over a card, that card steps back (--p 0 to 1) and shows only its strip */
  var gcCards=$$('.hiw-intro,.gc'),gcTick=false,gcPk=new WeakMap(),gcPv=new WeakMap();
  /* each card's strip height can be an expression (clamp, vw): measure it once per size with a hidden probe */
  function gcMeasure(){gcCards.forEach(function(card){var pr=$('.gc-probe',card);if(!pr){pr=document.createElement('i');pr.className='gc-probe';pr.setAttribute('aria-hidden','true');pr.style.cssText='position:absolute;left:0;top:0;width:1px;height:var(--pk);visibility:hidden;pointer-events:none';card.appendChild(pr)}gcPk.set(card,pr.offsetHeight||56)})}
  gcMeasure();window.addEventListener('resize',function(){gcMeasure();gcQueue()});
  function gcStack(){
    gcTick=false;
    var sr=gcCards[0].parentNode.getBoundingClientRect(),T0=parseFloat(getComputedStyle(gcCards[0]).top)||0;
    stackPin=getComputedStyle(gcCards[0]).position==='sticky'&&gcCards[0].getBoundingClientRect().top<=T0+3&&sr.bottom>window.innerHeight*.5;
    gcCards.forEach(function(card,i){
      var nx=gcCards[i+1],p=0;
      if(nx){
        var a=card.getBoundingClientRect(),b=nx.getBoundingClientRect(),peek=gcPk.get(card)||56;
        /* measured against the untransformed height so the scale does not feed back into the maths */
        var h=card.offsetHeight,top=a.top,bottom=top+h,den=h-peek;
        p=den>0?(bottom-b.top)/den:0;p=p<0?0:p>1?1:p;
        /* only once this card is pinned */
        if(getComputedStyle(card).position!=='sticky')p=0;
      }
      card.style.setProperty('--p',p.toFixed(3));gcPv.set(card,p);
      /* a card that is tucked behind the next one offers its strip as a button */
      var tucked=p>.55,bar=$('.gc-bar,.hiw-bar',card);
      if(bar&&card.classList.contains('is-tucked')!==tucked){card.classList.toggle('is-tucked',tucked);bar.tabIndex=tucked?0:-1}
    });
  }
  /* the strips jump back to their card: the scroll position at which that card is pinned with the ones before it stacked behind */
  function gcTarget(card){
    var stack=card.parentNode,cs=getComputedStyle(card),top=parseFloat(cs.top)||0;
    var y=stack.getBoundingClientRect().top+window.pageYOffset+(parseFloat(getComputedStyle(stack).paddingTop)||0);
    for(var el=stack.firstElementChild;el;el=el.nextElementSibling){
      var c=getComputedStyle(el);y+=parseFloat(c.marginTop)||0;
      if(el===card)break;
      y+=el.offsetHeight+(parseFloat(c.marginBottom)||0);
    }
    return Math.max(0,Math.round(y-top));
  }
  $$('.gc-bar,.hiw-bar').forEach(function(bar){
    bar.addEventListener('click',function(){
      var card=gcCards[Number(bar.dataset.go)];if(!card||getComputedStyle(card).position!=='sticky')return;
      var y=gcTarget(card);
      if(window.__lenis)window.__lenis.scrollTo(y,{duration:1.1,easing:function(t){return 1-Math.pow(1-t,3)}});
      else window.scrollTo({top:y,behavior:'smooth'});
    });
  });
  function gcQueue(){if(!gcTick){gcTick=true;requestAnimationFrame(gcStack)}}
  window.addEventListener('scroll',gcQueue,{passive:true});window.addEventListener('resize',gcQueue);
  window.addEventListener('load',gcQueue);gcStack();

  /* ---- the stages are a linear path ----
     1. the steps of the card that is on screen move on by themselves every 5 seconds;
     2. the next card cannot rise into view until every step of the card before it has been reached. */
  function gcNatural(card){return gcTarget(card)+(parseFloat(getComputedStyle(card).top)||0)}
  var gcCap=Infinity,gcCapFor=null,gcBypass=0;
  function gcCaps(){
    gcCap=Infinity;gcCapFor=null;
    var list=$$('.gc');
    for(var i=0;i<list.length-1;i++){
      var c=list[i];
      if(getComputedStyle(c).position!=='sticky'||gcDone(c))continue;
      /* hold the page where the next card's top edge is just below the screen, but never before this card is pinned */
      gcCap=Math.max(gcNatural(list[i+1])-window.innerHeight-28,gcTarget(c)+80);gcCapFor=c;break;
    }
  }
  window.gcCapsDirty=gcCaps;
  gcCaps();window.addEventListener('resize',gcCaps);window.addEventListener('load',function(){gcCaps();setTimeout(gcCaps,600)});
  function gcLockMsg(){
    var c=gcCapFor;if(!c)return;var nx=c.nextElementSibling,a=$('.gc-name',c),b=nx&&$('.gc-name',nx);
    gcHint('Go through every '+(a?a.textContent:'')+' step to unlock '+(b?b.textContent:'the next stage')+'.');
  }
  /* links that jump to another part of the page (the menu, the footer) are never held back */
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a[href]'))gcBypass=performance.now()+2500},true);
  var gcPrevY=window.pageYOffset;
  window.addEventListener('scroll',function(){
    var y=window.pageYOffset;
    if(gcCap<Infinity&&performance.now()>gcBypass&&gcPrevY<=gcCap+1&&y>gcCap+1){
      /* the page first (instantly), then the smooth scroller, which may still believe it is at the old spot */
      window.scrollTo({top:gcCap,behavior:'instant'});
      if(window.__lenis)window.__lenis.scrollTo(gcCap,{immediate:true,force:true});
      y=gcCap;gcLockMsg();
    }
    gcPrevY=y;
  },{passive:true});
  /* a wheel push at the limit goes nowhere (also stops the smooth scroller storing up the distance) */
  window.addEventListener('wheel',function(e){
    if(gcCap<Infinity&&e.deltaY>0&&window.pageYOffset>=gcCap-1&&performance.now()>gcBypass){e.preventDefault();e.stopImmediatePropagation();gcLockMsg()}
  },{passive:false,capture:true});

  var gcLast=performance.now(),gcReduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function gcActive(card){
    if((gcPv.get(card)||0)>.5)return false;
    var r=card.getBoundingClientRect(),vh=window.innerHeight;
    return r.top<vh*.55&&r.bottom>vh*.4;
  }
  function gcAuto(now){
    var dt=Math.min(120,now-gcLast);gcLast=now;
    if(!document.hidden&&!gcReduce){
      $$('.gc').forEach(function(card){
        var st=gcSt.get(card);if(!st)return;
        if(st.k>=$$('.gc-step',card).length-1||!gcActive(card))return;
        st.t+=dt;card.style.setProperty('--ap',Math.min(1,st.t/GC_MS).toFixed(3));
        if(st.t>=GC_MS)gcGo(card,st.k+1);
      });
    }
    requestAnimationFrame(gcAuto);
  }
  requestAnimationFrame(gcAuto);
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
