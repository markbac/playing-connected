/* Animated scenes. Needs core.js. */
/* ---------- 2. Delay and deny ---------- */
var DB={A:[200,100],B:[110,74],X1:[60,96],X2:[345,100],X3:[165,48],X4:[265,52],X5:[70,22],X6:[160,18],X7:[245,18],X8:[335,25]};
var DS3={B:[120,100],X1:[60,118],X2:[343,125],X3:[160,74],X4:[262,74],X5:[70,36],X6:[160,34],X7:[245,34],X8:[335,40]};
var DS55={B:[118,150],X1:[62,150],X2:[340,160],X3:[150,110],X4:[250,100],X5:[75,60],X6:[165,55],X7:[250,55],X8:[330,60]};
var DS1={B:[112,250],X1:[62,235],X2:[330,215],X3:[150,190],X4:[250,170],X5:[80,110],X6:[165,105],X7:[250,105],X8:[330,110]};
var DNOTE0='Their attacker runs at us with his team coming up behind him. Our first defender (D1) faces him, with cover (D2) behind and to the side.';
scene('delay',{
  pitch:{W:400,H:460,x0:30,x1:370,y0:10,y1:420,openTop:true,box:{bw:190,bh:100,sw:90,sh:32,gw:44}},
  actors:[{id:'A',kind:'opp',l:'ST'}].concat(OA('B:ST X1:RM X2:LM X3:CM X4:CM'),[
    {id:'GK',kind:'team',l:'GK'},{id:'LB',kind:'team',l:'LB'},{id:'RB',kind:'team',l:'RB'},{id:'H',kind:'team',l:'DM'},{id:'D',kind:'team',l:'D1'},{id:'C',kind:'team',l:'D2'},{id:'M',kind:'team',l:'CM'},{id:'ball',kind:'ball'}]),
  modes:{
    dive:{label:'Dive in',dur:9500,
      links:[{a:'D',b:'C',c:'ok',t0:0,t1:.28}],
      keys:[
        S(DB,{t:0,GK:[200,402],D:[200,225],C:[285,262],M:[335,170],LB:[110,235],RB:[345,250],H:[160,165],ball:[200,116],note:DNOTE0}),
        S(DS3,{t:.3,A:[200,165],D:[200,205],C:[285,285],LB:[112,245],RB:[348,262],H:[162,170],M:[322,215],ball:[200,181],note:'D1 gets impatient and rushes in.'}),
        {t:.42,A:[200,180],D:[205,188],ball:[200,196]},
        S(DS55,{t:.55,A:[160,215],D:[212,205],LB:[112,255],RB:[345,270],H:[202,160],ball:[154,226],note:'One dropped shoulder and he is past. D1 has gone to ground and cannot recover.'}),
        {t:.75,A:[150,300],D:[195,250],C:[245,305],M:[292,262],LB:[125,290],RB:[335,300],H:[168,232],ball:[146,312],note:'The cover is too late. Only the keeper is left to beat.'},
        {t:.9,GK:[194,392],A:[158,335],D:[192,285],ball:[160,342]},
        S(DS1,{t:1,GK:[196,396],A:[165,360],D:[190,300],C:[225,330],M:[260,300],LB:[140,345],RB:[320,330],H:[170,262],ball:[214,432],note:'Shot on goal. One rushed tackle did all of this.'})]},
    delay:{label:'Delay and deny',dur:8000,
      links:[{a:'D',b:'C',c:'ok',t0:0,t1:1},{a:'C',b:'M',c:'ok',t0:.55,t1:1}],
      keys:[
        S(DB,{t:0,GK:[200,402],D:[200,225],C:[285,262],M:[335,170],LB:[110,235],RB:[345,250],H:[160,165],ball:[200,116],note:DNOTE0}),
        S(DS3,{t:.3,A:[200,165],D:[200,215],C:[258,272],LB:[112,245],RB:[348,262],H:[165,175],M:[305,225],ball:[200,181],note:'D1 backs off a few steps and stays on his feet. D2 gets into cover position.'}),
        S(DS55,{t:.55,GK:[202,396],A:[240,215],D:[222,240],LB:[115,250],RB:[345,270],H:[180,190],C:[255,292],M:[285,236],ball:[246,227],note:'D1 stands side-on and shows him towards the help. Our midfielder is tracking back.'}),
        {t:.8,A:[250,240],D:[230,256],C:[255,288],M:[272,250],LB:[120,275],RB:[340,275],H:[190,205],ball:[258,252],note:'Three of us around him, and the others have tracked their runners. Every route is shut.'},
        S(DS1,{t:1,A:[256,246],D:[236,264],C:[255,290],M:[268,262],LB:[122,285],RB:[335,270],H:[195,212],ball:[266,266],note:'Heavy touch, and we win it. Delay, deny, then win it.'})]}
  }});

/* ---------- 3. Play out from the back ---------- */
var PB={g:[210,40],rb:[70,172],c1:[160,160],c2:[255,162],lb:[350,172],rm:[80,262],m1:[165,262],m2:[290,262],lm:[350,262],s1:[240,335],s2:[160,338]};
scene('playout',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:10,y1:480,both:true,halfway:true,r:40,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  fixed:{LM:[75,215,'LM'],RM:[355,215,'RM'],ST1:[165,185,'ST'],ST2:[255,185,'ST']},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat([
    {id:'GK',kind:'team',l:'GK'},{id:'CBL',kind:'team',l:'CB'},{id:'CBR',kind:'team',l:'CB'},{id:'LB',kind:'team',l:'LB'},{id:'RB',kind:'team',l:'RB'},
    {id:'DM',kind:'team',l:'DM'},{id:'CM',kind:'team',l:'CM'},{id:'ball',kind:'ball'}]),
  modes:{
    long:{label:'Kick it long',dur:9000,
      keys:[
        S(PB,{t:0,GK:[210,452],CBL:[150,400],CBR:[270,400],LB:[60,360],RB:[360,360],DM:[190,240],CM:[270,225],ball:[210,446],note:'The keeper passes to a centre back. Our midfielders are standing too far up the pitch, among their midfield.'}),
        {t:.2,s1:[300,365],s2:[175,350],ball:[270,396],note:'Their strikers close us down. There is no short pass, because nobody is close.'},
        {t:.42,s1:[292,380],s2:[178,360],ball:[270,396]},
        {t:.58,CBR:[272,398],ball:[172,164],note:'He kicks it long and hopes.'},
        {t:.7,ball:[170,168],c1:[168,170],note:'Their centre back wins the header easily.'},
        {t:.85,ball:[166,260],m1:[165,262]},
        {t:1,ball:[186,292],m1:[184,288],s1:[290,370],CBL:[150,400],CBR:[272,398],note:'It comes straight back at us. Our defence is facing the wrong way and the midfield is nowhere near.'}]},
    out:{label:'Play out',dur:9000,
      links:[{a:'GK',b:'CBL',c:'ok',t0:.2,t1:.55},{a:'CBL',b:'DM',c:'ok',t0:.2,t1:.85},{a:'DM',b:'CM',c:'ok',t0:.5,t1:1},{a:'CBR',b:'DM',c:'ok',t0:.5,t1:1}],
      keys:[
        S(PB,{t:0,GK:[210,452],CBL:[150,400],CBR:[270,400],LB:[60,360],RB:[360,360],DM:[190,240],CM:[270,225],ball:[210,446],note:'Same start. This time, as the keeper plays it to the free centre back, our holding midfielder drops to help.'}),
        {t:.2,DM:[199,294],CM:[267,262],LB:[60,340],RB:[360,340],s1:[250,372],s2:[150,345],ball:[152,402],note:'The holding midfielder drops into the pocket in front of the defence and shows for it.'},
        {t:.24,ball:[152,400]},
        {t:.36,DM:[205,332],CM:[262,300]},
        {t:.4,s1:[245,385],s2:[138,358],ball:[206,334],note:'Next pass goes into the pocket, past their strikers.'},
        {t:.55,s1:[236,372],s2:[148,350],ball:[262,300],note:'One touch to the other side. Their press is split.'},
        {t:.8,m2:[262,256],CBL:[150,365],CBR:[270,365],LB:[60,305],RB:[352,300],CM:[256,292],ball:[256,292],s2:[125,335],note:'The back four step up with the ball. We stay connected.'},
        {t:1,ball:[353,226],lm:[372,268],note:'Forward to our winger, safely, and everyone is close enough to help.'}]},
    keeper:{label:'Use the keeper',dur:9000,
      links:[{a:'CBR',b:'GK',c:'ok',t0:.12,t1:.3},{a:'GK',b:'CBL',c:'ok',t0:.4,t1:.65},{a:'CBL',b:'LB',c:'ok',t0:.7,t1:1}],
      keys:[
        S(PB,{t:0,GK:[210,452],CBL:[150,400],CBR:[270,400],LB:[60,360],RB:[360,360],DM:[205,332],CM:[262,300],m1:[208,308],m2:[264,276],lm:[356,336],s1:[318,366],s2:[212,378],ball:[272,396],note:'The centre back has the ball and their striker is closing him down. Every short pass is marked, and going long would be a guess. Use the keeper.'}),
        {t:.12,GK:[246,450],ball:[272,396],s1:[304,374],note:'The keeper moves across to show for it, to the side of the goal. If the pass is missed, it does not roll into our net.'},
        {t:.27,ball:[246,444],GK:[246,450],CBL:[132,404],s1:[296,388],note:'Back to the keeper, to his side and never across the goal. He must play it with his feet.'},
        {t:.36,ball:[242,444],s1:[288,408],s2:[208,386]},
        {t:.5,ball:[130,408],CBL:[128,406],s1:[272,428],s2:[196,382],note:'The keeper plays it to the free centre back. Four defenders and the keeper against two strikers.'},
        {t:.62,ball:[128,402]},
        {t:.8,ball:[62,344],LB:[60,345],s2:[160,388],rm:[92,290],note:'Out wide to the full back. Their press has been dragged across, and we are up the side.'},
        {t:1,ball:[62,334],LB:[60,335],note:'The keeper was a free extra player. Using him is not a step back, it is how we keep the ball.'}]}
  }});

/* Move a close-up drill onto the full pitch: shift every position, and stand the rest of both teams in the first frame. */
function onPitch(modes,dx,dy,extra){
  Object.keys(modes).forEach(function(m){modes[m].keys.forEach(function(k,i){
    Object.keys(k).forEach(function(id){var v=k[id];if(Array.isArray(v)&&v.length===2&&typeof v[0]==='number')k[id]=[v[0]+dx,v[1]+dy];});
    if(i===0)Object.keys(extra).forEach(function(id){k[id]=extra[id];});
  });});
  return modes;
}
/* ---------- 4. Scan before you receive ---------- */
var SB={P:[240,135],Q:[60,150],U:[300,70],W:[210,50],V:[310,200]};
scene('scan',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c2 m2 s1 s2 P:CM Q:RM U:LB W:CB V:LM').concat([
    {id:'GK',kind:'team',l:'GK'},{id:'CB2',kind:'team',l:'CB'},{id:'LB',kind:'team',l:'LB'},{id:'RB',kind:'team',l:'RB'},{id:'DM',kind:'team',l:'DM'},{id:'RM',kind:'team',l:'RM'},{id:'ST2',kind:'team',l:'ST'},
    {id:'CB',kind:'team',l:'CB'},{id:'R',kind:'team',l:'CM'},{id:'T1',kind:'team',l:'ST'},{id:'T3',kind:'team',l:'LM'},{id:'ball',kind:'ball'}]),
  modes:onPitch({
    wait:{label:'Wait for the ball',dur:7000,
      links:[{a:'P',b:'R',c:'bad',t0:.3,t1:1}],
      keys:[
        S(SB,{t:0,CB:[180,272],R:[180,195],T1:[105,95],T3:[80,205],ball:[180,264],note:'The ball is on its way to our midfielder. He is only watching the ball.'}),
        {t:.3,P:[214,166],ball:[180,214],note:'An opponent is closing from behind him and he has not looked.'},
        {t:.5,P:[194,188],ball:[180,205],R:[180,196],note:'The ball arrives, and pressure arrives with it.'},
        {t:.72,P:[188,204],ball:[168,222],R:[178,198]},
        {t:1,P:[186,214],ball:[186,224],R:[178,198],note:'Hurried touch, and the ball is lost.'}]},
    scan:{label:'Scan, then receive',dur:7000,
      links:[{a:'R',b:'P',c:'look',t0:.10,t1:.22},{a:'R',b:'T1',c:'look',t0:.22,t1:.34},{a:'R',b:'T3',c:'look',t0:.34,t1:.46},{a:'R',b:'T1',c:'ok',t0:.8,t1:1}],
      keys:[
        S(SB,{t:0,CB:[180,272],R:[180,195],T1:[105,95],T3:[80,205],ball:[180,264],note:'Same pass on its way. This time he looks around before it arrives.'}),
        {t:.12,P:[232,142],note:'Look 1: over the shoulder. Pressure is coming from the right.'},
        {t:.24,P:[226,150],note:'Look 2: who is free? The striker is.'},
        {t:.36,P:[220,158],note:'Look 3: space on the left, with a teammate in it.'},
        {t:.52,P:[208,172],R:[172,200],ball:[172,206],note:'He receives side-on, on his back foot, and takes the first touch away from pressure.'},
        {t:.66,P:[200,182],R:[158,197],ball:[152,199]},
        {t:.86,P:[190,190],R:[158,197],T1:[108,100],ball:[108,104],note:'Forward pass played.'},
        {t:1,P:[184,194],T1:[108,100],ball:[108,100],note:'The scan gave him the answer before the ball arrived. Look, receive, play.'}]}
  },30,105,{g:[210,52],rb:[95,170],c2:[160,150],m2:[188,230],s1:[175,355],s2:[262,392],
    GK:[210,490],CB2:[135,408],LB:[70,375],RB:[345,375],DM:[275,330],RM:[350,240],ST2:[278,150]})});

