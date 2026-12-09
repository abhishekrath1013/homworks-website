/* ZAK Doors & Windows Expo pop-up (same card as the Prominance UPVC site).
   Injects itself on every page and shows on EVERY load, about 2.8s after the page opens.
   To take both down early: set ENABLED=false. To change the end of the show: set UNTIL ('YYYY-MM-DD'). */
(function(){
  var ENABLED=true, UNTIL='2026-12-12';   /* last day of the show (IST): the pop-up and the strip under the hero switch themselves off after it */
  var EVENT='ZAK Doors & Windows Expo', HALL='Hall No: 2', STALL='Stall DB1 & DB2';
  var CTA_LABEL='Book a meeting', CTA_HREF='/index.html#contact';
  var over=!ENABLED||(UNTIL&&Date.now()>new Date(UNTIL+'T23:59:59+05:30').getTime());
  if(over){var st=document.querySelector('.expo-strip');if(st)st.parentNode.removeChild(st);return}

  var s=document.currentScript,base=s&&s.src?s.src.replace(/[^\/]*(\?.*)?$/,''):'assets/';
  var css=document.createElement('link');css.rel='stylesheet';css.href=base+'expo.css?v=1';document.head.appendChild(css);

  var ALT='House of Prominance at the ZAK Doors & Windows Expo, Hall No 2, Stall DB1 and DB2. Think 10x growth: uPVC and aluminium windows, home interiors, sofas and ceiling systems.';
  var X='<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="m2 2 8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  var wrap=document.createElement('div');
  wrap.innerHTML=
    '<aside class="expo" aria-label="'+EVENT+': meet Prominance at '+HALL+', '+STALL+'" hidden>'+
      '<button type="button" class="expo__x" aria-label="Close this notice" data-expo-close>'+X+'</button>'+
      '<div class="expo__card">'+
        '<button type="button" class="expo__poster" aria-label="View the poster larger" data-expo-open>'+
          '<img class="expo__img" src="'+base+'expo/house-of-prominance-520.webp" srcset="'+base+'expo/house-of-prominance-520.webp 520w, '+base+'expo/house-of-prominance-1080.webp 1080w" sizes="(min-width: 640px) 364px, 252px" width="520" height="520" loading="lazy" decoding="async" alt="'+ALT+'">'+
        '</button>'+
        '<div class="expo__foot">'+
          '<p class="expo__meta"><span class="expo__kicker"><i aria-hidden="true"></i>Meet us at the expo</span><b>'+HALL+' · '+STALL+'</b></p>'+
          '<a class="expo__cta" href="'+CTA_HREF+'">'+CTA_LABEL+'<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7h10m0 0L8 3m4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>'+
        '</div>'+
      '</div>'+
    '</aside>'+
    '<dialog class="expo-big" aria-label="'+EVENT+' poster">'+
      '<button type="button" class="expo-big__x" aria-label="Close" data-expo-big-close>'+X+'</button>'+
      '<img class="expo-big__img" src="'+base+'expo/house-of-prominance-1080.webp" width="1080" height="1080" alt="">'+
    '</dialog>';
  var root=wrap.firstChild,big=wrap.lastChild;

  function init(){
    document.body.appendChild(root);document.body.appendChild(big);
    function show(){root.hidden=false;requestAnimationFrame(function(){requestAnimationFrame(function(){root.setAttribute('data-open','')})})}
    function hide(){root.removeAttribute('data-open');setTimeout(function(){root.hidden=true},500)}
    setTimeout(show,2800);

    root.querySelector('[data-expo-close]').addEventListener('click',hide);
    root.addEventListener('keydown',function(e){if(e.key==='Escape')hide()});

    /* the poster has small print: a tap opens it large */
    root.querySelector('[data-expo-open]').addEventListener('click',function(){
      if(big.showModal)big.showModal();else big.setAttribute('open','');
      document.documentElement.style.overflow='hidden';
    });
    function closeBig(){if(big.close)big.close();else big.removeAttribute('open');document.documentElement.style.overflow=''}
    big.querySelector('[data-expo-big-close]').addEventListener('click',closeBig);
    big.addEventListener('click',function(e){if(e.target===big)closeBig()});
    big.addEventListener('close',function(){document.documentElement.style.overflow=''});
  }
  if(document.body)init();else document.addEventListener('DOMContentLoaded',init);
})();
