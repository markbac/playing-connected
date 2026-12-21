/* Small still diagrams for the Concepts cards. Each <svg data-mini="name"> is drawn from a spec below.
   The viewBox is 240 x 150 and we attack up the page.
   us/them: [x, y, label]. pass: [x1,y1,x2,y2] (solid arrow). run: [x1,y1,cx,cy,x2,y2] (dashed curved arrow).
   line: [x1,y1,x2,y2,'dash'|'solid'|'link']. txt: [x, y, text]. shade: [x, y, w, h]. goal: draw their box at the top. */
(function(){
var M={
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
    run:[[44,84,44,76,44,66],[96,86,96,78,96,68],[148,86,148,78,148,68],[198,84,198,76,198,66]],
    txt:[[120,124,'one line: drop together, step together','middle']]},
  outside:{line:[[12,8,12,146,'solid']],them:[[78,70]],us:[[100,92,'LB'],[138,112,'DM']],ball:[89,61],
    run:[[78,70,52,52,30,26]],txt:[[230,62,'show him down the line','end']]},
  widenarrow:{line:[[120,10,120,140,'solid']],
    us:[[16,108,'LB'],[48,112,'CB'],[80,112,'CB'],[106,108,'RB'],[16,62,'LM'],[46,70,'DM'],[78,58,'CM'],[106,62,'RM'],
        [142,112,'LB'],[164,114,'CB'],[186,114,'CB'],[208,112,'RB'],[146,86,'LM'],[168,92,'DM'],[190,84,'CM'],[212,86,'RM']],
    ball:[88,50],txt:[[60,22,'with it: wide','middle'],[178,22,'without it: narrow','middle']]},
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
  if(m.shade)el(svg,'rect',{x:m.shade[0],y:m.shade[1],width:m.shade[2],height:m.shade[3],rx:6,fill:'rgba(255,210,63,.16)'});
  (m.line||[]).forEach(function(l){var s=l[4]==='link'?{stroke:'#6ee7a8','stroke-width':2,'stroke-dasharray':'5 4'}:l[4]==='dash'?{stroke:'rgba(255,255,255,.6)','stroke-width':1.6,'stroke-dasharray':'6 5'}:{stroke:'rgba(255,255,255,.75)','stroke-width':2};
    s.x1=l[0];s.y1=l[1];s.x2=l[2];s.y2=l[3];el(svg,'line',s);});
  (m.run||[]).forEach(function(r){el(svg,'path',{d:'M'+r[0]+' '+r[1]+'Q'+r[2]+' '+r[3]+' '+r[4]+' '+r[5],fill:'none',stroke:'#fff','stroke-width':2,'stroke-dasharray':'3 4','stroke-linecap':'round','marker-end':'url(#'+id+')'});});
  (m.pass||[]).forEach(function(p){el(svg,'line',{x1:p[0],y1:p[1],x2:p[2],y2:p[3],stroke:'#fff','stroke-width':2.2,'marker-end':'url(#'+id+')'});});
  function dot(p,team){var g=el(svg,'g',{transform:'translate('+p[0]+' '+p[1]+')'});
    el(g,'circle',{r:9,fill:team?'#ffd23f':'#8fc8ff',stroke:team?'#3a2f00':'#0d2a4a','stroke-width':1.4});
    if(p[2]){var t=el(g,'text',{y:3,'text-anchor':'middle','font-size':p[2].length>2?6.5:7.5,'font-weight':700,fill:'#14211a','font-family':'Barlow, sans-serif'});t.textContent=p[2];}}
  (m.them||[]).forEach(function(p){dot(p,false);});
  (m.us||[]).forEach(function(p){dot(p,true);});
  if(m.ball)el(svg,'circle',{cx:m.ball[0],cy:m.ball[1],r:4,fill:'#fff',stroke:'#111','stroke-width':1});
  (m.txt||[]).forEach(function(x){var t=el(svg,'text',{x:x[0],y:x[1],'text-anchor':x[3]||'middle','font-size':10,'font-weight':600,fill:'#fff','font-family':'Barlow, sans-serif','paint-order':'stroke',stroke:'rgba(0,0,0,.45)','stroke-width':2.5});t.textContent=x[2];});
});
})();
