/* Homworks Sofas: photo carousel (autoplay, thumbnails, swipe, keyboard) */
(function(){
  var root=document.getElementById('sofas');if(!root)return;
  var slides=[].slice.call(root.querySelectorAll('.sf-slide')),
      thumbs=[].slice.call(root.querySelectorAll('.sf-thumb')),
      num=root.querySelector('.sf-count b'),nm=root.querySelector('.sf-count span'),
      prog=root.querySelector('.sf-prog i'),stage=root.querySelector('.sf-slides'),
      N=slides.length,cur=0,DELAY=6500,
      reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches,
      inView=false,hover=false,timer=null;
  root.style.setProperty('--sf-t',(DELAY/1000)+'s');

  function pad(n){return (n<10?'0':'')+n}
  function restartBar(){
    root.classList.remove('run');void prog.offsetWidth;
    if(!reduce&&inView&&!hover&&!document.hidden)root.classList.add('run');
  }
  function go(i,user){
    i=(i+N)%N;
    slides.forEach(function(s,k){s.classList.toggle('on',k===i);s.setAttribute('aria-hidden',k===i?'false':'true')});
    thumbs.forEach(function(t,k){t.setAttribute('aria-current',k===i?'true':'false')});
    num.textContent=pad(i+1);nm.textContent=slides[i].getAttribute('data-name');
    cur=i;schedule();
  }
  function schedule(){
    clearTimeout(timer);restartBar();
    if(reduce||!inView||hover||document.hidden)return;
    timer=setTimeout(function(){go(cur+1)},DELAY);
  }
  thumbs.forEach(function(t,k){t.addEventListener('click',function(){go(k,true)})});

  /* pause while the pointer is on the photo, the section is off screen or the tab is hidden */
  root.addEventListener('mouseenter',function(){hover=true;schedule()});
  root.addEventListener('mouseleave',function(){hover=false;schedule()});
  document.addEventListener('visibilitychange',schedule);
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){
      var v=es[0].isIntersecting;if(v!==inView){inView=v;schedule()}
    },{threshold:.35}).observe(root);
  }else{inView=true;schedule()}

  /* swipe and keys */
  var x0=null,y0=0;
  stage.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY});
  stage.addEventListener('pointerup',function(e){
    if(x0===null)return;var dx=e.clientX-x0,dy=e.clientY-y0;x0=null;
    if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.4)go(cur+(dx<0?1:-1),true);
  });
  stage.addEventListener('pointercancel',function(){x0=null});
  root.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){go(cur+1,true)}else if(e.key==='ArrowLeft'){go(cur-1,true)}
  });
  go(0);
})();
