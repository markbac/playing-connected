/* ---------- 7. Where to take risks ---------- */
(function(){
  var root=document.getElementById('thirds'),svg=root.querySelector('svg'),range=root.querySelector('input');
  var zoneEl=root.querySelector('[data-zone]'),advEl=root.querySelector('[data-advice]');
  var P={W:384,H:540,x0:44,x1:364,y0:10,y1:520},LW=P.x1-P.x0,LH=P.y1-P.y0;
  pitch(svg,{W:P.W,H:P.H,x0:P.x0,x1:P.x1,y0:P.y0,y1:P.y1,both:true,halfway:true,r:40,stripes:6,box:{bw:180,bh:90,sw:90,sh:30,gw:40}});
  var zs=[
    {n:'Our third',y:P.y0+LH*2/3,h:LH/3,c:'rgba(143,200,255,.28)',a:'Keep it simple. Pass to a teammate or clear it wide. Do not dribble here, because losing it means a shot at our goal.'},
    {n:'Middle third',y:P.y0+LH/3,h:LH/3,c:'rgba(255,210,63,.24)',a:'Keep the ball moving. Pass and move. Take a player on only if a teammate is close enough to cover if you lose it, and never carry it sideways for long.'},
    {n:'Their third',y:P.y0,h:LH/3,c:'rgba(110,231,168,.28)',a:'Be brave. Dribble, try a trick, shoot. If you lose it here, they are a long way from our goal.'}];
  zs.forEach(function(z){
    z.r=el('rect',{x:P.x0,y:z.y,width:P.x1-P.x0,height:z.h,fill:z.c,class:'zone'},svg);
    /* zone names sit in a strip beside the touchline, so no player can cover them */
    z.b=el('rect',{x:8,y:z.y+3,width:26,height:z.h-6,rx:6,fill:z.c,class:'zone'},svg);
    var cy=z.y+z.h/2;z.t=el('text',{x:21,y:cy,transform:'rotate(-90 21 '+cy+')','text-anchor':'middle','dominant-baseline':'central',class:'zl'},svg);z.t.textContent=z.n;
  });
  /* Both teams move as blocks with the ball. Depth is in yards from our goal line (0 to 90); x is the share of the pitch width from the left.
     We attack upwards. Each rule gives [x, depth from the ball's depth B]. */
  var c=clamp;
  var US=[
    ['GK',function(B){return [.5,c(B-45,3,22)];}],
    ['LB',function(B){return [.1,c(B-19,14,58)];}],['CB',function(B){return [.36,c(B-22,11,55)];}],['CB',function(B){return [.64,c(B-22,11,55)];}],['RB',function(B){return [.9,c(B-19,14,58)];}],
    ['DM',function(B){return [.62,c(B-10,18,70)];}],
    /* You are the central midfielder on the ball */
    ['LM',function(B){return [.08,c(B+6,26,82)];}],['RM',function(B){return [.92,c(B+6,26,82)];}],
    ['ST',function(B,L){return [.36,Math.min(c(B+22,34,84),L-1.5)];}],['ST',function(B,L){return [.64,Math.min(c(B+20,34,84),L-1.5)];}]];
  /* their block sits goal-side of the ball: strikers, then midfield, then the back four, and their nearest midfielder presses */
  var THEM=[
    ['GK',function(B){return [.5,c(B+40,72,88)];}],
    ['RB',function(B,L){return [.1,L-1];}],['CB',function(B,L){return [.37,L];}],['CB',function(B,L){return [.63,L];}],['LB',function(B,L){return [.9,L-1];}],
    ['RM',function(B){return [.12,c(B+15,28,76)];}],['CM',function(B){return [.53,Math.min(B+7,86)];}],['CM',function(B){return [.33,c(B+16,30,76)];}],['LM',function(B){return [.88,c(B+15,28,76)];}],
    ['ST',function(B){return [.36,c(B+6,16,64)];}],['ST',function(B){return [.66,c(B+6,16,64)];}]];
  function backLine(B){return c(B+30,42,82);}
  function toXY(f,dep){return [P.x0+f*LW,P.y1-dep/90*LH];}
  var them=THEM.map(function(r){return {r:r,g:player(svg,'opp',r[0])};});
  var us=US.map(function(r){return {r:r,g:player(svg,'team',r[0])};});
  var me=player(svg,'team','You'),ball=player(svg,'ball');
  function update(){
    var d=range.value/100,B=8+d*76,L=backLine(B),zi=d<1/3?0:(d<2/3?1:2),z=zs[zi];
    var me0=toXY(.5,B),all=[];
    them.forEach(function(o){var v=o.r[1](B,L);o.p=toXY(v[0],v[1]);all.push(o);});
    us.forEach(function(o){var v=o.r[1](B,L);o.p=toXY(v[0],v[1]);all.push(o);});
    /* keep everyone about 4 yards apart, and clear of the player on the ball */
    for(var it=0;it<8;it++){
      all.forEach(function(a,i){
        all.forEach(function(b,j){if(j<=i)return;var dx=b.p[0]-a.p[0],dy=b.p[1]-a.p[1],dd=Math.hypot(dx,dy)||1;
          if(dd<26){var k=(26-dd)/2;a.p[0]-=dx/dd*k;a.p[1]-=dy/dd*k;b.p[0]+=dx/dd*k;b.p[1]+=dy/dd*k;}});
        var mx=a.p[0]-me0[0],my=a.p[1]-me0[1],md=Math.hypot(mx,my)||1;
        if(md<30){a.p[0]+=mx/md*(30-md);a.p[1]+=my/md*(30-md);}
        a.p[0]=c(a.p[0],P.x0+12,P.x1-12);a.p[1]=c(a.p[1],P.y0+12,P.y1-12);
      });
    }
    all.forEach(function(o){put(o.g,o.p[0],o.p[1]);});
    put(me,me0[0],me0[1]);put(ball,me0[0]+14,me0[1]-9);
    zs.forEach(function(q,i){var o=i===zi?1:.35;q.r.style.opacity=o;q.b.style.opacity=o;q.t.style.opacity=i===zi?1:.7;});
    zoneEl.textContent=z.n;advEl.textContent=z.a;range.setAttribute('aria-valuetext',z.n);
  }
  range.addEventListener('input',update);update();
})();
/* ---------- names for the pitch ---------- */
(function(){
  var svg=document.getElementById('mapSvg');
  pitch(svg,{W:420,H:600,x0:40,x1:380,y0:20,y1:580,both:true,halfway:true,lanes:true,box:{bw:190,bh:84,sw:90,sh:28,gw:44},
    zones:[[78,76,'16'],[210,76,'17'],[342,76,'18'],[78,168,'13'],[210,168,'14'],[342,168,'15']]});
  [20+560/3,20+560*2/3].forEach(function(y){el('line',{x1:40,x2:380,y1:y,y2:y,stroke:'#fff','stroke-width':2,'stroke-dasharray':'6 5',opacity:.75},svg);});
  [['Attacking third',34],['Midfield battle zone',254],['Defensive third',414],['Build-up zone',506]].forEach(function(a){
    var t=el('text',{x:372,y:a[1]+ (a[0]==='Attacking third'?220:0)-(a[0]==='Attacking third'?220:0),'text-anchor':'end',class:'zl'},svg);t.textContent=a[0];});
})();