/* ---------- 5. Always give two options ---------- */
var OB={P:[180,150],Q:[140,158],U:[305,150],W:[120,50]};
scene('options',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm s2 P:ST Q:CM U:LM W:CM').concat([
    {id:'GK',kind:'team',l:'GK'},{id:'CBL',kind:'team',l:'CB'},{id:'CBR',kind:'team',l:'CB'},{id:'LB',kind:'team',l:'LB'},{id:'RM',kind:'team',l:'RM'},{id:'ST1',kind:'team',l:'ST'},{id:'ST2',kind:'team',l:'ST'},
    {id:'BC',kind:'team',l:'You'},{id:'T1',kind:'team',l:'T1'},{id:'T2',kind:'team',l:'T2'},{id:'T3',kind:'team',l:'T3'},{id:'ball',kind:'ball'}]),
  modes:onPitch({
    still:{label:'Standing still',dur:8500,
      links:[{a:'BC',b:'T1',c:'bad',t0:0,t1:.5},{a:'BC',b:'T2',c:'bad',t0:0,t1:.5}],
      keys:[
        S(OB,{t:0,BC:[180,200],T1:[180,70],T2:[95,115],T3:[320,270],ball:[180,206],note:'You have the ball. Both forward teammates stand behind an opponent, their other striker blocks the pass back, and T3 is too far away to help.'}),
        {t:.4,P:[180,172],ball:[180,206]},
        {t:.55,ball:[180,206],note:'You force the pass anyway.'},
        {t:.7,P:[180,174],ball:[180,178],note:'Intercepted.'},
        {t:.85,P:[206,196],Q:[140,166],ball:[208,202]},
        {t:1,P:[204,250],Q:[140,170],BC:[176,201],ball:[204,258],note:'Ball lost, and they are running at our goal.'}]},
    angles:{label:'Make angles',dur:7000,
      links:[{a:'BC',b:'T3',c:'ok',t0:.3,t1:.6},{a:'T3',b:'T1',c:'ok',t0:.6,t1:1},{a:'BC',b:'T2',c:'ok',t0:.3,t1:.6}],
      keys:[
        S(OB,{t:0,BC:[180,200],T1:[180,70],T2:[95,115],T3:[320,270],ball:[180,206],note:'Same start. This time your teammates move to make angles.'}),
        {t:.3,P:[190,172],Q:[150,162],T1:[255,95],T2:[88,190],T3:[246,252],ball:[180,206],note:'T1, T2 and T3 move out of the shadows. You now have a safe pass and more than one option.'},
        {t:.6,P:[196,180],Q:[155,170],ball:[244,248],note:'Safe pass first. It drags their presser across.'},
        {t:.85,P:[206,190],Q:[162,182],ball:[254,100],note:'Now the forward pass is open. Safe first, then forward.'},
        {t:1,P:[205,200],ball:[255,93],T1:[255,92],note:'Ball kept and moved on, with no risk.'}]}
  },30,150,{g:[210,50],rb:[95,150],c1:[175,140],c2:[255,140],lb:[330,150],rm:[85,285],s2:[182,388],
    GK:[210,490],CBL:[150,420],CBR:[292,440],LB:[70,405],RM:[355,240],ST1:[180,175],ST2:[262,180]})});

/* ---------- 6. Do not carry it sideways ---------- */
var CB0={g:[222,48],rb:[95,160],c1:[160,140],c2:[240,140],lb:[330,160],rm:[75,248],m1:[180,262],m2:[262,262],lm:[340,250],s1:[140,285],s2:[240,305]};
var CNOTE0='Our winger has the ball with three options open: the striker, the central midfielder and the full back.';
scene('carry',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  fixed:{GK:[210,468,'GK'],CBL:[150,428,'CB'],CBR:[270,428,'CB'],RB:[362,395,'RB'],DM:[215,372,'DM'],ST2:[250,195,'ST']},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat([
    {id:'LB',kind:'team',l:'LB'},{id:'CM',kind:'team',l:'CM'},{id:'ST',kind:'team',l:'ST'},{id:'RM',kind:'team',l:'RM'},{id:'LM',kind:'team',l:'LM'},{id:'ball',kind:'ball'}]),
  modes:{
    side:{label:'Carry it sideways',dur:9000,
      links:[{a:'LM',b:'ST',c:'ok',t0:0,t1:.1},{a:'LM',b:'ST',c:'bad',t0:.1,t1:1},{a:'LM',b:'CM',c:'ok',t0:0,t1:.2},{a:'LM',b:'CM',c:'bad',t0:.2,t1:1},{a:'LM',b:'LB',c:'ok',t0:0,t1:.4},{a:'LM',b:'LB',c:'bad',t0:.4,t1:1}],
      keys:[
        S(CB0,{t:0,LM:[62,300],LB:[48,400],CM:[170,330],ST:[205,170],RM:[345,300],ball:[70,296],opt:3,note:CNOTE0}),
        {t:.06,rm:[75,248]},
        {t:.22,LM:[100,305],ball:[108,301],rm:[128,282],m1:[176,282],s1:[150,298],m2:[255,272],lm:[335,258],opt:2,note:'He carries it sideways. Their midfielder slides across and the central pass closes.'},
        {t:.45,LM:[150,315],ball:[158,311],CM:[175,345],rm:[150,298],m1:[188,308],c1:[162,148],c2:[240,148],m2:[248,282],lm:[325,268],opt:1,s1:[172,270],note:'Their back line has settled. The striker is marked and the full back is far behind him.'},
        {t:.7,LM:[195,320],ball:[203,316],rm:[172,320],m1:[212,306],s1:[185,288],opt:0,note:'He is in the middle of three defenders. No pass is on.'},
        {t:1,LM:[200,322],ball:[212,300],m1:[210,302],rm:[180,322],s1:[188,290],opt:0,note:'Ball lost in the middle of the pitch, and our winger is out of position. The longer he held it, the fewer options he had.'}]},
    early:{label:'Pass early, then move',dur:11000,
      links:[{a:'LM',b:'ST',c:'ok',t0:0,t1:.34},{a:'ST',b:'CM',c:'ok',t0:.36,t1:.55},{a:'CM',b:'LM',c:'ok',t0:.55,t1:.72}],
      keys:[
        S(CB0,{t:0,LM:[62,300],LB:[48,400],CM:[170,330],ST:[205,170],RM:[345,300],ball:[70,296],opt:3,note:CNOTE0}),
        {t:.18,LM:[68,298],ball:[70,296]},
        {t:.34,ball:[203,172],ST:[205,170],c1:[158,140],c2:[236,140],opt:3,note:'One touch, then the pass goes forward while the lane is open.'},
        {t:.5,ball:[168,258],CM:[165,255],LM:[125,270],rm:[78,236],m1:[205,268],opt:3,note:'The striker lays it off, and the winger runs into the space the pass has opened.'},
        {t:.7,ball:[151,202],LM:[148,198],CM:[170,255],ST:[212,168],c1:[152,138],c2:[238,138],opt:3,note:'Pass and move. He gets it back in a better place, facing goal, with defenders turned.'},
        {t:.88,LM:[190,132],ball:[194,126],ST:[270,128],c1:[156,122],c2:[236,120],opt:3},
        {t:1,LM:[191,124],ST:[275,118],ball:[192,25],opt:3,note:'Quick, simple football got him in on goal.'}]}
  }});

/* ---------- Patterns of play ---------- */
var QB={g:[215,70],rb:[95,212],c1:[160,205],c2:[255,205],lb:[335,212],m2:[60,345],m1:[140,325],lm:[330,340],s1:[165,395],s2:[255,400]};
var DBK={g:[215,52],rb:[95,128],c1:[160,124],c2:[250,124],lb:[335,130],m2:[115,210],O1:[180,188],m1:[255,188],lm:[335,192],s1:[190,250],s2:[245,248]};
scene('patterns',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb O1:CM m1 m2:RM lm s1 s2').concat([
    {id:'GK',kind:'team',l:'GK'},{id:'CBL',kind:'team',l:'CB'},{id:'CBR',kind:'team',l:'CB'},{id:'LB',kind:'team',l:'LB'},{id:'RB',kind:'team',l:'RB'},
    {id:'DM',kind:'team',l:'DM'},{id:'CM',kind:'team',l:'CM'},{id:'ST1',kind:'team',l:'ST'},{id:'ST2',kind:'team',l:'ST'},{id:'LM',kind:'team',l:'LM'},{id:'RM',kind:'team',l:'RM'},{id:'ball',kind:'ball'}]),
  modes:{
    quick:{label:'Win it and go',dur:9000,
      links:[{a:'DM',b:'ST1',c:'ok',t0:.38,t1:.56},{a:'ST1',b:'ST2',c:'ok',t0:.58,t1:.78}],
      keys:[
        S(QB,{t:0,GK:[210,468],CBL:[150,428],CBR:[270,428],LB:[60,398],RB:[362,398],O1:[210,335],DM:[190,355],CM:[255,365],ST1:[170,265],ST2:[228,215],LM:[75,300],RM:[345,285],ball:[212,338],note:'They have it in midfield, but we are compact, so the moment we win it the first pass is on.'}),
        {t:.2,DM:[205,338],ball:[205,342],O1:[222,330],note:'We win it. Everyone is close, so the first pass is on.'},
        {t:.38,ball:[170,268],ST1:[170,265],note:'First pass goes straight forward to the dropping striker.'},
        {t:.52,ST2:[224,172],LM:[105,235],RM:[335,225],CM:[264,322],note:'One touch. The other striker runs in behind their high back line, and the wide players get forward.'},
        {t:.76,ball:[216,128],ST2:[218,128],c1:[176,150],c2:[250,146],rb:[110,170],lb:[310,175],g:[214,62]},
        {t:1,ball:[194,26],ST2:[205,100],note:'Quick and direct, with numbers forward. This is our strength.'}]},
    deep:{label:'Against a deep block',dur:11000,
      links:[{a:'LM',b:'DM',c:'ok',t0:.17,t1:.36},{a:'DM',b:'RM',c:'ok',t0:.4,t1:.6}],
      keys:[
        S(DBK,{t:0,GK:[210,430],CBL:[150,345],CBR:[260,330],LB:[70,300],RB:[350,300],DM:[200,350],CM:[215,290],ST1:[185,150],ST2:[250,148],LM:[70,225],RM:[350,230],ball:[78,222],note:'They sit deep, so there is no space behind. Running in behind is not on.'}),
        {t:.17,ball:[78,222],rb:[68,130],c1:[133,126],c2:[223,126],lb:[308,132],m2:[140,212],O1:[155,190],m1:[230,190],lm:[310,194],s1:[165,252],s2:[220,250],note:'Their block slides across to our winger.'},
        {t:.36,ball:[200,346],note:'Patience. Play it back to the holding midfielder.'},
        {t:.41,ball:[202,344]},
        {t:.6,ball:[348,236],RM:[348,236],rb:[78,130],c1:[145,126],c2:[235,126],lb:[318,132],m2:[150,215],O1:[168,190],m1:[243,190],lm:[323,194],s1:[178,252],s2:[232,250],note:'Switch the play. Their block is on the wrong side, so the far winger has space.'},
        {t:.6,ST1:[185,150],ST2:[250,148]},
        {t:.8,RM:[342,176],ball:[344,178],ST1:[172,120],ST2:[242,116],CM:[262,262],rb:[82,114],c1:[150,104],c2:[218,100],lb:[304,150],m2:[128,216],O1:[150,192],m1:[223,192],lm:[298,196],s1:[170,252],s2:[222,250],note:'The winger drives at the weak side. The strikers wait level with their back line, so they stay onside.'},
        {t:.9,RM:[347,152],ball:[349,154],lb:[322,150],ST1:[174,110],ST2:[240,106],c1:[154,102],c2:[216,98]},
        {t:1,ball:[240,74],ST2:[240,78],ST1:[180,84],c1:[158,92],c2:[212,86],g:[226,48],note:'Now they go, as the cross is hit, and it finds the striker. Patient, then decisive.'}]}
  }});

