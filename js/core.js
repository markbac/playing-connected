/* Shared drawing helpers: SVG elements, the pitch, players and the keyframe scene player. Load first. */
var NS='http://www.w3.org/2000/svg';
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(tag,attrs,parent){var e=document.createElementNS(NS,tag);if(attrs)for(var k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;}
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v));};
var lerp=function(a,b,u){return a+(b-a)*u;};
function put(g,x,y){g.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')');}

function pitch(svg,o){
  var g=el('g',{'aria-hidden':'true'},svg);
  el('rect',{x:0,y:0,width:o.W,height:o.H,class:'g-bg'},g);
  var n=o.stripes||8,sh=(o.y1-o.y0)/n,cx=(o.x0+o.x1)/2,i,d;
  for(i=1;i<n;i+=2)el('rect',{x:o.x0,y:o.y0+i*sh,width:o.x1-o.x0,height:sh,class:'g-stripe'},g);
  if(o.lanes&&o.box){var bb=o.box,mx=(o.x0+o.x1)/2,xs=[o.x0,mx-bb.bw/2,mx-bb.sw/2,mx+bb.sw/2,mx+bb.bw/2,o.x1],nm=['Wide','Half-space','Centre','Half-space','Wide'],k;
    for(k=0;k<5;k++){
      if(k===1||k===3)el('rect',{x:xs[k],y:o.y0,width:xs[k+1]-xs[k],height:o.y1-o.y0,class:'lane'},g);
      var lt=el('text',{x:(xs[k]+xs[k+1])/2,y:o.y1-3,'text-anchor':'middle',class:'zl2'},g);lt.textContent=nm[k];
    }
  }
  if(o.zones)o.zones.forEach(function(z){var zt=el('text',{x:z[0],y:z[1],class:'zn'},g);zt.textContent=z[2];});
  if(o.openTop)d='M'+o.x0+' '+o.y0+'V'+o.y1+'H'+o.x1+'V'+o.y0;
  else if(o.goalTop)d='M'+o.x0+' '+o.y1+'V'+o.y0+'H'+o.x1+'V'+o.y1;
  else d='M'+o.x0+' '+o.y0+'H'+o.x1+'V'+o.y1+'H'+o.x0+'Z';
  el('path',{d:d,class:'g-line'},g);
  if(o.box){var b=o.box;
    if(!o.goalTop){
      el('rect',{x:cx-b.bw/2,y:o.y1-b.bh,width:b.bw,height:b.bh,class:'g-line'},g);
      el('rect',{x:cx-b.sw/2,y:o.y1-b.sh,width:b.sw,height:b.sh,class:'g-line'},g);
      el('rect',{x:cx-b.gw/2,y:o.y1,width:b.gw,height:12,class:'g-line'},g);
    }
    if(o.both||o.goalTop){
      el('rect',{x:cx-b.bw/2,y:o.y0,width:b.bw,height:b.bh,class:'g-line'},g);
      el('rect',{x:cx-b.sw/2,y:o.y0,width:b.sw,height:b.sh,class:'g-line'},g);
      el('rect',{x:cx-b.gw/2,y:o.y0-12,width:b.gw,height:12,class:'g-line'},g);
    }
  }
  if(o.halfway){var my=(o.y0+o.y1)/2;
    el('line',{x1:o.x0,x2:o.x1,y1:my,y2:my,class:'g-line'},g);
    el('circle',{cx:cx,cy:my,r:o.r||44,class:'g-line'},g);
  }
  return g;
}

function player(svg,kind,label){
  var g=el('g',{class:'pl '+kind},svg);
  if(kind==='ball'){el('circle',{r:5.5,fill:'#fff',stroke:'#111','stroke-width':1.5},g);return g;}
  el('circle',{r:12,class:'dot'},g);
  if(label){var t=el('text',{'text-anchor':'middle',dy:'3.4',class:'lab2'},g);t.textContent=label;}
  return g;
}

