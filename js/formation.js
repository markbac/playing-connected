/* Our 4-4-2: phases and player roles. */
(function(){
var svg=document.getElementById('svg442');if(!svg)return;
var ROLES={"GK": {"name": "Goalkeeper", "out": "Organise the team and set the line. Stand off the goal line, ready to sweep up balls played in behind. Read crosses early and shout.", "in": "Be the first passer and a free player: take a back pass, play it short to a centre back, or choose a long kick only when the team is ready to move up. Never be rushed.", "near": "The back four and the holding midfielder. Stay within about 15 yards of the centre backs."}, "LB": {"name": "Left back", "out": "When the ball is on the far side, tuck in towards the middle and stay level with the centre backs. When it is on our side, delay and let the winger and midfielder help. Never get tackle-happy.", "in": "Give width in build-up. Go forward when there is cover behind you, but one full back always stays level with the centre backs as part of the safety net. Overlap into zone 16 or 18 when the winger cuts in.", "near": "Your winger and the nearest centre back. You three form a triangle."}, "RB": {"name": "Right back", "out": "When the ball is on the far side, tuck in towards the middle and stay level with the centre backs. When it is on our side, delay and let the winger and midfielder help. Never get tackle-happy.", "in": "Give width in build-up. Go forward when there is cover behind you, but one full back always stays level with the centre backs as part of the safety net. Overlap into zone 16 or 18 when the winger cuts in.", "near": "Your winger and the nearest centre back. You three form a triangle."}, "CB": {"name": "Centre back", "out": "Work as a pair: one delays or steps to the ball, the other covers behind and to the side. Drop to the edge of our box when they have the ball, but step up with the team when the ball goes back. Stay on your feet.", "in": "Split wide in build-up and show for the keeper. Scan, then break the first line: into the holding midfielder or into the half-space. If there is nothing on, pass sideways or back. When we attack, stay back as the safety net.", "near": "Your centre-back partner, then the holding midfielder in front of you."}, "DM": {"name": "Holding midfielder", "out": "Screen the space in front of the centre backs, the pocket. Do not get dragged back into the defence. Cover the centre backs, and stay about 15 yards from them and from the central midfielder.", "in": "Show for the ball in the pocket, side-on, and play forward or switch the play. Be the safety net with the centre backs when we attack, so a lost ball does not become a chance.", "near": "The two centre backs and the central midfielder. You are the link between defence and midfield."}, "CM": {"name": "Central midfielder", "out": "Stay within about 15 yards of the holding midfielder and the strikers. You are the bridge, so the midfield does not split. Squeeze the ball side and keep the middle closed.", "in": "Link play: support the wide player, move into the half-space, and arrive late on the edge of their box (zone 14) ready for a cut-back. Do not go forward with the strikers and leave a hole behind.", "near": "The holding midfielder behind you, the wide midfielders beside you and the strikers in front."}, "LM": {"name": "Left midfielder", "out": "Tuck in and protect the half-space. Show the opponent outside. Track the full back running on the outside and help your own full back. Recover quickly when we lose it.", "in": "Give width and get on the ball early. Play early, or run in behind, or pass. Do not dribble sideways along the touchline. When the ball is on the other side, come in towards the far post.", "near": "Your full back behind you and your central midfielder beside you."}, "RM": {"name": "Right midfielder", "out": "Tuck in and protect the half-space. Show the opponent outside. Track the full back running on the outside and help your own full back. Recover quickly when we lose it.", "in": "Give width and get on the ball early. Play early, or run in behind, or pass. Do not dribble sideways along the touchline. When the ball is on the other side, come in towards the far post.", "near": "Your full back behind you and your central midfielder beside you."}, "ST": {"name": "Striker", "out": "Press as a pair. Cut off the pass to their holding player and show the ball to one side, so the midfield can squeeze. One striker stays in our half and one is near the halfway line, depending on how deep their back line sits.", "in": "One drops between their lines to link, side-on. The other threatens in behind. When the ball goes wide, both run: near post and penalty spot. Do not both stand square on the halfway line.", "near": "Each other. You are a partnership: one drops, one runs."}},PL=[{"id": "GK", "l": "GK", "role": "GK"}, {"id": "LB", "l": "LB", "role": "LB"}, {"id": "LCB", "l": "CB", "role": "CB"}, {"id": "RCB", "l": "CB", "role": "CB"}, {"id": "RB", "l": "RB", "role": "RB"}, {"id": "DM", "l": "DM", "role": "DM"}, {"id": "LM", "l": "LM", "role": "LM"}, {"id": "CM", "l": "CM", "role": "CM"}, {"id": "RM", "l": "RM", "role": "RM"}, {"id": "ST1", "l": "ST", "role": "ST"}, {"id": "ST2", "l": "ST", "role": "ST"}];
var P={W:420,H:600,x0:40,x1:380,y0:20,y1:580};
pitch(svg,{W:420,H:600,x0:40,x1:380,y0:20,y1:580,both:true,halfway:true,lanes:true,box:{bw:190,bh:84,sw:90,sh:28,gw:44}});
var PH=[
 {k:'def',ball:[256,284],label:'They have the ball',note:'They have the ball. We drop together into a compact block: back four around the edge of our box, the holding midfielder in the pocket, the midfield narrow, and the strikers about 15 yards ahead.',
  pos:{GK:[210,548],LB:[105,478],LCB:[172,490],RCB:[248,490],RB:[315,478],DM:[210,428],LM:[95,378],CM:[190,372],RM:[325,380],ST1:[170,302],ST2:[245,306]}},
 {k:'build',ball:[224,536],label:'We build from the back',note:'We have the ball and are building. The back four spread, the keeper is in play, the holding midfielder offers in the pocket, the wide players stay high and wide, one striker drops into our half and the other stays near halfway.',
  pos:{GK:[210,545],LB:[65,462],LCB:[150,498],RCB:[270,498],RB:[355,458],DM:[210,422],LM:[70,302],CM:[258,352],RM:[352,300],ST1:[182,335],ST2:[238,288]}},
 {k:'att',ball:[366,151],label:'We attack with a safety net',note:'We are attacking down the right. The winger has it wide, the full back overlaps, the strikers go to the near post and penalty spot, the far-side winger comes in to the far post and the central midfielder arrives on the edge of the area. Centre backs, holding midfielder and left back stay back.',
  pos:{GK:[210,478],LB:[105,378],LCB:[168,390],RCB:[252,390],RB:[342,232],DM:[210,340],LM:[145,82],CM:[228,172],RM:[352,160],ST1:[212,98],ST2:[276,76]}}
];
/* The opposition attack down the screen, so their right side is on our left.
   Each shape lists eleven players in the same order for every phase: [label,x,y]. */
var OPP={
 '442':{label:'4-4-2',note:'Like for like: every player has a direct opponent. Our holding midfielder is the free player between their strikers and their midfield, so get the ball to him.',
  def:[['GK',210,40],['RB',85,170],['CB',165,150],['CB',255,150],['LB',335,172],['RM',75,330],['CM',175,262],['CM',250,272],['LM',345,320],['ST',160,440],['ST',262,445]],
  build:[['GK',210,60],['RB',90,245],['CB',170,235],['CB',250,232],['LB',330,245],['RM',85,360],['CM',170,375],['CM',250,385],['LM',338,365],['ST',175,455],['ST',250,452]],
  att:[['GK',210,36],['RB',118,72],['CB',180,62],['CB',242,60],['LB',338,128],['RM',140,165],['CM',190,140],['CM',262,158],['LM',310,178],['ST',190,268],['ST',250,276]]},
 '433':{label:'4-3-3',note:'Three in central midfield against our two. When they have the ball our far-side winger tucks in and our strikers screen their holding player. Their wingers pin our full backs, so only one full back goes forward.',
  def:[['GK',210,40],['RB',80,200],['CB',165,150],['CB',255,150],['LB',340,205],['DM',210,215],['CM',150,275],['CM',250,272],['RW',72,420],['ST',215,460],['LW',348,420]],
  build:[['GK',210,60],['RB',85,250],['CB',170,232],['CB',250,230],['LB',335,250],['DM',215,328],['CM',160,372],['CM',270,382],['RW',110,450],['ST',210,470],['LW',310,450]],
  att:[['GK',210,36],['RB',118,72],['CB',180,62],['CB',242,60],['LB',338,128],['DM',190,145],['CM',140,175],['CM',272,150],['RW',100,262],['ST',215,272],['LW',318,268]]},
 '352':{label:'3-5-2',note:'Three centre backs against our two strikers, and wing backs for width. Our wide midfielders track their wing backs. When we build, only their two strikers press our back four, so a full back is nearly always free.',
  def:[['GK',210,40],['CB',140,165],['CB',210,150],['CB',280,165],['RWB',65,330],['CM',155,270],['DM',210,220],['CM',250,272],['LWB',355,320],['ST',175,445],['ST',255,448]],
  build:[['GK',210,60],['CB',140,240],['CB',210,228],['CB',280,240],['RWB',80,360],['CM',165,375],['DM',215,328],['CM',272,385],['LWB',345,365],['ST',170,455],['ST',252,452]],
  att:[['GK',210,36],['CB',175,70],['CB',236,58],['CB',300,100],['RWB',110,110],['CM',180,160],['DM',250,138],['CM',305,188],['LWB',345,128],['ST',200,262],['ST',255,270]]}
};
var form='442';
var opp=OPP[form].def.map(function(d){var g=player(svg,'opp',d[0]);return {g:g,t:g.querySelector('text')};});
var actors=PL.map(function(p){var g=player(svg,'team',p.l);g.insertBefore(el('circle',{r:19,fill:'transparent'}),g.firstChild);g.setAttribute('tabindex','0');g.setAttribute('role','button');g.style.cursor='pointer';g.setAttribute('aria-label',ROLES[p.role].name+' ('+p.id+')');return {id:p.id,role:p.role,g:g};});
var ball=player(svg,'ball');
var cur=0,sel='DM',raf=0;
var seg=document.getElementById('phase442'),noteEl=document.getElementById('phaseNote442'),roleEl=document.getElementById('role442');
var oseg=document.getElementById('opp442'),onote=document.getElementById('oppNote442');
var obtns=['442','433','352'].map(function(k){var b=document.createElement('button');b.type='button';b.className='btn';b.textContent=OPP[k].label;b.setAttribute('aria-pressed',k===form?'true':'false');b.addEventListener('click',function(){form=k;obtns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});setPhase(cur);});oseg.appendChild(b);return b;});
function oppPos(i){return OPP[form][PH[i].k];}
var btns=PH.map(function(ph,i){var b=document.createElement('button');b.type='button';b.className='btn';b.textContent=ph.label;b.setAttribute('aria-pressed',i===0?'true':'false');b.addEventListener('click',function(){setPhase(i);});seg.appendChild(b);return b;});
function place(pos,op){actors.forEach(function(a){put(a.g,pos[a.id][0],pos[a.id][1]);});opp.forEach(function(o,j){put(o.g,op[j][1],op[j][2]);});}
function xyOf(g,fb){var mm=/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(g.getAttribute('transform')||'');return mm?[+mm[1],+mm[2]]:fb;}
function ballFor(i,pos){if(i===2)return [pos.RM[0]+14,pos.RM[1]-9];return [210+14,0];}
function setPhase(i){
  cancelAnimationFrame(raf);var from={},to=PH[i].pos,k;
  actors.forEach(function(a){var m=a.g.getAttribute('transform')||'';var mm=/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(m);from[a.id]=mm?[+mm[1],+mm[2]]:to[a.id];});
  cur=i;btns.forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false');});noteEl.textContent=PH[i].note;onote.textContent=OPP[form].note;
  var op=oppPos(i),ofrom=opp.map(function(o,j){return xyOf(o.g,[op[j][1],op[j][2]]);});
  opp.forEach(function(o,j){o.t.textContent=op[j][0];o.g.setAttribute('aria-label','Their '+op[j][0]);});
  var bp=PH[i].ball;
  var bf=ball.getAttribute('transform')||'';var bm=/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(bf);var b0=bm?[+bm[1],+bm[2]]:bp;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){place(to,op);put(ball,bp[0],bp[1]);return;}
  var t0=0;function step(ts){if(!t0)t0=ts;var u=Math.min(1,(ts-t0)/700);u=u*u*(3-2*u);
    actors.forEach(function(a){put(a.g,from[a.id][0]+(to[a.id][0]-from[a.id][0])*u,from[a.id][1]+(to[a.id][1]-from[a.id][1])*u);});
    opp.forEach(function(o,j){put(o.g,ofrom[j][0]+(op[j][1]-ofrom[j][0])*u,ofrom[j][1]+(op[j][2]-ofrom[j][1])*u);});
    put(ball,b0[0]+(bp[0]-b0[0])*u,b0[1]+(bp[1]-b0[1])*u);
    if(u<1)raf=requestAnimationFrame(step);}
  raf=requestAnimationFrame(step);
}
function pick(id){sel=id;var a=actors.filter(function(x){return x.id===id;})[0],r=ROLES[a.role];
  actors.forEach(function(x){x.g.classList.toggle('sel',x.id===id);x.g.setAttribute('aria-pressed',x.id===id?'true':'false');});
  roleEl.innerHTML='<h4>'+r.name+'</h4><p><span class="lab">Without the ball</span>'+r.out+'</p><p><span class="lab">With the ball</span>'+r.in+'</p><p><span class="lab">Stay close to</span>'+r.near+'</p>';}
actors.forEach(function(a){a.g.addEventListener('click',function(){pick(a.id);});a.g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(a.id);}});});
place(PH[0].pos,oppPos(0));opp.forEach(function(o,j){o.g.setAttribute('aria-label','Their '+oppPos(0)[j][0]);});put(ball,PH[0].ball[0],PH[0].ball[1]);noteEl.textContent=PH[0].note;onote.textContent=OPP[form].note;pick('DM');
})();