/* ---------- 8. Get in the box (zones 16 and 18) ---------- */
var XB={g:[215,50],rb:[120,102],c1:[190,100],c2:[258,122],lb:[300,130],rm:[105,160],m1:[172,165],m2:[252,165],lm:[318,160],s1:[190,225],s2:[240,230],DM:[205,335],CB1:[165,375],CB2:[245,375]};
var XBSTART={RM:[352,232],ST1:[195,200],ST2:[235,205],LM:[80,225],CM:[205,300],ball:[350,236]};
scene('box',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,lanes:true,box:{bw:200,bh:100,sw:96,sh:32,gw:44},
    zones:[[70,98,'16'],[210,98,'17'],[350,98,'18'],[70,190,'13'],[210,190,'14'],[350,190,'15']]},
  fixed:{GK:[215,470,'GK'],LB:[105,335,'LB'],RB:[320,335,'RB']},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat([
    {id:'CB1',kind:'team',l:'CB'},{id:'CB2',kind:'team',l:'CB'},{id:'DM',kind:'team',l:'DM'},{id:'CM',kind:'team',l:'CM'},
    {id:'LM',kind:'team',l:'LM'},{id:'ST1',kind:'team',l:'ST'},{id:'ST2',kind:'team',l:'ST'},{id:'RM',kind:'team',l:'RM'},{id:'ball',kind:'ball'}]),
  modes:{
    watch:{label:'Watch the winger',dur:9000,
      keys:[
        S(S(XB,XBSTART),{t:0,note:'Our winger has the ball in the wide channel, zone 15. Everyone else is watching.'}),
        {t:.3,RM:[352,150],ball:[352,154],lb:[332,142],note:'He drives to zone 18 and looks up.'},
        {t:.45,RM:[352,122],ball:[352,126],lb:[336,118],note:'Nobody is in the box. No near post, no far post, nobody on the edge of the area.'},
        {t:.62,ball:[184,62],note:'He crosses anyway.'},
        {t:.85,ball:[196,56],g:[198,56],note:'The keeper collects it easily. A good cross with nobody to meet it is wasted.'},
        {t:1,ball:[198,56]}]},
    arrive:{label:'Bust a gut to get in',dur:11000,
      keys:[
        S(S(XB,XBSTART),{t:0,note:'Same start. This time the others know the winger is about to cross, so they go early.'}),
        {t:.2,LM:[80,225],CM:[205,300],ST1:[195,200],ST2:[235,205],note:'As he drives forward, the runners go. Full pace, into the space.'},
        {t:.38,RM:[352,150],ball:[352,154],lb:[332,142]},
        {t:.5,RM:[352,124],ball:[352,128],lb:[336,118],rm:[80,172],rb:[112,100],m1:[170,155],m2:[258,150],s1:[176,212],s2:[260,212],note:'Near post, penalty spot, far post and the edge of the area for a cut-back. Each runner has a job.'},
        {t:.57,RM:[352,120],ball:[352,124]},
        {t:.74,ball:[162,70],ST1:[208,106],ST2:[246,74],LM:[160,66],CM:[225,150],note:'The cross arrives at the far post, and there are three players in the box to attack it.'},
        {t:.88,ball:[192,24],g:[204,46],note:'Goal. The delivery was the same, but this time someone was there.'},
        {t:1,ball:[192,24]}]}
  }});

/* ---------- 9. When we lose it ---------- */
var TT={g:[212,48],rb:[105,110],c1:[172,102],c2:[252,120],lb:[322,132],rm:[100,185],m1:[165,190],m2:[255,185],lm:[330,195],s1:[195,268],s2:[240,272]};
scene('trans',{
  pitch:{W:420,H:600,x0:40,x1:380,y0:20,y1:580,both:true,halfway:true,box:{bw:190,bh:84,sw:90,sh:28,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat([
    {id:'GK',kind:'team',l:'GK'},{id:'LB',kind:'team',l:'LB'},{id:'CB1',kind:'team',l:'CB'},{id:'CB2',kind:'team',l:'CB'},{id:'RB',kind:'team',l:'RB'},
    {id:'DM',kind:'team',l:'DM'},{id:'CM',kind:'team',l:'CM'},{id:'LM',kind:'team',l:'LM'},{id:'RM',kind:'team',l:'RM'},
    {id:'ST1',kind:'team',l:'ST'},{id:'ST2',kind:'team',l:'ST'},{id:'ball',kind:'ball'}]),
  modes:{
    high:{label:'Everyone goes forward',dur:10000,
      keys:[
        S(TT,{t:0,GK:[218,545],LB:[70,215],CB1:[172,305],CB2:[248,305],RB:[345,165],DM:[215,215],CM:[222,160],LM:[92,130],RM:[345,115],ST1:[200,116],ST2:[238,112],ball:[347,119],note:'We attack down the right. Both full backs and the midfield are forward, and only two centre backs are left behind.'}),
        {t:.05,ball:[347,119],c1:[172,102],ST1:[200,116],ST2:[238,112]},
        {t:.2,ball:[190,80],c1:[186,84],ST1:[214,94],ST2:[244,90],note:'The cross is met by their centre back.'},
        {t:.4,ball:[196,282],s1:[196,284],LB:[72,220],RB:[340,172],DM:[222,222],CM:[232,172],LM:[92,138],RM:[340,122],rm:[134,222],note:'He clears it long to their striker, who is level with our centre backs.'},
        {t:.6,s1:[208,350],ball:[208,354],s2:[266,340],lm:[322,330],CB1:[176,340],CB2:[240,345],ST2:[284,146],note:'Three of them against two of us. Our midfield and full backs are too far away to help.'},
        {t:.82,LB:[112,360],RB:[312,338],DM:[236,350],CM:[232,290],LM:[116,250],RM:[322,240],ST1:[200,180],ST2:[286,186],s1:[214,438],ball:[216,442],s2:[270,418],lm:[300,430],rm:[150,330],CB1:[182,395],CB2:[238,400],note:'Everyone sprints back, but we cannot get there in time.'},
        {t:.95,ball:[192,586],note:'Goal for them. We lost the ball and nobody was left to delay it.'},
        {t:1,ball:[192,586]}]},
    safe:{label:'Keep a safety net',dur:10000,
      keys:[
        S(TT,{t:0,GK:[218,545],LB:[110,300],CB1:[172,308],CB2:[248,308],RB:[322,298],DM:[215,250],CM:[222,175],LM:[92,130],RM:[345,115],ST1:[200,116],ST2:[238,112],ball:[347,119],note:'Same attack, but this time the full backs stay level with the centre backs and the holding midfielder sits in front of them.'}),
        {t:.05,ball:[347,119],c1:[172,102],ST1:[200,116],ST2:[238,112]},
        {t:.2,ball:[190,80],c1:[186,84],ST1:[214,94],ST2:[244,90],note:'The same cross is met by their centre back.'},
        {t:.4,ball:[196,282],s1:[196,284],DM:[208,264],CM:[222,205],ST1:[196,128],ST2:[226,136],LM:[122,170],RM:[340,160],note:'The same long clearance. Now the nearest player, the holding midfielder, is straight on him.'},
        {t:.62,DM:[210,262],note:'He does not dive in. He stays on his feet, side-on, and delays. Everyone else squeezes up behind him.'},
        {t:.85,ball:[170,208],s1:[196,284],m1:[168,204],note:'Nothing is on, so he has to pass it back. We have our shape, and the ball is nowhere near our goal.'},
        {t:1,ball:[168,206],CM:[226,215],note:'Delay first, win it second. The safety net gave us time.'}]}
  }});

/* ---------- 10. Break the lines ---------- */
var LB0={g:[215,50],rb:[100,175],c1:[175,165],c2:[250,165],lb:[325,175],rm:[95,255],m1:[170,250],m2:[250,250],lm:[325,255],s1:[190,335],s2:[245,335]};
var LO0={GK:[210,485],CBL:[160,450],CBR:[260,450],LB:[80,430],RB:[340,430],DM:[205,395],CM:[130,300],ST1:[140,205],ST2:[250,215],LM:[70,290],RM:[350,285]};
scene('lines',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,lanes:true,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat([
    {id:'GK',kind:'team',l:'GK'},{id:'CBL',kind:'team',l:'CB'},{id:'CBR',kind:'team',l:'CB'},{id:'LB',kind:'team',l:'LB'},{id:'RB',kind:'team',l:'RB'},
    {id:'DM',kind:'team',l:'DM'},{id:'CM',kind:'team',l:'CM'},{id:'LM',kind:'team',l:'LM'},{id:'RM',kind:'team',l:'RM'},
    {id:'ST1',kind:'team',l:'ST'},{id:'ST2',kind:'team',l:'ST'},{id:'ball',kind:'ball'}]),
  modes:{
    round:{label:'Pass round them',dur:9000,
      keys:[
        S(S(LB0,LO0),{t:0,ball:[160,446],note:'They sit in three lines: strikers, midfield and back four. We have the ball at the back.'}),
        {t:.3,ball:[258,446],note:'Across the back. Safe, but all three of their lines are still in front of us.'},
        {t:.6,ball:[340,426],note:'Out to the full back. Still nothing has been broken.'},
        {t:.85,ball:[348,290],note:'Up the wide channel to the winger, who is marked.'},
        {t:1,ball:[350,288],note:'Lots of passes, no progress. Keeping it is good, but we need to break a line at some point.'}]},
    through:{label:'Break the lines',dur:9000,
      links:[{a:'CBL',b:'DM',c:'ok',t0:.1,t1:.3},{a:'DM',b:'CM',c:'ok',t0:.32,t1:.55},{a:'CM',b:'ST1',c:'ok',t0:.57,t1:.78},{a:'ST1',b:'ST2',c:'ok',t0:.8,t1:1}],
      keys:[
        S(S(LB0,LO0),{t:0,ball:[160,446],DM:[207,374],s2:[252,338],note:'Same start. This time the aim is to pass through their lines, not round them.'}),
        {t:.18,ball:[160,446],DM:[212,322],s1:[172,350],CM:[128,304],ST1:[136,190],note:'The holding midfielder moves first. He shows in the gap between and beyond their strikers, side-on.'},
        {t:.34,ball:[212,324],DM:[212,320],note:'First pass, between their two strikers. That is one line broken.'},
        {t:.4,ball:[210,318],CM:[134,292],m1:[172,258],s2:[250,334],LB:[78,400],RB:[342,400]},
        {t:.55,ball:[136,294],CM:[134,290],s1:[176,336],note:'Into the half-space, in the gap between their strikers and midfield. He can turn and face forward.'},
        {t:.6,ball:[134,286],ST1:[138,196]},
        {t:.78,ball:[140,209],ST1:[140,205],ST2:[250,198],c1:[168,176],LM:[64,238],RM:[354,238],CBL:[160,415],CBR:[258,415],note:'Through the gap between two midfielders to the striker, who has dropped between their midfield and back four. That is the second line.'},
        {t:.84,ball:[142,208]},
        {t:1,ball:[248,214],ST2:[250,212],DM:[208,300],CM:[150,262],LB:[72,360],RB:[346,360],note:'He lays it off to the other striker. Four passes and two lines broken. Six of them are behind the ball, and we are facing their back four.'}]}
  }});

/* ---------- 11. Throw-ins ---------- */
var TA_O={g:[210,40],rb:[80,190],c1:[165,180],c2:[255,180],lb:[340,190],rm:[95,255],m1:[165,265],m2:[250,262],lm:[330,268],s1:[325,345],s2:[215,350]};
var TA_U={GK:[210,452],CBL:[150,400],CBR:[270,400],LB:[70,385],RB:[388,340],DM:[250,330],CM:[190,300],LM:[85,305],RM:[350,300],ST1:[235,225],ST2:[165,215]};
var TAT_O={g:[210,40],c1:[180,215],c2:[255,215],rb:[95,230],lb:[388,300],rm:[110,300],m1:[210,285],m2:[290,300],lm:[330,312],s1:[235,355],s2:[175,350]};
var TAT_U={GK:[210,452],LB:[100,385],CBL:[165,395],CBR:[250,395],RB:[350,340],LM:[90,325],DM:[205,335],CM:[285,330],RM:[345,290],ST1:[235,265],ST2:[170,262]};
function UACT(){return [{id:'GK',kind:'team',l:'GK'},{id:'CBL',kind:'team',l:'CB'},{id:'CBR',kind:'team',l:'CB'},{id:'LB',kind:'team',l:'LB'},{id:'RB',kind:'team',l:'RB'},{id:'DM',kind:'team',l:'DM'},{id:'CM',kind:'team',l:'CM'},{id:'LM',kind:'team',l:'LM'},{id:'RM',kind:'team',l:'RM'},{id:'ST1',kind:'team',l:'ST'},{id:'ST2',kind:'team',l:'ST'},{id:'ball',kind:'ball'}];}
scene('throwA',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:10,y1:480,both:true,halfway:true,r:40,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat(UACT()),
  modes:{
    ours:{label:'Our throw',dur:9000,
      keys:[
        S(S(TA_O,TA_U),{t:0,ball:[388,342],note:'Our throw in our own half. Keep it. The thrower is already thinking about where he will go next.'}),
        {t:.25,ball:[388,342],CBR:[298,392],s1:[320,335],note:'The centre back shows for a short throw, and the holding midfielder is the second option.'},
        {t:.42,ball:[300,388],RB:[362,352],note:'Short and safe, to feet. The thrower comes on to the pitch to give another option.'},
        {t:.52,ball:[298,388]},
        {t:.7,ball:[243,338],note:'Across to the holding midfielder, who is side-on. Nobody has gone long.'},
        {t:1,ball:[243,338],CM:[198,282],ST1:[236,238],note:'Now there are options forward, and we kept the ball.'}]},
    theirs:{label:'Their throw',dur:9000,
      keys:[
        S(S(TAT_O,TAT_U),{t:0,ball:[388,302],note:'Their throw in our half. The nearest player marks the short option, and the rest of us get close together.'}),
        {t:.12,ball:[388,302]},
        {t:.3,ball:[332,310],lb:[381,300],RB:[346,328],RM:[350,282],note:'The throw goes short. Our full back stays on his feet and does not dive in.'},
        {t:.42,ball:[332,310]},
        {t:.6,ball:[372,306],lm:[332,310],note:'He shows him back down the line. The touchline is our extra defender.'},
        {t:.85,LB:[115,382],CBL:[180,392],CBR:[265,390],LM:[105,322],DM:[235,330],CM:[300,325],ST1:[250,270],ST2:[190,265],note:'They have gone backwards, and we have squeezed up together.'},
        {t:1,ball:[375,303],note:'We delayed it and we are connected. Now we can win it.'}]}
  }});

