/* Illustrated people and scenes, drawn in code. Each returns SVG markup for time t. */
var NX=(function(){
function cl(x){return Math.max(0,Math.min(1,x))}
function pr(t,a,b){var x=cl((t-a)/(b-a));return 1-Math.pow(1-x,3)}
function L(a,b,k){return a+(b-a)*k}
var F="font-family='Montserrat,sans-serif'",B="font-family=\"'DM Sans',sans-serif\"";
var HEAD="M-76,-190C-80,-268 80,-268 76,-190L72,-128C67,-78 28,-50 0,-50C-28,-50 -67,-78 -72,-128Z";
var DEFS="<defs><linearGradient id='rimL' x1='0' x2='1'><stop offset='0' stop-color='#4fe3ff'/><stop offset='.35' stop-color='#4fe3ff' stop-opacity='0'/></linearGradient><linearGradient id='rimR' x1='1' x2='0'><stop offset='0' stop-color='#4fe3ff'/><stop offset='.35' stop-color='#4fe3ff' stop-opacity='0'/></linearGradient><linearGradient id='shF' x1='0' x2='1'><stop offset='.45' stop-color='#020a22' stop-opacity='0'/><stop offset='1' stop-color='#020a22' stop-opacity='.55'/></linearGradient><linearGradient id='shFl' x1='1' x2='0'><stop offset='.45' stop-color='#020a22' stop-opacity='0'/><stop offset='1' stop-color='#020a22' stop-opacity='.55'/></linearGradient><linearGradient id='bub' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#0a7dff'/><stop offset='1' stop-color='#0047d6'/></linearGradient><linearGradient id='pan' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0a2350'/><stop offset='1' stop-color='#051128'/></linearGradient><linearGradient id='metal' x1='0' x2='1'><stop offset='0' stop-color='#a9bfdc'/><stop offset='.5' stop-color='#5d769b'/><stop offset='1' stop-color='#2c4266'/></linearGradient><radialGradient id='glo'><stop offset='0' stop-color='#c83226' stop-opacity='.22'/><stop offset='1' stop-color='#c83226' stop-opacity='0'/></radialGradient><radialGradient id='hot'><stop offset='0' stop-color='#ff7a3c' stop-opacity='.55'/><stop offset='1' stop-color='#ff5a2c' stop-opacity='0'/></radialGradient><radialGradient id='lamp'><stop offset='0' stop-color='#ffe2a8' stop-opacity='.75'/><stop offset='1' stop-color='#ffc46b' stop-opacity='0'/></radialGradient><linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#02071a'/><stop offset='1' stop-color='#0a2c66'/></linearGradient><linearGradient id='dusk' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#06123a'/><stop offset='.6' stop-color='#12488f'/><stop offset='1' stop-color='#4fa9d8'/></linearGradient><linearGradient id='wall' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#0a1b44'/><stop offset='1' stop-color='#050c24'/></linearGradient></defs>";
/* p: skin, dk (skin shadow), hair, top, top2, style, mood -1..1, talk 0..1, flip (light side), look x */
function person(p,t){
  var bl=(t%3.4)<.12?0.1:1,m=p.mood||0,lk=(p.look||0)*5,sh=p.flip?"url(#shFl)":"url(#shF)",rim=p.flip?"url(#rimR)":"url(#rimL)",o="";
  if(p.style==="puff")o+="<g fill='"+p.hair+"'><circle cx='0' cy='-268' r='92'/><circle cx='-74' cy='-226' r='58'/><circle cx='74' cy='-226' r='58'/></g>";
  if(p.style==="long")o+="<path d='M-98,-180C-108,-300 108,-300 98,-180L112,-20C60,10 -60,10 -112,-20Z' fill='"+p.hair+"'/>";
  var tor="M-172,96C-172,18 -120,2 -58,-12L58,-12C120,2 172,18 172,96L186,560L-186,560Z";
  o+="<path d='"+tor+"' fill='"+p.top+"'/><path d='"+tor+"' fill='"+sh+"'/><path d='"+tor+"' fill='none' stroke='"+rim+"' stroke-width='7'/>";
  o+="<path d='M-40,-90L40,-90L46,-8C30,26 -30,26 -46,-8Z' fill='"+p.dk+"'/>";
  if(p.over)o+=p.over;
  o+="<g transform='rotate("+(p.tilt||0)+" 0 -60)'>";
  o+="<ellipse cx='-78' cy='-150' rx='15' ry='24' fill='"+p.dk+"'/><ellipse cx='78' cy='-150' rx='15' ry='24' fill='"+p.dk+"'/>";
  o+="<path d='"+HEAD+"' fill='"+p.skin+"'/><path d='"+HEAD+"' fill='"+sh+"'/>";
  if(p.beard)o+="<path d='M-73,-140C-62,-128 -48,-124 -34,-118C-18,-112 18,-112 34,-118C48,-124 62,-128 73,-140L70,-118C62,-66 26,-42 0,-42C-26,-42 -62,-66 -70,-118Z' fill='"+p.hair+"'/>";
  var by=-186-(m<0?0:3);
  o+="<g stroke='"+(p.brow||p.hair)+"' stroke-width='9' stroke-linecap='round' fill='none'><path d='M-48,"+(by+(m<0?5:0))+"Q-32,"+(by-9)+" -15,"+(by+(m<0?-7:0))+"'/><path d='M48,"+(by+(m<0?5:0))+"Q32,"+(by-9)+" 15,"+(by+(m<0?-7:0))+"'/></g>";
  o+="<g transform='translate(0,-160) scale(1,"+bl+")'><ellipse cx='-31' rx='14' ry='"+(m>.5?8:10.5)+"' fill='#f4f8ff'/><ellipse cx='31' rx='14' ry='"+(m>.5?8:10.5)+"' fill='#f4f8ff'/><circle cx='"+(-31+lk)+"' cy='"+(p.down?4:0)+"' r='7.6' fill='#20120c'/><circle cx='"+(31+lk)+"' cy='"+(p.down?4:0)+"' r='7.6' fill='#20120c'/><circle cx='"+(-29+lk)+"' cy='-3' r='2.4' fill='#fff'/><circle cx='"+(33+lk)+"' cy='-3' r='2.4' fill='#fff'/></g>";
  o+="<path d='M2,-152Q15,-124 3,-121Q-6,-119 -10,-123' stroke='"+p.dk+"' stroke-width='6' fill='none' stroke-linecap='round'/>";
  var mo=(p.talk||0)*Math.abs(Math.sin(t*11)*Math.sin(t*4.3+1))*12;
  if(m>.3&&mo<2)o+="<path d='M-28,-98Q0,-66 28,-98Q0,-90 -28,-98Z' fill='#fff' stroke='#6b2a24' stroke-width='4' stroke-linejoin='round'/>";
  else o+="<path d='M-22,-92Q0,"+(-92+m*16-mo*.4)+" 22,-92Q0,"+(-90+m*16+mo*1.6)+" -22,-92Z' fill='#5a1f1c' stroke='#7a332c' stroke-width='5' stroke-linejoin='round'/>";
  if(p.style==="puff")o+="<path d='M-80,-186C-86,-270 -40,-280 0,-280C40,-280 86,-270 80,-186C64,-226 40,-238 0,-238C-40,-238 -64,-226 -80,-186Z' fill='"+p.hair+"'/>";
  if(p.style==="long")o+="<path d='M-82,-150C-92,-280 -20,-290 14,-276C74,-270 90,-214 80,-150C74,-210 50,-226 20,-236C-20,-226 -70,-216 -82,-150Z' fill='"+p.hair+"'/>";
  if(p.style==="short")o+="<path d='M-80,-176C-90,-262 -46,-284 4,-280C58,-280 90,-250 80,-176C72,-214 56,-228 0,-230C-56,-228 -70,-214 -80,-176Z' fill='"+p.hair+"'/>";
  if(p.style==="cap")o+="<path d='M-82,-196C-86,-290 86,-290 82,-196Z' fill='"+p.cap+"'/><path d='M-82,-196C-86,-290 86,-290 82,-196Z' fill='"+sh+"'/><path d='"+(p.flip?"M-134,-180C-120,-214 40,-220 84,-198L82,-186C20,-196 -70,-196 -134,-180Z":"M134,-180C120,-214 -40,-220 -84,-198L-82,-186C-20,-196 70,-196 134,-180Z")+"' fill='"+p.cap2+"'/><path d='M-14,-252l14,-8l14,8v16l-14,8l-14,-8z' fill='none' stroke='#7fe9ff' stroke-width='4'/>";
  o+="<path d='"+HEAD+"' fill='none' stroke='"+rim+"' stroke-width='6'/></g>";
  return o;
}
function arm(pts,col,w,skin,hand){var d="M"+pts.map(function(p){return p.join(",")}).join("L"),e=pts[pts.length-1];
  return "<path d='"+d+"' fill='none' stroke='"+col+"' stroke-width='"+w+"' stroke-linejoin='round' stroke-linecap='round'/><path d='"+d+"' fill='none' stroke='#020a22' stroke-opacity='.13' stroke-width='"+w*.45+"' stroke-linecap='round' stroke-linejoin='round' transform='translate("+w*.2+","+w*.2+")'/>"+(hand===0?"":"<circle cx='"+e[0]+"' cy='"+e[1]+"' r='"+w*.52+"' fill='"+skin+"'/>")}
function phone(x,y,r,s,on){return "<g transform='translate("+x+","+y+") rotate("+r+") scale("+(s||1)+")'><rect x='-32' y='-62' width='64' height='124' rx='13' fill='#0b1428' stroke='#6fdcff' stroke-width='4'/><rect x='-25' y='-52' width='50' height='104' rx='7' fill='"+(on?"#1296ff":"#0f3f8f")+"'/></g>"}
var DEN={skin:"#8f5a3c",dk:"#6f412a",hair:"#1b1014",style:"puff",top:"#e8b54a"},
    MAR={skin:"#6b412b",dk:"#4f2d1d",hair:"#120c0c",style:"cap",beard:1,top:"#1d5fd0",cap:"#0f3d94",cap2:"#0a2a6b"},
    LUI={skin:"#c98f68",dk:"#a56d49",hair:"#23150f",style:"cap",top:"#0f7fd6",cap:"#123a86",cap2:"#0c2861"},
    ANA={skin:"#d9a47e",dk:"#b57d58",hair:"#3a1f16",style:"long",top:"#2aa7a0"};
function mk(b,x){var o={};for(var k in b)o[k]=b[k];for(k in x)o[k]=x[k];return o}
function rings(x,y,t,c){var o="";for(var i=0;i<3;i++){var u=((t*1.1+i/3)%1);o+="<circle cx='"+x+"' cy='"+y+"' r='"+(50+u*110)+"' fill='none' stroke='"+c+"' stroke-width='6' opacity='"+(1-u)*.8+"'/>"}return o}
function room(t){ // night living room
  return "<rect width='1920' height='1080' fill='url(#wall)'/>"+
  "<rect x='150' y='120' width='470' height='520' rx='10' fill='#091634' stroke='#2a4f95' stroke-width='14'/><rect x='164' y='134' width='442' height='492' fill='url(#sky)'/><circle cx='475' cy='250' r='52' fill='#dcecff'/><circle cx='498' cy='238' r='46' fill='#0a2050'/>"+
  [[210,190],[300,300],[250,420],[380,180],[540,400],[340,480]].map(function(s,i){return "<circle cx='"+s[0]+"' cy='"+s[1]+"' r='4' fill='#bfe4ff' opacity='"+(.4+.6*Math.abs(Math.sin(t*1.3+i)))+"'/>"}).join("")+
  "<path d='M164,626v-90l60,-50 60,50v-40l70,-56 70,56v60h60v-40h122v110z' fill='#030a1e'/><rect x='240' y='560' width='26' height='30' fill='#ffc46b'/><rect x='420' y='540' width='26' height='30' fill='#ffc46b'/>"+
  "<path d='M385,134V626M164,380H606' stroke='#2a4f95' stroke-width='10'/><path d='M120,90q50,300 0,600M650,90q-50,300 0,600' stroke='#16377a' stroke-width='60' fill='none'/>"+
  "<rect y='880' width='1920' height='200' fill='#040a1f'/><rect x='0' y='872' width='1920' height='10' fill='#1a3f86'/>"}
function thermo(x,y,v,hot){return "<g transform='translate("+x+","+y+")'><circle r='190' fill='"+(hot?"url(#hot)":"url(#glo)")+"'/><circle r='104' fill='#0a142e' stroke='#c7d8f0' stroke-width='12'/><circle r='84' fill='none' stroke='"+(hot?"#ff6a3d":"#2fd8ff")+"' stroke-width='9' stroke-dasharray='"+(hot?430:300)+" 600' transform='rotate(120)'/><text y='26' text-anchor='middle' "+F+" font-weight='800' font-size='74' fill='#fff'>"+v+"°</text></g>"}
function denise(t,o){o=o||{};var ok=o.ok,b=Math.sin(t*1.7)*4;
  var P=mk(DEN,{mood:ok?1:-1,talk:o.talk||0,look:ok?1:-.4,flip:0,tilt:ok?-3:3});
  var s="<g transform='translate("+(o.x||1130)+","+(620+b)+") scale("+(o.s||1.35)+")'>"+arm([[-150,110],[-196,300],[-90,390]],"#d39d35",74,DEN.skin)+person(P,t)+
   "<path d='M-34,16Q0,46 34,16' fill='none' stroke='#c8912c' stroke-width='10'/>"+
   (o.wave===0?"":"")+arm([[150,110],[214,250],[112,-104]],"#e8b54a",74,DEN.skin)+phone(98,-140,-10,1,1)+"<g fill='"+DEN.skin+"' stroke='"+DEN.dk+"' stroke-width='3'><rect x='104' y='-150' width='46' height='21' rx='10'/><rect x='104' y='-127' width='48' height='21' rx='10'/><rect x='104' y='-104' width='44' height='21' rx='10'/></g>"+
   (ok?"":"<g fill='#8fe6ff'><path d='M-60,-214q-12,22 0,28q12,-6 0,-28'/><path d='M-84,-120q-9,18 0,23q10,-5 0,-23'/></g>")+"</g>";
  return s}
function scHome(t,o){o=o||{};return room(t)+thermo(790,300,o.cool?72:88,!o.cool)+(o.ok?"":"<rect width='1920' height='1080' fill='#ff5a2c' opacity='"+(.07+.03*Math.sin(t*2))+"'/>")+(o.ok?"":rings((o.x||1130)+195,430,t,"#4fe3ff"))+denise(t,o)}
function condenser(x,y,s,t){var g="";for(var i=0;i<11;i++)g+="<path d='M-190,"+(-150+i*30)+"H190' stroke='#1c3157' stroke-width='9'/>";
  return "<g transform='translate("+x+","+y+") scale("+s+")'><rect x='-220' y='-200' width='440' height='400' rx='20' fill='url(#metal)'/>"+g+"<ellipse cy='-200' rx='220' ry='46' fill='#7f97ba'/><ellipse cy='-200' rx='178' ry='34' fill='#0b1734'/><g transform='translate(0,-200) scale(1,.19)'><g transform='rotate("+(t*500%360)+")' fill='#53709b'><path d='M0,0L160,-46L160,46Z'/><path d='M0,0L-160,-46L-160,46Z'/><path d='M0,0L-46,160L46,160Z'/><path d='M0,0L-46,-160L46,-160Z'/></g></g><rect x='-220' y='190' width='440' height='26' rx='8' fill='#1c2c4c'/></g>"}
function yard(){return "<rect width='1920' height='1080' fill='url(#dusk)'/><path d='M0,560L260,330L560,560V1080H0Z' fill='#0a2150'/><rect x='60' y='560' width='470' height='420' fill='#0d2a62'/><rect x='180' y='630' width='130' height='150' fill='#ffd48a'/><path d='M245,630V780M180,705H310' stroke='#0a2150' stroke-width='9'/>"+
  "<g fill='#072048'><circle cx='1640' cy='520' r='130'/><circle cx='1750' cy='600' r='140'/><circle cx='1560' cy='640' r='120'/><rect x='1630' y='640' width='46' height='260'/></g><path d='M0,850Q900,800 1920,850V1080H0Z' fill='#04122f'/>"}
function marcus(t,o){o=o||{};var w=Math.sin(t*7)*10*(o.still?0:1),P=mk(MAR,{mood:o.mood==null?-.4:o.mood,look:o.look==null?-1:o.look,down:!o.look&&!o.up,flip:1,tilt:o.tilt==null?-8:o.tilt,talk:o.talk||0,over:"<path d='M-46,-8L0,40L46,-8L58,-12L30,64L0,46L-30,64L-58,-12Z' fill='#134aa8'/>"});return P}
function scBusy(t){ // owner with both hands in a unit, phone ringing out on the toolbox
  var w=Math.sin(t*6)*9,bz=((t*2)%2<1.1)?Math.sin(t*90)*5:0;
  return yard()+condenser(800,800,1.12,0)+
  "<g transform='translate(1180,620) scale(1.3) rotate(-7)'>"+person(marcus(t,{}),t)+"</g>"+
  arm([[1000,770],[880,850+w*.4],[745+w,700]],"#2a6fe0",100,MAR.skin)+arm([[1330,800],[1190,900],[905+w*.3,640]],"#1d5fd0",104,MAR.skin)+
  "<g transform='translate("+(735+w)+",690) rotate("+(-32+w)+")'><rect x='-150' y='-15' width='180' height='30' rx='13' fill='#d5e2f3'/><path d='M-150,-34a38,38 0 1 0 0,68l22,-20v-28z' fill='#d5e2f3'/></g>"+
  "<g transform='translate(1590,900)'><rect x='-190' y='-20' width='380' height='170' rx='16' fill='#c93a2d'/><rect x='-190' y='-20' width='380' height='44' rx='14' fill='#e4533f'/><path d='M-70,-20v-40h140v40' fill='none' stroke='#9db2cf' stroke-width='16'/></g>"+
  rings(1590,760,t,"#ff7a5c")+"<g transform='translate("+(1590+bz)+",760) rotate(6)'><rect x='-74' y='-130' width='148' height='262' rx='26' fill='#0b1428' stroke='#dfeeff' stroke-width='7'/><rect x='-60' y='-112' width='120' height='226' rx='14' fill='#0a2f73'/><circle cy='-40' r='34' fill='#ff5a44'/><path d='M-15,-34q15,-14 30,0' stroke='#fff' stroke-width='10' fill='none' stroke-linecap='round'/><text y='34' text-anchor='middle' "+B+" font-weight='700' font-size='25' fill='#fff'>Missed</text><text y='70' text-anchor='middle' "+B+" font-weight='700' font-size='25' fill='#fff'>calls: "+Math.min(4,1+Math.floor(t/.9))+"</text></g>"}
function scTech(t,o){o=o||{};var b=Math.sin(t*1.6)*4;
  return yard()+condenser(330,840,1,t)+"<g transform='translate(760,"+(640+b)+") scale(1.32)'>"+person(mk(LUI,{mood:o.mood==null?(t>1.3?.6:0):o.mood,look:.8,down:1,tilt:5,over:"<path d='M-46,-8L0,40L46,-8L58,-12L30,64L0,46L-30,64L-58,-12Z' fill='#0b5ea3'/><path d='M-110,30V560M110,30V560' stroke='#ffb52e' stroke-width='26'/>"}),t)+arm([[-150,110],[-190,320],[-20,360]],"#0f7fd6",76,LUI.skin)+arm([[150,110],[214,300],[96,270]],"#0f7fd6",76,LUI.skin,0)+phone(60,250,12,1.35,1)+"<circle cx='92' cy='282' r='30' fill='"+LUI.skin+"'/></g>"}
function scDoor(t){ // job done at the front door
  var b=Math.sin(t*1.6)*4;
  return "<rect width='1920' height='1080' fill='url(#dusk)'/><rect x='0' y='60' width='1130' height='900' fill='#0d2a62'/>"+[0,1,2,3,4,5,6,7].map(function(i){return "<path d='M0,"+(150+i*105)+"H1130' stroke='#0a2150' stroke-width='6'/>"}).join("")+
  "<rect x='330' y='150' width='430' height='810' fill='#ffdf9e'/><rect x='330' y='150' width='430' height='810' fill='none' stroke='#e6f1ff' stroke-width='22'/><circle cx='850' cy='330' r='210' fill='url(#lamp)'/><rect x='828' y='290' width='44' height='76' rx='10' fill='#ffe9bd' stroke='#0a1a3c' stroke-width='8'/><rect y='950' width='1920' height='130' fill='#04122f'/>"+
  "<g transform='translate(400,"+(640+b)+") scale(1.2)'>"+arm([[-150,110],[-190,320],[-60,400]],"#d39d35",74,DEN.skin)+person(mk(DEN,{mood:1,look:1,tilt:3}),t)+arm([[150,110],[230,260],[318,210]],"#e8b54a",74,DEN.skin)+"</g>"+
  "<g transform='translate(920,"+(620-b)+") scale(1.26)'>"+arm([[150,110],[196,320],[150,470]],"#0f7fd6",76,LUI.skin)+person(mk(LUI,{mood:1,look:-1,flip:1,tilt:-3,over:"<path d='M-46,-8L0,40L46,-8L58,-12L30,64L0,46L-30,64L-58,-12Z' fill='#0b5ea3'/>"}),t)+arm([[-150,110],[-200,250],[-118,230]],"#0f7fd6",76,LUI.skin)+"</g>"}
function scOwner(t){ // evening, owner at the kitchen table with the weekly report
  var b=Math.sin(t*1.5)*4;
  return "<rect width='1920' height='1080' fill='url(#wall)'/><circle cx='560' cy='250' r='420' fill='url(#lamp)'/><path d='M560,0V120' stroke='#0a1a3c' stroke-width='10'/><path d='M470,190L510,110H610L650,190Z' fill='#ffcf7a'/>"+
  ""+
  "<g transform='translate(560,"+(600+b)+") scale(1.35)'>"+person(marcus(t,{mood:1,look:.6,up:1,tilt:3}),t)+arm([[-150,110],[-210,270],[-66,250]],"#1d5fd0",76,MAR.skin)+arm([[150,110],[220,270],[128,240]],"#1d5fd0",76,MAR.skin)+"<g transform='translate(30,190) rotate(-4)'><rect x='-120' y='-84' width='240' height='168' rx='14' fill='#0b1428' stroke='#dfeeff' stroke-width='6'/><rect x='-106' y='-70' width='212' height='140' rx='6' fill='#0a3a86'/>"+[40,64,52,88,104].map(function(h,i){return "<rect x='"+(-86+i*38)+"' y='"+(56-h)+"' width='24' height='"+h+"' fill='#35e0ff'/>"}).join("")+"</g></g><rect y='985' width='1920' height='95' fill='#3a2417'/><rect y='975' width='1920' height='14' fill='#7a4a2c'/>"}
function scPlumb(t,o){o=o||{};var d="";for(var i=0;i<7;i++){var u=(t*1.5+i/7)%1,sx=(i-3)*26*u;d+="<path d='M"+(520+sx)+","+(640+u*u*250-60*Math.sin(u*3.14))+"q-9,16 0,24q9,-8 0,-24' fill='#7fdcff'/>"}
  return "<rect width='1920' height='1080' fill='url(#wall)'/>"+[0,1,2,3,4,5,6,7,8,9].map(function(i){return "<path d='M0,"+(70+i*46)+"H1920' stroke='#12295a' stroke-width='4'/>"}).join("")+
  "<rect x='110' y='90' width='330' height='250' fill='url(#sky)' stroke='#2a4f95' stroke-width='14'/><circle cx='345' cy='180' r='36' fill='#dcecff'/>"+
  "<path d='M560,430V270q0,-70 66,-70q62,0 62,66' fill='none' stroke='#c7d8f0' stroke-width='26' stroke-linecap='round'/><rect x='0' y='430' width='900' height='46' fill='#c7d8f0'/><rect x='0' y='476' width='900' height='470' fill='#0d2a62'/><rect x='250' y='510' width='540' height='420' fill='#030a1e'/><rect x='30' y='510' width='190' height='420' fill='#123a86'/><circle cx='196' cy='720' r='12' fill='#c7d8f0'/>"+
  "<path d='M520,476V640' stroke='#9db2cf' stroke-width='40'/><path d='M520,650q0,120 90,120q86,0 86,-100V476' fill='none' stroke='#9db2cf' stroke-width='40'/><rect x='490' y='610' width='60' height='44' rx='8' fill='#5d769b'/>"+d+
  "<ellipse cx='520' cy='928' rx='"+(230+Math.sin(t*2)*8)+"' ry='34' fill='#1b8dff' opacity='.75'/><ellipse cx='500' cy='922' rx='130' ry='14' fill='#8fe6ff' opacity='.6'/><rect y='950' width='1920' height='130' fill='#040a1f'/>"+
  rings(1435,430,t,"#4fe3ff")+denise(t,{x:1240,ok:o.ok})}
function svg(inner,extra){return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='"+((extra&&extra.box)||"0 0 1920 1080")+"' preserveAspectRatio='xMidYMid slice' "+((extra&&extra.attr)||"")+">"+DEFS+inner+"</svg>"}
return {cl:cl,pr:pr,L:L,F:F,B:B,person:person,arm:arm,phone:phone,scHome:scHome,scBusy:scBusy,scTech:scTech,scDoor:scDoor,scOwner:scOwner,scPlumb:scPlumb,denise:denise,room:room,thermo:thermo,svg:svg,DEFS:DEFS,mk:mk,DEN:DEN,MAR:MAR,LUI:LUI,ANA:ANA};
})();
