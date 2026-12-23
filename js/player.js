/* Player version: pick your position, learn your job, then "What would you do?".
   Reuses the scene data from scenes.js (kept in window.SCENES by core.js). */
(function(){
var REG=window.SCENES||{};

/* ---------- positions, written to the player ---------- */
var POS={
  gk:{code:'GK',name:'Keeper',plural:'keepers',tag:'You are our first attacker and our last defender.',
    on:['You are the spare player. When a centre back is pressed, show for it to his side.','Short when they stand off. Long only when the team pushes up together.','Use your feet. Pass to the side away from their striker, never across goal.'],
    off:['Stand off your line, ready to sweep up balls played in behind.','Talk. You can see everything, so tell the back four where to be.','Decide early on crosses, then shout: keeper or away.'],
    mate:'Your back four and the holding midfielder. Stay within about 15 yards of the centre backs.',
    watch:{scene:'gkA',modes:['short','bad','long'],you:'GK'}},
  cb:{code:'CB',name:'Centre back',plural:'centre backs',tag:'Calm on the ball. Patient without it.',
    on:['Split wide when the keeper has it, so he has an easy pass.','Look for the holding midfielder first. Break a line if you can.','Nothing on? Sideways or back to the keeper is fine. A hopeful hoof is not.'],
    off:['Work as a pair: one goes to the ball, the other covers behind.','One line with the full backs. Drop together, step together, and never follow a striker back on your own.','Outnumbered? Drop together, stay on your feet and wait for help.'],
    mate:'The other centre back. Then the holding midfielder in front: you, him and your full back make a triangle.',
    watch:{scene:'line',modes:['drop','hold'],you:'CBR'}},
  fb:{code:'FB',name:'Full back',plural:'full backs',tag:'You defend the side and you attack the side.',
    on:['Give us width when we build up.','Overlap when your winger cuts inside. Underlap when he stays wide.','One full back always stays back with the centre backs.'],
    off:['Ball on the far side? Tuck in, in one line with the centre backs.','Ball on your side? Delay him and let your winger help.','Their throw: stay on your feet and show him back down the line.'],
    mate:'Your winger in front and the holding midfielder inside you. You three are a triangle.',
    watch:{scene:'fbw',modes:['over','under','wall','spin'],you:'LB'}},
  dm:{code:'DM',name:'Holding midfielder',plural:'holding midfielders',tag:'You are the linchpin: every triangle goes through you.',
    on:['Drop into the pocket in front of the centre backs and show for it.','Receive side-on, so you can play forward first time.','Cannot go forward? Switch it to the other side.'],
    off:['Screen the space in front of the centre backs.','Do not get dragged into the back four, or the midfield splits.','When we attack, you stay back as part of the safety net.'],
    mate:'Everyone. Centre backs, full backs and wingers all make triangles with you, so stay about 15 yards from them.',
    watch:{scene:'playout',modes:['long','out'],you:'DM'}},
  cm:{code:'CM',name:'Central midfielder',plural:'central midfielders',tag:'You are the engine. Get everywhere, but never leave a hole.',
    on:['Scan before every pass reaches you. Three looks.','Take it on the half-turn, facing forward.','Arrive late on the edge of their box for the cut-back.'],
    off:['Stay close to the holding midfielder, so the midfield does not split.','Squeeze the side the ball is on.','Lose it? Press straight away for six seconds, then drop.'],
    mate:'The holding midfielder behind you, the wingers beside you, the strikers in front.',
    watch:{scene:'scan',modes:['wait','scan'],you:'R'}},
  wide:{code:'LM',name:'Winger',plural:'wingers',tag:'You stretch them, then you hurt them.',
    on:['Get it early and play early, or run in behind.','Do not dribble sideways into trouble. Pass, then move.','Ball on the other side? Get to the far post.'],
    off:['Tuck in to protect the middle.','Show their winger down the line and help your full back.','Lose it? Sprint back. You are needed.'],
    mate:'Your full back behind you and the holding midfielder inside. You three are a triangle.',
    watch:{scene:'carry',modes:['side','early'],you:'LM'}},
  st:{code:'ST',name:'Striker',plural:'strikers',tag:'Two of you, two jobs: one drops, one runs.',
    on:['Stay 10 to 15 yards from your partner. Close enough to link up and win knock-downs.','One drops to link the play, the other runs in behind. Never both stand still.','Curve your run along their line, then go when the passer looks up.'],
    off:['Press as a pair and show the ball to one side.','Block the pass into their holding midfielder.','Their goal kick? Push up to the edge of their box.'],
    mate:'Your strike partner, 10 to 15 yards away. Always know where he is.',
    watch:{scene:'pair',modes:['apart','link','knock'],you:'ST2'}}
};
var ORDER=['gk','cb','fb','dm','cm','wide','st'];

/* ---------- position cards: calls, one "never", clips to watch ----------
   onC/offC give, for each line of on/off, the clip it links to (-1 for none). */
var CARD={
  gk:{ex:['Alisson Becker','Off his line to sweep up, and calm with the ball at his feet.'],say:['Keeper\'s!','Away!','Step!','Drop!','Near post! / Far post!'],hear:['Man on: play it first time','Mine: let him deal with it'],
    never:'Never pass across the front of your own goal.',
    clips:[{l:'Playing out',scene:'gkA',modes:['short','bad','long'],you:'GK'},{l:'Sweeping behind the line',scene:'line',modes:['drop','hold'],you:'GK'},
      {l:'Their corners',scene:'cornerD',modes:['watch','mark'],you:'GK'},{l:'Crosses',scene:'crossdef',modes:['watch','goalside'],you:'GK'}],
    onC:[0,-1,-1],offC:[1,2,3]},
  cb:{ex:['Virgil van Dijk','Never rushes, never dives in, and talks to everyone around him.'],say:['Step!','Drop!','Away!','Mine!','Show him left / right!'],hear:['Keeper\'s!: get out of his way','Time: take a touch and look up'],
    never:'Never follow a striker back on your own.',
    clips:[{l:'One line',scene:'line',modes:['drop','hold'],you:'CBR'},{l:'Delay',scene:'delay',modes:['dive','delay'],you:'D'},
      {l:'Outnumbered',scene:'outnum',modes:['rush','hold'],you:'D1'},{l:'Breaking a line',scene:'lines',modes:['round','through'],you:'CBL'},{l:'Triangles',scene:'tri',modes:['hub','tri'],you:'CBR'},
      {l:'Their corners',scene:'cornerD',modes:['watch','mark'],you:'CBR'},{l:'Crosses',scene:'crossdef',modes:['watch','goalside'],you:'CBL'}],
    onC:[-1,4,-1],offC:[1,0,2]},
  fb:{ex:['Achraf Hakimi','Gets forward at the right moment, and always gets back.'],say:['Switch!','Hold!','Show him outside!'],hear:['Step! and Drop!: move with the line','Man on','Time'],
    never:'Never both full backs up at once. One always stays back.',
    clips:[{l:'With your winger',scene:'fbw',modes:['over','under','wall','spin'],you:'LB'},{l:'One line',scene:'line',modes:['drop','hold'],you:'LB'},
      {l:'Pressing',scene:'press',modes:['alone','together'],you:'RB'},{l:'Triangles',scene:'tri',modes:['hub','tri'],you:'RB'},{l:'Throw-ins',scene:'throwB',modes:['ours','still','theirs'],you:'RB'},
      {l:'Crosses',scene:'crossdef',modes:['watch','goalside'],you:'RB'}],
    onC:[3,0,-1],offC:[1,2,4]},
  dm:{ex:['Rodri','Always side-on, always available. The ball keeps going through him.'],say:['Turn!','Time!','Man on!','Switch!'],hear:['Hold!: wait for support','Drop!: get back in front of the back four'],
    never:'Never get dragged into the back four. Stay in front of it.',
    clips:[{l:'Triangles',scene:'tri',modes:['hub','tri'],you:'DM'},{l:'Playing out',scene:'playout',modes:['long','out'],you:'DM'},{l:'Breaking lines',scene:'lines',modes:['round','through'],you:'DM'},
      {l:'Counter-attack',scene:'counter',modes:['slow','fast'],you:'DM'},{l:'Crosses',scene:'crossdef',modes:['watch','goalside'],you:'DM'}],
    onC:[0,2,-1],offC:[-1,-1,-1]},
  cm:{ex:['Jude Bellingham','Box to box, and arrives late in the box to score.'],say:['Man on!','Turn!','Time!','Switch!'],hear:['Man on: one or two touches','Turn: you have space'],
    never:'Never stand still after you pass. Move to make a new angle.',
    clips:[{l:'Scanning',scene:'scan',modes:['wait','scan'],you:'R'},{l:'Triangles',scene:'tri',modes:['dribble','tri'],you:'CM'},
      {l:'Arriving late',scene:'box',modes:['watch','arrive'],you:'CM'},{l:'Recovery runs',scene:'recover',modes:['chase','recover'],you:'CM'}],
    onC:[0,1,2],offC:[-1,-1,3]},
  wide:{ex:['Bukayo Saka','Takes on his full back, then tracks back to help his own.'],say:['Hold!','Switch!','Show him outside!'],hear:['Man on','Time','Turn'],
    never:'Never carry it sideways into trouble.',
    clips:[{l:'Play early',scene:'carry',modes:['side','early'],you:'LM'},{l:'Far post',scene:'box',modes:['watch','arrive'],you:'LM'},{l:'Triangles',scene:'tri',modes:['hub','tri'],you:'LM'},
      {l:'Pressing',scene:'press',modes:['alone','together'],you:'RM'},{l:'Counter-attack',scene:'counter',modes:['slow','fast'],you:'RM'}],
    onC:[0,2,1],offC:[-1,3,-1]},
  st:{ex:['Harry Kane and Erling Haaland','Two jobs: Kane drops in to link the play, Haaland runs in behind.'],say:['Turn!','Man on!','Mine!'],hear:['Hold!: keep it until we arrive','Time'],
    never:'Never stand still waiting for the ball, and never drift miles from your partner.',
    clips:[{l:'Strike partners',scene:'pair',modes:['apart','link','knock'],you:'ST2'},{l:'Curved runs',scene:'curve',modes:['early','feet','curve'],you:'ST2'},
      {l:'Pressing',scene:'press',modes:['alone','together'],you:'ST2'},{l:'Counter-attack',scene:'counter',modes:['slow','fast'],you:'ST1'}],
    onC:[0,-1,1],offC:[2,-1,-1]}
};

/* ---------- the team on one page ---------- */
var RULES=[['Stay connected','About 15 yards between our lines. Wide with the ball, narrow and compact without it. When the ball moves, we all move.'],
  ['Delay first, win it second','Slow them down and wait for help. Winning it is the bonus.'],
  ['Scan before you receive','Know what is around you before the ball arrives.'],
  ['Keep it when in doubt','Safe in our half. Take people on in theirs.']];
var PHASES=[['We have it','Get wide and spread out, so the gaps open, and give the ball two passes. Move it quickly, one or two touches. Safe in our half, brave in theirs.'],
  ['We lose it','The nearest player closes him down at once, without diving in, for about six seconds. Everyone else runs back goal-side. Run to the goal, not the ball.'],
  ['They have it','Get narrow and compact, and slide across with the ball. Back four in one line. Delay, show them outside, press together on a trigger. Never follow a striker back on your own.'],
  ['We win it','Look forward first. If the fast break is on, go. If it is not, keep it.'],
  ['Set pieces','Arrive late on our corners. Goal-side and touch-tight on theirs. The holding midfielder and both full backs stay back on our corners. Move before every throw.']];
var DRILLS={gk:[['d-corner','Set-piece rounds'],['d-line','Hold the line']],
  cb:[['d-line','Hold the line'],['d-recover','Recovery race'],['d-hub','Through the hub']],
  fb:[['d-over','Round or inside'],['d-slide','Slide as one'],['d-recover','Recovery race']],
  dm:[['r-dm','Rondo with a hub'],['d-hub','Through the hub'],['d-six','Six-second game']],
  cm:[['r-5v2','5v2 rondo'],['d-six','Six-second game'],['d-wide','Wide, then narrow']],
  wide:[['d-over','Round or inside'],['d-press','Press on the trigger'],['d-slide','Slide as one']],
  st:[['d-pair','Two strikers, one partnership','Strike partnership'],['d-press','Press on the trigger','Trigger press'],['d-six','Six-second game']]};
var CALLS=[['Man on','Pressure is coming. Keep it simple.'],['Time','No pressure. Take a touch and look up.'],['Turn','You have space to turn.'],
  ['Hold','Keep it until support arrives.'],['Keeper\'s','The keeper is coming for it. Get out of the way.'],['Away','Clear it. Height and distance.'],
  ['Step','The back line moves up together.'],['Drop','The back line drops a few yards together.'],['Show him left / right','Which way to send their player.'],
  ['Switch','Play it to the other side.'],['Mine / Leave','Who goes for a loose ball.'],['Round / Inside','Which side the full back is running past the winger.'],
  ['Near post / Far post','The keeper tells you which post he wants you on.'],['Next ball','Forget the mistake, get on with the game.']];
var BEFORE=['Read your card: your job, your partner, your calls.','Talk from the first touch of the warm-up.','First 10 minutes: keep it simple and watch them.','Their shape. Their quickest and biggest striker. Their best player. Which foot their winger uses.','After 10 minutes, tell a teammate one thing you have seen.'];
var HALF=['Where is the space?','Who is free?','What is hurting us?','One change, not five. Then next ball.'];

/* ---------- questions: a moment from a scene, then you choose ----------
   show: the version on screen while you decide. at: the moment it freezes.
   Each choice plays its own version if it has one, otherwise the right version plays. */
var Q=[
 /* ---- keeper ---- */
 {id:'keeper',scene:'playout',show:'keeper',you:'GK',pos:['gk'],
  set:'You are the keeper. Your centre back is being closed down and has no pass on.',
  c:[{t:'Stay on your line, so the goal is covered if he loses it',w:'He has nowhere to go. You are the spare player, so show for it.'},
     {t:'Show to his side, then play it to the free side',ok:1,m:'keeper',w:'The keeper is an extra player. Using you is how we keep the ball.'},
     {t:'Shout at him to kick it out for a throw, nice and safe',w:'That gives them a throw in our half. Help him keep it instead.'}]},
 {id:'gkshort',scene:'gkA',show:'short',you:'GK',pos:['gk'],
  set:'Our goal kick. Their strikers are standing off.',
  c:[{t:'Kick it long, over all of them and up to our strikers',w:'Why give it away? Nobody is pressing, so keep it.'},
     {t:'Short to a centre back who has split wide',ok:1,m:'short',w:'Three short passes and we were past both their strikers, with nobody rushed.'}]},
 {id:'gklong',scene:'gkA',show:'long',you:'GK',pos:['gk'],
  set:'Our goal kick, but this time they are pressing high.',
  c:[{t:'Kick it long straight away, before they are ready',m:'bad',w:'The midfield was still back by our box. Their centre back won it and it came straight back.'},
     {t:'Go long, but only once the team has pushed up',ok:1,m:'long',w:'Everyone went together, so we won the second ball.'},
     {t:'Play it short to a centre back anyway',w:'Their strikers are right on him. Against a high press, go long, but with a plan.'}]},
 {id:'gksweep',scene:'line',show:'hold',at:.22,you:'GK',pos:['gk'],
  set:'Their midfielder has it with time. One of their strikers is lurking behind our back line.',
  c:[{t:'Stay on your goal line, ready for the shot',w:'Then the space behind our line is empty. Come off your line, ready to sweep up the ball in behind.'},
     {t:'Come off your line, ready to sweep up a ball in behind us',ok:1,m:'hold',w:'The line dropped together and you were there first. You are the last defender, not just a shot-stopper.'},
     {t:'Shout at the centre back to mark the striker who is offside',w:'Do not drag a defender back to him. He is offside there and out of the game.'}]},
 /* ---- centre back ---- */
 {id:'delay',scene:'delay',show:'delay',you:'D',pos:['cb'],
  set:'You are the centre back. Their striker is running at you, and your partner is covering behind.',
  c:[{t:'Go in for the tackle now, before he gets any closer to goal',m:'dive',w:'He drops a shoulder and he is gone. One rushed tackle and he is through on goal.'},
     {t:'Back off, stay on your feet, show him to your cover',ok:1,m:'delay',w:'Every step back buys time. Help arrives, and he runs out of options.'},
     {t:'Turn and sprint back to the goal line',w:'Turn your back and he has a free run at goal. Face him, side-on, and slow him down.'}]},
 {id:'outnum',scene:'outnum',show:'hold',you:'D1',pos:['cb'],
  set:'They break three against two. You are the nearest centre back. Our holding midfielder is sprinting back.',
  c:[{t:'Sprint out and win it before they get going',m:'rush',w:'One pass round you, and your partner is left with two to mark.'},
     {t:'Drop with your partner, stay narrow, show him wide',ok:1,m:'hold',w:'You bought the time for help to arrive. Three against three, and he ran out of room.'},
     {t:'Leave the ball and mark the runner on the far side',w:'Then nobody slows the ball down. Someone has to face him without diving in.'}]},
 {id:'cbline',scene:'line',show:'hold',you:'CBR',pos:['cb'],
  set:'Their striker is wandering in behind you, past our back line.',
  c:[{t:'Follow him back, so that he is marked if the ball comes',m:'drop',w:'Now you are the deepest defender, and you have played their other striker onside.'},
     {t:'Let him go, and stay in line with the others',ok:1,m:'hold',w:'He is offside there, and out of the game. The line moved as one.'},
     {t:'Step up on your own to catch him',w:'One defender stepping up alone leaves a gap. The line moves as four, on a call.'}]},
 {id:'lines',scene:'lines',show:'through',you:'CBL',pos:['cb'],
  set:'You have it at the back. They sit in three lines in front of you.',
  c:[{t:'Keep it safe: across the back, then down the line',m:'round',w:'Safe, but you beat nobody. All three of their lines are still in front of the ball.'},
     {t:'Find the holding midfielder and go through them',ok:1,m:'through',w:'Four passes and two lines broken. Now we are facing their back four.'},
     {t:'Hit it long to the strikers',w:'They are marked and outnumbered. If there is a pass through the lines, take it.'}]},
 {id:'cbgk',scene:'gkB',show:'deep',you:'CBL',pos:['cb'],
  set:'Their goal kick. You are a centre back, and our back line is on the edge of our box.',
  c:[{t:'Stay deep, so nothing can drop in behind us',m:'deep',w:'There was a huge gap in front of you, and they had the whole middle of the pitch.'},
     {t:'Push the line up so the team stays compact',ok:1,m:'squeeze',w:'You were close to where it landed, so you won the header and the second ball.'}]},
 /* ---- full back ---- */
 {id:'overlap',scene:'fbw',show:'over',at:.22,you:'LB',pos:['fb'],
  set:'You are the left back. Your winger is dribbling inside and their full back is following him.',
  c:[{t:'Sprint round the outside into the space',ok:1,m:'over',w:'Their full back went with your winger, so the space down the line was yours.'},
     {t:'Stay where you are, in case we lose the ball',w:'The right back is staying back this time. This run is yours, and the space will not last.'},
     {t:'Ask for it short, behind him',w:'Going backwards kills the move. The space is down the line.'}]},
 {id:'spin',scene:'fbw',show:'spin',at:.42,you:'LB',pos:['fb'],
  set:'You are the left back on the ball. Your winger came short, dragged their full back with him, and has just spun in behind.',
  c:[{t:'Play it firmly into his feet, so he can turn',w:'He is running away from you. A pass to feet makes him stop. Put it into the space.'},
     {t:'Play it down the line, into the space',ok:1,m:'spin',w:'Into the space, not to feet. Their full back was facing the wrong way.'}]},
 {id:'restdef',scene:'trans',show:'safe',you:'LB',pos:['fb'],
  set:'We are attacking down the right and the cross is coming in. You are the left back.',
  c:[{t:'Bomb forward and join the attack at the far post',m:'high',w:'Their centre back cleared it, and it was three of them against two of us.'},
     {t:'Stay level with the centre backs and guard the far side',ok:1,m:'safe',w:'You were part of the safety net. Nothing was on for them.'}]},
 {id:'throwA',scene:'throwA',show:'theirs',you:'RB',pos:['fb'],
  set:'Their throw, in our half, right by you. You are the right back.',
  c:[{t:'Nip in front of him and win it as it lands',w:'If you miss, he is in behind you. Stay on your feet.'},
     {t:'Stay on your feet and show him back down the line',ok:1,m:'theirs',w:'The touchline was your extra defender. He had to go backwards.'}]},
 {id:'fbline',scene:'line',show:'hold',at:.24,you:'LB',pos:['fb'],
  set:'You are the left back. Their midfielder has the ball, nobody is pressing him and his head is up.',
  c:[{t:'Step up on your own to squeeze',w:'With his head up, a ball in behind is coming. Stepping up alone leaves a gap behind you.'},
     {t:'Drop a few yards, together with the other three',ok:1,m:'hold',w:'The line dropped as one, so there was no space behind for the pass.'},
     {t:'Tuck right in behind the centre backs',m:'drop',w:'Dropping deeper than the line plays their strikers onside.'}]},
 /* ---- holding midfielder ---- */
 {id:'playout',scene:'playout',show:'out',you:'DM',pos:['dm'],
  set:'You are the holding midfielder. Our keeper has it and their strikers are pressing.',
  c:[{t:'Stay high, so you can receive it further up the pitch',m:'long',w:'Nobody was close, so the centre back had to kick it long. It came straight back.'},
     {t:'Drop into the pocket in front of the centre backs',ok:1,m:'out',w:'You gave him a pass. Short, short, and their press was split.'},
     {t:'Drop right into the back four',w:'Then the midfield splits and there is nobody in the pocket. Stay in front of the centre backs.'}]},
 {id:'dmlines',scene:'lines',show:'through',you:'DM',pos:['dm'],
  set:'Our centre back has it at the back. Their two strikers are in front of him.',
  c:[{t:'Stay further up the pitch, out of the way',m:'round',w:'With nobody in the gap, the ball went round them and never through them.'},
     {t:'Show side-on between their two strikers',ok:1,m:'through',w:'You took their strikers out of the game with one pass, then played forward.'}]},
 {id:'options',scene:'options',show:'angles',you:'BC',pos:['dm'],
  set:'You are the holding midfielder on the ball, under pressure. Your teammates are hiding behind opponents.',
  c:[{t:'Force the pass forward anyway, before they close you down',m:'still',w:'Every lane is blocked, so the forced pass gets cut out.'},
     {t:'Call them to show, then play the safe pass',ok:1,m:'angles',w:'They moved out of the shadows. Safe pass first, then the forward pass opened up.'},
     {t:'Try to dribble out of it',w:'Three of them round you in our half. Get your teammates to make angles.'}]},
 {id:'transdm',scene:'trans',show:'safe',at:.45,you:'DM',pos:['dm'],
  set:'We have lost it. Their striker has the long clearance and you are the nearest player.',
  c:[{t:'Win it back straight away with a strong tackle',w:'If you miss, he is through. Stay on your feet and let the team get back.'},
     {t:'Stay on your feet, side-on, and slow him down',ok:1,m:'safe',w:'You delayed, everyone squeezed up behind you, and he had to go backwards.'}]},
 {id:'dmrecover',scene:'outnum',show:'hold',you:'R',pos:['dm'],
  set:'They have won it and break three against two. You are behind the play.',
  c:[{t:'Sprint back into the middle, between the ball and our goal',ok:1,m:'hold',w:'Our centre backs delayed, you got back into the middle, and it was three against three.'},
     {t:'Chase the player with the ball',w:'You will not catch him from behind. Run to our goal, not the ball, and fill the middle.'},
     {t:'Stay up the pitch, ready for when we win it',w:'Then it stays three against two. You are the first one back.'}]},
 /* ---- central midfielder ---- */
 {id:'scan',scene:'scan',show:'scan',you:'R',pos:['cm'],
  set:'You are the central midfielder. The ball is on its way to you.',
  c:[{t:'Keep your eyes on the ball, all the way onto your foot',m:'wait',w:'You never saw him coming. The pressure arrived with the ball.'},
     {t:'Look over both shoulders before it arrives',ok:1,m:'scan',w:'You knew where the pressure was and who was free before you touched it.'},
     {t:'Run towards the ball as fast as you can',w:'Running in blind just takes you to the pressure faster. Look first.'}]},
 {id:'cmswitch',scene:'switch',show:'switch',at:.24,you:'CM',pos:['cm'],
  set:'The winger has played it back to you. Their whole team has slid across to our left.',
  c:[{t:'Turn and play it back into the crowd on the left',m:'force',w:'That is where all their players are. It gets cut out.'},
     {t:'Move it on to the holding midfielder, so it can go across',ok:1,m:'switch',w:'Back, across, forward. You moved them over, then we went where they were not.'}]},
 {id:'cmbox',scene:'box',show:'arrive',you:'CM',pos:['cm'],
  set:'Our winger is about to cross. Our strikers are running to the near post and the penalty spot.',
  c:[{t:'Run to the near post as well, for extra numbers',w:'Then nobody is on the edge for the cut-back or the clearance.'},
     {t:'Arrive late on the edge of the box',ok:1,m:'arrive',w:'You were there for the cut-back, and there to win the clearance.'},
     {t:'Stay in midfield and watch',m:'watch',w:'Nobody in the box means a wasted cross.'}]},
 {id:'cmgk',scene:'gkB',show:'deep',you:'CM',pos:['cm'],
  set:'Their goal kick. You are in midfield, and look at the gap between our lines.',
  c:[{t:'Stay here, where you can cover the back four',m:'deep',w:'They had the whole middle of the pitch, and the game was played in our half.'},
     {t:'Squeeze up, close to where it will land',ok:1,m:'squeeze',w:'Compact means close to the second ball. We won it about 40 yards from their goal.'}]},
 /* ---- winger ---- */
 {id:'carry',scene:'carry',show:'early',you:'LM',pos:['wide'],
  set:'You have it on the wing. The striker, the central midfielder and your full back are all free.',
  c:[{t:'Carry it inside to find something better',m:'side',w:'The longer you held it, the more they closed in. By the time you looked up, nothing was on.'},
     {t:'Pass early while the lane is open, then move',ok:1,m:'early',w:'Pass and move. You got it back further up, facing goal.'}]},
 {id:'switch',scene:'switch',show:'switch',you:'LM',pos:['wide'],
  set:'Their whole team has slid across to your side. The other wing is empty.',
  c:[{t:'Squeeze a pass through the crowd to the striker',m:'force',w:'Too many bodies. It gets cut out and they break with us on the wrong side.'},
     {t:'Go back to the central midfielder so we can switch it',ok:1,m:'switch',w:'Back, across, forward. We moved them over, then went where they were not.'},
     {t:'Take them all on yourself',w:'Four of them and one of you. Move the ball to where the space is.'}]},
 {id:'wall',scene:'fbw',show:'wall',at:.18,you:'LM',pos:['wide'],
  set:'You are the winger. Your full back has it and their midfielder is closing him down.',
  c:[{t:'Come short and give him a one-touch wall pass',ok:1,m:'wall',w:'Give and go. Two passes, and two of them were out of the game.'},
     {t:'Stay high and wide and wait for a long ball',w:'He is about to be closed down with no pass on. Come and help him, then play it round the corner.'}]},
 {id:'farpost',scene:'box',show:'arrive',you:'LM',pos:['wide'],
  set:'The ball is out on the other wing and our right winger is about to cross.',
  c:[{t:'Stay out wide on your touchline',w:'A cross from the other side needs someone at the far post. That is your job.'},
     {t:'Attack the far post',ok:1,m:'arrive',w:'Near post, penalty spot, far post. You arrived where the cross was going.'}]},
 {id:'throwB',scene:'throwB',show:'theirs',you:'RM',pos:['wide'],
  set:'Their throw, in their own half. You are the nearest winger.',
  c:[{t:'Drop back into our half',w:'This is a chance to win it high up. Press, while the midfielder cuts off the inside.'},
     {t:'Close him down, stay on your feet and wait',ok:1,m:'theirs',w:'Nowhere to turn, so he forced it. Won high up, about 40 yards from their goal.'},
     {t:'Fly in to win it as it lands, before he can control it',w:'If you miss, he is away down the line. Get close, stay on your feet and wait.'}]},
 /* ---- striker ---- */
 {id:'quick',scene:'patterns',show:'quick',at:.38,you:'ST2',pos:['st'],
  set:'We have just won it, and the first pass is going into your strike partner\'s feet.',
  c:[{t:'Drop to help him',w:'Then nobody threatens their back line. One drops, one runs.'},
     {t:'Run in behind their back line',ok:1,m:'quick',w:'One drops, one runs. Quick and direct, with numbers forward.'},
     {t:'Stand still and wait to see what he does',w:'By the time he looks up, their back line has dropped. Make the run as he receives.'}]},
 {id:'box',scene:'box',show:'arrive',you:'ST1',pos:['st'],
  set:'Our winger has it out wide and is about to look up.',
  c:[{t:'Wait on the edge to see where the cross goes',m:'watch',w:'Nobody in the box means a wasted cross. You have to arrive before the ball does.'},
     {t:'Go now, at full pace, into the box',ok:1,m:'arrive',w:'Near post, penalty spot, far post. Same cross, but this time someone was there.'}]},
 {id:'pair',scene:'pair',show:'link',you:'ST2',pos:['st'],
  set:'Your strike partner is about to check short to get the ball.',
  c:[{t:'Stay wide on the other side, to pull their centre backs apart',m:'apart',w:'Thirty yards apart, he had nobody to lay it off to.'},
     {t:'Stay about 12 yards from him, ready to run off his shoulder',ok:1,m:'link',w:'One drops, one runs. He laid it round the corner and you were through.'},
     {t:'Drop short as well',w:'Then two of you are in front of their defence and nobody is threatening behind it.'}]},
 {id:'knock',scene:'pair',show:'knock',you:'ST2',pos:['st'],
  set:'A long ball is coming to your strike partner.',
  c:[{t:'Jump for it as well',w:'Two of you going for the same ball. Let him attack it, and you get ready for the knock-down.'},
     {t:'Get a few yards from him, ready for the knock-down',ok:1,m:'knock',w:'He headed it down and you were first to it.'},
     {t:'Stay on their back line to run in behind',w:'He is heading it down, not on. If you are not close, their midfielder picks it up.'}]},
 {id:'curve',scene:'curve',show:'curve',you:'ST2',pos:['st'],
  set:'Our central midfielder has it with time. You are on their back line.',
  c:[{t:'Sprint in behind now',m:'early',w:'You were past their last defender when the pass was played. Offside.'},
     {t:'Stand still and ask for it to feet',m:'feet',w:'Their defender stepped in front of you and cut it out.'},
     {t:'Bend your run along their line, then go when his head comes up',ok:1,m:'curve',w:'Onside, facing goal, and the ball angled into the space ahead of you.'}]},
 {id:'stgk',scene:'gkB',show:'deep',you:'ST1',pos:['st'],
  set:'Their goal kick. You are a striker, standing in our half.',
  c:[{t:'Stay here, ready for the counter when we win it',m:'deep',w:'Their centre backs had all the time in the world, and the team behind you could not push up.'},
     {t:'Push up to the edge of their box, close to the centre backs',ok:1,m:'squeeze',w:'You pushed the whole team up with you, and we won the second ball high up.'}]}
 /* ---- batch 2: triangles, pressing, counter, recovery ---- */
 ,{id:'cmtri',scene:'tri',show:'tri',you:'CM',pos:['cm'],
  set:'You have it on the right. Three of them are coming to close you down.',
  c:[{t:'Put your head down and dribble through them',m:'dribble',w:'Three of them, one of you. You cannot run faster than a pass.'},
     {t:'Pass it into the triangle, then move for the return',ok:1,m:'tri',w:'The ball did the work. Their press ended up behind it.'},
     {t:'Shield it and wait for help',w:'Help is not coming while you stand still. Pass and move.'}]}
 ,{id:'fbtri',scene:'tri',show:'tri',at:.15,you:'RB',pos:['fb'],
  set:'You are the right back. The central midfielder has played it out to you and their winger is closing you down.',
  c:[{t:'Take a touch, look up and pick the best pass',w:'By then he is on you. One touch on, while the pass is open.'},
     {t:'One touch, up to our winger',ok:1,m:'tri',w:'One touch, and the ball kept moving round the triangle faster than they could run.'}]}
 ,{id:'stpress',scene:'press',show:'together',you:'ST2',pos:['st'],
  set:'Their centre back has it. You are the nearest striker.',
  c:[{t:'Sprint straight at him, so he has no time to look up',m:'alone',w:'One pass round you and you are out of the game.'},
     {t:'Curve your run, so the only pass is out wide',ok:1,m:'together',w:'You blocked the pass inside, so it went wide, which is where the team was ready to press.'},
     {t:'Stand off and wait',w:'Then he has all day. Curve your run to send the ball where we want it.'}]}
 ,{id:'widepress',scene:'press',show:'together',at:.38,you:'RM',pos:['wide'],
  set:'The ball has gone out to their full back, by the touchline. That is our trigger.',
  c:[{t:'Stay with their winger, so he is marked if it goes down the line',w:'Then their full back has all day. The team is going with you, so go.'},
     {t:'Press him, curving in to block the pass inside',ok:1,m:'together',w:'The touchline on one side and you on the other. He had nowhere to go.'},
     {t:'Sprint straight at him',w:'Straight in, and he plays it inside you. Curve your run to shut the inside.'}]}
 ,{id:'fbpress',scene:'press',show:'together',at:.38,you:'RB',pos:['fb'],
  set:'Their full back has it by the touchline, and our winger is going to press him.',
  c:[{t:'Stay back in line with the centre backs',w:'Then the pass down the line to their winger is free, and the press is broken.'},
     {t:'Step up tight on their winger',ok:1,m:'together',w:'You took away the pass down the line and won it when he forced it.'}]}
 ,{id:'dmcounter',scene:'counter',show:'fast',at:.18,you:'DM',pos:['dm'],
  set:'You have just won it. They have lots of players forward and their full backs are high.',
  c:[{t:'Play it back to the centre back, so we keep the ball safely',m:'slow',w:'Safe, but eight of them got back behind the ball. The chance was gone.'},
     {t:'Look forward first: into the striker who has dropped',ok:1,m:'fast',w:'First look forward. We scored about ten seconds after you won it.'}]}
 ,{id:'widecounter',scene:'counter',show:'fast',at:.18,you:'RM',pos:['wide'],
  set:'We have just won it in our half. Their full back is way up the pitch.',
  c:[{t:'Stay wide where you are, so he can find you with a pass',w:'By the time it reaches you, he is back. Go now.'},
     {t:'Sprint into the space behind their full back',ok:1,m:'fast',w:'You were already running when the ball came, and the space was yours.'}]}
 ,{id:'stcounter',scene:'counter',show:'fast',at:.18,you:'ST1',pos:['st'],
  set:'We have just won it in our half. You are a striker, near halfway.',
  c:[{t:'Drop to give the first pass forward',ok:1,m:'fast',w:'You gave him a forward pass straight away, then set the winger free.'},
     {t:'Stay on their last defender and wait',w:'Then the first pass forward is not on, and they have time to get back.'}]}
 ,{id:'cmrecover',scene:'recover',show:'recover',you:'CM',pos:['cm'],
  set:'We have lost it high up the pitch. You are behind the play and their midfielder is running through the middle.',
  c:[{t:'Chase the player with the ball',m:'chase',w:'You never caught him, and their runner was free in the middle.'},
     {t:'Sprint back towards our goal, inside their runner',ok:1,m:'recover',w:'You got goal-side first, so their winger had no pass inside.'}]}

 /* ---- batch 3: corners, crosses, throws ---- */
 ,{id:'gkcorner',scene:'cornerD',show:'mark',you:'GK',pos:['gk'],
  set:'Their corner. Our players are drifting into the box.',
  c:[{t:'Stand on your line, watch the ball and get ready to catch it',m:'watch',w:'Nobody organised it, so everyone watched the ball and their runner was free.'},
     {t:'Organise it early: posts, zones, markers and the edge',ok:1,m:'mark',w:'Everyone knew their job. Our near-post player won it and we stepped out together.'}]}
 ,{id:'cbcorner',scene:'cornerD',show:'mark',you:'CBR',pos:['cb'],
  set:'Their corner. You are marking one of their centre backs, who is good in the air.',
  c:[{t:'Watch the ball, so you know where it is going',m:'watch',w:'He ran behind you while you watched the ball. Free header.'},
     {t:'Stay goal-side and touch-tight, and go with his run',ok:1,m:'mark',w:'You stayed between him and the goal, so he never got a clean header.'},
     {t:'Stand on the goal line',w:'Then he has a free run at the ball. Mark the man, goal-side.'}]}
 ,{id:'stcorner',scene:'cornerD',show:'mark',you:'ST2',pos:['st'],
  set:'Their corner. The coach has asked you to stay up the pitch.',
  c:[{t:'Run back and help, so we have everyone defending the box',w:'Then all their defenders can come forward too. Stay up, so two of them have to stay back with you.'},
     {t:'Stay up near halfway, ready for the clearance',ok:1,m:'mark',w:'Two of their defenders had to stay with you, and you were ready to counter.'}]}
 ,{id:'cbcornerA',scene:'cornerA',show:'runs',you:'CBL',pos:['cb'],
  set:'Our corner. You are a centre back, going up to attack it.',
  c:[{t:'Get into the six-yard box early, so you are ready for it',m:'stand',w:'Standing still, you could not get any height or power, and the keeper caught it.'},
     {t:'Start further out, then arrive late at pace',ok:1,m:'runs',w:'A runner beats a marker. You arrived at the far post and scored.'}]}
 ,{id:'stcornerA',scene:'cornerA',show:'runs',you:'ST1',pos:['st'],
  set:'Our corner from the right. Your job is the near post.',
  c:[{t:'Get there early and hold your place, so nobody can move you',w:'Then your marker is waiting with you. Time it, so you arrive as the ball does.'},
     {t:'Go as the taker runs up, across your marker',ok:1,m:'runs',w:'You got across him at the near post, and the flick-on found the far post.'}]}
 ,{id:'cmcornerA',scene:'cornerA',show:'runs',you:'CM',pos:['cm'],
  set:'Our corner. The big players are going into the box.',
  c:[{t:'Go into the box as well, for one more header',w:'Then nobody is on the edge for the clearance or the cut-back.'},
     {t:'Stay on the edge of the box',ok:1,m:'runs',w:'You were there for the second ball, and stopped any counter at the start.'}]}
 ,{id:'fbcross',scene:'crossdef',show:'goalside',you:'RB',pos:['fb'],
  set:'Their winger is about to cross from the other side. You are the far-side full back.',
  c:[{t:'Watch the winger and the ball, ready to react',m:'watch',w:'Their far-post runner went behind you while you watched the ball.'},
     {t:'Tuck in, goal-side of the far-post man',ok:1,m:'goalside',w:'You were between him and the goal, and you attacked the cross first.'}]}
 ,{id:'cbcross',scene:'crossdef',show:'goalside',you:'CBL',pos:['cb'],
  set:'Their winger is about to cross. Their striker is heading for the near post.',
  c:[{t:'Drift towards the ball to block the cross',m:'watch',w:'You left the middle and their runners went in behind you.'},
     {t:'Stay goal-side of the near-post runner and attack the ball',ok:1,m:'goalside',w:'Goal-side first, then attack the ball. Nothing got through.'}]}
 ,{id:'dmcross',scene:'crossdef',show:'goalside',you:'DM',pos:['dm'],
  set:'Their winger is about to cross. One of their midfielders is arriving at the edge of our box.',
  c:[{t:'Drop into the six-yard box to help the centre backs',w:'Then the runner on the edge is free for the cut-back or the clearance.'},
     {t:'Pick up the runner arriving at the edge',ok:1,m:'goalside',w:'You took the cut-back away, and were there for the second ball.'}]}
 ,{id:'cmthrow',scene:'throwB',show:'ours',you:'CM',pos:['cm'],
  set:'Our throw in their half. You are the nearest central midfielder, and a marker is close to you.',
  c:[{t:'Stand still and wait for the throw',m:'still',w:'Everyone was marked, so the throw was lost.'},
     {t:'Check away, then come short',ok:1,m:'ours',w:'You made the space before the throw, then set up the give and go.'}]}
 ,{id:'widethrow',scene:'throwB',show:'ours',you:'RM',pos:['wide'],
  set:'Our throw in their half. You are the winger on that side, with a marker on you.',
  c:[{t:'Stay on the touchline and ask for it',m:'still',w:'Your marker stepped in front and won it.'},
     {t:'Move inside and take your marker with you',ok:1,m:'ours',w:'You opened the line for the full back to run into.'}]}
 ,{id:'fbthrow',scene:'throwB',show:'ours',you:'RB',pos:['fb'],
  set:'You are taking a throw in their half. The midfielder has checked away and is coming short.',
  c:[{t:'Throw it long down the line, away from the crowd',w:'Into a crowd, and it is a 50-50 at best. Short to feet keeps it.'},
     {t:'Throw it to his feet, then step straight back on for the return',ok:1,m:'ours',w:'Give and go from a throw. You were in behind straight away.'}]}

 ,{id:'gkcross',scene:'crossdef',show:'goalside',you:'GK',pos:['gk'],
  set:'Their winger is crossing towards the far post, beyond the six-yard box, and there is a crowd in front of you.',
  c:[{t:'Come for it through the crowd and try to punch it clear',w:'Off your line, through bodies, for a ball you will not reach first. The goal would be empty.'},
     {t:'Stay, shout "Away!" early and cover the goal',ok:1,m:'goalside',w:'Your right back knew it was his. He attacked it and cleared it, and you were set if it came back in.'}]}

 ,{id:'dmtri',scene:'tri',show:'hub',at:.04,you:'DM',pos:['dm'],
  set:'Our centre back has it and their two strikers are pressing him.',
  c:[{t:'Drop in between the centre backs to help',w:'Then you are in the back four, and there is nobody to pass to in front of it.'},
     {t:'Show side-on in the gap between their strikers',ok:1,m:'hub',w:'You made the first triangle, and the ball went through you twice.'},
     {t:'Stay where you are, just behind their striker, and call for it',w:'He is between you and the ball, so the pass is not on. Move to make the angle.'}]}
 ,{id:'cbtri',scene:'tri',show:'hub',at:.1,you:'CBR',pos:['cb'],
  set:'Their striker is closing you down. The holding midfielder is showing for it, side-on.',
  c:[{t:'Kick it long, well away from trouble',w:'A 50-50 at best, and we lose it more often than not.'},
     {t:'Pass into the holding midfielder, on his front foot',ok:1,m:'hub',w:'One pass, and both their strikers were out of the game.'}]}
 ,{id:'widetri',scene:'tri',show:'hub',at:.62,you:'LM',pos:['wide'],
  set:'The holding midfielder has switched it to our left back. You are the winger on that side.',
  c:[{t:'Stay high on the touchline to stretch them',w:'Then the full back has no angle to you, and their winger closes him down.'},
     {t:'Drop a few yards to make the triangle with them',ok:1,m:'hub',w:'Full back, holding midfielder and you: a triangle, and you got it facing forward.'}]}
 ,{id:'wideover',scene:'fbw',show:'over',at:.18,you:'LM',pos:['wide'],
  set:'You are the winger with the ball. Their right back has stepped up to you, and your left back is behind you, ready to go round the outside.',
  c:[{t:'Dribble inside, then slip it down the line for the overlap',ok:1,m:'over',w:'He followed you inside, so the space down the line was empty for your full back. Two of us against one.'},
     {t:'Turn and try to beat him down the line yourself, one against one',w:'You run into him and the space your full back wanted. Use the overlap: let your movement drag him away.'},
     {t:'Wait wide until your full back has run past you',w:'Standing still lets their right back pick up the runner. Carry it inside first, so he has to follow you.'}]}
 ,{id:'wideslide',scene:'slide',show:'slide',at:.02,you:'RM',pos:['wide'],
  set:'They have the ball out on our left. You are our right winger, on the far side.',
  c:[{t:'Stay wide next to their winger, so he is marked the whole time',m:'stay',w:'Then there is a big hole in the middle of our midfield, and nobody to stop the pass through it.'},
     {t:'Tuck in now, then slide back as the ball comes across',ok:1,m:'slide',w:'You closed the middle, then slid back across in time to double up on their winger.'}]}
 ,{id:'fbslide',scene:'slide',show:'slide',at:.4,you:'RB',pos:['fb'],
  set:'The ball is moving across their midfield towards your side.',
  c:[{t:'Stay tucked in with the centre backs',m:'stay',w:'Their winger got it with time and space, and their full back overlapped.'},
     {t:'Slide out towards their winger as the ball travels',ok:1,m:'slide',w:'You arrived with the ball, so he had no time to turn and run at you.'}]}
];

/* ---------- a small player for one scene ---------- */
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function Mini(svg,cfg,onNote){
  while(svg.firstChild)svg.removeChild(svg.firstChild);
  svg.setAttribute('viewBox','0 0 '+cfg.pitch.W+' '+cfg.pitch.H);
  pitch(svg,cfg.pitch);
  var linkG=el('g',{},svg),trail=el('polyline',{class:'trail'},svg),ring=el('g',{class:'you',opacity:0},svg);
  el('circle',{r:18,class:'you-ring'},ring);
  var acts=[],ball=null;
  cfg.actors.forEach(function(a){if(a.kind==='ball')ball=a;else acts.push({id:a.id,kind:a.kind,l:a.l});});
  if(cfg.fixed)Object.keys(cfg.fixed).forEach(function(id){acts.push({id:id,kind:'team',l:cfg.fixed[id][2]||id,fix:cfg.fixed[id]});});
  if(ball)acts.push({id:'ball',kind:'ball'});
  acts.forEach(function(a){a.g=player(svg,a.kind,a.l);});
  var tag=el('g',{class:'you-tag',opacity:0},svg);el('rect',{x:-17,y:-33,width:34,height:15,rx:7.5},tag);
  var tt=el('text',{y:-22,'text-anchor':'middle'},tag);tt.textContent='YOU';
  var mode=null,t=0,t0=0,raf=0,youId=null,from=null,blend=1,moving=false;
  function at(a,m,x){return a.fix||posAt(cfg.modes[m].keys,a.id,x);}
  function cur(a){var p=at(a,mode,t);if(from&&from[a.id]&&blend<1){var u=blend*blend*(3-2*blend);p=[lerp(from[a.id][0],p[0],u),lerp(from[a.id][1],p[1],u)];}return p;}
  function render(){
    var m=cfg.modes[mode],me=null;
    var ps=[];acts.forEach(function(a){var p=cur(a);put(a.g,p[0],p[1]);if(a.id===youId)me=p;else if(a.kind!=='ball')ps.push(p);});
    /* the YOU tag sits above the player, unless someone is standing there: then below */
    var dy=0;if(me&&ps.some(function(p){return Math.abs(p[0]-me[0])<30&&p[1]<me[1]-6&&p[1]>me[1]-46;}))dy=52;
    if(me){put(ring,me[0],me[1]);put(tag,me[0],me[1]+dy);ring.setAttribute('opacity',1);tag.setAttribute('opacity',1);}
    else{ring.setAttribute('opacity',0);tag.setAttribute('opacity',0);}
    var pts=[];
    if(moving&&blend>=1)for(var i=Math.round(t0*100);i<=Math.round(t*100);i++){var q=posAt(m.keys,'ball',i/100);if(q)pts.push(q[0].toFixed(1)+','+q[1].toFixed(1));}
    trail.setAttribute('points',pts.join(' '));
    while(linkG.firstChild)linkG.removeChild(linkG.firstChild);
    if(moving&&blend>=1)(m.links||[]).forEach(function(l){if(t>=(l.t0||0)&&t<=(l.t1===undefined?1.01:l.t1)){var a=posAt(m.keys,l.a,t),c=posAt(m.keys,l.b,t);if(a&&c)el('line',{x1:a[0],y1:a[1],x2:c[0],y2:c[1],class:'link '+(l.c||'')},linkG);}});
    if(onNote&&moving){var n='';m.keys.forEach(function(k){if(k.note&&k.t<=t+1e-6)n=k.note;});onNote(n);}
  }
  function snap(){var s={};if(mode)acts.forEach(function(a){s[a.id]=cur(a);});return s;}
  return {
    you:function(id){youId=id;if(mode)render();},
    show:function(m,x){cancelAnimationFrame(raf);mode=m;t=x||0;from=null;blend=1;moving=false;render();},
    play:function(m,x,done){
      cancelAnimationFrame(raf);var s=snap();x=x||0;mode=m;t=x;t0=x;moving=true;
      if(still){from=null;blend=1;t=1;render();if(done)done();return;}
      from=s;blend=0;var bl=450,dur=(cfg.modes[m].dur||9000)*(1-x),st=0;
      function step(ts){if(!st)st=ts;var e=ts-st;
        if(e<bl){blend=e/bl;t=x;}else{blend=1;from=null;t=Math.min(1,x+(1-x)*(e-bl)/dur);}
        render();if(t<1)raf=requestAnimationFrame(step);else if(done)done();}
      raf=requestAnimationFrame(step);},
    stop:function(){cancelAnimationFrame(raf);}
  };
}

/* ---------- helpers ---------- */
var app=document.getElementById('app'),live=null;
function h(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function best(k){try{return JSON.parse(localStorage.getItem('pc-best-'+k)||'null');}catch(e){return null;}}
function keep(k,v){try{localStorage.setItem('pc-best-'+k,JSON.stringify(v));}catch(e){}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
function bestLine(k){var b=best(k);return b?'<p class="best">Your best: <b>'+b.s+' out of '+b.n+'</b></p>':'';}
function top(){window.scrollTo(0,0);}

/* ---------- home: pick your position ---------- */
var SHIRTS=[['gk',180,402,'GK'],['fb',58,318,'LB'],['cb',138,340,'CB'],['cb',222,340,'CB'],['fb',302,318,'RB'],['dm',180,282,'DM'],
  ['wide',62,196,'LM'],['cm',180,214,'CM'],['wide',298,196,'RM'],['st',140,122,'ST'],['st',220,118,'ST']];
function home(){
  var svg='<svg class="pick" viewBox="0 0 360 440" role="group" aria-label="Our team in a 4-4-2. Choose your position.">';
  svg+='<rect width="360" height="440" class="g-bg"/>';
  for(var i=1;i<8;i+=2)svg+='<rect x="16" y="'+(16+i*51)+'" width="328" height="51" class="g-stripe"/>';
  svg+='<rect x="16" y="16" width="328" height="408" class="g-line"/><line x1="16" x2="344" y1="220" y2="220" class="g-line"/><circle cx="180" cy="220" r="40" class="g-line"/>';
  svg+='<rect x="90" y="344" width="180" height="80" class="g-line"/><rect x="138" y="398" width="84" height="26" class="g-line"/><rect x="90" y="16" width="180" height="80" class="g-line"/><rect x="138" y="16" width="84" height="26" class="g-line"/>';
  SHIRTS.forEach(function(s){svg+='<a href="#/p/'+s[0]+'" class="shirt" aria-label="'+h(POS[s[0]].name)+' ('+s[3]+')"><g transform="translate('+s[1]+' '+s[2]+')"><circle r="21" class="hit"/><circle r="17" class="dot"/><text dy="5" text-anchor="middle">'+s[3]+'</text></g></a>';});
  svg+='</svg>';
  var chips=ORDER.map(function(k){return '<li><a href="#/p/'+k+'">'+h(POS[k].name)+'</a></li>';}).join('');
  app.innerHTML='<header class="hero"><p class="crumbs"><a href="./">Coach\'s notes</a></p><h1>Your game</h1><p class="lede">Tap your position. Learn your job in a minute. Then see if you would make the right call.</p></header>'+
    '<div class="homegrid"><div class="pickbox">'+svg+'<p class="hint">Tap a shirt</p></div>'+
    '<div class="homeside"><ul class="chips" aria-label="Positions">'+chips+'</ul>'+
    '<a class="cta" href="#/q/all"><span class="cta-t">What would you do?</span><span class="cta-s">10 match moments from every position. You choose, then watch what happens.</span></a>'+bestLine('all')+
    '<ul class="more"><li><a href="#/team"><b>Our game on one page</b><span>The rules, every phase, and the match-day checklist</span></a></li><li><a href="#/print"><b>All seven cards</b><span>Every position on one sheet, ready to print</span></a></li><li><a href="pdf/playing-connected-players.pdf" download><b>Download it as a PDF</b><span>Every position, plus the questions and answers</span></a></li></ul></div></div>';
}

/* ---------- position page: card, then watch it, then test yourself ---------- */
function cardHTML(k,linked){
  var p=POS[k],c=CARD[k];
  var li=function(a,cl){return a.map(function(x,i){var n=cl?cl[i]:-1;
    return '<li>'+h(x)+(linked&&n>=0?' <button type="button" class="seeit" data-c="'+n+'">Watch: '+h(c.clips[n].l.toLowerCase())+'</button>':'')+'</li>';}).join('');};
  var chips=function(a){return a.map(function(x){var m=/^(.*?)(:\s.*)?$/.exec(x);return '<li><b>'+h(m[1])+'</b>'+(m[2]?'<span>'+h(m[2].replace(/^:\s*/,''))+'</span>':'')+'</li>';}).join('');};
  return '<article class="pcard" aria-label="'+h(p.name)+' card">'+
    '<header class="pc-head"><span class="pc-code">'+p.code+'</span><div><'+(linked?'h1':'h2')+' class="pc-name">'+h(p.name)+'</'+(linked?'h1':'h2')+'><p class="pc-job">'+h(p.tag)+'</p><p class="pc-exh">Watch: '+h(c.ex[0])+'</p></div></header>'+
    '<p class="pc-drh"><b>Practise</b> '+DRILLS[k].map(function(d){return h(d[2]||d[1]);}).join(', ')+'</p>'+
    '<p class="pc-ex"><span>Watch</span> <b>'+h(c.ex[0])+'</b> '+h(c.ex[1])+'</p>'+
    '<section class="pc-sec"><h3>With the ball</h3><ul class="pc-list">'+li(p.on,c.onC)+'</ul></section>'+
    '<section class="pc-sec"><h3>Without it</h3><ul class="pc-list">'+li(p.off,c.offC)+'</ul></section>'+
    '<section class="pc-sec pc-calls"><h3>Your calls</h3><div class="pc-two"><div><p class="pc-k">You say</p><ul class="calls">'+chips(c.say)+'</ul></div><div><p class="pc-k">Listen for</p><ul class="calls hear">'+chips(c.hear)+'</ul></div></div></section>'+
    '<section class="pc-sec pc-mate"><h3>Your partner</h3><p>'+h(p.mate)+'</p></section>'+
    '<p class="pc-dr"><b>Practise</b> '+DRILLS[k].map(function(d){return linked?'<a href="./#'+d[0]+'">'+h(d[1])+'</a>':h(d[1]);}).join(' · ')+'</p>'+
    '<p class="pc-never"><b>Never</b> '+h(c.never.replace(/^Never\s/,'').replace(/^./,function(x){return x;}))+'</p>'+
  '</article>';
}
function posPage(k){
  var p=POS[k],c=CARD[k];if(!p)return home();
  var n=Q.filter(function(q){return q.pos.indexOf(k)>=0;}).length;
  app.innerHTML='<p class="crumbs"><a href="#/">All positions</a></p>'+
    '<div class="posgrid"><div class="cardcol">'+cardHTML(k,true)+'</div>'+
    '<div class="watchcol"><section class="watchbox" id="watch" aria-labelledby="watch-h"><h2 id="watch-h" class="step">Watch it</h2>'+
      '<div class="clips" role="group" aria-label="Choose a move"></div>'+
      '<figure class="watch"><svg role="img" aria-label="An animated move for the '+h(p.name.toLowerCase())+'. You are the player with the gold ring."></svg><div class="modes" role="group" aria-label="Choose a version"></div><figcaption class="cap" aria-live="polite"></figcaption></figure></section>'+
    '<section class="testbox"><h2 class="step">Test yourself</h2><a class="cta" href="#/q/'+k+'"><span class="cta-t">What would you do?</span><span class="cta-s">'+n+' match moments for '+h(p.plural)+'</span></a>'+bestLine(k)+'</section></div></div>';
  var fig=app.querySelector('.watch'),cap=fig.querySelector('.cap'),box=fig.querySelector('.modes'),cb=app.querySelector('.clips'),mini=null;
  function load(ci){
    var w=c.clips[ci],cfg=REG[w.scene];if(!cfg)return;
    [].forEach.call(cb.children,function(x,j){x.setAttribute('aria-pressed',j===ci?'true':'false');});
    if(mini)mini.stop();
    var old=fig.querySelector('svg'),svg=old.cloneNode(false);old.parentNode.replaceChild(svg,old);
    mini=Mini(svg,cfg,function(t){cap.textContent=t;});mini.you(w.you);live=mini;
    box.innerHTML='';
    var btns=w.modes.map(function(m){var b=document.createElement('button');b.type='button';b.className='mb';b.textContent=cfg.modes[m].label;
      b.addEventListener('click',function(){btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});mini.play(m,0);});box.appendChild(b);return b;});
    btns[0].setAttribute('aria-pressed','true');mini.play(w.modes[0],0);
  }
  c.clips.forEach(function(w,ci){var b=document.createElement('button');b.type='button';b.className='clip';b.textContent=w.l;b.addEventListener('click',function(){load(ci);});cb.appendChild(b);});
  [].forEach.call(app.querySelectorAll('.seeit'),function(b){b.addEventListener('click',function(){load(+b.dataset.c);
    var r=app.querySelector('#watch').getBoundingClientRect();if(r.top<0||r.top>window.innerHeight*.6)app.querySelector('#watch').scrollIntoView({block:'start',behavior:still?'auto':'smooth'});});});
  load(0);
}

/* ---------- our game on one page, with the match-day checklist ---------- */
function teamPage(){
  var ticks=function(a,id){return a.map(function(x,i){return '<li><label><input type="checkbox" id="'+id+i+'"><span>'+h(x)+'</span></label></li>';}).join('');};
  app.innerHTML='<p class="crumbs"><a href="#/">All positions</a></p>'+
    '<header class="hero small"><h1>Our game on one page</h1><p class="lede">Read it before the game. It is the whole team plan.</p></header>'+
    '<section class="tsec"><h2 class="step">The four rules</h2><ol class="rules4">'+RULES.map(function(r){return '<li><b>'+h(r[0])+'</b><span>'+h(r[1])+'</span></li>';}).join('')+'</ol></section>'+
    '<section class="tsec"><h2 class="step">Every moment of the game</h2><dl class="phases">'+PHASES.map(function(r){return '<div><dt>'+h(r[0])+'</dt><dd>'+h(r[1])+'</dd></div>';}).join('')+'</dl></section>'+
    '<section class="tsec"><h2 class="step">Our shouts</h2><p class="readthem">Same words every time. Name first: "Sam, man on."</p><dl class="phases shouts">'+CALLS.map(function(r){return '<div><dt>'+h(r[0])+'</dt><dd>'+h(r[1])+'</dd></div>';}).join('')+'</dl></section>'+
    '<section class="tsec"><h2 class="step">Read them</h2><p class="readthem">Watch for the first 10 minutes. Then tell each other what you have seen.</p></section>'+
    '<div class="checks"><section class="tsec"><h2 class="step">Before kick-off</h2><ul class="ticks">'+ticks(BEFORE,'b')+'</ul></section>'+
    '<section class="tsec"><h2 class="step">At half-time</h2><ul class="ticks">'+ticks(HALF,'h')+'</ul></section></div>';
}

/* ---------- all seven cards, for printing ---------- */
function printPage(){
  app.innerHTML='<div class="noprint"><p class="crumbs"><a href="#/">All positions</a></p><header class="hero small"><h1>All seven cards</h1><p class="lede">One sheet of A4, landscape. Print it, cut it up, hand them out.</p></header>'+
    '<button type="button" class="nextb printb">Print the cards</button></div>'+
    '<div class="sheet">'+ORDER.map(function(k){return cardHTML(k,false);}).join('')+
    '<article class="pcard pc-team"><header class="pc-head"><span class="pc-code">11</span><div><h2 class="pc-name">The team</h2><p class="pc-job">Four rules, every game.</p></div></header><ol class="rules4">'+RULES.map(function(r){return '<li><b>'+h(r[0])+'</b><span>'+h(r[1])+'</span></li>';}).join('')+'</ol><p class="pc-never"><b>Half-time</b> Where is the space? Who is free? What is hurting us?</p></article></div>';
  app.querySelector('.printb').addEventListener('click',function(){window.print();});
}

/* ---------- the challenge ---------- */
var RANKS=[[.9,'Captain material','You read the game like a coach.'],[.7,'Starting eleven','You make the right call most of the time.'],[.4,'Squad player','Getting there. Watch the replays and try again.'],[0,'Back to training','Every one of these is a habit you can learn. Have another go.']];
function quiz(k){
  var pool=Q.filter(function(q){return k==='all'||q.pos.indexOf(k)>=0;});
  if(!pool.length)return home();
  var qs=shuffle(pool).slice(0,k==='all'?10:pool.length),i=0,score=0,res=[];
  var title=k==='all'?'Every position':POS[k].name;
  function dots(){return qs.map(function(_,j){var c=j<res.length?(res[j]?'ok':'no'):(j===i?'now':'');return '<i class="'+c+'"></i>';}).join('');}
  function ask(){
    var q=qs[i],cfg=REG[q.scene],ch=shuffle(q.c);
    app.innerHTML='<div class="qbar"><a href="'+(k==='all'?'#/':'#/p/'+k)+'" class="quit">Quit</a><span class="qcount">'+h(title)+' · '+(i+1)+' of '+qs.length+'</span><span class="dots" aria-hidden="true">'+dots()+'</span></div>'+
      '<div class="qgrid"><figure class="qfig"><svg role="img" aria-label="A match moment. You are the player with the gold ring."></svg><figcaption class="cap" aria-live="polite"></figcaption></figure>'+
      '<div class="qside"><p class="setup">'+h(q.set)+'</p><h2 class="ask">What would you do?</h2><div class="choices">'+
      ch.map(function(c,j){return '<button type="button" class="choice" data-j="'+j+'">'+h(c.t)+'</button>';}).join('')+
      '</div><div class="verdict" hidden aria-live="polite"></div></div></div>';
    var fig=app.querySelector('.qfig'),cap=fig.querySelector('.cap');
    var mini=Mini(fig.querySelector('svg'),cfg,function(n){cap.textContent=n;});live=mini;
    mini.you(q.you);mini.show(q.show,q.at||0);
    var right=q.c.filter(function(c){return c.ok;})[0];
    [].forEach.call(app.querySelectorAll('.choice'),function(b){b.addEventListener('click',function(){
      var c=ch[+b.dataset.j];res.push(!!c.ok);if(c.ok)score++;
      [].forEach.call(app.querySelectorAll('.choice'),function(x){x.disabled=true;var cx=ch[+x.dataset.j];if(cx.ok)x.classList.add('right');});
      b.classList.add(c.ok?'right':'wrong');b.setAttribute('aria-pressed','true');
      app.querySelector('.dots').innerHTML=dots();
      var v=app.querySelector('.verdict');v.hidden=false;
      var showWrong=!c.ok&&c.m;
      v.innerHTML='<p class="vhead '+(c.ok?'ok':'no')+'">'+(c.ok?'Spot on':'Not quite')+'</p><p class="why">'+h(c.w)+'</p>'+
        (c.ok?'':'<p class="fix"><b>Better:</b> '+h(right.t.charAt(0).toLowerCase()+right.t.slice(1))+'.</p>')+
        '<div class="vbtns">'+(showWrong?'<button type="button" class="ghostb see">See the right way</button>':'')+'<button type="button" class="nextb">'+(i+1<qs.length?'Next':'See your score')+'</button></div>';
      mini.play(showWrong?c.m:right.m,q.at||0);
      var see=v.querySelector('.see');if(see)see.addEventListener('click',function(){mini.play(right.m,q.at||0);see.remove();});
      v.querySelector('.nextb').addEventListener('click',function(){i++;if(i<qs.length){ask();top();}else end();});
      if(window.innerWidth<=760)setTimeout(function(){fig.scrollIntoView({block:'start',behavior:still?'auto':'smooth'});},60);
    });});
  }
  function end(){
    if(live)live.stop();
    var r=score/qs.length,rk=RANKS.filter(function(x){return r>=x[0];})[0],b=best(k),nb=!b||score/qs.length>b.s/b.n;
    if(nb)keep(k,{s:score,n:qs.length});
    app.innerHTML='<div class="end"><p class="crumbs"><a href="#/">All positions</a></p><p class="endk">'+h(title)+'</p><p class="score"><b>'+score+'</b><span> out of '+qs.length+'</span></p>'+
      '<h1>'+rk[1]+'</h1><p class="lede">'+rk[2]+(nb&&b?' That is a new best.':'')+'</p><p class="dots big" aria-label="'+score+' right">'+dots()+'</p>'+
      '<div class="vbtns"><a class="nextb" href="#/q/'+k+'" data-again>Try again</a><a class="ghostb" href="'+(k==='all'?'#/':'#/p/'+k)+'">'+(k==='all'?'Pick your position':'Back to '+h(POS[k].name.toLowerCase()))+'</a></div></div>';
    var again=app.querySelector('[data-again]');again.addEventListener('click',function(e){e.preventDefault();quiz(k);top();});
    top();
  }
  ask();
}

/* ---------- routes: #/  #/p/cb  #/q/cb  #/q/all ---------- */
function route(){
  if(live){live.stop();live=null;}
  var m=/^#\/(p|q)\/(\w+)/.exec(location.hash);
  if(m&&m[1]==='p')posPage(m[2]);else if(m&&m[1]==='q')quiz(m[2]);else if(location.hash==='#/team')teamPage();else if(location.hash==='#/print')printPage();else home();
  document.body.classList.toggle('printing',location.hash==='#/print');
  var h1=app.querySelector('h1,h2');document.title=(h1&&(m||location.hash.length>2)?h1.textContent+' · ':'')+'Your game · Playing connected';
  top();
}
/* tools/handout.js builds the players' PDF from the same data */
window.PLAYBOOK={POS:POS,ORDER:ORDER,CARD:CARD,RULES:RULES,PHASES:PHASES,CALLS:CALLS,BEFORE:BEFORE,HALF:HALF,DRILLS:DRILLS,Q:Q,cardHTML:cardHTML};
window.addEventListener('hashchange',route);route();
})();