var TB_O={g:[215,50],rb:[105,100],c1:[175,92],c2:[250,108],lb:[300,125],rm:[95,170],m1:[170,172],m2:[250,170],lm:[320,175],s1:[190,235],s2:[240,230]};
var TB_U={RB:[388,225],RM:[340,205],CM:[285,262],DM:[230,330],ST1:[200,190],ST2:[255,205],LM:[90,215],LB:[100,330],CBL:[165,395],CBR:[255,395],GK:[210,480]};
var TBT_O={g:[215,60],c1:[175,110],c2:[250,110],rb:[100,140],lb:[388,215],rm:[110,205],m1:[175,215],m2:[250,210],lm:[335,225],s1:[200,255],s2:[250,260]};
var TBT_U={RM:[355,258],CM:[290,275],DM:[210,320],ST1:[165,275],ST2:[255,285],LM:[95,265],LB:[100,380],CBL:[165,400],CBR:[255,400],RB:[340,360],GK:[210,480]};
scene('throwB',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,lanes:true,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat(UACT()),
  modes:{
    ours:{label:'Our throw',dur:9000,
      keys:[
        S(S(TB_O,TB_U),{t:0,ball:[388,227],note:'Our throw in their half. Be quick, before they get set, and have two options.'}),
        {t:.1,CM:[268,290],RM:[324,196]},
        {t:.22,ball:[388,227],CM:[300,254],RM:[298,178],lm:[316,160],note:'The midfielder checks away, then comes short. The winger moves inside and takes his marker with him.'},
        {t:.36,ball:[302,252],CM:[300,254],RB:[372,236],note:'Short to the midfielder, who checked towards the ball. The thrower steps on to the pitch.'},
        {t:.42,ball:[303,250]},
        {t:.55,ball:[366,184],RB:[365,180],lm:[334,178],ST1:[238,118],ST2:[203,140],note:'One touch back into the full back, who has run beyond him. That is a give and go.'},
        {t:.8,RB:[362,142],ball:[364,146],lb:[314,130],ST1:[232,100],ST2:[205,104],LM:[160,92],CM:[260,200],note:'The full back is in zone 18 with runners already going into the box. Now it is the get-in-the-box demo.'},
        {t:1,ball:[364,146]}]},
    still:{label:'Everyone stands still',dur:7500,
      keys:[
        S(S(TB_O,TB_U),{t:0,ball:[388,227],RM:[348,212],lm:[330,196],m2:[272,244],note:'Our throw in their half. This time nobody moves. Everyone is stood next to a marker.'}),
        {t:.3,ball:[388,227],note:'The thrower has nothing. Every option is marked.'},
        {t:.45,ball:[388,227],note:'He throws it down the line to the winger anyway.'},
        {t:.58,ball:[344,206]},
        {t:.7,ball:[332,194],lm:[332,192],note:'Their midfielder steps in front and wins it.'},
        {t:1,ball:[260,246],m2:[262,250],note:'Lost from our own throw. Move before the throw: check away, then come short.'}]},
    theirs:{label:'Their throw',dur:9000,
      keys:[
        S(S(TBT_O,TBT_U),{t:0,ball:[388,217],note:'Their throw in their half. We press: take away the short options and try to win it high.'}),
        {t:.12,ball:[388,217]},
        {t:.3,ball:[336,228],lb:[381,215],RM:[346,246],CM:[302,238],note:'The throw goes short, but our winger is already closing and the midfielder cuts off the inside.'},
        {t:.6,ball:[330,234],note:'He has nowhere to turn. Our winger stays on his feet and waits for the mistake.'},
        {t:.85,ball:[346,240],RM:[344,238],note:'The pass is forced, and we win it.'},
        {t:1,ball:[294,236],CM:[292,236],note:'Won high up the pitch, about 40 yards from their goal, with their defenders turned.'}]}
  }});

/* ---------- 12. Goal kicks ---------- */
var GA_P={g:[210,70],rb:[100,205],c1:[170,190],c2:[250,195],lb:[320,205],rm:[90,300],m1:[170,312],m2:[250,310],lm:[330,300],s1:[170,364],s2:[250,364]};
var GA_L={GK:[210,462],CBL:[135,432],CBR:[285,432],LB:[60,400],RB:[360,400],DM:[175,418],CM:[120,355],LM:[70,330],RM:[345,335],ST1:[205,285],ST2:[300,255]};
var GA_S={g:[210,40],rb:[100,150],c1:[170,140],c2:[250,142],lb:[320,150],rm:[95,175],m1:[170,170],m2:[250,170],lm:[325,175],s1:[186,300],s2:[242,302]};
var GA_SU={GK:[210,462],CBL:[135,425],CBR:[285,425],LB:[60,370],RB:[360,370],DM:[215,350],CM:[150,310],LM:[75,290],RM:[340,290],ST1:[200,200],ST2:[300,205]};
scene('gkA',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:10,y1:480,both:true,halfway:true,r:40,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat(UACT()),
  modes:{
    short:{label:'They stand off: play short',dur:9500,
      links:[{a:'GK',b:'CBL',c:'ok',t0:.08,t1:.24},{a:'CBL',b:'DM',c:'ok',t0:.3,t1:.48},{a:'DM',b:'CM',c:'ok',t0:.53,t1:.72}],
      keys:[
        S(S(GA_S,GA_SU),{t:0,ball:[210,452],note:'Our goal kick. They are standing off, so there is no need to go long. The centre backs split wide and the keeper is the free player.'}),
        {t:.08,ball:[210,452]},
        {t:.24,ball:[135,421],note:'Short to the centre back. Nobody is near him, so he has time.'},
        {t:.32,ball:[136,418],DM:[212,344],s1:[196,306],LB:[58,345]},
        {t:.48,ball:[210,354],DM:[212,352],s1:[222,318],s2:[262,322],CM:[148,278],note:'Into the holding midfielder in the pocket. He checked towards the ball and is receiving side-on.'},
        {t:.54,ball:[208,350]},
        {t:.72,ball:[148,276],CM:[148,274],m1:[166,212],ST1:[196,206],note:'On to the central midfielder, who has taken it on the half-turn and is facing forward.'},
        {t:1,ball:[146,260],CM:[146,264],LM:[68,250],RM:[346,252],LB:[58,318],CBL:[140,400],note:'We kept the ball and we are already past both their strikers. Three short passes, nobody forced.'}]},
    bad:{label:'They press: long, nobody close',dur:9500,
      keys:[
        S(S(GA_P,GA_L),{t:0,ball:[210,452],note:'They press high this time. The keeper kicks it long, and our striker is on his own.'}),
        {t:.08,ball:[210,452]},
        {t:.4,ball:[205,258],ST1:[205,262],note:'It lands on the striker, but our midfield is still back near our box.'},
        {t:.6,ball:[185,230],c1:[185,232],note:'Their centre back reads it and wins the header. We have given the ball away.'},
        {t:.8,ball:[172,292],m1:[172,290],note:'It drops to their midfielder, and our players are too far from our striker to win it back.'},
        {t:1,ball:[185,335],s1:[185,332],note:'They are now coming at us in our half. A long ball with nobody close means giving possession away.'}]},
    long:{label:'They press: long, with a plan',dur:9500,
      links:[{a:'ST1',b:'ST2',c:'ok',t0:.62,t1:1}],
      keys:[
        S(S(GA_P,GA_L),{t:0,ball:[210,452],note:'They press high. Going long is fine, as long as we go together. The target is the striker, and the midfield is ready to push up.'}),
        {t:.2,ball:[210,452],CM:[150,335],DM:[200,380],LM:[52,330],RM:[368,322],CBL:[140,405],CBR:[280,405],note:'The keeper waits while the midfield and defence step up. Then he kicks. We are shortening the pitch.'},
        {t:.5,ball:[205,258],ST1:[205,262],CM:[155,285],DM:[215,325],note:'The striker is first to the ball and heads it down. The midfield is close enough to win the second ball.'},
        {t:.7,ball:[205,262],note:'The ball drops to us, not to them.'},
        {t:1,ball:[268,240],ST2:[268,238],CM:[160,283],note:'Laid off to the other striker, with the midfield alongside. We kept the ball, and nobody was left on his own.'}]}
  }});

var GB_O={g:[215,44],c1:[150,85],c2:[280,85],rb:[85,135],lb:[345,135],rm:[95,225],m1:[175,232],m2:[255,232],lm:[335,225],s1:[190,282],s2:[246,280]};
var GB_S={GK:[215,418],ST1:[150,145],ST2:[280,145],LM:[100,200],CM:[160,212],DM:[260,214],RM:[345,198],LB:[90,300],CBL:[170,302],CBR:[252,304],RB:[340,300]};
var GB_D={GK:[215,480],ST1:[150,320],ST2:[280,320],LM:[95,355],CM:[175,372],DM:[255,372],RM:[340,355],LB:[100,420],CBL:[170,430],CBR:[250,430],RB:[340,420]};
scene('gkB',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,lanes:true,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat(UACT()),
  modes:{
    squeeze:{label:'Squeeze up',dur:9500,
      links:[{a:'CBL',b:'CM',c:'ok',t0:.78,t1:1}],
      keys:[
        S(S(GB_O,GB_S),{t:0,ball:[215,57],note:'Their goal kick. We squeeze up: strikers on the edge of their box, ready to press the centre backs, midfield tight, back line high. Our keeper is off his line.'}),
        {t:.12,ball:[215,57]},
        {t:.3,m1:[225,250],note:'They kick it long. Because we are compact, the second ball will be close to our players.'},
        {t:.5,ball:[190,284],CBL:[186,284],s1:[210,300],note:'Our centre back gets there first, and the others are close for the second ball.'},
        {t:.64,ball:[188,282]},
        {t:.82,ball:[166,232],CM:[166,232],note:'He heads it down to the midfielder, who is already there. We win it about 40 yards from their goal.'},
        {t:1,ball:[166,232],note:'Squeezing up gave us the second ball. Now we attack with their defenders turned.'}]},
    deep:{label:'Sit too deep',dur:9500,
      keys:[
        S(S(GB_O,GB_D),{t:0,ball:[215,57],note:'Their goal kick again, but this time we have dropped off. There is a huge gap between our lines.'}),
        {t:.12,ball:[215,57]},
        {t:.4,ball:[190,296],note:'They kick it long, and nobody is near enough to challenge the striker.'},
        {t:.6,ball:[182,272],m1:[182,270],s1:[214,292],note:'He lays it off to a midfielder, who has time and space.'},
        {t:.85,ball:[255,262],m2:[255,260],note:'They switch it and keep going, because we have given them the whole middle of the pitch.'},
        {t:1,ball:[255,262],note:'Dropping too deep gives away the second ball, and the game is played in our half.'}]}
  }});

