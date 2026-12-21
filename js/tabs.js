(function(){
var tabs=[].slice.call(document.querySelectorAll('[role=tab]')),panels=tabs.map(function(t){return document.getElementById(t.getAttribute('aria-controls'));});
var nav=document.querySelector('.tabs');
function show(i){tabs.forEach(function(t,j){var on=j===i;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;panels[j].hidden=!on;});
  try{tabs[i].scrollIntoView({block:'nearest',inline:'center'});}catch(e){}}
function top(){var y=nav.getBoundingClientRect().top+window.pageYOffset-0;if(window.pageYOffset>y)window.scrollTo(0,y);}
function go(id,push){var el=document.getElementById(id);if(!el)return false;var p=el.closest('.panel');if(!p)return false;
  show(panels.indexOf(p));
  if(el===p){top();}else{setTimeout(function(){el.scrollIntoView();},0);}
  try{history[push?'pushState':'replaceState'](null,'','#'+id);}catch(e){}return true;}
tabs.forEach(function(t,i){
  t.addEventListener('click',function(){go(panels[i].id,true);});
  t.addEventListener('keydown',function(e){var k=e.key,n=-1;
    if(k==='ArrowRight')n=(i+1)%tabs.length;else if(k==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(k==='Home')n=0;else if(k==='End')n=tabs.length-1;
    if(n>=0){e.preventDefault();go(panels[n].id);tabs[n].focus();}});
});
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
[/\b(?:pressing|press)\b/i,'c-pressing'],[/\bshow(?:ing)? (?:them |him )?outside\b/i,'c-show-outside'],[/\bplay(?:ing)? out from the back\b/i,'c-playing-out'],[/\bwidth\b/i,'c-width'],[/\bpenetration\b/i,'c-penetration']];
var SEL='.demo-text p,.demo-text li,.card p,.gapb,.gmc p,.method p,.games li,.ask li,.mday li,.pat dd,.trans p,.pcol dd,.advice,.sec>.intro';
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
