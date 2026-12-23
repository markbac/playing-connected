(function(){
/* ---------- contents: a sidebar on wide screens, a sheet on phones and tablets ---------- */
var LABELS={'p-start':'Start here','p-plan':'Six-week plan','p-442':'Our 4-4-2','p-habits':'Where we are','p-with':'With the ball','p-pat':'Patterns','p-without':'Without the ball','p-trans':'Transitions','p-rest':'Restarts','p-concepts':'Principles of play','p-train':'Practise'};
var GROUPS=[['Start',['p-start','p-plan','p-442','p-habits']],['Our game',['p-with','p-pat','p-without','p-trans','p-rest']],['Look it up',['p-concepts','p-train']]];
var SKIP={'with':1,'patsec':1,'without':1,'transsec':1,'restarts':1,'glossary':1,'plan':1,'four':1};
var panels=[].slice.call(document.querySelectorAll('.panel')),order=panels.map(function(p){return p.id;});
var main=document.getElementById('main'),mbar=document.getElementById('mbar'),where=mbar&&mbar.querySelector('.mbar-where');
var sheet=document.getElementById('toc-sheet'),still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function slug(x){return x.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
function esc(x){return x.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var TOP={};
panels.forEach(function(p){
  p.setAttribute('aria-label',LABELS[p.id]||p.id);
  var list=[];
  [].forEach.call(p.querySelectorAll('.sec[id] > h2.big, .demo[id] > .demo-text > h3, h3.sub2'),function(h){
    var sub=h.classList.contains('sub2'),host=sub?h:(h.tagName==='H2'?h.parentNode:h.closest('.demo'));
    if(sub&&!h.id){var b=p.id.slice(2)+'-'+slug(h.textContent),n=b,c=2;while(document.getElementById(n))n=b+'-'+(c++);h.id=n;}
    if(SKIP[host.id])return;
    list.push({id:host.id,el:host,text:h.textContent.trim(),head:sub});
  });
  TOP[p.id]=list;
});
function build(nav){
  nav.innerHTML='<ol class="toc-groups">'+GROUPS.map(function(g){
    return '<li class="toc-g"><p class="toc-gl">'+g[0]+'</p><ol>'+g[1].map(function(pid){
      var t=TOP[pid]||[];
      return '<li class="toc-s" data-p="'+pid+'"><div class="toc-row"><a class="toc-a" href="#'+pid+'">'+esc(LABELS[pid])+'</a>'+
        (t.length?'<button type="button" class="toc-x" aria-expanded="false" aria-label="Show what is in '+esc(LABELS[pid])+'"></button>':'')+'</div>'+
        (t.length?'<ol class="toc-sub" hidden>'+t.map(function(x){return '<li'+(x.head?' class="toc-h"':'')+'><a class="toc-t" href="#'+x.id+'">'+esc(x.text)+'</a></li>';}).join('')+'</ol>':'')+'</li>';
    }).join('')+'</ol></li>';}).join('')+'</ol>';
  [].forEach.call(nav.querySelectorAll('.toc-x'),function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';open(b.closest('.toc-s'),o);});});
}
function open(li,o){var b=li.querySelector('.toc-x'),u=li.querySelector('.toc-sub');if(!b)return;b.setAttribute('aria-expanded',o?'true':'false');u.hidden=!o;}
var navs=[].slice.call(document.querySelectorAll('nav.toc'));navs.forEach(build);
var side=document.getElementById('toc'),cur=null;
function barH(){return mbar&&mbar.offsetHeight?mbar.offsetHeight:0;}
function show(i){var pid=order[i];panels.forEach(function(p,j){p.hidden=j!==i;});
  if(cur!==pid){cur=pid;navs.forEach(function(nav){[].forEach.call(nav.querySelectorAll('.toc-s'),function(li){var on=li.dataset.p===pid;
    var a=li.querySelector('.toc-a');if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');open(li,on);});});}
  spy();}
function top(){var y=main.getBoundingClientRect().top+window.pageYOffset-barH();if(window.pageYOffset>y)window.scrollTo(0,y);}
function go(id,push){var el=document.getElementById(id);if(!el)return false;var p=el.closest('.panel');if(!p)return false;
  show(panels.indexOf(p));
  if(el===p){top();}else{setTimeout(function(){el.scrollIntoView();spy();},0);}
  try{history[push?'pushState':'replaceState'](null,'','#'+id);}catch(e){}return true;}
/* which topic are we reading? */
var ticking=false;
function spy(){var list=TOP[cur]||[],lim=barH()+90,on=null;
  for(var i=0;i<list.length;i++){if(list[i].el.getBoundingClientRect().top<=lim)on=list[i];else break;}
  navs.forEach(function(nav){[].forEach.call(nav.querySelectorAll('.toc-t'),function(a){var m=on&&a.getAttribute('href')==='#'+on.id;a.classList.toggle('on',!!m);if(m)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});});
  if(where)where.innerHTML='<b>'+esc(LABELS[cur]||'')+'</b>'+(on&&!on.head?'<span>'+esc(on.text)+'</span>':'');
  if(side&&side.offsetParent){var a=side.querySelector('.toc-t.on')||side.querySelector('.toc-a[aria-current]');
    if(a){var r=a.getBoundingClientRect(),s=side.getBoundingClientRect();if(r.top<s.top+40||r.bottom>s.bottom-40)side.scrollTop+=r.top-s.top-s.height/3;}}}
window.addEventListener('scroll',function(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;spy();});},{passive:true});
/* phones and tablets: the contents sheet */
if(sheet){var btn=mbar.querySelector('.mbar-btn');
  btn.addEventListener('click',function(){if(sheet.showModal)sheet.showModal();else sheet.setAttribute('open','');var a=sheet.querySelector('.toc-t.on')||sheet.querySelector('.toc-a[aria-current]');if(a)a.scrollIntoView({block:'center'});});
  function shut(){if(sheet.open){if(sheet.close)sheet.close();else sheet.removeAttribute('open');}}
  sheet.querySelector('.sheet-close').addEventListener('click',shut);
  sheet.addEventListener('click',function(e){if(e.target===sheet)shut();if(e.target.closest('a'))shut();});}
/* previous and next at the foot of each section */
panels.forEach(function(p,i){var nav=document.createElement('nav');nav.className='pager';nav.setAttribute('aria-label','More sections');
  function link(j,cls,word){var a=document.createElement('a');a.className=cls;a.href='#'+order[j];a.innerHTML='<span>'+word+'</span>'+esc(LABELS[order[j]]);nav.appendChild(a);}
  if(i>0)link(i-1,'prev','Previous');if(i<panels.length-1)link(i+1,'next','Next');p.appendChild(nav);});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
  var id=a.getAttribute('href').slice(1);if(id&&document.getElementById(id)){e.preventDefault();go(id,true);}});
window.addEventListener('popstate',function(){go(location.hash.slice(1)||'p-start');});
window.addEventListener('hashchange',function(){go(location.hash.slice(1));});
(function(){
var TAGMAP={'concentration':'c-compactness','balance':'c-balance','depth':'c-cover','delay':'c-delay','discipline and patience':'c-discipline','patience':'c-discipline','penetration':'c-penetration','support':'c-support','width':'c-width','mobility':'c-mobility','improvisation':'c-improvisation','scanning':'c-scanning','regain':'c-regain','pressure':'c-pressing','play forward early':'c-penetration','third man':'c-third-man'};
[].slice.call(document.querySelectorAll('.tag')).forEach(function(t){if(t.querySelector('a'))return;
  var parts=t.textContent.split(' · ');t.textContent='';
  parts.forEach(function(n,i){var id=TAGMAP[n.trim().toLowerCase()];if(i)t.appendChild(document.createTextNode(' · '));
    if(id){var a=document.createElement('a');a.href='#'+id;a.textContent=n.trim();t.appendChild(a);}else t.appendChild(document.createTextNode(n.trim()));});});
var TERMS=[[/\bzones? 13\b/i,'c-zone-13'],[/\bzones? 14\b/i,'c-zone-14'],[/\bzones? 15\b/i,'c-zone-15'],[/\bzones? 16\b/i,'c-zone-16'],[/\bzones? 17\b/i,'c-zone-17'],[/\bzones? 18\b/i,'c-zone-18'],
[/\bhalf-spaces?\b/i,'c-half-space'],[/\bbreak(?:ing)? (?:the |a )?lines?\b/i,'c-break-lines'],[/\bbetween (?:the|their) lines\b/i,'c-between-lines'],[/\bin behind\b/i,'c-in-behind'],[/\bpocket\b/i,'c-pocket'],
[/\bscan(?:ning)?\b/i,'c-scanning'],[/\bhalf-turn\b/i,'c-half-turn'],[/\b(?:safety net|rest defence)\b/i,'c-rest-defence'],[/\bsecond ball\b/i,'c-second-ball'],[/\bpress triggers?\b/i,'c-press-trigger'],
[/\bthird[- ]man\b/i,'c-third-man'],[/\b(?:give and go|wall pass(?:es)?)\b/i,'c-give-go'],[/\bunderlap(?:s|ping)?\b/i,'c-underlap'],[/\bsafe side\b/i,'c-safe-side'],[/\boutnumbered\b/i,'c-outnumbered'],[/\b(?:knock-?downs?|flick-?ons?)\b/i,'c-knock-down'],[/\bcurved runs?\b/i,'c-curved-run'],[/\brecovery runs?\b/i,'c-recovery-run'],[/\bhold-?up play\b/i,'c-hold-up'],[/\b(?:offside line|hold(?:ing)? the line)\b/i,'c-offside-line'],[/\boverlap(?:s|ping)?\b/i,'c-overlap'],[/\bswitch(?:ing)? the play\b/i,'c-switch'],[/\bcut-?backs?\b/i,'c-cut-back'],
[/\b(?:near|far) post\b/i,'c-near-far'],[/\bbox runs?\b/i,'c-box-runs'],[/\boverloads?\b/i,'c-overload'],[/\bpositional play\b/i,'c-positional-play'],[/\b(?:triangles?|diamonds?)\b/i,'c-triangles'],
[/\bcompact(?:ness)?\b/i,'c-compactness'],[/\bdelay(?:s|ing)?\b/i,'c-delay'],[/\bcover\b/i,'c-cover'],[/\btarget player\b/i,'c-target'],[/\bregain\b/i,'c-regain'],[/\bcounter-attack\b/i,'c-counter'],[/\bcohesion\b/i,'c-cohesion'],
[/\b(?:pressing|press)\b/i,'c-pressing'],[/\bshow(?:ing)? (?:them |him )?outside\b/i,'c-show-outside'],[/\bplay(?:ing)? out from the back\b/i,'c-playing-out'],[/\bwidth\b/i,'c-width'],[/\bpenetration\b/i,'c-penetration'],[/\bgoal-side\b/i,'c-goal-side'],[/\bfirst touch\b/i,'c-first-touch'],[/\bthrough balls?\b/i,'c-through-ball'],[/\bfree player\b/i,'c-free-player']];
var SEL='.demo-text p,.whos p,.demo-text li,.card p,.gapb,.gmc p,.method p,.games li,.ask li,.mday li,.pat dd,.trans p,.pcol dd,.advice,.sec>.intro';
var CONT='.demo,.card,.pat,.gaprow,.gmc,.mday,.trans,.method,.ask li,.games li,.pcol,section';
[].slice.call(document.querySelectorAll('.panel')).forEach(function(panel){if(panel.id==='p-concepts')return;
  var used=new WeakMap();
  [].slice.call(panel.querySelectorAll(SEL)).forEach(function(host){
    var c=host.closest(CONT)||host;var seen=used.get(c);if(!seen){seen={};used.set(c,seen);}
    var w=document.createTreeWalker(host,NodeFilter.SHOW_TEXT,null),nodes=[],n;while((n=w.nextNode()))nodes.push(n);
    nodes.forEach(function(tn){if(tn.parentNode.closest('a,button,.tag,svg,h2,h3,h4'))return;
      for(var i=0;i<TERMS.length;i++){var id=TERMS[i][1];if(seen[id])continue;var m=TERMS[i][0].exec(tn.nodeValue);if(!m)continue;
        if(!document.getElementById(id))continue;
        var after=tn.splitText(m.index);var rest=after.splitText(m[0].length);
        var a=document.createElement('a');a.href='#'+id;a.className='lk';a.textContent=m[0];after.parentNode.replaceChild(a,after);seen[id]=1;tn=rest;i=-1;}
    });
  });
});
})();
if(!(location.hash&&go(location.hash.slice(1))))show(0);
})();