/* ---------- 13. Switch the play ---------- */
var SW_O={g:[175,58],rb:[70,115],c1:[130,105],c2:[195,110],lb:[265,118],rm:[60,178],m1:[125,174],m2:[190,177],lm:[255,180],s1:[135,236],s2:[200,240]};
var SW_U={GK:[210,470],CBL:[160,385],CBR:[262,385],LB:[85,365],RB:[352,360],DM:[215,330],CM:[165,305],LM:[70,258],RM:[335,225],ST1:[236,215],ST2:[292,205]};
scene('switch',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,lanes:true,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat(UACT()),
  modes:{
    force:{label:'Force it down the crowded side',dur:9000,
      links:[{a:'LM',b:'ST1',c:'bad',t0:.15,t1:.55}],
      keys:[
        S(S(SW_O,SW_U),{t:0,ball:[70,258],note:'Their whole block has slid across to our left. The right side is empty, but our winger has the ball on the crowded side.'}),
        {t:.33,ball:[70,258],s1:[138,238],note:'He tries to force a pass through the crowd to the striker.'},
        {t:.52,ball:[138,238],s1:[138,238],note:'Their striker steps in and wins it. We have given the ball away in their half.'},
        {t:1,ball:[130,205],m1:[130,200],s1:[140,236],note:'They are away, and our players are on the wrong side of the pitch.'}]},
    switch:{label:'Go back, then across',dur:10000,
      links:[{a:'LM',b:'CM',c:'ok',t0:.05,t1:.22},{a:'CM',b:'DM',c:'ok',t0:.25,t1:.42},{a:'DM',b:'RB',c:'ok',t0:.45,t1:.65},{a:'RB',b:'RM',c:'ok',t0:.68,t1:.85}],
      keys:[
        S(S(SW_O,SW_U),{t:0,ball:[70,258],DM:[226,346],note:'Same position. This time the winger is patient and goes back to the central midfielder.'}),
        {t:.06,ball:[70,258]},
        {t:.24,ball:[160,303],CM:[160,300],LM:[64,266],DM:[222,340],note:'Back to the central midfielder, side-on and with time. Their block starts to slide across.'},
        {t:.44,ball:[216,330],DM:[218,328],RB:[353,352],rm:[100,178],m1:[160,175],m2:[225,177],lm:[285,180],note:'On to the holding midfielder in the pocket. They are still sliding across.'},
        {t:.66,ball:[352,338],RB:[354,336],CM:[176,286],ST1:[240,198],ST2:[304,198],RM:[352,214],rb:[100,118],c1:[160,108],c2:[225,112],lb:[300,120],s1:[165,238],s2:[232,242],note:'Across to the right back. Their block is a step too late.'},
        {t:.86,ball:[346,210],RM:[348,206],RB:[356,322],CBR:[262,370],ST1:[256,152],ST2:[318,176],note:'Forward to the right winger, who has room to run at their full back.'},
        {t:1,ball:[350,180],RM:[352,184],RB:[354,300],ST1:[254,146],ST2:[312,156],DM:[222,312],note:'We moved them across, then went to the empty side. Patient, not rushed.'}]}
  }});

/* ---------- 14. Full back and winger (Football DNA's wide combinations) ---------- */
/* We attack up the left. Their right back (rb) and right midfielder (rm) are on our left of the screen. */
var FW_O={g:[210,48],rb:[88,150],c1:[165,132],c2:[248,132],lb:[330,140],rm:[108,206],m1:[170,212],m2:[245,212],lm:[318,222],s1:[185,300],s2:[255,305]};
var FW_U={GK:[210,478],CBL:[160,382],CBR:[262,385],RB:[345,345],DM:[210,330],CM:[160,268],LB:[68,315],LM:[55,205],RM:[340,240],ST1:[178,178],ST2:[250,172],ball:[160,268]};
var FW_BOX={ST1:[172,80],ST2:[236,94],RM:[312,80],CM:[195,155],c1:[194,68],c2:[260,80],lb:[290,104],m1:[150,150],m2:[232,140],g:[200,42]};
scene('fbw',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,lanes:true,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat(UACT()),
  modes:{
    over:{label:'Overlap',dur:11000,
      links:[{a:'LM',b:'LB',c:'ok',t0:.34,t1:.6}],
      keys:[
        S(S(FW_O,FW_U),{t:0,note:'The central midfielder has it. Our left back and left winger are a pair: the winger is wide and high, the full back behind him.'}),
        {t:.1,LB:[68,315]},
        {t:.16,ball:[58,206],rb:[80,172],rm:[112,212],LM:[55,205],note:'Into the winger\'s feet. Their right back steps up to him.'},
        {t:.25,RM:[340,240]},
        {t:.44,LM:[108,190],ball:[112,192],rb:[122,168],rm:[134,214],note:'The winger dribbles inside and takes their right back with him. Our left back sprints round the outside.'},
        {t:.6,ball:[50,140],LB:[50,142],note:'The winger slips it down the line into the space their right back has left.'},
        {t:.8,LB:[56,100],ball:[58,100],rb:[95,140],ST1:[172,82],ST2:[236,95],CM:[190,160],c1:[194,70],c2:[260,82],lb:[290,106],m1:[166,148],m2:[232,146],LM:[120,150],note:'The left back is in behind, and the box fills: near post, penalty spot, far post, and the central midfielder on the edge.'},
        {t:.87,LB:[58,94],ball:[62,94],RM:[312,84]},
        S(FW_BOX,{t:1,LB:[58,92],ball:[174,80],note:'Low cross to the near post. Two of us against one defender out wide.'})]},
    under:{label:'Underlap',dur:11000,
      links:[{a:'LM',b:'LB',c:'ok',t0:.36,t1:.6}],
      keys:[
        S(S(FW_O,FW_U),{t:0,note:'Same start. This time the winger stays wide and keeps their right back out by the touchline.'}),
        {t:.16,ball:[58,206],rb:[78,172],rm:[106,206],LM:[55,205],note:'Into the winger, who faces up their right back on the outside.'},
        {t:.25,RM:[340,240]},
        {t:.27,LB:[126,268]},
        {t:.4,LM:[50,190],ball:[52,192],rb:[58,160],LB:[118,215],c1:[160,135],rm:[90,222],note:'Our left back runs inside him, into the gap between their right back and centre back. That is an underlap.'},
        {t:.6,LB:[128,140],ball:[128,140],c1:[150,122],rb:[72,148],note:'The winger plays it into the half-space for the runner.'},
        {t:.8,LB:[138,100],ball:[140,100],c1:[162,86],ST1:[184,96],ST2:[240,96],CM:[195,165],c2:[262,82],lb:[290,106],m1:[150,158],m2:[232,146],LM:[46,140],note:'He is inside their box from an angle, with runners ahead of him.'},
        {t:.87,LB:[140,98],ball:[144,98],RM:[312,84]},
        S(FW_BOX,{t:1,LB:[140,100],ST1:[188,100],c1:[164,82],ball:[196,156],note:'Their centre back blocks the near post, so he cuts it back to the central midfielder on the edge.'})]},
    wall:{label:'Wall pass',dur:11000,
      links:[{a:'LB',b:'LM',c:'ok',t0:.18,t1:.5}],
      keys:[
        S(S(FW_O,FW_U),{t:0,ball:[68,315],LB:[68,315],note:'This time our left back has the ball, with the winger ahead of him.'}),
        {t:.18,LB:[70,280],ball:[72,282],rm:[102,266],note:'Their right midfielder comes to close him down.'},
        {t:.25,RM:[340,240]},
        {t:.34,ball:[84,206],LM:[84,206],LB:[66,248],rm:[104,264],rb:[104,184],note:'Pass into the winger, who has come short. The left back keeps running.'},
        {t:.38,ball:[84,204]},
        {t:.56,ball:[64,152],LB:[56,160],LM:[84,206],rm:[96,250],rb:[106,186],note:'One touch, round the corner and into the space. Their right midfielder is out of the game.'},
        {t:.78,LB:[60,108],ball:[62,106],rb:[90,150],ST1:[172,82],ST2:[236,95],CM:[190,160],c1:[194,70],c2:[260,82],lb:[290,106],m1:[166,148],m2:[232,146],LM:[112,165],note:'Give and go: past two of them with two passes.'},
        {t:.87,LB:[61,102],ball:[65,100],RM:[312,84]},
        S(FW_BOX,{t:1,LB:[62,100],ball:[238,94],note:'Cross to the penalty spot.'})]},
    spin:{label:'Winger spins',dur:11000,
      links:[{a:'LB',b:'LM',c:'ok',t0:.32,t1:.56}],
      keys:[
        S(S(FW_O,FW_U),{t:0,ball:[68,315],LB:[68,315],note:'The left back has it. The winger comes short, as if he wants it to his feet.'}),
        {t:.24,LM:[70,250],rb:[78,215],rm:[122,232],RM:[340,240],note:'Their right back follows him towards the ball.'},
        {t:.42,LM:[62,170],rb:[92,205],ball:[68,312],LB:[68,315],note:'The winger spins and runs in behind. Their right back is facing the wrong way.'},
        {t:.58,ball:[58,135],LM:[58,138],rb:[86,180],note:'The left back plays it down the line, into the space and not to feet.'},
        {t:.8,LM:[56,100],ball:[58,98],rb:[82,138],ST1:[172,82],ST2:[236,95],CM:[190,160],LB:[70,230],c1:[194,70],c2:[260,82],lb:[290,106],m1:[166,148],m2:[232,146],note:'He is clear down the side with runners in the box.'},
        {t:.87,LM:[57,97],ball:[61,96],RM:[312,84]},
        S(FW_BOX,{t:1,LM:[58,95],ball:[300,84],note:'Cross to the far post, where the right winger arrives.'})]}
  }});

/* ---------- 15. Defending when outnumbered ---------- */
var OB={A:[200,105],W1:[85,120],W2:[318,126],X3:[230,40],X4:[150,30],D1:[168,262],D2:[238,266],R:[205,38],LB:[70,40],RB:[340,36],GK:[200,402],ball:[200,121]};
var ONOTE0='They have won it and break three against two. Our two centre backs (D1, D2) are on their own. Our holding midfielder (DM) is sprinting back.';
scene('outnum',{
  pitch:{W:400,H:460,x0:30,x1:370,y0:10,y1:420,openTop:true,box:{bw:190,bh:100,sw:90,sh:32,gw:44}},
  actors:OA('A:ST W1:RM W2:LM X3:CM X4:CM').concat([
    {id:'GK',kind:'team',l:'GK'},{id:'LB',kind:'team',l:'LB'},{id:'RB',kind:'team',l:'RB'},{id:'R',kind:'team',l:'DM'},{id:'D1',kind:'team',l:'D1'},{id:'D2',kind:'team',l:'D2'},{id:'ball',kind:'ball'}]),
  modes:{
    rush:{label:'Go to win it',dur:8500,
      links:[],
      keys:[
        S(OB,{t:0,note:ONOTE0}),
        {t:.3,A:[200,170],ball:[200,186],D1:[196,198],D2:[240,262],W1:[92,185],W2:[312,190],R:[205,90],X3:[228,95],X4:[150,85],LB:[78,90],RB:[332,88],note:'D1 sprints out to win it. Now there is a big gap behind him.'},
        {t:.45,ball:[104,222],W1:[104,220],A:[212,200],D1:[200,196],note:'One pass round him and he is out of the game. Two of them against D2.'},
        {t:.68,W1:[118,280],ball:[120,282],A:[205,262],W2:[290,262],D2:[150,292],D1:[198,226],R:[205,165],X3:[230,160],LB:[90,160],RB:[325,150],note:'D2 has to go to the ball, so the far side is open.'},
        {t:.85,ball:[285,318],W2:[284,316],D2:[142,300],GK:[225,398],note:'Square pass to the free runner.'},
        {t:1,ball:[255,422],W2:[282,322],D1:[205,250],R:[205,215],note:'Goal. D1 tried to win it alone and we were left two against three.'}]},
    hold:{label:'Delay until help arrives',dur:9000,
      links:[{a:'D1',b:'D2',c:'ok',t0:.1,t1:1},{a:'R',b:'D1',c:'ok',t0:.62,t1:1}],
      keys:[
        S(OB,{t:0,note:ONOTE0}),
        {t:.3,A:[200,170],ball:[200,186],D1:[180,262],D2:[228,272],W1:[92,185],W2:[312,190],R:[205,105],X3:[228,95],X4:[150,85],LB:[80,100],RB:[330,98],note:'D1 and D2 drop together and stay narrow, between the ball and the goal. Neither dives in.'},
        {t:.52,A:[200,212],ball:[200,228],D1:[190,262],D2:[238,282],W1:[88,228],W2:[306,232],R:[188,185],X3:[226,150],X4:[152,140],LB:[90,170],RB:[322,165],note:'D1 stands side-on and shows him wide. D2 covers inside and watches the runner. Every step back buys time.'},
        {t:.7,ball:[92,256],W1:[92,256],A:[212,240],D1:[118,276],D2:[222,282],R:[178,262],W2:[300,262],note:'He goes wide. D1 follows him out, and the holding midfielder has made it back into the middle. Three against three now.'},
        {t:.86,W1:[95,302],ball:[96,304],D1:[110,306],D2:[232,292],R:[180,298],A:[205,280],LB:[100,235],RB:[318,235],X3:[220,210],note:'D1 keeps him on the outside, away from goal. The other two have the middle.'},
        {t:1,W1:[98,318],D1:[118,326],ball:[96,330],note:'He has run out of room. D1 blocks the cross and the ball goes out. We are back in shape.'}]}
  }});