/* ---------- keyframe scenes ---------- */
function posAt(keys,id,t){
  var a=null,b=null,i,k;
  for(i=0;i<keys.length;i++){k=keys[i];if(!k[id])continue;if(k.t<=t)a=k;if(k.t>=t){b=k;break;}}
  if(!a)a=b;if(!b)b=a;
  if(a===b||b.t===a.t)return a[id];
  var u=(t-a.t)/(b.t-a.t);if(id!=='ball')u=u*u*(3-2*u);
  return [lerp(a[id][0],b[id][0],u),lerp(a[id][1],b[id][1],u)];
}
function scene(id,cfg){
  /* every scene's data is kept in SCENES, so the player page can reuse it without the coach's page around it */
  (window.SCENES=window.SCENES||{})[id]=cfg;
  var root=document.getElementById(id);if(!root)return;
  var svg=root.querySelector('svg'),ctl=root.querySelector('[data-ctl]'),noteEl=root.querySelector('[data-note]'),meter=root.querySelector('[data-meter]');
  pitch(svg,cfg.pitch);
  if(cfg.fixed){var bi=cfg.actors.map(function(a){return a.id;}).indexOf('ball');Object.keys(cfg.fixed).forEach(function(id){cfg.actors.splice(bi<0?cfg.actors.length:bi,0,{id:id,kind:'team',l:cfg.fixed[id][2]||id});});}
  var linkG=el('g',{},svg),trail=el('polyline',{class:'trail'},svg);
  cfg.actors.forEach(function(a){a.g=player(svg,a.kind,a.l);});
  var names=Object.keys(cfg.modes),modeKey=names[0],t=1,raf=0,startTs=0,btns={};
  var seg=document.createElement('div');seg.className='seg';seg.setAttribute('role','group');seg.setAttribute('aria-label','Choose a version');
  names.forEach(function(n){
    var bt=document.createElement('button');bt.type='button';bt.className='btn';bt.textContent=cfg.modes[n].label;bt.setAttribute('aria-pressed',n===modeKey?'true':'false');
    bt.addEventListener('click',function(){setMode(n);});seg.appendChild(bt);btns[n]=bt;
  });
  var rp=document.createElement('button');rp.type='button';rp.className='btn ghost';rp.textContent='Replay';rp.addEventListener('click',play);seg.appendChild(rp);
  ctl.appendChild(seg);
  var sc=document.createElement('div');sc.className='scrub';
  sc.innerHTML='<label class="sr" for="'+id+'Range">Scrub through the move</label><input type="range" id="'+id+'Range" min="0" max="1000" value="1000">';
  ctl.appendChild(sc);
  var slider=sc.querySelector('input');
  function render(){
    var m=cfg.modes[modeKey],i,pts=[];
    cfg.actors.forEach(function(a){var p=(cfg.fixed&&cfg.fixed[a.id])||posAt(m.keys,a.id,t);put(a.g,p[0],p[1]);});
    for(i=0;i<=Math.round(t*100);i++){var q=posAt(m.keys,'ball',i/100);pts.push(q[0].toFixed(1)+','+q[1].toFixed(1));}
    trail.setAttribute('points',pts.join(' '));
    while(linkG.firstChild)linkG.removeChild(linkG.firstChild);
    (m.links||[]).forEach(function(l){
      if(t>=(l.t0||0)&&t<=(l.t1===undefined?1.01:l.t1)){
        var a=posAt(m.keys,l.a,t),c=posAt(m.keys,l.b,t);
        el('line',{x1:a[0].toFixed(1),y1:a[1].toFixed(1),x2:c[0].toFixed(1),y2:c[1].toFixed(1),class:'link '+(l.c||'')},linkG);
      }
    });
    var n='',o=null;m.keys.forEach(function(k){if(k.note&&k.t<=t)n=k.note;if(k.opt!==undefined&&k.t<=t)o=k.opt;});
    noteEl.textContent=n;slider.value=Math.round(t*1000);
    if(meter&&o!==null){meter.textContent=o;meter.setAttribute('data-s',o>=3?'ok':(o>=1?'warn':'bad'));}
  }
  function step(ts){
    var dur=cfg.modes[modeKey].dur||cfg.dur||9000;
    if(!startTs)startTs=ts;
    t=Math.min(1,(ts-startTs)/dur);render();
    if(t<1)raf=requestAnimationFrame(step);
  }
  function play(){
    cancelAnimationFrame(raf);startTs=0;
    if(reduce){t=1;render();return;}
    t=0;render();raf=requestAnimationFrame(step);
  }
  function setMode(n){
    modeKey=n;names.forEach(function(k){btns[k].setAttribute('aria-pressed',k===n?'true':'false');});play();
  }
  slider.addEventListener('input',function(){cancelAnimationFrame(raf);t=slider.value/1000;render();});
  render();
  if(!reduce&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.disconnect();play();}});},{threshold:.55});
    io.observe(svg);
  }
}

/* small helpers used by the scene data */
function S(a,b){var r={},k;for(k in a)r[k]=a[k];for(k in b)r[k]=b[k];return r;}
/* opposition actors: 'id' uses the default position label below, 'id:LAB' sets one */
var OPL={g:'GK',rb:'RB',lb:'LB',c1:'CB',c2:'CB',rm:'RM',lm:'LM',m1:'CM',m2:'CM',s1:'ST',s2:'ST'};
function OA(s){return s.split(' ').map(function(i){var p=i.split(':');return {id:p[0],kind:'opp',l:p[1]||OPL[p[0]]||''};});}
