/* Turns the live pages into a printable document. Loaded only by tools/make_pdfs.py, never by the site.
   window.HANDOUT is 'coaches', 'players' or 'principles'. window.PAGES maps ids to page numbers (second pass). */
(function(){
var KIND=window.HANDOUT,PAGES=window.PAGES||{},SITE='https://markbac.github.io/playing-connected/';
var REG=window.SCENES||{},body=document.body;
function h(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function mk(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e;}
function all(sel,root){return [].slice.call((root||document).querySelectorAll(sel));}
function wait(ms){return new Promise(function(r){setTimeout(r,ms);});}
function pg(id){return '<span class="pgno">'+(PAGES[id]||'00')+'</span>';}

/* the site's own print rules hide nearly everything, so drop them here */
function dropPrintRules(){
  all('link[rel=stylesheet]').forEach(function(l){var s=l.sheet,i;if(!s||l.href.indexOf(location.origin)!==0||/handout/.test(l.href))return;
    for(i=s.cssRules.length-1;i>=0;i--)if(s.cssRules[i].media&&/print/.test(s.cssRules[i].media.mediaText))s.deleteRule(i);});
}

/* ---------- a still: everyone where they finish, with the ball's path and the longer runs ---------- */
function actorsOf(cfg){
  var a=cfg.actors.map(function(x){return {id:x.id,kind:x.kind,l:x.l};});
  if(cfg.fixed)Object.keys(cfg.fixed).forEach(function(id){if(!a.some(function(x){return x.id===id;}))a.unshift({id:id,kind:'team',l:cfg.fixed[id][2]||id});});
  return a;
}
function still(cfg,mode,o){
  o=o||{};var m=cfg.modes[mode],T=o.at===undefined?1:o.at,acts=actorsOf(cfg);
  var svg=el('svg',{viewBox:'0 0 '+cfg.pitch.W+' '+cfg.pitch.H,role:'img','aria-label':m.label});
  pitch(svg,cfg.pitch);
  function at(a,t){return (cfg.fixed&&cfg.fixed[a.id])||posAt(m.keys,a.id,t);}
  function path(a,cls){var p=[],i,q;for(i=0;i<=Math.round(T*100);i++){q=at(a,i/100);if(q)p.push(q[0].toFixed(1)+','+q[1].toFixed(1));}el('polyline',{points:p.join(' '),class:cls},svg);}
  if(o.paths!==false&&T>0){
    acts.forEach(function(a){if(a.kind==='ball')return;var s=at(a,0),e=at(a,T);if(s&&e&&Math.hypot(s[0]-e[0],s[1]-e[1])>34)path(a,'run '+a.kind);});
    acts.forEach(function(a){if(a.kind!=='ball')return;path(a,'trail');var s=at(a,0);el('circle',{cx:s[0],cy:s[1],r:4,class:'ball0'},svg);});
  }
  if(o.paths!==false)(m.links||[]).forEach(function(l){if(T>=(l.t0||0)&&T<=(l.t1===undefined?1.01:l.t1)){var a=posAt(m.keys,l.a,T),c=posAt(m.keys,l.b,T);if(a&&c)el('line',{x1:a[0],y1:a[1],x2:c[0],y2:c[1],class:'link '+(l.c||'')},svg);}});
  acts.sort(function(a,b){return (a.kind==='ball')-(b.kind==='ball');}).forEach(function(a){var p=at(a,T);if(!p)return;
    if(a.id===o.you)el('circle',{cx:p[0],cy:p[1],r:20,class:'youring'},svg);
    put(player(svg,a.kind,a.l),p[0],p[1]);});
  return svg;
}
function notes(m){var n=[];m.keys.forEach(function(k){if(k.note&&n[n.length-1]!==k.note)n.push(k.note);});return n;}
function panelFor(cfg,mode){
  var m=cfg.modes[mode],f=mk('figure','still','<figcaption>'+h(m.label)+'</figcaption>');
  f.appendChild(still(cfg,mode));f.appendChild(mk('ol','steps',notes(m).map(function(n){return '<li>'+h(n)+'</li>';}).join('')));return f;
}
function snap(svg,title,text){
  var f=mk('figure','still','<figcaption>'+h(title)+'</figcaption>'),c=svg.cloneNode(true);c.removeAttribute('id');c.removeAttribute('style');
  all('[tabindex]',c).forEach(function(x){x.removeAttribute('tabindex');x.removeAttribute('role');});
  all('.sel',c).forEach(function(x){x.classList.remove('sel');});
  f.appendChild(c);if(text)f.appendChild(mk('p','cap',h(text)));return f;
}
function grid(list,n){var g=mk('div','stills n'+(n||Math.min(list.length,3)));list.forEach(function(x){g.appendChild(x);});return g;}
var KEY='<p class="hkey"><span><i class="k us"></i>Us</span><span><i class="k them"></i>Them</span><span><i class="k ball"></i>Ball</span><span><i class="kl"></i>The ball\'s path</span><span><i class="kl r"></i>Longer runs</span>Players are shown where they finish. We attack towards the top.</p>';

/* ---------- cover and contents ---------- */
function cover(title,sub,lines,toc){
  return mk('section','cover','<div class="band"><p class="kick">U14 team notes · 4-4-2 with a holding midfielder</p><h1>'+h(title)+'</h1><p class="lede">'+h(sub)+'</p></div>'+
    lines.map(function(x){return '<p class="cin">'+x+'</p>';}).join('')+
    '<h2 class="ctoc">Contents</h2><ol class="toclist">'+toc.map(function(t){return '<li class="'+(t.sub?'s':'t')+'"><a href="#'+t.id+'"><span>'+h(t.text)+'</span><i></i>'+pg(t.id)+'</a></li>';}).join('')+'</ol>'+
    '<p class="cfoot">'+h(window.STAMP||'')+' The animated version is at '+SITE.replace('https://','').replace(/\/$/,'')+'</p>');
}

/* wording that only makes sense on a screen */
var SWAP=[
  [/\s*Use the buttons, drag the ball and scrub the slider\./g,''],
  [/Each animation has a version/g,'Each move has a version'],[/Every demo has a version/g,'Every move has a version'],
  [/\s*Press a phase button, choose how they line up, then press one of our players to see what he does\.\s*Not every team plays 4-4-2, so try their other shapes too\./g,' Not every team plays 4-4-2, so their other shapes are here too.'],
  [/The "Their shape" buttons above show how each shape lines up against us\./g,'The diagrams in this section show how each shape lines up against us.'],
  [/Drag the ball and watch the biggest gap between neighbours\./g,'Look at the biggest gap between neighbours.'],
  [/Slide the ball up the pitch and see how the advice changes\./g,'The advice changes as the ball moves up the pitch.'],
  [/Each one links to the animation it trains\./g,'Each one names the move it trains.'],
  [/one or two animations, one session/g,'one or two moves to look at, one session'],
  [/\s*Print it if you like\./g,''],[/, or jump in from a link on another page/g,', or use the index at the back'],
  [/\s*Press See it to watch the idea in an animation\./g,' "See it" links open the animation on the website.'],
  [/Every idea used on this site/g,'Every idea we use'],[/everything else on the page/g,'everything else here'],[/Everything on this site/g,'Everything we do']];
function reword(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){var t=n.nodeValue;SWAP.forEach(function(s){t=t.replace(s[0],s[1]);});if(t!==n.nodeValue)n.nodeValue=t;}}

/* links: ones that land inside this document get a page number, "See it" goes to the site, the rest become plain text */
function flat(a){a.replaceWith.apply(a,[].slice.call(a.childNodes));}
function links(root){
  all('a[href]',root).forEach(function(a){
    if(a.closest('.cover')||a.closest('.index'))return;
    var hr=a.getAttribute('href');if(/^https?:/.test(hr))return;
    var id=hr.charAt(0)==='#'?hr.slice(1):null,here=id&&document.getElementById(id),btn=a.classList.contains('seeit');
    if(here&&KIND==='coaches'){
      if(btn||a.closest('.trains,.week,.weeks,.whos,.habit'))a.insertAdjacentHTML('beforeend',' <small>(p. '+pg(id)+')</small>');else flat(a);
      return;
    }
    if(here)return;
    if(btn)a.href=SITE+(id?'#'+id:hr.replace(/^\.\//,''));else flat(a);
  });
}

/* ---------- the coach's page ---------- */
async function coachDemos(doc){
  /* the shape and role diagrams are driven by their own buttons, so press them and keep a copy of each picture */
  var d=document.getElementById('shape442'),sv=d.querySelector('svg'),out=[],i;
  var ph=all('#phase442 button'),op=all('#opp442 button'),txt=function(id){return document.getElementById(id).textContent;};
  for(i=0;i<ph.length;i++){ph[i].click();await wait(60);out.push(snap(sv,ph[i].textContent,txt('phaseNote442')));}
  var g1=grid(out,3),o2=[];ph[0].click();
  for(i=0;i<op.length;i++){op[i].click();await wait(60);o2.push(snap(sv,'Against '+op[i].textContent,txt('oppNote442')));}
  op[0].click();
  var seen={},rb=mk('div','roles');
  all('.pl.team[tabindex]',sv).forEach(function(p){p.dispatchEvent(new MouseEvent('click',{bubbles:true}));
    var r=document.getElementById('role442').innerHTML,k=/<h4>(.*?)<\/h4>/.exec(r)[1],b=r.replace(/<h4>.*?<\/h4>/,'');
    /* left and right share one card */
    if(seen[b])seen[b].querySelector('h4').textContent=/back/i.test(k)?(/centre/i.test(k)?'Centre backs':'Full backs'):(/striker/i.test(k)?'Strikers':'Wide midfielders');else{seen[b]=mk('div','role',r);rb.appendChild(seen[b]);}});
  var t=d.querySelector('.demo-text');all('.seg,.seglab,.note,.oppnote,.role442',t).forEach(function(x){x.remove();});d.querySelector('.demo-fig').remove();
  t.insertAdjacentHTML('beforeend','<h4 class="hsub">Our shape in the three phases</h4>');
  d.appendChild(g1);d.appendChild(mk('h4','hsub brk','When they have the ball, against different shapes'));d.appendChild(grid(o2,3));
  d.appendChild(mk('h4','hsub','Every job'));d.appendChild(rb);

  d=document.getElementById('shape');sv=d.querySelector('svg');out=[];
  var shots=[['them,0.5,0.5','now','They have it: stretched'],['them,0.5,0.5','conn','They have it: connected'],['us,0.5,0.08','now','Our keeper has it: stretched'],['us,0.5,0.08','conn','Our keeper has it: connected']];
  for(i=0;i<shots.length;i++){d.querySelector('[data-ball="'+shots[i][0]+'"]').click();d.querySelector('[data-mode="'+shots[i][1]+'"]').click();await wait(700);
    out.push(snap(sv,shots[i][2],'Biggest gap '+txt('shapeGap')+'. '+txt('shapeChip')+'.'));}
  if(new Set(out.map(function(x){return x.querySelector('.cap').textContent;})).size<2)throw new Error('the Stay connected diagram did not move');
  t=d.querySelector('.demo-text');all('.seg,.seglab,.readout,#lineWrap',t).forEach(function(x){x.remove();});d.querySelector('.demo-fig').remove();d.appendChild(grid(out,7));

  d=document.getElementById('thirds');sv=d.querySelector('svg');out=[];var r=d.querySelector('input');
  [12,50,88].forEach(function(v){r.value=v;r.dispatchEvent(new Event('input'));out.push(snap(sv,d.querySelector('[data-zone]').textContent,d.querySelector('[data-advice]').textContent));});
  all('input,label,.advice',d).forEach(function(x){x.remove();});d.querySelector('.demo-fig').replaceWith(grid(out,3));

  all('.demo',doc).forEach(function(x){var cfg=REG[x.id];if(!cfg)return;
    var names=Object.keys(cfg.modes),c=x.querySelector('[data-ctl]');
    x.querySelector('.demo-fig').replaceWith(grid(names.map(function(n){return panelFor(cfg,n);}),names.length===4?4:0));if(c)c.remove();});
}
async function coaches(){
  var main=document.getElementById('main'),toc=[];
  await coachDemos(main);
  document.getElementById('p-concepts').remove();
  all('.panel',main).forEach(function(p){p.hidden=false;});all('details',main).forEach(function(x){x.open=true;});
  all('.pager,.summary-links,#downloads,noscript,.readout',main).forEach(function(x){x.remove();});
  all('.cards',main).forEach(function(c){if(c.children.length===3)c.classList.add('three');});
  main.querySelector('#summary .intro').insertAdjacentElement('afterend',document.querySelector('.rules'));
  all('.panel',main).forEach(function(p){var first=true;
    all('.sec[id]>h2.big,.demo[id]>.demo-text>h3',p).forEach(function(x){var host=x.tagName==='H2'?x.parentNode:x.closest('.demo');toc.push({id:host.id,text:x.textContent.trim(),sub:!first});first=false;});});
  document.getElementById('shape442').insertAdjacentHTML('beforebegin',KEY);
  finish(cover('Coaches\' notes','How we play, what we are working on, and how we practise it.',
    ['Each move is shown as one picture per version, with numbered steps for what happens. "Practise it" gives the page of the drill that trains it.',
     'The words we use are explained in <b>Principles of play</b>. The players have their own document, <b>Your game</b>.'],toc),main);
}

/* ---------- principles of play ---------- */
function principles(){
  var main=document.getElementById('main'),p=document.getElementById('p-concepts'),toc=[];
  all('.panel',main).forEach(function(x){if(x!==p)x.remove();});p.hidden=false;all('.pager,.jump,.key',main).forEach(function(x){x.remove();});
  document.getElementById('glossary').remove();
  all('.sec[id]>h2.big,h3.sub2,h4.cg-sub',p).forEach(function(x){
    var id,b,c=2;if(x.tagName==='H2')id=x.parentNode.id;else{if(!x.id){b=id='cs-'+x.textContent.toLowerCase().replace(/[^a-z0-9]+/g,'-');while(document.getElementById(id))id=b+'-'+(c++);x.id=id;}id=x.id;}
    toc.push({id:id,text:x.textContent.trim(),sub:x.tagName==='H4'});});
  var key=function(t){return t.replace(/^The /,'').toLowerCase();};
  var ix=all('.concept[id]',p).map(function(c){return {id:c.id,t:c.querySelector('h4').textContent.trim()};}).sort(function(a,b){return key(a.t).localeCompare(key(b.t),'en',{numeric:true});});
  p.appendChild(mk('section','sec index','<h2 class="big" id="index">Index</h2><ol class="ixl">'+ix.map(function(x){return '<li><a href="#'+x.id+'"><span>'+h(x.t)+'</span><i></i>'+pg(x.id)+'</a></li>';}).join('')+'</ol>'));
  toc.push({id:'index',text:'Index',sub:0});
  finish(cover('Principles of play','Every idea behind how we play, in plain words and in a sensible order.',
    ['Each entry says what the idea is, how it goes wrong, and what goes with it. To look one up, use the index at the back. "See it" links open the animation on the website.'],toc),main);
}

/* ---------- players ---------- */
function players(){
  var B=window.PLAYBOOK,main=mk('main','content'),toc=[];main.id='main';
  function sec(id,title,cls){var s=mk('section','sec '+(cls||''),'<h2 class="big">'+h(title)+'</h2>');s.id=id;main.appendChild(s);toc.push({id:id,text:title});return s;}
  var dl=function(a){return '<dl class="phases">'+a.map(function(r){return '<div><dt>'+h(r[0])+'</dt><dd>'+h(r[1])+'</dd></div>';}).join('')+'</dl>';};
  var tick=function(a){return '<ul class="ticks">'+a.map(function(x){return '<li>'+h(x)+'</li>';}).join('')+'</ul>';};
  var s=sec('team','Our game on one page');
  s.insertAdjacentHTML('beforeend','<h3 class="sub2">The four rules</h3><div class="rules">'+B.RULES.map(function(r){return '<div class="rule"><h2>'+h(r[0])+'</h2><p>'+h(r[1])+'</p></div>';}).join('')+'</div><h3 class="sub2">Every moment of the game</h3>'+dl(B.PHASES));
  s=sec('talk','Our shouts and match day');
  s.insertAdjacentHTML('beforeend','<p class="intro">Same words every time. Name first: "Sam, man on."</p>'+dl(B.CALLS)+'<div class="two"><div><h3 class="sub2">Before kick-off</h3>'+tick(B.BEFORE)+'</div><div><h3 class="sub2">At half-time</h3>'+tick(B.HALF)+'</div></div>');
  /* questions: a fixed shuffle, so the answers match the page every time it is built */
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
  var ans=[];
  B.ORDER.forEach(function(k){
    var p=B.POS[k],c=B.CARD[k];s=sec('pos-'+k,p.name,'pos');
    s.insertAdjacentHTML('beforeend',B.cardHTML(k,false));
    s.insertAdjacentHTML('beforeend','<h3 class="sub2 brk">Picture it</h3><p class="intro">You are the player with the ring. The dotted line is the ball. Everyone is shown where they finish.</p>');
    s.appendChild(grid(c.clips.map(function(w){
      /* show the version to copy: the last one, except where every version is a good one or the last is the other team's */
      var md=w.scene==='fbw'?'over':(w.scene==='throwB'?'ours':(w.modes.indexOf('hub')>=0?'hub':w.modes[w.modes.length-1])),cfg=REG[w.scene],n=notes(cfg.modes[md]);
      var f=mk('figure','still','<figcaption>'+h(w.l)+'</figcaption>');f.appendChild(still(cfg,md,{you:w.you}));f.appendChild(mk('p','cap','<b>'+h(cfg.modes[md].label)+'.</b> '+h(n[n.length-1])));return f;}),c.clips.length>6?7:(c.clips.length===4?4:3)));
    var qs=B.Q.filter(function(q){return q.pos.indexOf(k)>=0;}),box=mk('div','qs');
    s.insertAdjacentHTML('beforeend','<h3 class="sub2 brk">What would you do?</h3><p class="intro">Pick A, B or C before you look. The answers start on page '+pg('answers')+'.</p>');
    ans.push('<h3 class="sub2">'+h(p.name)+'</h3><ol class="ans">'+qs.map(function(q){
      var ch=mix(q.c),r=ch.map(function(x){return !!x.ok;}).indexOf(true),e=mk('article','q');
      e.appendChild(still(REG[q.scene],q.show,{at:q.at||0,you:q.you,paths:false}));
      e.appendChild(mk('div','','<p class="qs-set">'+h(q.set)+'</p><ol class="ch">'+ch.map(function(x){return '<li>'+h(x.t)+'</li>';}).join('')+'</ol>'));box.appendChild(e);
      return '<li><b>'+'ABC'.charAt(r)+'.</b> '+h(ch[r].t)+'. <span>'+h(ch[r].w)+'</span></li>';}).join('')+'</ol>');
    s.appendChild(box);
  });
  s=sec('answers','Answers');
  s.insertAdjacentHTML('beforeend','<p class="intro">Got one wrong? Watch it on the website: pick your position, then "What would you do?"</p>'+ans.join(''));
  body.appendChild(main);
  finish(cover('Your game','Find your position. Learn your job. Then see if you would make the right call.',
    ['Everyone reads the next two pages. Then go to your own position: your card, the moves to picture, and the questions.'],toc),main);
}

/* one move to a page: if a move and its notes run over, shrink its pitches until they fit (down to 40mm wide) */
function fit(doc){
  var mm=doc.querySelector('.content').getBoundingClientRect().width/182,room=262*mm;
  all('.coaches .demo[id]').forEach(function(d){
    var last=d,first=d,n;while((n=last.nextElementSibling)&&!n.matches('.demo,.sec,.demo-head'))last=n;
    var hd=d.previousElementSibling;if(hd&&hd.matches('.demo-head')){first=hd;d.style.breakBefore='auto';}
    /* the first move in a part shares the page with the part's heading, if it can */
    var lead=d.closest('.sec').querySelector('.demo')===d;if(lead){first=d.closest('.sec');d.style.breakBefore='auto';}
    if(d.id==='shape442'||d.id==='fbw')return;
    var st=d.querySelector('.stills'),w=Math.round((st.querySelector('svg').getBoundingClientRect().width)/mm),w0=w;
    function over(){return last.getBoundingClientRect().bottom-first.getBoundingClientRect().top>room;}
    while(over()&&w>40){w-=2;st.style.setProperty('--pw',w+'mm');}
    if(over()){st.style.setProperty('--pw',w0+'mm');}
  });
}
function finish(cov,main){
  var doc=mk('div','handout stage '+KIND);doc.appendChild(cov);doc.appendChild(main);
  all('body>*').forEach(function(e){if(e.tagName!=='SCRIPT')e.remove();});body.insertBefore(doc,body.firstChild);
  all('footer.src',doc).forEach(function(x){x.remove();});
  doc.insertAdjacentHTML('beforeend','<footer class="hsrc"><p>Principles of play as discussed in <i>Football\'s Principles of Play</i> by Peter Prickett (Hawksmoor Publishing, 2021). Coaching approach inspired by Ray Power, <i>Making the Ball Roll</i> and <i>Coaching Youth Football</i>. The wording, diagrams and examples are our own. Distances are approximate and assume a pitch about 90 yards long.</p></footer>');
  links(doc);doc.normalize();reword(doc);fit(doc);
  document.title={coaches:'Playing connected: coaches\' notes',players:'Playing connected: your game',principles:'Playing connected: principles of play'}[KIND];
}
window.addEventListener('load',function(){
  document.fonts.ready.then(function(){dropPrintRules();return {coaches:coaches,players:players,principles:principles}[KIND]();})
    .catch(function(e){document.title='FAILED '+e.message;});
});
})();