/* ---------- 16. Two strikers, one partnership ---------- */
var PR_O={g:[210,48],rb:[88,150],c1:[165,132],c2:[248,132],lb:[330,140],rm:[95,232],m1:[160,222],m2:[262,222],lm:[318,232],s1:[185,310],s2:[255,312]};
var PR_U={GK:[210,478],CBL:[160,390],CBR:[262,392],RB:[345,350],DM:[210,335],CM:[175,272],LB:[68,330],LM:[55,215],RM:[352,222],ball:[175,286]};
scene('pair',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,lanes:true,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat(UACT()),
  modes:{
    apart:{label:'Miles apart',dur:8000,
      links:[{a:'ST1',b:'ST2',c:'bad',t0:0,t1:.6}],
      keys:[
        S(S(PR_O,PR_U),{t:0,ST1:[112,152],ST2:[300,154],note:'Our strikers are about 30 yards apart, both standing on their back line, waiting.'}),
        {t:.3,ball:[175,286],c1:[150,140],note:'Nobody shows for the ball. The central midfielder has to guess.'},
        {t:.48,ball:[114,166],c1:[124,140],rb:[92,158],note:'Up to the left striker\'s feet. He has his back to goal and a centre back tight behind him.'},
        {t:.62,ball:[132,186],m1:[140,196],ST1:[118,160],note:'No partner near him to lay it off to, so he tries to turn. Two of them are on him.'},
        {t:.78,ball:[142,196],m1:[142,198],ST2:[296,158],note:'Their midfielder wins it. The other striker is still 30 yards away.'},
        {t:1,ball:[216,296],s1:[214,300],note:'Lost, and they break. Two strikers who are not near each other are two players on their own.'}]},
    link:{label:'One drops, one runs',dur:9000,
      links:[{a:'ST1',b:'ST2',c:'ok',t0:0,t1:.6}],
      keys:[
        S(S(PR_O,PR_U),{t:0,ST1:[180,165],ST2:[240,152],note:'This time they are about 12 yards apart, working as a pair. Both are moving, not waiting.'}),
        {t:.22,ball:[175,286],ST1:[210,200],c1:[230,180],c2:[262,136],ST2:[226,142],note:'One checks short into the gap between their midfield and defence. Their centre back follows him.'},
        {t:.4,ball:[208,198],m2:[250,212],note:'The pass goes into his feet. His partner is already on the move, level with their back line so he stays onside.'},
        {t:.52,ball:[206,196],ST2:[212,140],c1:[232,180],note:'One touch, round the corner, into the space their centre back has left.'},
        {t:.7,ball:[186,96],ST2:[188,100],c1:[222,146],c2:[246,116],note:'His partner runs on to it. One drops, one runs.'},
        {t:.86,ST2:[200,72],ball:[202,70],g:[206,54],c1:[214,106],note:'Through on goal.'},
        {t:1,ball:[224,24],note:'Goal. Two passes, because the strikers were close enough to play together.'}]},
    knock:{label:'Knock-down',dur:8500,
      links:[{a:'ST1',b:'ST2',c:'ok',t0:0,t1:.6}],
      keys:[
        S(S(PR_O,PR_U),{t:0,ball:[262,380],ST1:[198,162],ST2:[236,182],CM:[180,262],note:'Long ball from our centre back. One striker goes for the header. His partner sits a few yards away, ready for the knock-down.'}),
        {t:.08,ball:[262,380]},
        {t:.42,ball:[200,152],c1:[186,142],ST2:[232,178],m2:[258,214],CM:[182,236],note:'He gets in front of their centre back and attacks the ball.'},
        {t:.55,ball:[230,180],note:'Header down, into his partner\'s path. Close enough to pick it up first.'},
        {t:.72,ST2:[246,140],ball:[246,136],m2:[258,196],ST1:[200,148],c1:[192,132],note:'He takes it on, while his partner spins and gets ready for a return pass.'},
        {t:.88,ST2:[244,102],ball:[244,96],c2:[266,118],g:[214,54],note:'Into the box with their defence turned.'},
        {t:1,ball:[198,24],note:'Goal. If the strikers had been 30 yards apart, that header goes to their midfielder.'}]}
  }});

/* ---------- 17. Hold the line ---------- */
var HL={A:[200,112],M:[120,128],W1:[70,172],W2:[330,168],S1:[214,268],S2:[270,262],
  GK:[200,402],LB:[85,290],CBL:[160,290],CBR:[240,290],RB:[318,290],DM:[222,196],CM:[140,150],LM:[80,200],RM:[322,202],ball:[200,126]};
var HL_NOTE='Their midfielder has it in the middle. Our back four are in one line, about 15 yards behind our midfield.';
scene('line',{
  pitch:{W:400,H:460,x0:30,x1:370,y0:10,y1:420,openTop:true,box:{bw:190,bh:100,sw:90,sh:32,gw:44}},
  actors:OA('A:CM M:CM W1:RM W2:LM S1:ST S2:ST').concat([
    {id:'GK',kind:'team',l:'GK'},{id:'LB',kind:'team',l:'LB'},{id:'CBL',kind:'team',l:'CB'},{id:'CBR',kind:'team',l:'CB'},{id:'RB',kind:'team',l:'RB'},
    {id:'DM',kind:'team',l:'DM'},{id:'CM',kind:'team',l:'CM'},{id:'LM',kind:'team',l:'LM'},{id:'RM',kind:'team',l:'RM'},{id:'ball',kind:'ball'}]),
  modes:{
    drop:{label:'One drops with him',dur:9000,
      links:[{a:'LB',b:'CBL',c:'ok',t0:0,t1:.42},{a:'CBL',b:'CBR',c:'ok',t0:0,t1:.2},{a:'CBR',b:'RB',c:'ok',t0:0,t1:.2},{a:'CBL',b:'CBR',c:'bad',t0:.2,t1:.5},{a:'CBR',b:'RB',c:'bad',t0:.2,t1:.5}],
      keys:[
        S(HL,{t:0,note:HL_NOTE}),
        {t:.24,S2:[268,324],CBR:[238,330],note:'Their striker wanders in behind our line. Our centre back follows him back towards goal. The line is broken.'},
        {t:.42,A:[200,126],ball:[200,140],DM:[232,184],S1:[214,274],note:'Their other striker is still in front of the line, but our dropped centre back is now the deepest defender, so he is onside.'},
        {t:.62,ball:[190,352],S1:[196,344],CBL:[176,318],CBR:[226,342],LB:[96,302],RB:[306,302],note:'Through ball, into the space between our centre backs. He is onside, because our deep centre back played him on.'},
        {t:.82,S1:[196,382],ball:[198,386],GK:[222,388],CBL:[184,350],note:'Clean through, one against the keeper.'},
        {t:1,ball:[188,426],note:'Goal. One defender dropping on his own kept everyone onside.'}]},
    hold:{label:'Drop and step together',dur:10000,
      links:[{a:'LB',b:'CBL',c:'ok'},{a:'CBL',b:'CBR',c:'ok'},{a:'CBR',b:'RB',c:'ok'}],
      keys:[
        S(HL,{t:0,note:HL_NOTE}),
        {t:.22,S2:[268,324],note:'Their striker wanders in behind our line. Our centre back lets him go. He is offside there, so he is out of the game unless one of us drops and plays him back on.'},
        {t:.42,A:[200,124],ball:[200,138],LB:[88,306],CBL:[160,304],CBR:[240,304],RB:[316,306],DM:[230,214],LM:[82,214],RM:[320,216],CM:[146,166],S1:[214,280],GK:[200,382],note:'Nobody is pressing him and his head is up. So the whole line drops a few yards, together, and the keeper comes off his line.'},
        {t:.6,ball:[205,350],S1:[206,318],LB:[94,318],CBL:[172,318],CBR:[238,318],RB:[312,318],note:'He tries the ball over the top, but there is no space behind us now.'},
        {t:.72,LB:[94,316],CBL:[170,316],CBR:[240,316],RB:[312,316],GK:[205,356],ball:[205,354],note:'Our keeper gets there first.'},
        {t:.9,ball:[98,290],LB:[98,292],CBL:[162,288],CBR:[240,288],RB:[315,290],S1:[205,304],note:'We have it. As it goes out, the line steps up together to squeeze the space.'},
        {t:1,LB:[98,274],ball:[98,272],CBL:[160,272],CBR:[240,272],RB:[316,274],note:'Their wandering striker is even further out of the game. Drop together, step together, and never follow a striker back on your own.'}]}
  }});

/* ---------- 18. Curved runs and angled balls ---------- */
var CV_O={g:[210,48],rb:[95,148],c1:[170,140],c2:[250,140],lb:[325,146],rm:[100,230],m1:[175,220],m2:[255,222],lm:[320,232],s1:[185,318],s2:[255,320]};
var CV_U={GK:[210,478],CBL:[160,395],CBR:[262,395],LB:[70,330],RB:[350,340],DM:[210,330],CM:[168,268],LM:[62,210],RM:[352,215],ST1:[190,178],ST2:[290,152],ball:[168,282]};
var CV_NOTE='Our central midfielder has it with time. Our striker is on their back line, between their centre back and left back.';
scene('curve',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,lanes:true,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat(UACT()),
  modes:{
    early:{label:'Runs too early',dur:7500,
      keys:[
        S(S(CV_O,CV_U),{t:0,note:CV_NOTE}),
        {t:.3,ST2:[294,104],note:'He sprints in behind before the ball is played. Now he is past their last defender.'},
        {t:.45,ball:[168,282],ST2:[296,96],note:'The pass is played to him.'},
        {t:.7,ball:[296,86],ST2:[298,88],note:'Flag. He was offside when the pass was made.'},
        {t:1,note:'Free kick to them. Stay level until the pass is played, then go.'}]},
    feet:{label:'Ball to his feet',dur:7500,
      keys:[
        S(S(CV_O,CV_U),{t:0,note:CV_NOTE}),
        {t:.3,ST2:[290,150],lb:[314,148],note:'This time he waits, level with their line, so he is onside.'},
        {t:.42,ball:[168,282],lb:[308,152],note:'The pass goes straight to where he is standing, with their defenders right next to him.'},
        {t:.62,ball:[276,168],lb:[280,172],ST2:[292,150],note:'Their left back steps in front of him and cuts it out.'},
        {t:1,ball:[330,226],lm:[326,228],note:'Lost. A pass to where he is, not to where he is going.'}]},
    curve:{label:'Curve the run, angle the ball',dur:9000,
      links:[{a:'CM',b:'ST2',c:'ok',t0:.2,t1:.42}],
      keys:[
        S(S(CV_O,CV_U),{t:0,note:CV_NOTE}),
        {t:.22,ST2:[272,148],c2:[230,141],note:'He bends his run across, along their line, so he stays level and onside. He is watching the passer.'},
        {t:.4,ball:[168,282],ST2:[270,146],note:'The passer\'s head comes up. Now he goes.'},
        {t:.6,ball:[284,98],ST2:[282,102],c2:[238,124],lb:[320,128],note:'The ball is angled into the space in front of him, between their centre back and full back. He runs on to it without breaking stride.'},
        {t:.82,ST2:[246,72],ball:[244,70],g:[218,58],c2:[232,98],note:'He is facing goal, and their defenders have to turn and chase.'},
        {t:1,ball:[194,24],note:'Goal. Curve the run to stay onside. Angle the ball into space ahead of him.'}]}
  }});

