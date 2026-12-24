/* Homworks finishes: the four surface finishes and the 40 texture samples, in the homepage niche and the showroom.
   Images live in assets/finishes/<slug>-{on,off}.webp (945x960), -sm (grid) and -th (thumbnail);
   the four surface finishes keep their full-size boards in assets/home5/. */
(function(){
  'use strict';
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var sec=$('#finishes');if(!sec)return;

  /* grouped the way they are shown. The four surface finishes come first, with their brochure points:
     file slug, name, -, full-size board, [icon, point]. Texture samples: file slug, name, look. */
  var GROUPS=[
    ['Surface finishes',[
      ['lamination','Lamination','','assets/home5/fin-oak',[['check','Most common finish; withstands rough surfaces.'],['layers','Understated appearance lets the material take centre stage.'],['leaf','Creates a natural, seamless look.'],['home','Cohesive finish that complements interiors—from clean, contemporary spaces to warm, traditional settings.']]],
      ['membrane','Membrane','','assets/home5/fin-membrane',[['check','A unique finish with a natural appeal.'],['home','At home in traditional and contemporary designs.'],['palette','Available in matte, gloss, wooden and many colours.']]],
      ['acrylic','Veneer','','assets/home5/fin-acrylic',[['leaf','A thin slice of real wood, with a natural grain.'],['layers','No two panels carry exactly the same grain.'],['palette','Warm wood tones for traditional and contemporary interiors.']]],
      ['pu-paint','Veneer','','assets/home5/fin-pu',[['leaf','A thin slice of real wood, with a natural grain.'],['layers','Rich, deep wood tones with visible grain.'],['home','Adds warmth and character to the space.']]]]],
    ['Wood',[
      ['20-walnut-soft-corner','Walnut Soft Corner','Warm walnut grain on a flat panel with one wide rounded corner.'],
      ['21-mahogany-shaker-gloss','Mahogany Shaker Gloss','A high-shine, deep reddish-brown shaker front with a recessed centre panel.'],
      ['22-honey-teak-shaker-gloss','Honey Teak Shaker Gloss','A high-shine golden teak tone shaker front with a recessed centre panel.'],
      ['40-walnut-white-inlay','Walnut White Inlay','Grey-brown walnut grain framed by a fine white inlay and two stepped grooves.'],
      ['41-driftwood-flute-panel','Driftwood Flute Panel','Pale driftwood grain with routed panels around a band of short flutes.']]],
    ['Fluted & Routed',[
      ['23-greige-flute-rose-gold-inlay','Greige Flute, Rose-Gold Inlay','Even vertical flutes on greige, edged by a thin rose-gold tone inlay.'],
      ['24-ivory-with-walnut-flutes','Ivory with Walnut Flutes','A wide band of walnut fluting across a flat ivory panel.'],
      ['28-mist-grey-flute-band','Mist Grey Flute Band','A plain light grey panel crossed by a band of narrow flutes.'],
      ['32-ripple-arc','Ripple Arc','Half-circle grooves rippling out from one side of a warm grey panel.'],
      ['37-square-grid-relief','Square Grid Relief','A light grey panel pressed into a grid of soft rounded squares.'],
      ['39-triple-frame-classic','Triple Frame Classic','A greige front with nested raised mouldings, one frame inside another.']]],
    ['Louvre & Perforated',[
      ['12-natural-louvre','Natural Louvre','A light natural wood tone front with open horizontal slats.'],
      ['13-walnut-dot-grid','Walnut Dot Grid','Walnut grain pierced with an even grid of round holes.'],
      ['18-greige-classic-louvre','Greige Classic Louvre','A greige moulded front with horizontal louvres above a small raised panel.'],
      ['19-cream-triangle-fade','Cream Triangle Fade','A pale cream panel with cut-out triangles that fade into small dots.'],
      ['27-oak-cross-slot','Oak Cross Slot','Light oak cut through with short diagonal slots that form crosses.']]],
    ['Stone Look',[
      ['16-storm-grey-marble','Storm Grey Marble','A grey marble look with fine white veins and a soft sheen.'],
      ['17-sandstone-with-gold-handle','Sandstone with Gold Handle','A warm speckled stone look topped by a slim champagne-gold handle.'],
      ['26-latte-marble-gloss','Latte Marble Gloss','A glossy warm grey-beige marble look with cloud-like veining.'],
      ['38-concrete-band-black-lines','Concrete Band, Black Lines','A speckled cream panel with a concrete-look band crossed by three fine black lines.']]],
    ['Solid, Block & Handle',[
      ['14-dove-grey-matt','Dove Grey Matt','A plain dove-grey matt panel with a slim dark handle along the top.'],
      ['35-latte-matt','Latte Matt','A completely plain, warm latte-beige matt panel.'],
      ['25-oak-and-sage-block','Oak and Sage Block','Light oak and sage-green blocks divided by thin black lines.'],
      ['33-sand-v-notch','Sand V-Notch','A plain sand-beige panel with a V-shaped notch on one edge.'],
      ['34-rose-l-groove','Rose L-Groove','A plain rose-pink panel with a recessed ivory L-shaped channel.']]],
    ['Pattern',[
      ['29-moroccan-trellis','Moroccan Trellis','A fine beige lantern trellis over pale blue-grey.'],
      ['30-mint-gold-lattice','Mint Gold Lattice','A mint-green framed front with a gold dotted diamond lattice.'],
      ['31-cobalt-cube','Cobalt Cube','A cobalt-blue framed front with a bright yellow cube line pattern.'],
      ['36-pearl-diamond-texture','Pearl Diamond Texture','A very pale pearl grey with a faint diamond line texture.']]],
    ['Fabric & Print',[
      ['01-herringbone-slant','Herringbone Slant','A cream frame with a slanted window of herringbone weave above a flat panel edged in black.'],
      ['03-cocoa-arc-linen','Cocoa Arc Linen','A glossy cocoa frame around an ivory linen texture, with one wide rounded corner.'],
      ['04-marigold-booti','Marigold Booti','An ivory marble-look frame around natural linen printed with small dusty-rose flowers.'],
      ['06-oat-tweed','Oat Tweed','A soft blush-beige frame around a speckled oatmeal weave.'],
      ['10-little-safari','Little Safari','A slate-blue frame with a slanted lower edge around a cream animal print for children’s rooms.'],
      ['11-blush-crane-blossom','Blush Crane Blossom','A blush-pink frame with a zigzag inner edge around a crane and white blossom print.'],
      ['15-ochre-diamond-weave','Ochre Diamond Weave','An ochre frame with two rounded corners around a grey and cream diamond weave.']]],
    ['Cane & Glass',[
      ['05-sage-oval-cane','Sage Oval Cane','A sage-green frame with a large oval window of woven cane.'],
      ['07-ivory-frame-fluted-glass','Ivory Frame Fluted Glass','Fine vertical ribbed glass in a slim ivory frame.'],
      ['08-champagne-profile-smoked-glass','Champagne Profile Smoked Glass','Bronze-tinted glass in a slim champagne tone profile with a vertical handle edge.'],
      ['09-pearl-profile-smoked-glass','Pearl Profile Smoked Glass','Brown-grey tinted glass in a slim pearl-white profile with a vertical handle edge.']]]
  ];
  var ICON={check:'M12 3 5 6v5c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3ZM9 12l2 2 4-4',layers:'M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5',leaf:'M5 19c0-8 5-14 15-14 0 9-5 15-13 14M5 19c3-5 6-8 10-10',home:'M4 11 12 4l8 7M6 10v9h12v-9M10 19v-5h4v5',palette:'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 0 0 3-3c0-5-4-11-8-11ZM8 11h.01M12 8h.01M16 11h.01'};
  var LT=[['Extra Warm White','2700K'],['Warm White','3000K'],['Neutral White','4000K'],['Cool Daylight','6500K']];
  var KC=['#f2a03a','#f7c066','#ebe4d6','#a9c8fa']; /* knob colour follows the light it selects */

  var F=[];
  GROUPS.forEach(function(g){g[1].forEach(function(f){F.push({s:f[0],n:f[1],d:f[2],g:g[0],full:f[3],pts:f[4]})})});
  var N=F.length,CORE=GROUPS[0][1].length,DIR='assets/finishes/';
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
  function url(i,kind){return (F[i].full&&(kind==='on'||kind==='off')?F[i].full:DIR+F[i].s)+'-'+kind+'.webp'}

  var niche=$('#niche'),win=$('#flWin'),info=$('#fanInfo'),rail=$('#finRail');
  var ltSw=$('#ltSw'),kl=$('#kl'),klTrack=$('.kl-track',kl);
  var lit=true,temp=1,cur=0,layers={},near=false;

  /* an "off" photo only replaces the lit one once it has actually arrived */
  function watchOff(layer){
    var im=$('.oak-off',layer);
    function ok(){if(im.naturalWidth)layer.classList.add('ready')}
    im.addEventListener('load',ok);if(im.complete)ok();
  }

  /* ---- the big niche ---- */
  function layer(i){
    if(layers[i])return layers[i];
    var d=document.createElement('div');d.className='fl oak';d.setAttribute('data-i',i);
    d.innerHTML='<img class="oak-on" alt="'+esc(F[i].n)+' finish, lit"><img class="oak-off" alt="'+esc(F[i].n)+' finish, unlit"><img class="oak-wb" alt="">';
    watchOff(d);
    d.firstChild.src=url(i,'on');$('.oak-off',d).src=d.lastChild.src=url(i,'off');
    win.appendChild(d);layers[i]=d;return d;
  }
  var first=$('.fl',win);if(first){layers[0]=first;watchOff(first)}
  function warm(){if(near){layer((cur+1)%N);layer((cur+N-1)%N)}}

  function paintInfo(){
    var f=F[cur];
    info.classList.remove('swap');void info.offsetWidth;info.classList.add('swap');
    info.classList.toggle('core',!!f.pts);
    info.innerHTML='<p class="fin-grp"><b>'+esc(f.pts?'Surface finish':f.g)+'</b><span>'+(cur+1)+' / '+N+'</span></p><h3>'+esc(f.n)+'</h3>'+
      (f.pts?'<ul>'+f.pts.map(function(p){return '<li><i><svg viewBox="0 0 24 24"><path d="'+ICON[p[0]]+'"/></svg></i><span>'+esc(p[1])+'</span></li>'}).join('')+'</ul>'
        :'<p class="fin-desc">'+esc(f.d)+'</p>');
  }
  var thumbs=[];
  function paintRail(smooth){
    thumbs.forEach(function(b,i){var on=i===cur;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.tabIndex=on?0:-1});
    var b=thumbs[cur],to=b.offsetLeft-(rail.clientWidth-b.offsetWidth)/2;
    if(rail.scrollTo)rail.scrollTo({left:to,behavior:smooth?'smooth':'auto'});else rail.scrollLeft=to;
  }
  function slideIn(i,dir){
    var inc=layer(i);
    if(inc.classList.contains('act'))return;
    inc.style.transition='none';inc.classList.remove('prev','next');inc.classList.add(dir<0?'prev':'next');void inc.offsetWidth;inc.style.transition='';
    Object.keys(layers).forEach(function(k){var l=layers[k];if(l!==inc&&l.classList.contains('act')){l.classList.remove('act');l.classList.add(dir<0?'next':'prev')}});
    inc.classList.remove('prev','next');inc.classList.add('act');
  }
  function go(i,dir){
    i=(i+N)%N;if(i===cur)return;
    dir=dir||(i>cur?1:-1);cur=i;
    paintInfo();paintRail(true);
    var l=layer(i),im=$(lit?'.oak-on':'.oak-off',l),done=false;
    function run(){if(done)return;done=true;if(cur===i){slideIn(i,dir);warm()}}
    if(im.decode)im.decode().then(run,run);
    setTimeout(run,im.complete?60:900);
  }

  rail.innerHTML=F.map(function(f,i){return '<button type="button" data-i="'+i+'" aria-label="'+esc(f.n)+'" title="'+esc(f.n)+'"><img src="'+url(i,'th')+'" alt="" loading="lazy"></button>'}).join('');
  thumbs=$$('button',rail);
  thumbs[CORE].classList.add('sep');
  thumbs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});
  rail.addEventListener('keydown',function(e){
    var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
    if(d){e.preventDefault();go(cur+d,d);thumbs[cur].focus({preventScroll:true})}
  });
  $('#finPrev').addEventListener('click',function(){go(cur-1,-1)});
  $('#finNext').addEventListener('click',function(){go(cur+1,1)});
  var tx=null,ty=0;
  niche.addEventListener('click',function(){go(cur+1,1)});
  niche.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
  niche.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;tx=null;if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.2){e.preventDefault();var d=dx<0?1:-1;go(cur+d,d)}});
  paintInfo();paintRail(false);
  window.addEventListener('resize',function(){paintRail(false)});
  window.addEventListener('load',function(){paintRail(false)});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){near=true;warm();io.disconnect()}},{rootMargin:'500px 0px'});
    io.observe(sec);
  }else{near=true;warm()}

  /* ---- showroom: every sample in its own niche ---- */
  var sr=$('#showroom'),grid=$('#srGrid'),chips=$('#srChips'),srLt=$('#srLt'),srTemps=$$('#srTemp button'),cells=[],niches=[niche],built=false;

  function build(){
    if(built)return;built=true;
    grid.innerHTML=F.map(function(f,i){
      var head=i===0?'<h3 class="shr-h">Surface finishes</h3>':i===CORE?'<h3 class="shr-h">Textures</h3>':'';
      return head+'<button type="button" class="shr-c'+(f.pts?' shr-core':'')+'" data-i="'+i+'" data-g="'+esc(f.g)+'"'+(f.pts?'':' aria-label="View '+esc(f.n)+' up close"')+'>'+
        '<span class="niche shr-n"><img class="niche-img" src="assets/home5/fin-panel-on.webp" alt=""><img class="niche-img niche-off" src="assets/home5/fin-panel-off.webp" alt="">'+
        '<img class="niche-wb" src="assets/home5/fin-panel-off.webp" alt="">'+
        '<span class="fl-win"><span class="fl oak act"><img class="oak-on" src="'+url(i,'on-sm')+'" alt="'+esc(f.n)+' finish" loading="lazy"><img class="oak-off" data-src="'+url(i,'off-sm')+'" alt=""><img class="oak-wb" data-src="'+url(i,'off-sm')+'" alt="" loading="lazy"></span></span>'+
        '<i class="niche-tint" aria-hidden="true"></i><i class="niche-beam" aria-hidden="true"></i></span>'+
        '<span class="shr-name">'+esc(f.n)+'</span>'+
        (f.pts?'<span class="shr-pts">'+f.pts.map(function(p){return '<span>'+esc(p[1])+'</span>'}).join('')+'</span>':'<span class="shr-g">'+esc(f.g)+'</span>')+'</button>';
    }).join('');
    cells=$$('.shr-c',grid);
    cells.forEach(function(c,i){watchOff($('.fl',c));c.addEventListener('click',function(){pick(i)})});
    niches=[niche].concat($$('.shr-n',grid));
    chips.innerHTML=[['All',N]].concat(GROUPS.map(function(g){return [g[0],g[1].length]})).map(function(c,i){return '<button type="button" aria-pressed="'+(i===0)+'" data-g="'+esc(c[0])+'">'+esc(c[0])+'<small>'+c[1]+'</small></button>'}).join('');
    $$('button',chips).forEach(function(b){b.addEventListener('click',function(){
      var g=b.getAttribute('data-g');
      $$('button',chips).forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      cells.forEach(function(c){c.hidden=g!=='All'&&c.getAttribute('data-g')!==g});
      $$('.shr-h',grid).forEach(function(h){h.hidden=g!=='All'});
      var bar=$('.shr-bar',sr);if(sr.scrollTop>bar.offsetTop)sr.scrollTop=bar.offsetTop;
    })});
    paintLight();
  }

  /* ---- one set of lights for both views ---- */
  function paintLight(){
    if(!lit||temp>1)$$('img[data-src]',grid).forEach(function(im){im.src=im.getAttribute('data-src');im.removeAttribute('data-src')});
    niches.forEach(function(n){n.classList.toggle('off',!lit);n.setAttribute('data-temp',temp)});
    [ltSw,srLt].forEach(function(b){b.setAttribute('aria-checked',lit);$('.lt-t',b).textContent=lit?'Lights on':'Lights off'});
    $('#finLight').classList.toggle('off',!lit);kl.setAttribute('aria-disabled',!lit);
    kl.style.setProperty('--p',temp/3);kl.style.setProperty('--kc',KC[temp]);
    $$('.kl-stop',kl).forEach(function(s,i){s.classList.toggle('on',i===temp)});
    $('#klName').textContent=LT[temp][0];$('#klK').textContent=LT[temp][1];
    kl.setAttribute('aria-valuenow',temp+1);kl.setAttribute('aria-valuetext',LT[temp][0]+', '+LT[temp][1]);
    srTemps.forEach(function(b,i){b.setAttribute('aria-pressed',i===temp);b.disabled=!lit});
  }
  function setTemp(i){temp=Math.max(0,Math.min(3,i));paintLight()}
  [ltSw,srLt].forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();lit=!lit;paintLight()})});
  srTemps.forEach(function(b,i){b.addEventListener('click',function(){setTemp(i)})});
  /* the knob follows the pointer smoothly while dragging; the light jumps to the nearest stop and the knob settles on it at release */
  var drag=false,PAD=16;
  function tempAt(e){
    var r=klTrack.getBoundingClientRect(),wide=r.width>r.height,len=(wide?r.width:r.height)-PAD*2,pos=(wide?e.clientX-r.left:e.clientY-r.top)-PAD;
    var f=Math.max(0,Math.min(1,len>0?pos/len:0));
    var t=Math.round(f*3);if(t!==temp)setTemp(t);
    if(drag)kl.style.setProperty('--p',f);
  }
  function endDrag(){if(!drag)return;drag=false;kl.classList.remove('drag');kl.style.setProperty('--p',temp/3)}
  kl.addEventListener('pointerdown',function(e){if(!lit)return;if(e.button>0)return;e.preventDefault();kl.focus({preventScroll:true});drag=true;kl.classList.add('drag');if(kl.setPointerCapture)kl.setPointerCapture(e.pointerId);tempAt(e)});
  kl.addEventListener('pointermove',function(e){if(drag)tempAt(e)});
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){kl.addEventListener(n,endDrag)});
  kl.addEventListener('keydown',function(e){
    if(!lit)return;
    var wide=klTrack.offsetWidth>klTrack.offsetHeight,k=e.key,to=null;
    if(k===(wide?'ArrowRight':'ArrowDown')||k===(wide?'ArrowUp':'ArrowRight'))to=temp+1;
    else if(k===(wide?'ArrowLeft':'ArrowUp')||k===(wide?'ArrowDown':'ArrowLeft'))to=temp-1;
    else if(k==='Home')to=0;else if(k==='End')to=3;
    if(to!==null){e.preventDefault();setTemp(to)}
  });
  paintLight();

  /* ---- opening and closing: #textures, so the back button closes it and the link can be shared ---- */
  var HASH='#textures';
  function show(){
    if(sr.open)return;
    build();
    if(sr.showModal)sr.showModal();else sr.setAttribute('open','');
    document.documentElement.classList.add('shr-lock');
    sr.scrollTop=0;
  }
  function hide(){
    document.documentElement.classList.remove('shr-lock');
    if(!sr.open)return;
    if(sr.close)sr.close();else sr.removeAttribute('open');
  }
  function leave(){
    hide();
    if(location.hash!==HASH)return;
    if(history.state&&history.state.sr)history.back();
    else history.replaceState(null,'',location.pathname+location.search);
  }
  function pick(i){
    leave();go(i);
    setTimeout(function(){sec.scrollIntoView({block:'center',behavior:'auto'})},90);
  }
  $('#finMore').addEventListener('click',function(e){
    e.preventDefault();
    if(location.hash!==HASH)history.pushState({sr:1},'',HASH);
    show();
  });
  $('#srClose').addEventListener('click',leave);
  sr.addEventListener('cancel',function(e){e.preventDefault();leave()});
  sr.addEventListener('close',function(){if(!sr.open&&document.documentElement.classList.contains('shr-lock'))leave()});
  function sync(){if(location.hash===HASH)show();else hide()}
  window.addEventListener('popstate',sync);
  window.addEventListener('hashchange',sync);
  sync();
})();
