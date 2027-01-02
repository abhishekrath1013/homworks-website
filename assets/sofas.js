/* Homworks Sofas: photo carousel (autoplay, dots, swipe, keyboard) */
(function(){
  var root=document.getElementById('sofas');if(!root)return;
  var slides=[].slice.call(root.querySelectorAll('.sf-slide')),
      dots=[].slice.call(root.querySelectorAll('.sf-dot')),
      stage=root.querySelector('.sf-slides'),
      N=slides.length,cur=0,DELAY=3000,
      reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches,
      inView=false,hover=false,timer=null;
  function go(i){
    i=(i+N)%N;
    slides.forEach(function(s,k){s.classList.toggle('on',k===i);s.setAttribute('aria-hidden',k===i?'false':'true')});
    dots.forEach(function(t,k){t.setAttribute('aria-current',k===i?'true':'false')});
    root.setAttribute('data-tone',slides[i].getAttribute('data-tone')||'w');
    cur=i;schedule();
  }
  function schedule(){
    clearTimeout(timer);
    if(reduce||!inView||hover||document.hidden)return;
    timer=setTimeout(function(){go(cur+1)},DELAY);
  }
  dots.forEach(function(t,k){t.addEventListener('click',function(){go(k)})});
  /* pause while the pointer is on the card, the section is off screen or the tab is hidden */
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
    if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.4)go(cur+(dx<0?1:-1));
  });
  stage.addEventListener('pointercancel',function(){x0=null});
  root.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){go(cur+1)}else if(e.key==='ArrowLeft'){go(cur-1)}
  });
  go(0);
})();