/* ---------- 19. Triangles: let the ball do the work ---------- */
var TR_O={g:[210,48],rb:[95,150],c1:[165,135],c2:[250,135],lb:[325,150],rm:[100,232],m1:[175,225],m2:[250,238],lm:[318,250],s1:[190,320],s2:[268,330]};
var TR_U={GK:[210,478],CBL:[160,395],CBR:[262,395],LB:[70,340],RB:[340,345],DM:[205,345],CM:[255,285],LM:[60,220],RM:[352,225],ST1:[180,175],ST2:[255,172],ball:[255,298]};
var TR_NOTE='Our central midfielder has it on the right. Three of them are coming to close him down.';
scene('tri',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,lanes:true,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat(UACT()),
  modes:{
    dribble:{label:'Dribble through them',dur:8000,
      keys:[
        S(S(TR_O,TR_U),{t:0,note:TR_NOTE}),
        {t:.22,CM:[258,264],ball:[258,252],m2:[255,236],lm:[300,250],s2:[266,302],note:'He puts his head down and tries to dribble through.'},
        {t:.42,CM:[260,254],ball:[260,246],m2:[260,226],lm:[284,248],s2:[262,282],note:'Three of them close in. He is running, but they are running faster.'},
        {t:.58,ball:[252,232],m2:[252,228],note:'Tackled.'},
        {t:.8,ball:[192,312],s1:[192,316],note:'They win it and play it straight into their striker.'},
        {t:1,ball:[178,364],s1:[176,360],note:'Now they are running at our back four. No player can run faster than a pass.'}]},
    tri:{label:'One or two touches in a triangle',dur:9000,
      links:[{a:'CM',b:'RB',c:'ok',t0:0,t1:.5},{a:'RB',b:'RM',c:'ok',t0:0,t1:.5},{a:'RM',b:'CM',c:'ok',t0:0,t1:.6}],
      keys:[
        S(S(TR_O,TR_U),{t:0,note:TR_NOTE}),
        {t:.15,ball:[338,332],CM:[245,268],lm:[314,298],note:'Out to the right back. The central midfielder moves straight away to make the triangle.'},
        {t:.3,ball:[346,262],RM:[346,258],m2:[288,246],lm:[316,284],note:'One touch, up to the winger, who has dropped to make the angle.'},
        {t:.45,ball:[240,262],CM:[240,262],note:'One touch, back inside. Their press has gone to where the ball was, not where it is.'},
        {t:.6,ball:[250,202],ST2:[250,198],c2:[250,165],note:'Now forward, into the striker, who has dropped off.'},
        {t:.78,ball:[356,162],RM:[356,164],lm:[330,252],note:'One touch, round the corner, for the winger running down the line.'},
        {t:1,RM:[352,112],ball:[350,108],lb:[326,140],note:'Five passes in about seven seconds. The ball did the running, and their press is behind it.'}]},
    hub:{label:'Through the holding midfielder',dur:11000,
      links:[{a:'CBR',b:'DM',c:'ok',t0:0,t1:.34},{a:'DM',b:'RB',c:'ok',t0:0,t1:.34},{a:'RB',b:'CBR',c:'ok',t0:0,t1:.34},
             {a:'RB',b:'RM',c:'ok',t0:.34,t1:.6},{a:'RM',b:'DM',c:'ok',t0:.34,t1:.6},{a:'DM',b:'RB',c:'ok',t0:.34,t1:.6},
             {a:'LB',b:'LM',c:'ok',t0:.6,t1:.9},{a:'LM',b:'DM',c:'ok',t0:.6,t1:.9},{a:'DM',b:'LB',c:'ok',t0:.6,t1:.9}],
      keys:[
        S(S(TR_O,TR_U),{t:0,ball:[262,382],CM:[290,230],s1:[178,318],s2:[275,345],note:'Our centre back has it and their strikers are pressing. The holding midfielder is the hub: every triangle goes through him.'}),
        {t:.1,ball:[262,382],s2:[282,362],DM:[215,350],note:'Triangle one: centre back, holding midfielder, full back. He shows side-on, in the gap between their strikers.'},
        {t:.18,ball:[215,350],s1:[190,335],note:'Into the holding midfielder.'},
        {t:.22,DM:[215,350]},
        {t:.28,ball:[338,340],RB:[338,340],s1:[188,356],s2:[285,360],lm:[312,304],note:'One touch out to the full back. Both their strikers are now behind the ball.'},
        {t:.36,ball:[338,334],RM:[350,270],DM:[240,318],note:'Triangle two: full back, winger, holding midfielder. He moves again to make the angle.'},
        {t:.44,ball:[350,270],lm:[330,244],note:'Up to the winger.'},
        {t:.52,ball:[240,318],DM:[240,318],m2:[242,292],note:'One touch, back inside to the holding midfielder. Now they have all moved across to this side.'},
        {t:.62,ball:[74,318],LB:[74,318],rm:[104,268],note:'So he switches it to the other full back, where there is space.'},
        {t:.72,ball:[76,312],DM:[180,300],LM:[64,256],note:'Triangle three, on the other side: full back, winger, holding midfielder.'},
        {t:.82,ball:[64,256],LM:[64,256],note:'Up to the winger, who has dropped to make the angle.'},
        {t:1,LM:[66,200],ball:[66,196],note:'The ball has been through the holding midfielder twice, and we are past their front two with space down the left.'}]}
  }});

/* ---------- 20. Pressing as a team ---------- */
var PS_O={g:[210,48],c1:[160,120],c2:[260,120],rb:[85,152],lb:[335,152],m1:[180,200],m2:[245,206],rm:[95,226],lm:[325,232],s1:[185,300],s2:[255,305],ball:[260,134]};
var PS_U={GK:[210,478],CBL:[165,385],CBR:[260,385],LB:[70,330],RB:[345,330],DM:[215,290],CM:[170,252],LM:[65,215],RM:[352,222],ST1:[185,176],ST2:[245,170]};
var PS_NOTE='Their centre back has it. We are in their half, and we want to win it back high up the pitch.';
scene('press',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,lanes:true,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat(UACT()),
  modes:{
    alone:{label:'One presses alone',dur:8000,
      keys:[
        S(S(PS_O,PS_U),{t:0,note:PS_NOTE}),
        {t:.24,ball:[260,134],ST2:[248,154],note:'Our striker sprints straight at him. Nobody else moves.'},
        {t:.4,ball:[334,166],ST2:[254,148],note:'An easy pass round him, out to their full back.'},
        {t:.58,ball:[324,244],lm:[325,232],lb:[338,170],note:'On into their winger. Our team is still standing where it was.'},
        {t:.82,lm:[322,296],ball:[320,306],RM:[350,236],note:'He turns and runs at our full back.'},
        {t:1,ball:[258,318],s2:[256,314],note:'One player pressing on his own just gets passed round, and he is out of the game.'}]},
    together:{label:'Press together on a trigger',dur:10000,
      keys:[
        S(S(PS_O,PS_U),{t:0,note:PS_NOTE}),
        {t:.24,ball:[260,134],ST2:[238,140],note:'Our striker curves his run, coming from the inside. The pass back into the middle is blocked, so the only pass on is out wide.'},
        {t:.38,ball:[343,168],lb:[342,162],note:'He plays it out to their full back, by the touchline. That is the trigger.'},
        {t:.58,ball:[346,172],lb:[344,160],RM:[316,186],RB:[352,268],lm:[322,250],CM:[266,228],m2:[234,206],DM:[232,256],ST2:[292,140],ST1:[210,140],LM:[124,180],note:'Everyone goes together. The winger curves in from the inside to close him down, the full back steps up on their winger, and the midfield squeezes across.'},
        {t:.74,ball:[350,228],RB:[350,226],lm:[322,258],note:'The touchline is on one side and we are on the other. He forces it down the line, and our full back steps in and wins it.'},
        {t:.88,ball:[266,228],ST1:[210,134],note:'Straight inside.'},
        {t:1,ball:[214,104],ST1:[214,108],c1:[176,118],note:'And through. Won 40 yards from their goal, with their defence spread out.'}]}
  }});

/* ---------- 21. The fast counter-attack ---------- */
var CT_O={g:[210,58],rb:[90,250],c1:[172,232],c2:[250,234],lb:[332,256],rm:[92,330],m1:[180,318],m2:[238,326],lm:[330,332],s1:[178,372],s2:[252,374]};
var CT_U={GK:[210,478],CBL:[168,408],CBR:[252,408],LB:[68,386],RB:[352,388],DM:[206,342],CM:[150,300],LM:[60,288],RM:[356,292],ST1:[180,264],ST2:[256,260],ball:[222,330]};
var CT_NOTE='They are attacking with lots of players forward. Their full backs are high up the pitch.';
scene('counter',{
  pitch:{W:420,H:520,x0:30,x1:390,y0:30,y1:510,both:true,halfway:true,r:40,lanes:true,box:{bw:200,bh:100,sw:96,sh:32,gw:44}},
  actors:OA('g rb c1 c2 lb rm m1 m2 lm s1 s2').concat(UACT()),
  modes:{
    slow:{label:'Slow it down',dur:8500,
      keys:[
        S(S(CT_O,CT_U),{t:0,note:CT_NOTE}),
        {t:.18,ball:[208,330],DM:[208,338],m2:[236,320],note:'We win it.'},
        {t:.4,ball:[252,396],ST1:[140,262],ST2:[300,262],note:'He turns and plays it back to the centre back, to be safe.'},
        {t:.62,ball:[170,396],note:'Across the back. Nobody runs forward.'},
        {t:.9,c1:[168,140],c2:[250,140],rb:[95,152],lb:[325,154],m1:[180,216],m2:[245,218],rm:[100,232],lm:[320,234],s1:[185,292],s2:[252,294],note:'By the time we look up, eight of them are back behind the ball.'},
        {t:1,note:'The chance has gone. Six seconds, six players forward, into their half in six passes or fewer.'}]},
    fast:{label:'Go forward fast',dur:12000,
      links:[{a:'ST1',b:'RM',c:'ok',t0:.32,t1:.46}],
      keys:[
        S(S(CT_O,CT_U),{t:0,note:CT_NOTE}),
        {t:.18,ball:[208,330],DM:[208,338],m2:[236,320],RB:[352,388],note:'We win it. First look: forward.'},
        {t:.32,ball:[186,280],ST1:[186,278],RM:[362,250],ST2:[240,226],LM:[50,240],note:'Straight into the striker, who has dropped to take it. The winger is already sprinting.'},
        {t:.46,ball:[362,206],RM:[362,206],c2:[270,196],c1:[176,192],lb:[332,236],note:'One touch, into the space their full back has left.'},
        {t:.74,RM:[356,76],ball:[354,74],ST2:[236,104],LM:[112,118],ST1:[200,170],CM:[176,222],c2:[262,70],c1:[190,80],lb:[338,170],g:[222,46],note:'He runs with it into space, deep down the side of their box. Four of us arrive against two.'},
        {t:.86,ball:[236,100],note:'Cut back, away from their defenders, to the striker arriving.'},
        {t:1,ball:[208,24],RB:[346,240],note:'Goal, about ten seconds after we won it. Look forward, run into space, and arrive in numbers.'}]}
  }});

/* ---------- 22. Recovery runs ---------- */
var RC={A:[300,112],R:[180,110],S:[205,215],CM:[205,50],LB:[92,292],CBL:[175,300],CBR:[245,300],RB:[322,292],GK:[200,402],ball:[300,126]};
var RC_NOTE='We lost it high up the pitch. Their winger is running at us, their midfielder is making a run, and our central midfielder (CM) is behind the play.';
scene('recover',{
  pitch:{W:400,H:460,x0:30,x1:370,y0:10,y1:420,openTop:true,box:{bw:190,bh:100,sw:90,sh:32,gw:44}},
  actors:OA('A:LM R:CM S:ST').concat([{id:'GK',kind:'team',l:'GK'},{id:'LB',kind:'team',l:'LB'},{id:'CBL',kind:'team',l:'CB'},{id:'CBR',kind:'team',l:'CB'},{id:'RB',kind:'team',l:'RB'},{id:'CM',kind:'team',l:'CM'},{id:'ball',kind:'ball'}]),
  modes:{
    chase:{label:'Chase the ball',dur:9500,
      keys:[
        S(RC,{t:0,note:RC_NOTE}),
        {t:.3,A:[304,186],ball:[304,200],CM:[284,132],R:[186,190],note:'Our midfielder chases the ball, from behind.'},
        {t:.55,A:[308,252],ball:[308,266],CM:[296,206],RB:[322,270],R:[192,262],S:[214,282],CBL:[160,314],CBR:[236,340],note:'He never catches it. Their midfielder runs through the middle, and nobody is with him.'},
        {t:.75,ball:[192,330],R:[192,326],CM:[290,226],note:'Pass inside. He is free.'},
        {t:1,ball:[186,426],GK:[214,398],note:'Goal. Chasing the ball from behind never stops it.'}]},
    recover:{label:'Recover goal-side',dur:10000,
      keys:[
        S(RC,{t:0,note:RC_NOTE}),
        {t:.3,A:[304,186],ball:[304,200],CM:[214,150],R:[186,190],note:'Our midfielder sprints back towards our own goal, not towards the ball.'},
        {t:.55,A:[308,252],ball:[308,266],CM:[206,250],RB:[322,270],R:[188,232],S:[240,270],CBL:[168,306],CBR:[236,306],note:'He is goal-side of their runner now: between him and our goal.'},
        {t:.75,A:[318,298],ball:[318,310],R:[196,298],CM:[204,318],RB:[294,312],note:'Their winger has no pass inside. Our right back shows him down the line.'},
        {t:.88,ball:[212,320],note:'He chips a cross in anyway. Our midfielder is there first.'},
        {t:1,ball:[40,206],note:'Cleared, high and wide. Run to the goal, not the ball. Get goal-side first, then mark.'}]}
  }});

/* ---------- 23. Corners: attacking (their goal at the top) ---------- */
var CA_P={W:400,H:420,x0:30,x1:370,y0:30,y1:410,goalTop:true,box:{bw:190,bh:100,sw:90,sh:32,gw:44}};
var CA={g:[200,42],d1:[244,100],d2:[204,110],d3:[164,102],d4:[234,56],d5:[174,150],d6:[306,62],s1:[200,340],
  RM:[366,34],ST1:[226,128],CBR:[190,134],CBL:[150,128],ST2:[326,74],CM:[208,172],LM:[120,112],DM:[200,300],LB:[90,320],RB:[312,320],ball:[362,36]};
