/* Small still diagrams for the Concepts cards. Each <svg data-mini="name"> is drawn from a spec below.
   The viewBox is 240 x 150 and we attack up the page.
   us/them: [x, y, label]. pass: [x1,y1,x2,y2] (solid arrow). run: [x1,y1,cx,cy,x2,y2] (dashed curved arrow; add 'both' for a head at each end).
   line: [x1,y1,x2,y2,'dash'|'solid'|'link']. txt: [x, y, text]. shade: [x, y, w, h]. goal: draw their box at the top. goalB: our box at the bottom.
   area: dashed grid [x,y,w,h]. mg: small goal [x,y,w,h]. n: neutral player or coach [x,y,label]. */
(function(){
var M={
  checkaway:{us:[[60,128,'CB'],[130,64,'CM']],them:[[208,24]],run:[[130,64,150,36,184,28],[186,34,186,84,122,98]],pass:[[68,123,108,104]],ball:[71,121],
    txt:[[230,134,'away first, then short','end']]},
  decoy:{line:[[12,8,12,146,'solid']],us:[[44,80,'LM'],[36,132,'LB']],them:[[66,60]],
    run:[[44,80,76,84,118,64],[66,60,96,52,122,46],[36,132,20,92,28,26]],txt:[[226,112,'he takes the defender,','end'],[226,130,'the space is behind him','end']]},
  goalside:{goalB:true,them:[[120,34]],us:[[120,68,'CB']],ball:[131,25],line:[[120,34,120,132,'dash']],
    txt:[[230,66,'between him','end'],[230,80,'and our goal','end']]},
  shadow:{them:[[70,30,'CB'],[132,92,'DM'],[196,40,'LB']],us:[[96,56,'ST']],ball:[80,38],run:[[128,34,122,56,101,57]],
    shade:[104,64,46,46],txt:[[230,134,'the pass to their DM is blocked','end']]},
  between:{shade:[14,48,212,44],
    them:[[48,36],[98,32],[142,32],[192,36],[48,104],[98,108],[142,108],[192,104]],
    us:[[120,70,'CM'],[118,138,'CB']],pass:[[118,128,119,82]],ball:[130,80],
    txt:[[226,16,'their back four','end'],[226,132,'their midfield','end']]},
  behind:{line:[[16,50,224,50,'dash']],
    them:[[56,50],[104,50],[152,50],[200,52]],
    us:[[136,68,'ST'],[78,128,'CM']],run:[[136,68,150,48,150,18]],pass:[[86,120,148,24]],ball:[90,120],
    txt:[[16,38,'their back line','start']]},
  triangle:{us:[[64,126,'CB'],[120,92,'DM'],[186,112,'RB'],[202,46,'RM']],
    line:[[64,126,120,92,'link'],[120,92,186,112,'link'],[186,112,64,126,'link'],[186,112,202,46,'link'],[202,46,120,92,'link']],
    them:[[92,70],[150,70]],ball:[132,84]},
  givego:{us:[[78,116,'CM'],[142,78,'ST']],them:[[98,84]],
    pass:[[86,110,134,82],[136,70,104,34]],run:[[78,116,62,70,100,34]],ball:[89,107],
    txt:[[160,124,'pass, then go','middle']]},
  thirdman:{us:[[58,132,'CB'],[118,98,'DM'],[184,112,'RM']],them:[[100,74],[218,122]],
    pass:[[66,126,110,102],[124,90,178,42]],run:[[184,112,206,76,180,38]],ball:[69,123]},
  overlap:{line:[[12,8,12,146,'solid']],us:[[52,78,'LM'],[38,132,'LB']],them:[[62,48]],
    run:[[52,78,74,70,98,62],[38,132,20,96,26,36]],ball:[63,69],txt:[[150,124,'full back goes round the outside','middle']]},
  underlap:{line:[[12,8,12,146,'solid']],us:[[28,70,'LM'],[74,132,'LB']],them:[[44,46]],
    run:[[74,132,92,90,78,36]],pass:[[34,62,76,42]],ball:[39,60],txt:[[150,124,'full back goes inside him','middle']]},
  switch:{us:[[44,96,'LB'],[86,104,'CM'],[210,80,'RM']],them:[[52,68],[74,82],[100,86],[62,118],[176,40]],
    pass:[[94,100,200,82]],ball:[97,95],txt:[[150,134,'crowded here, so switch','middle']]},
  cutback:{goal:true,us:[[196,22,'RM'],[150,62,'CM']],them:[[120,18],[146,30],[96,26]],
    run:[[150,112,148,90,150,70]],pass:[[188,24,156,56]],ball:[207,13],txt:[[14,140,'pull it back to the late runner','start']]},
  cover:{them:[[120,40]],us:[[120,72,'1'],[86,98,'2'],[176,104,'3']],ball:[131,31],
    line:[[120,72,86,98,'link'],[120,72,176,104,'link']],
    txt:[[140,76,'delay','start'],[64,120,'cover','middle'],[176,128,'balance','middle']]},
  holdline:{them:[[70,40],[160,34]],us:[[44,84,'LB'],[96,86,'CB'],[148,86,'CB'],[198,84,'RB']],
    line:[[20,86,222,86,'dash']],pass:[],
    run:[[44,62,44,84,44,106,'both'],[96,64,96,86,96,108,'both'],[148,64,148,86,148,108,'both'],[198,62,198,84,198,106,'both']],
    txt:[[120,124,'one line: drop together, step together','middle']]},
  outside:{line:[[12,8,12,146,'solid']],them:[[78,70]],us:[[100,92,'LB'],[138,112,'DM']],ball:[89,61],
    run:[[78,70,52,52,30,26]],txt:[[230,62,'show him down the line','end']]},
  widenarrow:{line:[[120,10,120,140,'solid']],
    us:[[16,108,'LB'],[48,112,'CB'],[80,112,'CB'],[106,108,'RB'],[16,62,'LM'],[46,70,'DM'],[78,58,'CM'],[106,62,'RM'],
        [142,112,'LB'],[164,114,'CB'],[186,114,'CB'],[208,112,'RB'],[146,86,'LM'],[168,92,'DM'],[190,84,'CM'],[212,86,'RM']],
    ball:[88,50],txt:[[60,22,'with it: wide','middle'],[178,22,'without it: narrow','middle']]},
  /* ---- drills ---- */
  dhub:{area:[[36,14,168,124]],us:[[70,128,'CB'],[196,112,'RB'],[196,34,'RM'],[44,58,'LB'],[122,78,'DM']],them:[[98,66],[150,96]],
    line:[[70,128,122,78,'link'],[122,78,196,112,'link'],[196,112,70,128,'link']],pass:[[78,122,114,84],[130,74,186,38]],ball:[81,128],
    txt:[[120,10,'through the DM, out to a third: 1 point','middle']]},
  dwide:{line:[[80,8,80,142,'dash'],[160,8,160,142,'dash']],
    us:[[20,56,''],[220,60,''],[120,40,''],[52,112,''],[188,112,''],[120,96,'DM']],them:[[100,70],[140,72],[150,116]],ball:[131,98],
    txt:[[40,18,'wide lane','middle'],[200,18,'wide lane','middle'],[120,142,'a goal needs both wide lanes filled','middle']]},
  dslide:{mg:[[2,20,4,26],[234,20,4,26]],line:[[20,60,236,60,'dash']],
    them:[[60,30],[110,24],[160,26],[212,40],[100,70],[150,72]],
    us:[[98,110,'LB'],[140,114,'CB'],[180,112,'CB'],[214,96,'RB'],[108,84,'LM'],[148,88,'DM'],[182,82,'CM'],[214,68,'RM']],ball:[218,47],
    run:[[64,104,78,96,90,100],[64,80,80,74,96,80]],txt:[[8,142,'slide across with every pass','start']]},
  dpress:{goal:true,them:[[120,18],[96,46],[146,46],[42,62],[204,58]],
    us:[[140,88,'ST'],[96,92,'ST'],[52,122,'LM'],[110,128,'DM'],[160,126,'CM'],[206,110,'RM']],
    pass:[[152,48,194,56]],run:[[140,88,168,84,176,64],[206,110,214,88,208,70]],ball:[200,62],
    txt:[[16,144,'trigger: the pass to their full back','start']]},
  dover:{goal:true,area:[[6,6,96,140]],them:[[60,44],[150,30],[120,14]],us:[[52,74,'LM'],[30,120,'LB'],[140,52,'ST']],
    run:[[30,120,10,70,24,30],[52,74,70,66,84,56]],pass:[[84,56,36,30]],ball:[63,77],
    txt:[[230,140,'carry in, he goes round','end']]},
  dpair:{goal:true,line:[[20,50,220,50,'dash']],them:[[96,46],[150,46],[120,14]],
    us:[[104,76,'ST'],[152,74,'ST'],[124,130,'CM']],run:[[104,76,92,92,100,104],[152,74,196,62,174,30]],pass:[[128,124,168,38]],ball:[135,129],
    txt:[[230,98,'one short, one long','end']]},
  dline:{goalB:true,n:[[120,14,'P']],them:[[64,52],[120,48],[178,54]],
    line:[[20,74,220,74,'dash']],us:[[44,76,'LB'],[96,78,'CB'],[146,78,'CB'],[196,76,'RB']],
    run:[[96,58,96,78,96,99,'both'],[146,58,146,78,146,99,'both']],
    txt:[[232,98,'Step! Drop!','end'],[12,28,'one voice runs the line','start']]},
  dsix:{line:[[0,75,240,75,'solid']],them:[[70,58],[150,52],[190,90],[60,110]],
    us:[[120,96,''],[100,42,'ST'],[176,30,'ST'],[40,70,'LM'],[210,64,'RM']],ball:[126,98],pass:[[124,90,104,50],[108,40,168,30]],
    run:[[40,70,30,40,52,20],[210,64,220,40,206,22]],txt:[[8,130,'win it: score in 6 passes','start'],[8,144,'lose it: win it back in 6 seconds','start']]},
  drecover:{goalB:true,them:[[96,40],[156,44]],us:[[120,44,''],[180,46,''],[128,14,'DM']],ball:[89,47],
    run:[[120,44,98,84,108,112],[180,46,170,92,148,112],[128,14,140,40,126,82]],txt:[[8,142,'turn, run inside his line','start']]},
  dcorner:{goal:true,n:[[226,12,'']],us:[[150,66,''],[124,72,''],[96,68,''],[120,104,'']],them:[[106,28],[128,26],[150,30],[92,36]],
    run:[[150,66,150,46,144,22],[124,72,124,50,120,32],[96,68,90,44,94,22]],ball:[216,16],
    txt:[[120,128,'edge of the box: the second ball','middle']]},
  rondo5:{area:[[64,24,112,108]],us:[[120,24,''],[176,60,''],[166,132,''],[74,132,''],[64,62,'']],them:[[108,80],[140,90]],
    pass:[[166,128,128,30]],ball:[162,128],txt:[[8,14,'split pass: 1 point','start']]},
  rondodm:{area:[[64,24,112,108]],us:[[120,24,''],[176,78,''],[120,132,''],[64,78,''],[120,78,'DM']],them:[[94,56],[146,100]],
    pass:[[120,124,120,86],[128,74,168,78]],ball:[122,128],line:[[64,78,120,78,'link'],[120,24,120,78,'link']],txt:[[8,14,'through the','start'],[8,27,'middle: 2 points','start']]},
  rondotr:{area:[[10,30,96,90],[134,30,96,90]],us:[[20,40,''],[96,40,''],[96,110,''],[20,110,''],[40,86,'']],them:[[164,60],[200,90],[52,58],[72,80]],
    pass:[[60,62,150,66]],ball:[58,66],txt:[[120,142,'win it, play it into the other box','middle']]},
  curved:{line:[[16,56,224,56,'dash']],them:[[56,56],[110,56],[196,58]],us:[[206,82,'ST'],[64,130,'CM']],
    run:[[206,82,160,72,150,26]],pass:[[72,124,146,32]],ball:[75,121],txt:[[16,44,'their back line','start']]}
};
var NS='http://www.w3.org/2000/svg';
function el(p,t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e;}
[].forEach.call(document.querySelectorAll('svg[data-mini]'),function(svg){
  var m=M[svg.getAttribute('data-mini')];if(!m)return;var id='mh-'+svg.getAttribute('data-mini');
  svg.setAttribute('viewBox','0 0 240 150');
  var d=el(svg,'defs',{}),mk=el(d,'marker',{id:id,viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:6,markerHeight:6,orient:'auto-start-reverse'});
  el(mk,'path',{d:'M0 0L10 5L0 10z',fill:'#fff'});
  el(svg,'rect',{width:240,height:150,rx:8,'class':'g-bg'});
  if(m.goal){el(svg,'rect',{x:60,y:-2,width:120,height:48,'class':'g-line'});el(svg,'rect',{x:96,y:-2,width:48,height:16,'class':'g-line'});el(svg,'line',{x1:0,y1:2,x2:240,y2:2,'class':'g-line'});}
  if(m.goalB){el(svg,'rect',{x:60,y:102,width:120,height:50,'class':'g-line'});el(svg,'rect',{x:96,y:134,width:48,height:18,'class':'g-line'});el(svg,'line',{x1:0,y1:148,x2:240,y2:148,'class':'g-line'});}
  (m.area||[]).forEach(function(r){el(svg,'rect',{x:r[0],y:r[1],width:r[2],height:r[3],rx:3,fill:'none',stroke:'rgba(255,255,255,.7)','stroke-width':1.6,'stroke-dasharray':'2 5','stroke-linecap':'round'});});
  (m.mg||[]).forEach(function(r){el(svg,'rect',{x:r[0],y:r[1],width:r[2],height:r[3],fill:'none',stroke:'#fff','stroke-width':2.2});});
  if(m.shade)el(svg,'rect',{x:m.shade[0],y:m.shade[1],width:m.shade[2],height:m.shade[3],rx:6,fill:'rgba(255,210,63,.16)'});
  (m.line||[]).forEach(function(l){var s=l[4]==='link'?{stroke:'#6ee7a8','stroke-width':2,'stroke-dasharray':'5 4'}:l[4]==='dash'?{stroke:'rgba(255,255,255,.6)','stroke-width':1.6,'stroke-dasharray':'6 5'}:{stroke:'rgba(255,255,255,.75)','stroke-width':2};
    s.x1=l[0];s.y1=l[1];s.x2=l[2];s.y2=l[3];el(svg,'line',s);});
  (m.run||[]).forEach(function(r){var a={d:'M'+r[0]+' '+r[1]+'Q'+r[2]+' '+r[3]+' '+r[4]+' '+r[5],fill:'none',stroke:'#fff','stroke-width':2,'stroke-dasharray':'3 4','stroke-linecap':'round','marker-end':'url(#'+id+')'};if(r[6]==='both')a['marker-start']='url(#'+id+')';el(svg,'path',a);});
  (m.pass||[]).forEach(function(p){el(svg,'line',{x1:p[0],y1:p[1],x2:p[2],y2:p[3],stroke:'#fff','stroke-width':2.2,'marker-end':'url(#'+id+')'});});
  function dot(p,team){var g=el(svg,'g',{transform:'translate('+p[0]+' '+p[1]+')'});
    el(g,'circle',{r:9,fill:team?'#ffd23f':'#8fc8ff',stroke:team?'#3a2f00':'#0d2a4a','stroke-width':1.4});
    if(p[2]){var t=el(g,'text',{y:3,'text-anchor':'middle','font-size':p[2].length>2?6.5:7.5,'font-weight':700,fill:'#14211a','font-family':'Barlow, sans-serif'});t.textContent=p[2];}}
  (m.them||[]).forEach(function(p){dot(p,false);});
  (m.us||[]).forEach(function(p){dot(p,true);});
  (m.n||[]).forEach(function(p){var g=el(svg,'g',{transform:'translate('+p[0]+' '+p[1]+')'});el(g,'circle',{r:8,fill:'#fff',stroke:'#333','stroke-width':1.2});if(p[2]){var t=el(g,'text',{y:3,'text-anchor':'middle','font-size':7,'font-weight':700,fill:'#14211a','font-family':'Barlow, sans-serif'});t.textContent=p[2];}});
  if(m.ball)el(svg,'circle',{cx:m.ball[0],cy:m.ball[1],r:4,fill:'#fff',stroke:'#111','stroke-width':1});
  (m.txt||[]).forEach(function(x){var t=el(svg,'text',{x:x[0],y:x[1],'text-anchor':x[3]||'middle','font-size':10,'font-weight':600,fill:'#fff','font-family':'Barlow, sans-serif','paint-order':'stroke',stroke:'rgba(0,0,0,.45)','stroke-width':2.5});t.textContent=x[2];});
});
})();
