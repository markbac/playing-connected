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
