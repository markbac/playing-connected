/* Small page helpers: a colour key under every diagram, and previous/next buttons at the foot of each tab. */
(function(){
  [].slice.call(document.querySelectorAll('.demo-fig')).forEach(function(fig){
    var svg=fig.querySelector('svg');if(!svg)return;
    var hasThem=!!svg.querySelector('.pl.opp'),hasBall=!!svg.querySelector('.pl.ball,.ballg');
    var ul=document.createElement('ul');ul.className='key';ul.setAttribute('aria-label','Key');
    var items=[['k-us','Us']];if(hasThem)items.push(['k-them','Them']);if(hasBall)items.push(['k-ball','Ball']);
    items.forEach(function(it){var li=document.createElement('li');li.innerHTML='<i class="'+it[0]+'" aria-hidden="true"></i>'+it[1];ul.appendChild(li);});
    svg.insertAdjacentElement('afterend',ul);
  });
  /* On phones the pitch sits below its buttons. After a button is pressed, scroll so the whole pitch shows under the tab bar. */
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(node,pad,peek){
    if(window.innerWidth>760||!node)return;
    var bar=document.querySelector('.tabs'),top=bar?bar.getBoundingClientRect().bottom:0,r=node.getBoundingClientRect();
    if(peek){if(r.top>window.innerHeight-peek)window.scrollBy({top:r.top-(window.innerHeight-peek),behavior:still?'auto':'smooth'});return;}
    if(r.top>=top-2&&r.bottom<=window.innerHeight+2)return;
    var y=r.height>window.innerHeight-top-pad?r.top-top-pad:(r.top<top?r.top-top-pad:r.bottom-window.innerHeight+pad);
    window.scrollBy({top:y,behavior:still?'auto':'smooth'});
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.demo-text button');if(!b)return;
    var d=b.closest('.demo');setTimeout(function(){show(d&&d.querySelector('.demo-fig svg'),8);},30);
  });
  /* tapping one of our players on the 4-4-2 pitch fills in his job card below the pitch: scroll just enough to show its top */
  var svg442=document.getElementById('svg442');
  if(svg442)svg442.addEventListener('click',function(e){if(e.target.closest('.pl[tabindex]'))setTimeout(function(){show(document.getElementById('role442'),0,170);},30);});
  /* The pinned tab bar is one row on wide screens and two on tablets: keep its height in --tabs-h so pinned pitches and jump links sit below it */
  /* Each pitch's width/height, so CSS can shrink a pinned pitch to fit a short screen */
  [].slice.call(document.querySelectorAll('.demo-fig svg[viewBox]')).forEach(function(v){var b=v.getAttribute('viewBox').split(/[ ,]+/).map(Number);if(b[2]&&b[3])v.style.setProperty('--ar',(b[2]/b[3]).toFixed(4));});
  var tabBar=document.querySelector('.tabs');
  function barH(){if(tabBar)document.documentElement.style.setProperty('--tabs-h',tabBar.offsetHeight+'px');}
  barH();window.addEventListener('resize',barH);if(window.ResizeObserver&&tabBar)new ResizeObserver(barH).observe(tabBar);
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  tabs.forEach(function(t,i){
    var panel=document.getElementById(t.getAttribute('aria-controls'));if(!panel)return;
    var nav=document.createElement('nav');nav.className='pager';nav.setAttribute('aria-label','More sections');
    function btn(j,cls,word){
      var b=document.createElement('button');b.type='button';b.className=cls;
      b.innerHTML='<span>'+word+'</span>'+tabs[j].textContent;
      b.addEventListener('click',function(){tabs[j].click();tabs[j].focus({preventScroll:true});});
      nav.appendChild(b);
    }
    if(i>0)btn(i-1,'prev','Previous');
    if(i<tabs.length-1)btn(i+1,'next','Next');
    panel.appendChild(nav);
  });
})();
