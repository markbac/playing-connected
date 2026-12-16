/* ---------- 1. Stay connected ---------- */
(function(){
  var root=document.getElementById('shape'),svg=root.querySelector('svg');
  var P={W:420,H:600,x0:40,x1:380,y0:20,y1:580},LW=340,LH=560,YD=LH/90;
  pitch(svg,{W:P.W,H:P.H,x0:P.x0,x1:P.x1,y0:P.y0,y1:P.y1,both:true,halfway:true,box:{bw:190,bh:84,sw:90,sh:28,gw:44}});
  var band=el('rect',{x:P.x0,width:LW,class:'gapband','data-s':'bad',y:0,height:0},svg);
  var bandTxt=el('text',{x:P.x0+10,'text-anchor':'start',class:'gaptxt'},svg);
  el('line',{x1:2,x2:P.x0,y1:P.y1-84,y2:P.y1-84,stroke:'#fff','stroke-width':2,'stroke-dasharray':'3 3'},svg);
  [['Edge of',-3],['the area',9]].forEach(function(a){var e=el('text',{x:3,y:P.y1-84+a[1]-2,class:'zl2'},svg);e.textContent=a[0];});
  var olLine=el('line',{x1:P.x0,x2:P.x1,class:'olline'},svg);
  var olTxts=['Their','back','line'].map(function(w,i){var e=el('text',{x:P.x1+4,class:'zl2'},svg);e.textContent=w;return e;});
  var roster=[
    {id:'GK',l:'GK',fx:.5},
    {id:'LB',l:'LB',fx:.12,wide:1,back:1},{id:'LCB',l:'CB',fx:.37,back:1},{id:'RCB',l:'CB',fx:.63,back:1},{id:'RB',l:'RB',fx:.88,wide:1,back:1},
    {id:'LM',l:'LM',fx:.10,wide:1},{id:'DM',l:'DM',fx:.50},{id:'CM',l:'CM',fx:.66},{id:'RM',l:'RM',fx:.90,wide:1},
    {id:'ST1',l:'ST',fx:.42},{id:'ST2',l:'ST',fx:.60}];
  /* anchors when WE have the ball: [depth,lane] with the ball at 0.08, 0.5 and 0.85 of the pitch */
  var INC={GK:[[.05,.5],[.10,.5],[.22,.5]],LB:[[.30,.08],[.46,.10],[.64,.12]],LCB:[[.14,.30],[.30,.34],[.48,.38]],RCB:[[.15,.70],[.31,.66],[.49,.62]],RB:[[.28,.92],[.44,.88],[.62,.84]],
    DM:[[.26,.50],[.40,.50],[.56,.50]],CM:[[.38,.30],[.54,.34],[.72,.38]],LM:[[.50,.12],[.60,.14],[.78,.16]],RM:[[.48,.88],[.62,.86],[.76,.84]],ST1:[[.42,.50],[.58,.46],[.82,.45]]};
  var ST2C={high:[[.50,.60],[.64,.60],[.74,.60]],deep:[[.60,.60],[.72,.60],[.84,.60]]};
  var INN={GK:[[.05,.5],[.08,.5],[.15,.5]],LB:[[.22,.12],[.40,.12],[.60,.12]],LCB:[[.14,.38],[.26,.38],[.44,.38]],RCB:[[.14,.62],[.26,.62],[.44,.62]],RB:[[.22,.88],[.40,.88],[.60,.88]],
    DM:[[.44,.50],[.48,.50],[.62,.50]],CM:[[.56,.40],[.58,.40],[.72,.40]],LM:[[.58,.10],[.62,.10],[.76,.10]],RM:[[.58,.90],[.62,.90],[.76,.90]],ST1:[[.64,.42],[.70,.42],[.84,.45]],ST2:[[.68,.58],[.74,.58],[.88,.58]]};
  /* THEIR ball: [depth with ball at halfway, how far the player slides towards the ball's lane] */
  var OUC={LB:[.30,.35],LCB:[.28,.30],RCB:[.30,.30],RB:[.27,.35],DM:[.39,.35],CM:[.46,.35],LM:[.44,.40],RM:[.42,.40],ST1:[.58,.30],ST2:[.52,.30]};
  var OUN={LB:[.15,.10],LCB:[.17,.10],RCB:[.16,.10],RB:[.14,.10],DM:[.24,.20],CM:[.58,.65],LM:[.49,.45],RM:[.50,.45],ST1:[.66,.50],ST2:[.70,.50]};
  var poss='them',mode='now',line='high',bx=.5,b=.5,pos={},olCur=.6,raf=0,last=0,drag=false;
  function anch(a,v){
    var x=clamp(v,.08,.85),i=x<=.5?0:1,lo=a[i],hi=a[i+1],x0=i?.5:.08,x1=i?.85:.5,u=(x-x0)/(x1-x0);
    return [lerp(lo[0],hi[0],u),lerp(lo[1],hi[1],u)];
  }
  function olTarget(){return line==='high'?.56+.25*b:.74+.15*b;}
  var BLK={LB:[.88,0],LCB:[.63,.01],RCB:[.37,.01],RB:[.12,0],LM:[.90,-.15],DM:[.50,-.10],CM:[.34,-.17],RM:[.10,-.16],ST1:[.58,-.29],ST2:[.40,-.23]};
  function raw(p,ps,md,ln,x,y){
    var d,fx,r,o,bs;
    if(ps==='us'){
      r=anch(md==='conn'?(p.id==='ST2'?ST2C[ln]:INC[p.id]):INN[p.id],y);
      d=r[0]+(p.id==='GK'?0:Math.max(0,y-.85)*.6);fx=r[1]+(x-.5)*(md==='conn'?.35:.1);
    }else if(p.id==='GK'){d=.04+Math.max(0,y-.35)*.2;fx=.5+(x-.5)*.2;}
    else if(md==='conn'){
      o=OUC[p.id];bs=1-clamp(Math.abs(x-p.fx)/.8,0,1);
      d=o[0]+(y-.5)*.6;if(p.wide)d+=(bs-.5)*.08;if(p.back)d=Math.max(d,.14);if(p.id==='DM')d=Math.max(d,.22);
      fx=p.fx+(x-p.fx)*o[1];
    }else{
      o=OUN[p.id];d=o[0]+(y-.5)*o[1];if(p.back)d=Math.max(d,.1);fx=p.fx+(x-p.fx)*.12;
    }
    return [clamp(fx,.05,.95),clamp(d,.04,.97)];
  }
  function target(p){var r=raw(p,poss,mode,line,bx,b);return [P.x0+r[0]*LW,P.y1-r[1]*LH];}
  function oppTarget(p){
    var r,fx,d,L,q;
    if(poss==='them'){r=raw(p,'us','conn','high',1-bx,1-b);return [P.x0+(1-r[0])*LW,P.y1-(1-r[1])*LH];}
    L=olTarget();
    if(p.id==='GK'){fx=.5+(bx-.5)*.2;d=clamp(L+.30,.5,.95);}
    else{q=BLK[p.id];fx=clamp(q[0]+(bx-q[0])*.3,.05,.95);d=clamp(L+q[1],.04,.97);}
    return [P.x0+fx*LW,P.y1-d*LH];
  }
  function oppTargets(){
    var t={},carrier=null,best=1e9,bpx=P.x0+bx*LW,bpy=P.y1-b*LH;
    opp.forEach(function(o){
      var a=oppTarget(o.base);t[o.id]=a;
      if(poss==='them'&&o.base.id!=='GK'){var dd=Math.hypot(a[0]-bpx,a[1]-bpy);if(dd<best){best=dd;carrier=o;}}
    });
    if(carrier)t[carrier.id]=[bpx,bpy-11];
    /* keep every player about 5 yards clear of the others: a few relaxation passes */
    function away(a,c,min,share){
      var dx=a[0]-c[0],dy=a[1]-c[1],d=Math.hypot(dx,dy);
      if(d>=min)return;if(d<.5){dx=1;dy=0;d=1;}
      var k=(min-d)*share;a[0]+=dx/d*k;a[1]+=dy/d*k;
    }
    if(carrier){
      /* the player on the ball stays on it, but stands off our nearest defender */
      var ca=t[carrier.id];
      roster.forEach(function(p){away(ca,pos[p.id],24,1);});
      var ox=ca[0]-bpx,oy=ca[1]-bpy,od=Math.hypot(ox,oy);
      if(od>16){ca[0]=bpx+ox/od*16;ca[1]=bpy+oy/od*16;}
    }
    for(var it=0;it<6;it++){
      opp.forEach(function(o,i){
        if(o===carrier)return;var a=t[o.id];
        roster.forEach(function(p){away(a,pos[p.id],28,1);});
        opp.forEach(function(q,j){if(j!==i)away(a,t[q.id],26,q===carrier?1:.5);});
        a[0]=clamp(a[0],P.x0+12,P.x1-12);a[1]=clamp(a[1],P.y0+12,P.y1-12);
      });
    }
    return t;
  }
  roster.forEach(function(p){p.g=player(svg,'team',p.l);var t=target(p);pos[p.id]=[t[0],t[1]];put(p.g,t[0],t[1]);});
  var opp=roster.map(function(p){return {id:'o'+p.id,base:p,g:player(svg,'opp',p.l)};}),opos={};
  svg.appendChild(bandTxt);
  var t0s=oppTargets();opp.forEach(function(o){opos[o.id]=[t0s[o.id][0],t0s[o.id][1]];put(o.g,opos[o.id][0],opos[o.id][1]);});
  var ball=el('g',{'class':'ballg',tabindex:0,role:'img','aria-label':'Ball. Drag it, or use the arrow keys, to move the team.'},svg);
  el('circle',{r:22,fill:'transparent'},ball);
  var ballDot=el('circle',{r:7,fill:'#fff',stroke:'#ffd23f','stroke-width':3},ball);
  var gapEl=document.getElementById('shapeGap'),chip=document.getElementById('shapeChip'),lineWrap=document.getElementById('lineWrap');
  function draw(){
    var ys=roster.filter(function(p){return p.id!=='GK';}).map(function(p){return pos[p.id][1];}).sort(function(a,c){return a-c;});
    var best=0,bi=1,i;
    for(i=1;i<ys.length;i++){var gp=ys[i]-ys[i-1];if(gp>best){best=gp;bi=i;}}
    var yds=Math.round(best/YD),s=yds<=12?'ok':(yds<=18?'warn':'bad');
    band.setAttribute('y',ys[bi-1].toFixed(1));band.setAttribute('height',best.toFixed(1));band.setAttribute('data-s',s);
    bandTxt.setAttribute('y',(ys[bi-1]+22).toFixed(1));bandTxt.textContent=yds+' yards';
    gapEl.textContent='about '+yds+' yards';chip.setAttribute('data-s',s);
    chip.textContent=s==='ok'?'Connected, everyone can help':(s==='warn'?'Getting stretched':(poss==='us'?'Nobody close to the ball':'Hole in the middle'));
    var show=poss==='us',oy=P.y1-olCur*LH;
    olLine.style.display=show?'':'none';olTxts.forEach(function(e){e.style.display=show?'':'none';});
    olLine.setAttribute('y1',oy.toFixed(1));olLine.setAttribute('y2',oy.toFixed(1));
    olTxts.forEach(function(e,i){e.setAttribute('y',(oy-6+i*10).toFixed(1));});
  }
  function tick(ts){
    var dt=Math.min(.05,((ts-last)/1000)||.016);last=ts;
    var k=reduce?1:1-Math.exp(-dt*7),moving=false;
    roster.forEach(function(p){
      var t=target(p),c=pos[p.id],dx=t[0]-c[0],dy=t[1]-c[1];
      if(Math.abs(dx)>.1||Math.abs(dy)>.1){moving=true;c[0]+=dx*k;c[1]+=dy*k;}else{c[0]=t[0];c[1]=t[1];}
      put(p.g,c[0],c[1]);
    });
    var ots=oppTargets();
    opp.forEach(function(o){
      var t2=ots[o.id],c=opos[o.id],dx=t2[0]-c[0],dy=t2[1]-c[1];
      if(Math.abs(dx)>.1||Math.abs(dy)>.1){moving=true;c[0]+=dx*k;c[1]+=dy*k;}else{c[0]=t2[0];c[1]=t2[1];}
      put(o.g,c[0],c[1]);
    });
    var ot=olTarget();
    if(Math.abs(ot-olCur)>.0005){moving=true;olCur+=(ot-olCur)*k;}else olCur=ot;
    draw();
    raf=moving?requestAnimationFrame(tick):0;
  }
  function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick);}}
  function sync(){
    ballDot.setAttribute('stroke',poss==='us'?'#ffd23f':'#8fc8ff');
    lineWrap.hidden=poss!=='us';
    ['poss','mode','line'].forEach(function(a){
      var cur={poss:poss,mode:mode,line:line}[a];
      root.querySelectorAll('[data-'+a+']').forEach(function(o){o.setAttribute('aria-pressed',o.getAttribute('data-'+a)===cur?'true':'false');});
    });
    kick();
  }
  function setBall(nx,ny){bx=clamp(nx,.04,.96);b=clamp(ny,.04,.96);put(ball,P.x0+bx*LW,P.y1-b*LH);kick();}
  function toSvg(e){var pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(svg.getScreenCTM().inverse());}
  ball.addEventListener('pointerdown',function(e){ball.setPointerCapture(e.pointerId);drag=true;ball.classList.add('drag');e.preventDefault();});
  ball.addEventListener('pointermove',function(e){if(!drag)return;var q=toSvg(e);setBall((q.x-P.x0)/LW,(P.y1-q.y)/LH);});
  ['pointerup','pointercancel'].forEach(function(ev){ball.addEventListener(ev,function(){drag=false;ball.classList.remove('drag');});});
  ball.addEventListener('keydown',function(e){
    var s=.05,m={ArrowUp:[0,s],ArrowDown:[0,-s],ArrowLeft:[-s,0],ArrowRight:[s,0]}[e.key];
    if(m){e.preventDefault();setBall(bx+m[0],b+m[1]);}
  });
  root.querySelectorAll('[data-poss]').forEach(function(x){x.addEventListener('click',function(){poss=x.getAttribute('data-poss');sync();});});
  root.querySelectorAll('[data-mode]').forEach(function(x){x.addEventListener('click',function(){mode=x.getAttribute('data-mode');sync();});});
  root.querySelectorAll('[data-line]').forEach(function(x){x.addEventListener('click',function(){line=x.getAttribute('data-line');sync();});});
  root.querySelectorAll('[data-ball]').forEach(function(x){x.addEventListener('click',function(){
    var v=x.getAttribute('data-ball').split(',');poss=v[0];setBall(parseFloat(v[1]),parseFloat(v[2]));sync();
  });});
  olCur=olTarget();setBall(.5,.5);sync();draw();
})();