scene('cornerA',{
  pitch:CA_P,
  actors:OA('g:GK d1:CB d2:CB d3:FB d4:CM d5:CM d6:FB s1:ST').concat([{id:'RM',kind:'team',l:'RM'},{id:'ST1',kind:'team',l:'ST'},{id:'ST2',kind:'team',l:'ST'},{id:'CBL',kind:'team',l:'CB'},{id:'CBR',kind:'team',l:'CB'},{id:'CM',kind:'team',l:'CM'},{id:'LM',kind:'team',l:'LM'},{id:'DM',kind:'team',l:'DM'},{id:'LB',kind:'team',l:'LB'},{id:'RB',kind:'team',l:'RB'},{id:'ball',kind:'ball'}]),
  modes:{
    stand:{label:'Stand and wait',dur:8000,
      keys:[
        S(CA,{t:0,ST1:[236,66],CBR:[204,76],CBL:[170,66],LM:[138,84],d1:[248,48],d2:[216,96],d3:[164,46],d4:[134,62],g:[200,40],note:'Our corner. Our tall players walk into the six-yard box and stand there, with their markers right next to them.'}),
        {t:.38,ball:[362,36],note:'Nobody moves. The defenders just watch the ball and stand in the way.'},
        {t:.6,ball:[204,52],g:[204,46],note:'The ball comes in. Standing still, nobody can get any height or power.'},
        {t:.72,ball:[204,50],note:'Their keeper comes and catches it.'},
        {t:1,ball:[130,250],note:'He throws it out and they break, with our centre backs still in their box.'}]},
    runs:{label:'Arrive late',dur:9500,
      keys:[
        S(CA,{t:0,note:'Our corner. Runners start outside the six-yard box, at the edge of the area. One goes short. Our holding midfielder and both full backs stay back as the safety net.'}),
        {t:.3,note:'The taker raises his arm. Nobody moves yet.'},
        {t:.42,ball:[362,36],ST1:[226,128],CBR:[190,134],CBL:[150,128],LM:[120,112],CM:[208,172],d1:[244,100],d2:[204,110],d3:[164,102],d4:[234,56],note:'As he runs up, they go. Full pace, at different times.'},
        {t:.58,ball:[230,70],ST1:[228,72],d1:[252,94],d4:[222,50],CBR:[196,92],d2:[216,104],CBL:[146,72],d3:[176,90],LM:[118,80],CM:[208,150],note:'Near post: our striker gets across his marker and flicks it on. The penalty spot and far post are filled behind him, and the midfielder holds the edge.'},
        {t:.72,ball:[162,62],CBL:[160,64],note:'The flick goes across to the far post, where our centre back arrives.'},
        {t:.82,ball:[172,26],g:[196,44],note:'Header, goal.'},
        {t:1,note:'Start outside the six-yard box and arrive late, at pace. A runner beats a marker. Someone standing still never does.'}]}
  }});

/* ---------- 24. Corners: defending (our goal at the bottom) ---------- */
var CD_P={W:400,H:460,x0:30,x1:370,y0:10,y1:420,openTop:true,box:{bw:190,bh:100,sw:90,sh:32,gw:44}};
var CD={K:[368,418],A1:[250,318],A2:[204,312],A3:[160,322],A4:[124,316],A5:[210,276],A6:[338,394],
  GK:[196,412],LM:[238,396],ST1:[196,392],DM:[250,340],CBR:[204,334],CBL:[160,344],LB:[124,338],RB:[318,402],CM:[214,298],RM:[120,270],ST2:[200,160],ball:[364,416]};
var CD_NOTE='Their corner. The keeper has chosen no one on the posts this time. Two of us guard the space at the near post and the front of the six-yard box. The rest pick up a runner, goal-side. One waits on the edge, and one striker stays up.';
scene('cornerD',{
  pitch:CD_P,
  actors:OA('K:LM A1:CB A2:CB A3:ST A4:ST A5:CM A6:FB').concat([{id:'GK',kind:'team',l:'GK'},{id:'LM',kind:'team',l:'LM'},{id:'ST1',kind:'team',l:'ST'},{id:'CBL',kind:'team',l:'CB'},{id:'CBR',kind:'team',l:'CB'},{id:'DM',kind:'team',l:'DM'},{id:'LB',kind:'team',l:'LB'},{id:'RB',kind:'team',l:'RB'},{id:'CM',kind:'team',l:'CM'},{id:'RM',kind:'team',l:'RM'},{id:'ST2',kind:'team',l:'ST'},{id:'ball',kind:'ball'}]),
  modes:{
    watch:{label:'Watch the ball',dur:8000,
      keys:[
        S(CD,{t:0,note:CD_NOTE}),
        {t:.3,CBR:[242,354],DM:[278,346],CBL:[210,352],A1:[250,318],A2:[204,312],A3:[160,322],note:'As the taker runs up, our markers turn to watch it and drift towards the near post.'},
        {t:.48,ball:[364,416],A2:[172,370],A3:[146,360],A1:[250,330],note:'Their runners go behind them, into the space we left.'},
        {t:.66,ball:[176,366],note:'The ball goes over the near post to the free runner.'},
        {t:.8,ball:[186,426],GK:[214,410],note:'Free header. Goal.'},
        {t:1,note:'Nobody was marking a runner when it mattered. Watching the ball is how goals from corners happen.'}]},
    mark:{label:'Mark, attack it, step out',dur:9500,
      keys:[
        S(CD,{t:0,note:CD_NOTE}),
        {t:.3,note:'Each marker is goal-side of his runner and touch-tight, able to see the man and the ball.'},
        {t:.46,ball:[364,416],A1:[238,350],DM:[236,372],A2:[198,346],CBR:[196,368],A3:[158,352],CBL:[158,374],note:'They make their runs. Our markers go with them, staying between the runner and the goal.'},
        {t:.64,ball:[238,392],note:'The ball comes in. Our near-post player attacks it first.'},
        {t:.8,ball:[330,250],LB:[124,338],CBL:[158,374],ST1:[196,392],CBR:[196,368],DM:[236,372],LM:[238,396],RB:[318,402],CM:[236,296],RM:[120,270],A1:[238,350],A2:[198,346],A3:[158,352],note:'Headed away: high, wide and far.'},
        {t:1,LB:[100,320],CBL:[156,318],ST1:[192,318],CBR:[228,318],DM:[264,318],LM:[284,332],RB:[330,330],CM:[232,262],RM:[150,258],A1:[250,300],A2:[196,296],A3:[150,300],ball:[334,246],note:'Then the whole team steps out together, to push them away from our goal. Our striker up the pitch is ready for the counter.'}]}
  }});

/* ---------- 25. Defending crosses ---------- */
var CR={W:[68,300],R1:[214,268],R2:[276,276],R3:[204,214],ball:[74,308],
  GK:[204,402],LB:[96,304],CBL:[186,318],CBR:[236,322],RB:[296,318],DM:[212,250]};
var CR_NOTE='Their winger is wide on our left, about to cross. They have runners heading for the near post, the far post and the edge of the box.';
scene('crossdef',{
  pitch:{W:400,H:460,x0:30,x1:370,y0:10,y1:420,openTop:true,box:{bw:190,bh:100,sw:90,sh:32,gw:44}},
  actors:OA('W:RM R1:ST R2:ST R3:CM').concat([{id:'GK',kind:'team',l:'GK'},{id:'LB',kind:'team',l:'LB'},{id:'CBL',kind:'team',l:'CB'},{id:'CBR',kind:'team',l:'CB'},{id:'RB',kind:'team',l:'RB'},{id:'DM',kind:'team',l:'DM'},{id:'ball',kind:'ball'}]),
  modes:{
    watch:{label:'Watch the ball',dur:8000,
      keys:[
        S(CR,{t:0,note:CR_NOTE}),
        {t:.3,W:[72,346],ball:[76,354],LB:[96,340],CBL:[160,348],CBR:[206,356],RB:[256,350],DM:[184,296],note:'Our defenders turn to watch the ball and drift towards it. Our right back is looking at the winger, not his runner.'},
        {t:.5,ball:[76,354],R1:[182,352],R2:[290,350],R3:[234,296],note:'Their far-post runner goes behind our right back.'},
        {t:.68,ball:[288,370],R1:[178,380],R2:[290,368],note:'The cross goes over everyone to the far post.'},
        {t:.82,ball:[214,426],GK:[188,404],note:'Free header. Goal.'},
        {t:1,note:'Everyone watched the ball. Nobody watched a runner.'}]},
    goalside:{label:'Goal-side and attack it',dur:9000,
      keys:[
        S(CR,{t:0,note:CR_NOTE}),
        {t:.3,W:[72,346],ball:[76,354],LB:[96,340],CBL:[188,350],CBR:[234,352],RB:[284,348],DM:[206,280],GK:[196,398],note:'Our defenders get goal-side of a runner, between him and the goal, and stand so they can see the man and the ball.'},
        {t:.5,ball:[76,354],R1:[204,346],R2:[286,334],R3:[210,262],CBL:[198,364],RB:[284,360],DM:[208,290],note:'Their runners arrive. Our right back is already between his runner and the goal.'},
        {t:.68,ball:[286,354],RB:[286,356],note:'The cross comes to the far post. Our right back attacks it first.'},
        {t:.86,ball:[372,250],note:'Headed away: high, wide and far. Out of play is fine.'},
        {t:1,LB:[100,312],CBL:[184,326],CBR:[236,330],RB:[282,326],DM:[206,262],R1:[214,300],R2:[300,296],R3:[220,226],note:'Then step out together. Goal-side first, attack the ball, clear it high, wide and far.'}]}
  }});

/* ---------- 26. Slide with the ball (our half, they attack down) ---------- */
var SL_P={W:400,H:460,x0:30,x1:370,y0:10,y1:420,openTop:true,box:{bw:190,bh:100,sw:90,sh:32,gw:44}};
var SL_L={LB:[66,228],CBL:[130,290],CBR:[190,296],RB:[250,296],LM:[102,204],DM:[150,214],CM:[196,190],RM:[250,196],ST1:[160,110],ST2:[220,100],GK:[190,404]};
var SL_M={LB:[96,292],CBL:[165,298],CBR:[235,298],RB:[304,292],LM:[100,200],DM:[180,222],CM:[230,196],RM:[300,200],ST1:[175,110],ST2:[235,100],GK:[200,404]};
var SL_R={LB:[150,296],CBL:[210,296],CBR:[270,290],RB:[334,228],LM:[150,200],DM:[215,214],CM:[256,190],RM:[300,197],ST1:[180,100],ST2:[240,110],GK:[210,404]};
var SL_O={F1:[60,90],W1:[60,200],M1:[150,140],M2:[250,140],W2:[320,180],F2:[340,90],S1:[140,250],S2:[205,255],ball:[66,192]};
var SL_NOTE='Their winger has it on our left. We have all slid across: the full back is on him, the midfield has squeezed over, and the far side has tucked in.';
scene('slide',{
  pitch:SL_P,
  actors:OA('F1:FB W1:RM M1:CM M2:CM W2:LM F2:FB S1:ST S2:ST').concat(UACT()),
  modes:{
    stay:{label:'Stay in our spots',dur:13000,
      keys:[
        S(S(SL_O,SL_M),{t:0,note:'Their winger has it on our left. This time we all stay in our usual spots, whatever side the ball is on.'}),
        {t:.15,ball:[150,148],note:'He plays it inside.'},
        {t:.32,ball:[250,148],S1:[170,252],S2:[235,250],F2:[340,95],note:'Across the middle. Nobody on our team moves.'},
        {t:.46,ball:[332,190],W2:[340,200],W1:[90,170],note:'Out to their other winger. He has space and time, because our right side is still where it started.'},
        {t:.52,ball:[332,194],W2:[340,204],RM:[300,200]},
        {t:.66,W2:[326,282],ball:[322,292],RM:[312,222],note:'He runs at our right back, and their full back comes round the outside.'},
        {t:.72,ball:[322,294],W2:[326,284]},
        {t:.78,F2:[362,300],ball:[360,304],S2:[266,300],RM:[322,246],RB:[316,300],note:'Two against one on our right back. Our winger is too late to help.'},
        {t:.82,ball:[360,308],S2:[264,306]},
        {t:.91,S2:[254,352],ball:[252,358],note:'Cross, and their striker is in.'},
        {t:.97,ball:[214,428],GK:[226,410],note:'Goal. The ball went across the pitch and we stood still.'},
        {t:1}]},
    slide:{label:'Slide with the ball',dur:10500,
      keys:[
        S(S(SL_O,SL_L),{t:0,note:SL_NOTE}),
        {t:.08,ball:[66,192]},
        {t:.15,ball:[150,148],note:'He plays it inside. As the ball moves, we move.'},
        S(SL_M,{t:.3}),
        {t:.32,ball:[250,148],S1:[170,252],S2:[235,250],note:'Across the middle. Every pass, every player slides a few yards.'},
        {t:.5,ball:[332,190],W2:[340,200],W1:[90,170],S1:[195,255],S2:[260,250],note:'Out to their other winger.'},
        S(SL_R,{t:.56,note:'We have arrived with the ball. Right back on him, our winger doubling up, and the left side tucked in.'}),
        {t:.7,F2:[360,150],RM:[334,158],note:'Their full back tries to overlap. Our winger goes with him.'},
        {t:.76,ball:[334,192],note:'No way through, so he has to play it back.'},
        {t:.9,ball:[250,148]},
        {t:1,note:'Ball on the left, we slide left. Ball on the right, we slide right. The far side tucks in, and the shape stays the same, just in a different place.'}]}
  }});
