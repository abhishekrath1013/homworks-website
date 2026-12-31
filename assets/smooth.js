/* Smooth, eased wheel scrolling for the whole site (Lenis). Touch screens keep their own native momentum scrolling. */
(function () {
  if (typeof Lenis === 'undefined') return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var root = document.documentElement;

  var st = document.createElement('style');
  st.textContent = 'html.lenis,html.lenis body{height:auto}.lenis.lenis-smooth{scroll-behavior:auto!important}.lenis.lenis-smooth [data-lenis-prevent]{overscroll-behavior:contain}.lenis.lenis-smooth iframe{pointer-events:none}';
  document.head.appendChild(st);

  /* let panels that scroll on their own (menus, dialogs, pop-ups, side rails) take the wheel */
  function ownScroller(n) {
    for (var e = n; e && e !== document.body && e !== root; e = e.parentElement) {
      if (e.nodeType !== 1) continue;
      if (e.hasAttribute('data-lenis-prevent')) return true;
      var oy = getComputedStyle(e).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && e.scrollHeight > e.clientHeight + 1) return true;
    }
    return false;
  }

  var lenis = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.95,
    smoothWheel: true,
    anchors: true, /* lands below the fixed header: the page's scroll-padding-top already holds its height */
    prevent: ownScroller
  });
  window.__lenis = lenis;

  function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);

  /* when a form or gallery pop-up locks the page, stop moving the page behind it */
  function sync() {
    var locked = document.body.style.overflow === 'hidden' || root.classList.contains('shr-lock');
    if (locked) lenis.stop(); else lenis.start();
  }
  var mo = new MutationObserver(sync);
  mo.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });
  mo.observe(root, { attributes: true, attributeFilter: ['class', 'style'] });
  window.addEventListener('resize', function () { lenis.resize(); });
})();
