/* ---------- 7. Where to take risks ---------- */
(function(){
  var root=document.getElementById('thirds'),svg=root.querySelector('svg'),range=root.querySelector('input');
  var zoneEl=root.querySelector('[data-zone]'),advEl=root.querySelector('[data-advice]');
  var P={W:300,H:450,x0:20,x1:280,y0:10,y1:430},LH=P.y1-P.y0;
  pitch(svg,{W:P.W,H:P.H,x0:P.x0,x1:P.x1,y0:P.y0,y1:P.y1,both:true,halfway:true,r:34,stripes:6,box:{bw:140,bh:56,sw:70,sh:20,gw:36}});
  var zs=[
    {n:'Our third',y:P.y0+LH*2/3,h:LH/3,c:'rgba(143,200,255,.28)',a:'Keep it simple. Pass to a teammate or clear it wide. Do not dribble here, because losing it means a shot at our goal.'},
    {n:'Middle third',y:P.y0+LH/3,h:LH/3,c:'rgba(255,210,63,.24)',a:'Keep the ball moving. Pass and move. Take a player on only if a teammate is close enough to cover if you lose it, and never carry it sideways for long.'},
    {n:'Their third',y:P.y0,h:LH/3,c:'rgba(110,231,168,.28)',a:'Be brave. Dribble, try a trick, shoot. If you lose it here, they are a long way from our goal.'}];
  zs.forEach(function(z){
    z.r=el('rect',{x:P.x0,y:z.y,width:P.x1-P.x0,height:z.h,fill:z.c,class:'zone'},svg);
    var t=el('text',{x:P.x0+8,y:z.y+18,class:'zl'},svg);t.textContent=z.n;
  });
  var opp=player(svg,'opp','CM'),me=player(svg,'team','You'),ball=player(svg,'ball');
  function update(){
    var d=range.value/100,y=P.y1-12-d*(LH-24),x=150,zi=d<1/3?0:(d<2/3?1:2),z=zs[zi];
    put(me,x,y);put(ball,x+15,y-9);put(opp,x+14,Math.max(P.y0+16,y-44));
    zs.forEach(function(q,i){q.r.style.opacity=i===zi?1:.35;});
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
