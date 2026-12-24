/* Shared by the homepage and the About page: the 16-question Interior Guide. */
(function(){
  'use strict';
  var $=function(s,r){return (r||document).querySelector(s)};
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}

  if(!$('#gGrid'))return;
  /* interior guide: 16 questions in two columns, hover / tap for the detail card */
  var A='assets/';
  var GD=[
    ['50% 50%','The board behind the surface','The colour and finish are what you see. The core board underneath is what gives your furniture its strength.','Wardrobes are filled with clothes, kitchen cabinets carry heavy vessels every day.','Using the wrong board for the application can sag, weaken screw grip or deform over time, causing hinges to loosen and the shutter to detach from the cabinet, potentially coming off when pulled or handled.','BIS-certified BWP and HDHMR E0 core materials with zero-formaldehyde specification, selected according to the application. Boards are post-laminated on both sides for better balance and stability, with high screw-holding strength.','Which core board are you using here, and why is it right for this application?',A+'home5/guide/q01.webp','Core board',''],
    ['50% 50%','Moisture, and the 72-hour boiling water resistance test','Kitchens and bathrooms face steam, spills and dampness.','The cabinet under your sink deals with leaks, wet vessel pile-ups, and monsoon-related issues for years. For the sink unit, we use WPC board.','Ordinary board swells, edges open, and screws loosen.','BWP boards undergo a 72-hour boiling-water resistance test. An 18 mm service gap keeps cabinetry off damp walls, and ensures longevity of the product. We also retain long-duration immersion samples, so that you can see how materials behave over time.','Is the board actually water-tested? And how is the cabinet protected from wall dampness?',A+'home5/guide/q02.webp','Water resistance',''],
    ['50% 50%','Healthy indoor air','Some boards and adhesives can release small amounts of chemicals into indoor air.','A closed wardrobe is in a bedroom where your family spends eight hours every night.','Poorly specified materials in an enclosed space can add unwanted odour. More importantly, it could emit chemicals that might make the air toxic.','We specify E0 emission core materials for relevant applications – ensuring zero formaldehyde, and more safety for your family.','What formaldehyde-emission standard does this board meet?',A+'home5/guide/q03.webp','Everyday living',''],
    ['50% 50%','Certified and independently tested','A certificate is an outside expert confirming a standard – not the seller’s word.','You hear claims of “premium” and “certified”.','A logo alone proves nothing until you know what it covers. You could be paying a substantial amount for a standard you never really got.','We use certified materials to applicable standards, keep the relevant test reports and certificates, and use independent validation where applicable. You’re welcome to see the materials, the tests and the factory.','What exactly is certified? Which material, which standard, and what was tested?',A+'home5/guide/q04r.webp','Material checks',''],
    ['82% 50%','Sealed edges','The edge is the strip around every shutter. Protective edge banding enhances durability and seals exposed edges.','Designed to withstand everyday moisture exposure from wet hands, water splashes and vessel washing near the sink, offering added protection against moisture ingress.','Hand-pasted or EVA edges peel fast, show white lines, and let water into the board.','German REHAU edge bands, manufactured using IMA machines with PUR hot-melt glue, ensure unmatched water resistance and superior bonding strength. Peel strength is checked to ensure it surpasses 7 Newtons. ‘Peel Off’ tests are conducted every two hours on edge-banding lines.','Is the edge machine-banded with PUR, or manually pasted?',A+'home5/guide/q05.webp','Edge detail',''],
    ['50% 50%','The glue you never see','Different parts of your furniture need different bonding systems.','Heat and steam from the kitchen, water splashing on it while cleaning, and years of everyday use affect the quality of furniture.','Poor bonding can lead to laminate lifting, bubbling, or edges coming loose.','Henkel D3 adhesive for laminate pressing, and PUR hot-melt glue, for machine edge-banding and specified lamination – ideal for high-temperature environments like kitchens, withstanding up to 80° C.','What adhesive do you use for pressing, and what for edge-banding?',A+'home5/guide/q06.webp','Edge-banding detail',''],
    ['60% 50%','Hardware and joints','Hinges, runners and joints are the parts you use the most.','Children open the same drawer dozens of times a day, wardrobe doors are open and shut very often, and kitchen shutters get pulled multiple times while cooking.','Cheap hardware sags. Screw-only joints strip if a unit is reopened, and cannot be refixed.','Minifix connectors with dowels create accurate, repeatable joints and let units be dismantled and reassembled more safely than screws alone. Hinges and drawer systems are cycle-tested to defined usage and load specs, and to measure their strength and durability.','Is the hardware cycle-tested? If yes, how many cycles? Are units built with proper connectors, or only screws?',A+'home5/guide/q07.webp','Joints and fittings',''],
    ['50% 50%','Strength and load','Shelves must be strong enough to carry real weight, day after day, without bending or cracking.','The shelf holds steel vessels, pressure cooker, and other heavy objects – all through the year.','Under-built shelves bow, brackets loosen and can drop.','Specified components are load-tested up to 50 kg, along with compression, vertical-force and leg-strength tests where applicable.','How much load can your shelves take? Are they tested properly?',A+'home5/guide/q08.webp','Assembly check',''],
    ['50% 50%','Finish','The finish decides how new your interior keeps looking for years.','Heat, humidity, constant wiping, wet hands and accidental knocks test every surface in your home. Finishes behave differently: only some are scratch resistant, while membrane and PU need regular, careful maintenance.','A finish that does not suit how you live can scratch, fade or wear sooner, and may need more upkeep than you expected.','A choice of laminate, acrylic, membrane, PU and veneer finishes, with clear guidance on what each looks like, how well it resists scratches and how much care it needs. We use high-quality membrane films, multi-coat robotically applied PU paints, and high-thickness laminate and acrylic sheets – and we help you match the finish to each space.','What grade of film is used for membrane, and what paint quality is used for PU? How many coats are applied, and is the process robotic or manual? What are the thickness and quality of laminate and acrylic sheets?',A+'home5/guide/q09.webp','Surface finish','These factors will determine the look and lifespan of your finish, and how much maintenance it needs.'],
    ['50% 50%','Factory-made precision','Machine-made parts fit far more accurately than pieces cut at your site.','You have rows of doors that are well-levelled and close perfectly. You open a wardrobe door fifty times a week, and yet it should line up and close the same way, every single time.','A few millimetres of error creates uneven gaps. On-site work could end up untidy. It can never match the clean precision of a factory finish achieved with advanced tools.','Our own 6,00,000 sq ft facility runs CNC machinery, German & Italian systems, iMos design-to-production software and QR-tracked components. We supervise the process ourselves, from start to finish, and nothing is outsourced. Your approved design becomes production data, so that every cut and drill repeats accurately.','Do you manufacture this in your own factory, or do you outsource it?',A+'home5/guide/q10.webp','In our factory',''],
    ['50% 50%','Double-carcass boxes','Each cabinet is built as its own complete box.','Over time, a slow leak could damage just one cabinet unit.','A single-carcass, shared-wall system means you have to change the entire unit instead of just the one damaged cabinet unit, resulting in more effort and extra cost.','A Double Carcass System, in which each cabinet is an independent unit. One unit can be replaced without disturbing the rest. Properly finished back panels also protect the part of the cabinet that is hidden from your view.','Are these independent cabinet boxes? And how is the back of the unit finished and protected?',A+'home5/guide/q11.webp','Precision machining',''],
    ['50% 50%','Range of finishes','The more options you have, the less you have to compromise.','You prefer a certain kind of finish, but you can’t find it in the showroom. Or, you may be concerned about maintaining it. So you pick something else, and let go of the look you actually wanted.','Having to choose from a limited range of finishes might leave you with a feeling of having compromised.','A wide range of finishes — laminate, acrylic, membrane, PU and other specified surfaces — that are sure to meet your expectations and match your tastes.','Do you offer multiple options for finishes, that match the look I want for my home?',A+'home5/guide/q12.webp','Installation',''],
    ['50% 50%','Customized for your family','Same-size rooms suit different families very differently.','One home keeps big cookers and steel vessels in the kitchen. Another has a coffee corner and built-ins. One family fills a wardrobe with sarees and shawls. Another needs space for suits and shoes.','Standard layouts waste corners, leave shelves at the wrong heights, and clutter the entire space.','Designed around your vessels, appliances, storage habits, working heights, movement, and the people who use the space — planned module by module, not forced into a standard layout.','Will this be designed around how our family actually lives?',A+'home5/guide/q13.webp','Material samples',''],
    ['50% 50%','Module-wise pricing','You should know exactly what you are paying for.','You get a lump-sum quote, sign off on it, and get to see the real breakdown only after the work starts.','You don’t know the cost of each material or fitting. So, when something is added midway, you will find it difficult to check if the price is fair.','Module-wise pricing – because each space requires specific materials, hardware, and accessories, and costs differ from module to module. With Homworks, you get complete transparency on what you are paying for.','Can I see what is included in each module, and not just the total price?',A+'home5/guide/q14.webp','Module by module',''],
    ['50% 50%','The 234-point check','Every detail is carefully verified through a comprehensive quality check to ensure precision, consistency and the highest standards before your home is ready.','A drawer that rubs, a shutter that sticks, a loose handle…','If the manufacturer doesn’t check it, you will end up identifying it – but, by then, it would already be in your home.','234-point quality-control system — across material inward, material issue, manufacturing, pre-assembly, packing, installation and final handover.','Do you have a documented quality checklist, and can you show me what gets checked?',A+'home5/guide/q15.webp','Handover',''],
    ['50% 50%','Delivered right, supported after','How it is packed, installed and supported is the finish you live with.','Boxes arrive on site, and a hinge needs a small tweak a year later.','Packing gets mixed up, fitting goes crooked, and no one answers when you call afterwards.','Room-wise QR-coded packing, checked at factory and again at site. Installed according to approved drawings, installation QC, handover, written warranty and after-sales support.','How do you track my materials, and who do I call after handover if something needs attention?',A+'home5/guide/q16.webp','Finish swatches','']
  ];
  var gGrid=$('#gGrid'),gPop=$('#gPop'),gWrap=$('#gWrap'),gBack=$('#gBack'),gCur=-1,gTimer=0,gCells=[];
  function mobileG(){return window.innerWidth<=980||(window.matchMedia&&matchMedia('(pointer:coarse)').matches&&window.innerWidth<=1100)}
  function gNo(i){return ('0'+(i+1)).slice(-2)}
  /* the list starts closed; rows under the fade do not react until "See all features" opens it */
  var gClip=$('#gClip'),gMore=$('#gMore');
  function faded(b){return !gClip.classList.contains('open')&&b.getBoundingClientRect().top-gClip.getBoundingClientRect().top>gClip.offsetHeight*.72}
  function fitG(){gClip.style.maxHeight=gClip.classList.contains('open')?gGrid.offsetHeight+'px':''}
  gMore.addEventListener('click',function(){
    var open=gClip.classList.toggle('open');gMore.setAttribute('aria-expanded',open);
    $('span',gMore).textContent=open?'Show less':'See all features';
    hideG();fitG();
    if(!open)$('#guide').scrollIntoView({block:'start'});
  });
  window.addEventListener('resize',fitG);
  GD.forEach(function(g,i){
    var b=document.createElement('button');
    b.type='button';b.className='g2c';b.setAttribute('aria-haspopup','dialog');
    b.innerHTML='<span class="g2c-ph"><img src="'+g[7]+'" alt="" loading="lazy" style="object-position:'+g[0]+'"></span><span class="g2c-tx"><b>'+esc(g[1])+'</b><span>'+esc(g[2])+'</span></span><i class="g2c-no">'+gNo(i)+'</i>';
    gGrid.appendChild(b);gCells.push(b);
    b.addEventListener('mouseenter',function(){if(!mobileG()&&!faded(b)){clearTimeout(gTimer);gTimer=setTimeout(function(){showG(i)},90)}});
    b.addEventListener('focus',function(){
      if(faded(b))gMore.click();                    /* keyboard users reaching a hidden row open the list */
      if(!mobileG())showG(i);
    });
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
  window.addEventListener('resize',hideG);
})();
