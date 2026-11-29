/* Homworks homepage interactions (Landing 5) */
(function(){
  'use strict';
  window.__hw5=true;
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* Sub-pages are not part of the review build: links stay inert (href="#") until SUBPAGES is switched on. */
  /*LIVE*/var LIVE=["30-day-delivery.html", "about-us.html", "bedrooms.html", "contact.html", "faqs.html", "full-home-interiors.html", "how-it-works.html", "interiors.html", "kitchen-galley.html", "kitchen-island.html", "kitchen-l-shaped.html", "kitchen-one-wall.html", "kitchen-peninsular.html", "kitchen-u-shaped.html", "living-rooms.html", "locations.html", "modular-kitchens.html", "projects.html", "quality-factory.html", "wardrobes.html", "warranty-after-sales.html", "why-homworks.html"];function lk(u){return LIVE.indexOf(u)>-1?u:'#'}$$('a[data-href]').forEach(function(a){var u=a.getAttribute('data-href');if(LIVE.indexOf(u.split('#')[0])>-1)a.setAttribute('href',u)});/*/LIVE*/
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
  var stages=$$('.stage'),pvImgs=$$('.pv-img img'),sCards=$$('.style-card'),pill=$('#pvPill'),pillSpan=$('span',pill);
  var PILL=['Explore Designs','Approve your design','Fitted by our team'],cur3=-1;
  function openStage(i){
    if(i===cur3)return;cur3=i;
    stages.forEach(function(s,k){var on=k===i;s.classList.toggle('open',on);$('.stage-btn',s).setAttribute('aria-expanded',on)});
    pvImgs.forEach(function(im,k){im.classList.toggle('on',k===i)});
    sCards.forEach(function(c,k){c.classList.toggle('off',k!==i)});
    pillSpan.textContent=PILL[i];
  }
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
  layoutSteps();window.addEventListener('resize',function(){layoutSteps();stepScroll()});
  window.addEventListener('load',function(){layoutSteps();stepScroll()});
  window.addEventListener('scroll',stepScroll,{passive:true});
  deskQ.addEventListener&&deskQ.addEventListener('change',function(){cur3=-1;openStage(0);stepScroll()});
  stepScroll();
  sCards.forEach(function(card){
    var tiles=$$('.tile',card),pfill=$('.pbar i',card);
    pfill.style.width=tiles[0].dataset.p+'%';
    tiles.forEach(function(t){
      t.addEventListener('mouseenter',function(){tiles.forEach(function(x){x.classList.remove('on')});t.classList.add('on');pfill.style.width=t.dataset.p+'%'});
    });
  });

  /* what we design: expanding cards (autoplay) that also drive the lower showcase */
  var P=[
    {h:'Custom designs for each room',p:'A cohesive plan for every space, with one team accountable from the first design to final handover.',pills:['Kitchen','Bedrooms','Living room','Pooja room','Home office','Dining'],link:['Explore full home interiors','full-home-interiors.html'],cards:[
      ['full-home-interiors.html','home/home-office.jpg','Home office','A bright, light place to think and create – a minimal, stylish and elegant office with sleek interiors of your choice.'],
      ['foyer-pooja-units.html','home/pooja-room.jpg','Pooja room','Designed with vastu for prayer and meditation – a peaceful interior that brings a positive vibration to your home.'],
      ['full-home-interiors.html','home/dining.jpg','Dining','“The family that eats together stays together.” Spacious or compact, with every inch detailed and well designed.'],
      ['full-home-interiors.html','home/vanity.jpg','Vanity','A perfectly blended vanity brings out the beauty of the room – a timeless contemporary style for your home.']]},
    {h:'Enhancing your entertainment space.',p:'Console units, partitions, wall panels and TV units - let custom cabinets become style statements.',pills:['Console units','Living partitions','Wall panels','TV units'],link:['Explore living rooms','living-rooms.html'],cards:[
      ['living-rooms.html','home/living-console.jpg','Console unit','A definite eye-catcher, in many styles.'],
      ['living-rooms.html','home/living-partition.jpg','Living partition','Decor at its finest – it can make or break your living room’s style.'],
      ['living-rooms.html','home/living-wall-panel.jpg','Wall panel','Exquisite panelling that ties the whole room together.'],
      ['tv-units.html','home/tv-floor-standing.jpg','TV unit · floor-standing','Low cabinets on a baseboard, for a contemporary look.'],
      ['tv-units.html','home/tv-wall-hung.jpg','TV unit · wall-hung','Floating cabinets that leave the floor clear; a plinth can be added.']]},
    {h:'The kitchen of your dreams',p:'Once only a place to cook, the kitchen is now where families gather. Choose from six layouts in six styles, shaped around the people who use it.',pills:['Indian Classic','Contemporary','Indian Traditional','Minimalistic','Modern','English Classic'],link:['Explore modular kitchens','modular-kitchens.html'],cards:[
      ['kitchen-l-shaped.html','home/kitchen-l-shaped.jpg','L-shaped','A popular corner layout with an efficient work triangle and room for an island.',['#b4a9a0','#756d69','#534b46','#ce9f6c']],
      ['kitchen-u-shaped.html','home/kitchen-u-shaped.jpg','U-shaped','Three-sided cabinetry saves space and adds storage for shared cooking.',['#b59f8c','#6f6e6c','#73675f','#50422b']],
      ['kitchen-galley.html','home/kitchen-galley.jpg','Galley','Facing walls maximize storage and create an efficient work triangle in narrow spaces.',['#d4c9c3','#8b746c','#7f6c63','#9a5b3f']],
      ['kitchen-one-wall.html','home/kitchen-straight.jpg','One-wall','Every workstation along a single wall – simple, unobstructed and ideal for a smaller villa or condo.',['#dbd1ca','#6b6661','#222120','#473e38']],
      ['kitchen-peninsular.html','home/kitchen-peninsular.jpg','Peninsular','A U-shape with a connected extension – extra counter, a breakfast corner and a defined open-plan space.',['#b3aca4','#353236','#3f4860','#8a837d']],
      ['kitchen-island.html','home/kitchen-island.jpg','Island','Any layout, plus a freestanding island for prep, socialising and appliances.',['#cfc2b8','#7a5e49','#342718','#b8824e']]]},
    {h:'Cots crafted for comfort',p:'Made from quality materials, our cots are the foundation for your dreams – styled to suit your interior.',pills:['Cots','Headboards','Wardrobes',"Kids' rooms"],link:['Explore bedrooms','bedrooms.html'],cards:[
      ['bedrooms.html','home/cot-hydraulic.jpg','Hydraulic cot','A modern, clinical finish for someone who likes a little gadgetry.'],
      ['bedrooms.html','home/cot-storage.jpg','Cot with storage','A handy storage space built in underneath.'],
      ['bedrooms.html','home/cot-fabric.jpg','Fabric headboard','Popular for the soft comfort that wood can’t give.'],
      ['wardrobes.html','home/wardrobe-l-shaped.jpg','L-shaped wardrobe','For those who want to use every bedroom corner – often fitted with a sliding-door system, in a corner with good light.',['#dfdbd6','#9b8474','#826050','#91522f']],
      ['wardrobes.html','home/wardrobe-walk-in.jpg','Walk-in wardrobe','The dream wardrobe and an epitome of luxury – best built inside an unused room, and lit like a showroom.',['#b8ad9a','#918a84','#804f31','#583522']],
      ['bedrooms.html','home/kids-bunk.jpg','Bunk bed with steps','A bunk bed with a built-in staircase.']]}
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
      return '<a class="kcard" href="'+lk(c[0])+'"><figure><img src="assets/'+c[1]+'" alt="'+esc(c[2])+'" loading="lazy"></figure><div><h3>'+esc(c[2])+'</h3><p>'+esc(c[3])+'</p>'+
        (c[4]?'<span class="pal">'+c[4].map(function(x){return '<i style="--c:'+x+'"></i>'}).join('')+'</span>':'')+'</div></a>'}).join('');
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

  /* interior guide: 16 questions in two columns, hover / tap for the detail card */
  var IC={
    layers:'M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5',
    palette:'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 0 0 3-3c0-5-4-11-8-11ZM8 11h.01M12 8h.01M16 11h.01'
  };
  var A='assets/';
  var GD=[
    ['50% 50%','The board behind the surface','The colour and finish are what you see. The core board underneath is what gives your furniture its strength.','Wardrobes are filled with clothes, kitchen cabinets carry vessels, and shutters are opened and closed every day.','The wrong board for the application can sag, lose screw grip or deform over time – leading to loose hinges and misaligned shutters.','BIS-certified BWP and HDHMR E0 core materials with zero-formaldehyde specification, selected according to the application. Boards are post-laminated on both sides for better balance and stability, with high screw-holding strength.','Which core board are you using here, and why is it right for this application?',A+'home5/guide/q01.webp','Core board',''],
    ['50% 50%','Moisture, and the 72-hour boiling test','Kitchens and bathrooms face steam, spills and dampness.','The cabinet under your sink deals with leaks, wet vessel pile-ups, and monsoon-related issues for years.','Ordinary board swells, edges open, and screws loosen.','BWP boards undergo a 72-hour boiling-water resistance test. An 18 mm service gap keeps cabinetry off damp walls, and ensures longevity of the product. We also retain long-duration immersion samples, so that you can see how materials behave over time.','Is the board actually water-tested? And how is the cabinet protected from wall dampness?',A+'home5/guide/q02.webp','Water resistance',''],
    ['50% 50%','Healthy indoor air','Some boards and adhesives can release small amounts of chemicals into indoor air.','A closed wardrobe is in a bedroom where your family spends eight hours every night.','Poorly specified materials in an enclosed space can add unwanted odour. More importantly, it could emit chemicals that might make the air toxic.','We specify E0 emission core materials for relevant applications – ensuring zero formaldehyde, and more safety for your family.','What formaldehyde-emission standard does this board meet?',A+'home5/guide/q03.webp','Everyday living',''],
    ['50% 50%','Certified and independently tested','A certificate is an outside expert confirming a standard – not the seller’s word.','You hear claims of “premium” and “certified”.','A logo alone proves nothing until you know what it covers. You could be paying a substantial amount for a standard you never really got.','We use certified materials to applicable standards, keep the relevant test reports and certificates, and use independent validation where applicable. You’re welcome to see the materials, the tests and the factory.','What exactly is certified? Which material, which standard, and what was tested?',A+'home5/guide/q04.webp','Material checks',''],
    ['60% 50%','Sealed edges','The edge is the strip around every shutter. It peels first.','Your hand brushes the wardrobe edge every day, and dampness settles on the edge by the sink.','Hand-pasted or EVA edges peel fast, show white lines, and let water into the board.','German REHAU edge bands, manufactured using IMA machines with PUR hot-melt glue, ensure unmatched water resistance and superior bonding strength. Peel strength is checked to ensure it surpasses 7 Newtons. ‘Peel Off’ tests are conducted every two hours on edge-banding lines.','Is the edge machine-banded with PUR, or manually pasted?',A+'home5/guide/q05.webp','Edge detail',''],
    ['50% 50%','The glue you never see','Different parts of your furniture need different bonding systems.','Heat and steam from the kitchen, water splashing on it while cleaning, and years of everyday use affect the quality of furniture.','Poor bonding can lead to laminate lifting, bubbling, or edges coming loose.','Henkel D3 adhesive for laminate pressing, and PUR hot-melt glue, for machine edge-banding and specified lamination – ideal for high-temperature environments like kitchens, withstanding up to 80° C.','What adhesive do you use for pressing, and what for edge-banding?',A+'home5/guide/q06.webp','Edge-banding detail',''],
    ['60% 45%','Hardware and joints','Hinges, runners and joints are the parts you use the most.','Children open the same drawer dozens of times a day, wardrobe doors are open and shut very often, and kitchen shutters get pulled multiple times while cooking.','Cheap hardware sags. Screw-only joints strip if a unit is reopened, and cannot be refixed.','Minifix connectors with dowels create accurate, repeatable joints and let units be dismantled and reassembled more safely than screws alone. Hinges and drawer systems are cycle-tested to defined usage and load specs, and to measure their strength and durability.','Is the hardware cycle-tested? Are units built with proper connectors, or only screws?',A+'home5/guide/q07.webp','Joints and fittings',''],
    ['50% 50%','Strength and load','Shelves must be strong enough to carry real weight, day after day, without bending or cracking.','The shelf holds steel vessels, pressure cooker, and other heavy objects – all through the year.','Under-built shelves bow, brackets loosen and can drop.','Specified components are load-tested up to 50 kg, along with compression, vertical-force and leg-strength tests where applicable.','How much load can your shelves take? Are they tested properly?',A+'home5/guide/q08.webp','Assembly check',''],
    ['50% 50%','Finish','The finish decides how new your interior keeps looking for years.','Heat, humidity, constant wiping, wet hands, rough handling, and accidental knocks truly test the endurance of every surface in your home.','Low-grade finishes shorten the lifespan of your materials.','High-quality membrane films. Multi-coat, robotically applied PU paints. High-thickness laminate and acrylic sheets. Every finish is built and tested to endure daily wear.','What grade of film is used for membrane, and what paint quality is used for PU? How many coats are applied, and is the process robotic or manual? What are the thickness and quality of laminate and acrylic sheets?',A+'home5/guide/q09.webp','Surface finish','These factors will determine the look and lifespan of your finish.'],
    ['50% 50%','Factory-made precision','Machine-made parts fit far more accurately than pieces cut at your site.','You have rows of doors that are well-levelled and close perfectly. You open a wardrobe door fifty times a week, and yet it should line up and close the same way, every single time.','A few millimetres of error creates uneven gaps. On-site work could end up untidy. It can never match the clean precision of a factory finish achieved with advanced tools.','Our own 6,00,000 sq ft facility runs CNC machinery, German & Italian systems, iMos design-to-production software and QR-tracked components. We supervise the process ourselves, from start to finish, and nothing is outsourced. Your approved design becomes production data, so that every cut and drill repeats accurately.','Do you manufacture this in your own factory, or do you outsource it?',A+'home5/guide/q10.webp','In our factory',''],
    ['50% 50%','Double-carcass boxes','Each cabinet is built as its own complete box.','Over time, a slow leak could damage just one cabinet unit.','A single-carcass, shared-wall system means you have to change the entire unit instead of just the one damaged cabinet unit, resulting in more effort and extra cost.','A Double Carcass System, in which each cabinet is an independent unit. One unit can be replaced without disturbing the rest. Properly finished back panels also protect the part of the cabinet that is hidden from your view.','Are these independent cabinet boxes? And how is the back of the unit finished and protected?',A+'home5/guide/q11.webp','Precision machining',''],
    ['50% 50%','Range of finishes','The more options you have, the less you have to compromise.','You prefer a certain kind of finish, but you can’t find it in the showroom. Or, you may be concerned about maintaining it. So you pick something else, and let go of the look you actually wanted.','Having to choose from a limited range of finishes might leave you with a feeling of having compromised.','A wide range of finishes — laminate, acrylic, membrane, PU and other specified surfaces — that are sure to meet your expectations and match your tastes.','Do you offer multiple options for finishes, that match the look I want for my home?',A+'home5/guide/q12.webp','Installation',''],
    ['50% 50%','Customized for your family','Same-size rooms suit different families very differently.','One home keeps big cookers and steel vessels in the kitchen. Another has a coffee corner and built-ins. One family fills a wardrobe with sarees and shawls. Another needs space for suits and shoes.','Standard layouts waste corners, leave shelves at the wrong heights, and clutter the entire space.','Designed around your vessels, appliances, storage habits, working heights, movement, and the people who use the space — planned module by module, not forced into a standard layout.','Will this be designed around how our family actually lives?',A+'home5/guide/q13.webp','Material samples',''],
    ['50% 50%','Module-wise pricing','You should know exactly what you are paying for.','You get a lump-sum quote, sign off on it, and get to see the real breakdown only after the work starts.','You don’t know the cost of each material or fitting. So, when something is added midway, you will find it difficult to check if the price is fair.','Module-wise pricing – because each space requires specific materials, hardware, and accessories, and costs differ from module to module. With Homworks, you get complete transparency on what you are paying for.','Can I see what is included in each module, and not just the total price?',A+'home5/guide/q14.webp','Module by module',''],
    ['50% 50%','The 234-point check','These checks will ensure that even small issues are spotted before they reach your home.','A drawer that rubs, a shutter that sticks, a loose handle…','If the manufacturer doesn’t check it, you will end up identifying it – but, by then, it would already be in your home.','234-point quality-control system — across material inward, material issue, manufacturing, pre-assembly, packing, installation and final handover.','Do you have a documented quality checklist, and can you show me what gets checked?',A+'home5/guide/q15.webp','Handover',''],
    ['50% 50%','Delivered right, supported after','How it is packed, installed and supported is the finish you live with.','Boxes arrive on site, and a hinge needs a small tweak a year later.','Packing gets mixed up, fitting goes crooked, and no one answers when you call afterwards.','Room-wise QR-coded packing, checked at factory and again at site. Installed according to approved drawings, installation QC, handover, written warranty and after-sales support.','How do you track my materials, and who do I call after handover if something needs attention?',A+'home5/guide/q16.webp','Finish swatches','']
  ];
  var gGrid=$('#gGrid'),gPop=$('#gPop'),gWrap=$('#gWrap'),gBack=$('#gBack'),gCur=-1,gTimer=0,gCells=[];
  function mobileG(){return window.innerWidth<=980||(window.matchMedia&&matchMedia('(pointer:coarse)').matches&&window.innerWidth<=1100)}
  function gNo(i){return ('0'+(i+1)).slice(-2)}
  GD.forEach(function(g,i){
    var b=document.createElement('button');
    b.type='button';b.className='g2c';b.setAttribute('aria-haspopup','dialog');
    b.innerHTML='<span class="g2c-ph"><img src="'+(i===5?g[7].replace('.webp','t.webp'):g[7])+'" alt="" loading="lazy" style="object-position:'+g[0]+'"></span><span class="g2c-tx"><b>'+esc(g[1])+'</b><span>'+esc(g[2])+'</span></span><i class="g2c-no">'+gNo(i)+'</i>';
    gGrid.appendChild(b);gCells.push(b);
    b.addEventListener('mouseenter',function(){if(!mobileG()){clearTimeout(gTimer);gTimer=setTimeout(function(){showG(i)},90)}});
    b.addEventListener('focus',function(){if(!mobileG())showG(i)});
    b.addEventListener('click',function(){if(mobileG()&&gCur===i){hideG()}else showG(i)});
  });
  function showG(i){
    var g=GD[i],cell=gCells[i];
    gCur=i;gCells.forEach(function(c,k){c.classList.toggle('on',k===i)});
    gPop.innerHTML='<button type="button" class="pop-x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>'+
      '<div class="pop-i" style="background:url('+g[7]+') '+g[0]+'/cover"><img src="'+g[7].replace('.webp','-hd.webp')+'" alt="" style="object-position:'+g[0]+'"><div class="cap">'+esc(g[8])+'</div></div>'+
      '<div class="pop-t"><p class="pop-n">'+gNo(i)+'</p><h3>'+esc(g[1])+'</h3><p>'+esc(g[2])+'</p>'+
      '<h4>In daily life:</h4><p>'+esc(g[3])+'</p><h4>The risk:</h4><p>'+esc(g[4])+'</p><h4>The Homworks standard:</h4><p>'+esc(g[5])+'</p><h4>What to ask:</h4><p>“'+esc(g[6])+'”</p>'+(g[9]?'<p>'+esc(g[9])+'</p>':'')+'</div>';
    var tip=!mobileG();
    gPop.classList.toggle('tip',tip);$('#guide').classList.toggle('tipping',tip);
    gPop.style.width='';gPop.style.removeProperty('--p');
    gPop.hidden=false;gPop.setAttribute('role',tip?'tooltip':'dialog');gPop.setAttribute('aria-label',g[1]);
    $('.pop-x',gPop).addEventListener('click',hideG);
    if(!tip){gPop.style.left=gPop.style.top='';gPop.scrollTop=0;gBack.hidden=false;return}
    gBack.hidden=true;
    /* the card sits inside the hovered column, a little below the row, and stays on screen */
    var nav=$('#nav'),nb=nav?Math.max(0,nav.getBoundingClientRect().bottom):0,room=window.innerHeight-nb-16;
    /* long cards: scale down first, then widen the text column until the card fits the screen */
    if(gPop.offsetHeight>room)gPop.style.setProperty('--p',Math.max(.6,gPop.offsetWidth/897*room/gPop.offsetHeight)+'px');
    for(var k=0;k<10&&gPop.offsetHeight>room&&gPop.offsetWidth+40<=gWrap.offsetWidth;k++)gPop.style.width=(gPop.offsetWidth+40)+'px';
    var inset=cell.offsetWidth*75/744,pw=gPop.offsetWidth,ph=gPop.offsetHeight;
    var left=i<8?cell.offsetLeft+inset:cell.offsetLeft+cell.offsetWidth-inset-pw;
    left=Math.max(0,Math.min(left,gWrap.offsetWidth-pw));
    var wt=gWrap.getBoundingClientRect().top;
    var top=cell.offsetTop+cell.offsetHeight*122/185;
    top=Math.min(top,window.innerHeight-8-ph-wt);
    top=Math.max(top,nb+8-wt);
    gPop.style.left=left+'px';gPop.style.top=top+'px';
  }
  function hideG(){clearTimeout(gTimer);gPop.hidden=true;gBack.hidden=true;gCells.forEach(function(c){c.classList.remove('on')});gCur=-1}
  gWrap.addEventListener('mouseleave',function(){if(!mobileG()){clearTimeout(gTimer);gTimer=setTimeout(hideG,260)}});
  gWrap.addEventListener('mouseenter',function(){clearTimeout(gTimer)});
  gBack.addEventListener('click',hideG);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')hideG()});
  document.addEventListener('click',function(e){if(gCur>-1&&!e.target.closest('#gWrap'))hideG()});

  /* finishes fan */
  var FIN=[
    ['Lamination',[['check','Most common finish; withstands rough surfaces.'],['layers','Understated appearance lets the material take centre stage.'],['leaf','Creates a natural, seamless look.'],['home','Cohesive finish that complements interiors—from clean, contemporary spaces to warm, traditional settings.']]],
    ['Membrane',[['check','A unique finish with a natural appeal.'],['home','At home in traditional and contemporary designs.'],['palette','Available in matte, gloss, wooden and many colours.']]],
    ['Acrylic',[['layers','A glassy, almost mirror-like surface with a plush sheen.'],['leaf','Non-toxic.'],['palette','Available in a wide range of colours.']]],
    ['PU paint',[['layers','A finish that elevates the space.'],['check','Protects the cabinets.'],['home','Lasts longer — sturdier and stronger.']]]
  ];
  var FI={check:'M12 3 5 6v5c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3ZM9 12l2 2 4-4',layers:IC.layers,leaf:'M5 19c0-8 5-14 15-14 0 9-5 15-13 14M5 19c3-5 6-8 10-10',home:'M4 11 12 4l8 7M6 10v9h12v-9M10 19v-5h4v5',palette:IC.palette};
  var fInfo=$('#fanInfo'),dots=$$('#finDots button'),front=0;
  function setFan(dir){
    var f=FIN[front],layers=$$('.fl');
    if(dir){var inc=layers[front];inc.style.transition='none';inc.classList.remove('act','prev','next');inc.classList.add(dir>0?'next':'prev');void inc.offsetWidth;inc.style.transition=''}
    fInfo.classList.remove('swap');void fInfo.offsetWidth;fInfo.classList.add('swap');
    fInfo.innerHTML='<h3>'+f[0]+'</h3><ul>'+f[1].map(function(b){return '<li><i><svg viewBox="0 0 24 24"><path d="'+FI[b[0]]+'"/></svg></i><span>'+esc(b[1])+'</span></li>'}).join('')+'</ul>';
    layers.forEach(function(l,k){if(k===front){l.classList.remove('prev','next');l.classList.add('act')}else if(l.classList.contains('act')){l.classList.remove('act');l.classList.add(dir<0?'next':'prev')}});
    dots.forEach(function(d,i){d.classList.toggle('on',i===front);d.setAttribute('aria-selected',i===front)});
  }
  var ltSw=$('#ltSw');
  ltSw.addEventListener('click',function(e){
    e.stopPropagation();
    var on=ltSw.getAttribute('aria-checked')!=='true';
    ltSw.setAttribute('aria-checked',on);$('.lt-t',ltSw).textContent=on?'Lights on':'Lights off';
    $('#niche').classList.toggle('off',!on);
    $('#finLight').classList.toggle('off',!on);$('#kl').setAttribute('aria-disabled',!on);
  });
  /* light colour temperature: four common lamp settings, previewed as a tint over the niche */
  var LT=[['Extra Warm White','2700K'],['Warm White','3000K'],['Neutral White','4000K'],['Cool Daylight','6500K']];
  var kl=$('#kl'),klTrack=$('.kl-track',kl),klCur=1,klDrag=false;
  function setTemp(i){
    klCur=Math.max(0,Math.min(3,i));
    kl.style.setProperty('--p',klCur/3);$('#niche').setAttribute('data-temp',klCur);
    $('#klName').textContent=LT[klCur][0];$('#klK').textContent=LT[klCur][1];
    kl.setAttribute('aria-valuenow',klCur+1);kl.setAttribute('aria-valuetext',LT[klCur][0]+', '+LT[klCur][1]);
  }
  function lightsOn(){return ltSw.getAttribute('aria-checked')==='true'}
  function tempAt(e){
    var r=klTrack.getBoundingClientRect(),f=r.width>r.height?(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height;
    setTemp(Math.round(Math.max(0,Math.min(1,f))*3));
  }
  kl.addEventListener('pointerdown',function(e){if(!lightsOn())return;klDrag=true;if(kl.setPointerCapture)kl.setPointerCapture(e.pointerId);tempAt(e)});
  kl.addEventListener('pointermove',function(e){if(klDrag)tempAt(e)});
  ['pointerup','pointercancel'].forEach(function(n){kl.addEventListener(n,function(){klDrag=false})});
  kl.addEventListener('keydown',function(e){
    if(!lightsOn())return;
    var wide=klTrack.offsetWidth>klTrack.offsetHeight,k=e.key,to=null;
    if(k===(wide?'ArrowRight':'ArrowDown')||k===(wide?'ArrowUp':'ArrowRight'))to=klCur+1;
    else if(k===(wide?'ArrowLeft':'ArrowUp')||k===(wide?'ArrowDown':'ArrowLeft'))to=klCur-1;
    else if(k==='Home')to=0;else if(k==='End')to=3;
    if(to!==null){e.preventDefault();setTemp(to)}
  });
  setTemp(1);
  dots.forEach(function(d,i){d.addEventListener('click',function(){if(i!==front){var dr=i>front?1:-1;front=i;setFan(dr)}})});
  function stepFan(dr){front=(front+dr+4)%4;setFan(dr)}
  var nicheEl=$('#niche'),fx=null,fy=0;
  nicheEl.addEventListener('click',function(){stepFan(1)});
  nicheEl.addEventListener('touchstart',function(e){fx=e.touches[0].clientX;fy=e.touches[0].clientY},{passive:true});
  nicheEl.addEventListener('touchend',function(e){if(fx===null)return;var dx=e.changedTouches[0].clientX-fx,dy=e.changedTouches[0].clientY-fy;fx=null;if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.2){e.preventDefault();stepFan(dx<0?1:-1)}});
  setFan(0);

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

  /* testimonials */
  var tt=$('#ttrack'),ts=$$('.tc',tt),ti=0;
  function tUpdate(){
    var step=ts[0].getBoundingClientRect().width+(parseFloat(getComputedStyle(tt).columnGap)||120);
    tt.style.transform='translateX('+(-ti*step)+'px)';
    ts.forEach(function(s,k){s.classList.toggle('on',k===ti);var v=$('video',s);if(v){if(k===ti){var pl=v.play();if(pl&&pl.catch)pl.catch(function(){})}else v.pause()}});
  }
  $('#tprev').addEventListener('click',function(){ti=(ti-1+ts.length)%ts.length;tUpdate()});
  $('#tnext').addEventListener('click',function(){ti=(ti+1)%ts.length;tUpdate()});
  ts.forEach(function(s,k){s.addEventListener('click',function(){if(k!==ti){ti=k;tUpdate()}})});
  window.addEventListener('resize',tUpdate);window.addEventListener('load',tUpdate);tUpdate();
  requestAnimationFrame(function(){requestAnimationFrame(function(){tt.classList.add('ready')})});
  var sx=null;
  tt.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  tt.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50){ti=Math.min(ts.length-1,Math.max(0,ti+(d<0?1:-1)));tUpdate()}sx=null});

  /* count-up numbers */
  (function(){
    var els=$$('.cnt');if(!els.length)return;
    function fmt(n){return n.toLocaleString('en-US')}
    function run(el){
      var to=+el.dataset.to,suf=el.dataset.suf||'',t0=null,dur=1800;
      function step(t){if(t0===null)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=fmt(Math.round(to*e))+suf;if(p<1)requestAnimationFrame(step)}
      el.textContent='0'+suf;requestAnimationFrame(step);
    }
    if(reduce||!('IntersectionObserver' in window))return;
    var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){o.unobserve(e.target);run(e.target)}})},{threshold:.4});
    els.forEach(function(el){o.observe(el)});
  })();

  /* why homworks: expandable feature list */
  (function(){
    var l=$('#wlist'),b=$('#wmore');if(!l||!b)return;
    var base=null;
    b.addEventListener('click',function(){
      var open=l.classList.toggle('open');b.setAttribute('aria-expanded',open);
      if(base===null)base=getComputedStyle(l).maxHeight;
      l.style.maxHeight=open?l.scrollHeight+'px':'';
      $('span',b).textContent=open?'Show fewer':'See all features';
    });
  })();

  /* FAQ */
  $$('.qa button').forEach(function(b){b.addEventListener('click',function(){var q=b.parentNode,o=q.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
  $$('.qa').forEach(function(q){q.classList.add('open');$('button',q).setAttribute('aria-expanded','true')});

  /* lead form (front-end only, as on the previous homepage) */
  var form=$('#leadForm');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=$$('[required]',form).filter(function(f){return !f.value.trim()||(f.type==='email'&&!/^\S+@\S+\.\S+$/.test(f.value))});
    $$('input',form).forEach(function(f){f.style.borderColor=''});
    if(bad.length){bad.forEach(function(f){f.style.borderColor='#d9534f'});bad[0].focus();return}
    $('#ok').classList.add('show');
    $('button[type=submit]',form).firstChild.textContent='Request received ';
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
