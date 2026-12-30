(function(){
'use strict';
/* ---------- à changer ici ---------- */
var FROM='Anna',WORD='CANNES';
var ART=['bg-1','bg-2','bg-3']; /* images d'Ale prêtes dans img/ : 'bg-1','bg-2','bg-3', et les objets 'o-...' ; ce qui manque est dessiné en code */
var PREV=!/github\.io$/.test(location.hostname)||/[?&]prova=1/.test(location.search);
var $=function(i){return document.getElementById(i)},P=$('panel'),APP=$('app'),MSG=$('msg');

/* ---------- sauvegarde ---------- */
var KEY='victor-plat1',SV={lv:0,got:[0,0,0,0,0,0],tk:0,king:0};
try{var q=JSON.parse(localStorage.getItem(KEY));if(q&&q.got)SV=q}catch(e){}
function save(){if(SIM)return;try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}}

/* ---------- son ---------- */
var AC=null,mute=false;
/* iPhone : le son ne se débloque que dans touchend/click (pas pointerdown), et l'interrupteur silencieux coupe Web Audio sauf en session « playback » */
var acT=0,HUSH=null;
function audio(){var A=window.AudioContext||window.webkitAudioContext,now=Date.now();if(!A)return;
 try{if(navigator.audioSession)navigator.audioSession.type='playback';else if(!HUSH&&'ontouchend'in window&&/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)){HUSH=new Audio(hush());HUSH.loop=true;HUSH.setAttribute('playsinline','')}if(HUSH&&HUSH.paused&&!document.hidden){var q=HUSH.play();if(q&&q.catch)q.catch(function(){})}}catch(e){}
 try{if(AC&&AC.state==='running'){acT=0;return}
  if(AC&&acT&&now-acT>2500){try{AC.close()}catch(e){}AC=null}
  if(!AC){AC=new A();acT=0}if(!acT)acT=now;
  var p=AC.resume();if(p&&p.catch)p.catch(function(){});
  var s=AC.createBufferSource();s.buffer=AC.createBuffer(1,1,22050);s.connect(AC.destination);s.start(0);MUSIC.on(AC,mute||!!TF)}catch(e){}}
function hush(){var n=4000,b=new Uint8Array(44+n),v=new DataView(b.buffer),s='',i;function w(o,t){for(var k=0;k<t.length;k++)b[o+k]=t.charCodeAt(k)}w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);for(i=44;i<44+n;i++)b[i]=128;for(i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return'data:audio/wav;base64,'+btoa(s)}
['touchend','pointerup','click','keydown'].forEach(function(n){window.addEventListener(n,audio,true)});
function music(k){if(!SIM)MUSIC.play(k)}
document.addEventListener('visibilitychange',function(){if(!AC)return;if(document.hidden){AC.suspend();if(HUSH)HUSH.pause()}else{acT=0;audio()}});
function beep(f,d,ty,v,at,to){if(SIM||!AC||mute)return;var t=AC.currentTime+(at||0),o=AC.createOscillator(),g=AC.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v||.04,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d)}
function jingle(n,s){n.forEach(function(f,i){beep(f,.2,'square',.045,i*(s||.1))})}
function drawSnd(){$('snd').innerHTML='<svg viewBox="0 0 22 22" fill="#c9b8ea"><path d="M2 8h4l5-5v16l-5-5H2z"/>'+(mute?'<path d="M14 8l6 6M20 8l-6 6" stroke="#c9b8ea" stroke-width="2"/>':'<path d="M14 7q3 4 0 8M17 4q6 7 0 14" fill="none" stroke="#c9b8ea" stroke-width="2"/>')+'</svg>'}
$('snd').onclick=function(){audio();mute=!mute;if(AC)MUSIC.on(AC,mute);drawSnd()};drawSnd();

/* ---------- niveaux : 1 case = 16 unités, y compté depuis le bas ----------
 g(n,h) sol de n cases, hauteur h ; gap(n) trou ; p(objet,dx,y,n) pose dans le dernier morceau.
 J boule de feu qui saute du trou  R/Q barre de feu à 1/2 bras (n = longueur)  C bloc qui tombe  ^ pointes  T tour qui tire  M/N plateforme mobile (n = course)  ~ domino qui tombe  B boss  W porte du boss
 # sol  = domino (on passe à travers en montant)  ? bloc jeton  1-6 bloc lettre  a-f lettre posée  o jeton  e pion  d dé sauteur  K couronne  F sortie */
var T=16,ROWS=16;
var LV=[
 {n:'LE PLATEAU',m:'Six lettres sont cachées en route. Elles disent où tu vas.',f:function(g,gap,p){
  g(12,2);p('o',7,3,3);
  g(13,2);p('?',3,5);p('4',5,5);p('?',7,5);p('e',8,2);p('e',11,2);
  gap(3);p('J',1);
  g(12,2);p('R',5,5,4);p('e',10,2);
  g(3,3);g(3,4);p('o',0,6,3);g(4,3);
  gap(9);p('~',1,3,2);p('~',5,4,2);p('o',5,6,2);p('J',4);
  g(15,2);p('C',4,6);p('e',8,2);p('C',10,6);
  gap(4);p('J',1);p('J',2);
  g(10,3);p('d',3,3);p('^',6,3,2);
  gap(2);g(16,2);p('=',2,4,4);p('=',8,7,4);p('b',10,8);p('R',6,7,4);p('e',10,2);p('e',14,2);
  g(12,2);p('F',7,2)}},
 {n:'L’ECHIQUIER',m:'Un roi a perdu quelque chose par ici. Les tours tirent.',f:function(g,gap,p){
  g(11,2);p('o',6,3,3);
  g(11,2);p('^',3,2,2);p('T',10,2);
  g(7,4);p('e',4,4);
  gap(12);p('M',1,3,7);p('J',4);p('J',10);p('~',10,4,2);
  g(14,2);p('?',2,5);p('1',3,5);p('?',4,5);p('R',9,5,4);p('e',12,2);
  gap(3);p('J',1);
  g(12,2);p('K',6,2);
  g(4,7);p('f',2,11);
  g(15,2);p('C',3,6);p('^',6,2,2);p('C',9,6);p('d',12,2);
  gap(9);p('N',1,2,5);p('~',5,6,2);p('o',5,8,2);p('J',4);
  g(12,4);p('Q',6,7,5);
  gap(5);p('J',1);p('J',3);
  g(14,2);p('d',3,2);p('e',5,2);p('F',10,2)}},
 {n:'LE BORD DE MER',m:'Tu y es presque. Quelqu’un garde l’entrée.',f:function(g,gap,p){
  g(11,2);p('o',6,3,3);p('e',9,2);
  gap(5);p('J',1);p('J',3);
  g(12,2);p('?',2,5);p('3',4,5);p('?',6,5);p('d',5,2);p('R',9,5,4);
  gap(17);p('M',1,3,5);p('~',9,5,2);p('J',8);p('N',13,3,4);p('J',12);
  g(9,3);p('C',2,7);p('C',5,7);p('^',7,3);
  g(3,8);p('o',0,10,3);
  g(14,2);p('R',6,5,4);p('o',10,3,2);
  gap(6);p('J',4);p('=',2,5,2);
  g(9,2);p('?',2,5,3);p('d',6,2);
  g(3,4);g(3,6);g(3,8);p('=',1,12,2);p('e',1,14);
  g(9,2);p('o',4,3,3);
  g(18,2);p('B',11,2);p('W',17,2,8);
  g(26,2);p('F',12,2)}}
];
/* 'e' posé sur un domino très haut du monde 3 = la lettre E (voir build) */
function build(i){var x=0,s=0,M=[],ents=[],cps=[2.5*T];function col(h){var c=[];for(var y=0;y<ROWS;y++)c.push(y<h?'#':0);M.push(c)}
 var L={w:0,M:M,ents:ents,cps:cps,fx:0};
 LV[i].f(function(n,h){s=x;for(var k=0;k<n;k++)col(h);if(n>=8&&s>0)cps.push((s+1.5)*T);x+=n},function(n){s=x;for(var k=0;k<n;k++)col(0);x+=n},function(c,dx,y,n){for(var k=0;k<(n||1);k++){var X=s+dx+k;
  if(c==='F'){L.fx=X*T;continue}
  if(c==='K'){ents.push({k:'K',x:X*T,y:y*T,w:16,h:14});continue}
  if(c==='J'){ents.push({k:'J',x:X*T+4,y:-20,w:8,h:8,t:(X*.73)%2.4});continue}
  if(c==='R'||c==='Q'){if(k)break;M[X][y]='u';ents.push({k:'R',x:X*T,y:y*T,w:16,h:16,n:n,arms:c==='Q'?2:1,a:X%6,sp:c==='Q'?1.5:1.8,far:1});continue}
  if(c==='C'){ents.push({k:'C',x:X*T-6,y:y*T,w:28,h:28,y0:y*T,st:0,t:0});continue}
  if(c==='T'){M[X][y]=M[X][y+1]='t';ents.push({k:'T',x:X*T,y:y*T,w:16,h:32,t:0});continue}
  if(c==='M'||c==='N'){if(k)break;ents.push({k:'P',x:X*T,y:y*T,w:32,h:10,x0:X*T,y0:y*T,dx:c==='M'?n*T:0,dy:c==='N'?n*T:0,t:0,far:1});continue}
  if(c==='~'){if(k)break;ents.push({k:'P',x:X*T,y:y*T,w:32,h:10,x0:X*T,y0:y*T,f:1,st:0,t:0});continue}
  if(c==='B'){L.boss={k:'B',x:X*T,y:y*T,w:46,h:46,hp:3,vx:0,vy:0,t:1,dir:-1,x0:s*T+4,x1:(s+17)*T-2,on:true,go:0,inv:0,far:1};ents.push(L.boss);continue}
  if(c==='W'){for(var q=0;q<n;q++)M[X][y+q]='u';L.gate=[X,y,n];break}
  if(c==='o'){ents.push({k:'o',x:X*T+4,y:y*T+4,w:8,h:9});continue}
  if(c>='a'&&c<='f'&&!((c==='d'||c==='e')&&y<14)){ents.push({k:'l',i:c.charCodeAt(0)-97,x:X*T+1,y:y*T+1,w:14,h:14});continue}
  if(c==='e'||c==='d'){ents.push({k:c,x:X*T+1,y:y*T,w:14,h:15,vx:-22,vy:0,t:k});continue}
  M[X][y]=c}});
 L.w=x*T;return L}
var L=null,cur=0;
function cell(tx,ty){if(ty<0||ty>=ROWS)return 0;if(tx<0||tx>=L.M.length)return'#';return L.M[tx][ty]}
function solid(c){return c&&c!=='='&&c!=='^'}

/* ---------- joueur ---------- */
var K={l:false,r:false,j:false,jp:0};
var V={x:0,y:0,vx:0,vy:0,w:10,h:26,on:false,face:1,co:0,dj:0,hp:3,inv:0,sh:0,cp:0,dead:0,falls:0,t:0,show:true,pose:1,force:0};
var SIM=false,mode='intro',time=0,parts=[],flash=0,cam=0,camY=0,shake=0,auto=null,frz=0;
function hud(n){if(SIM)return;$('hp').textContent=mode==='play'?'♥'.repeat(V.hp)+'·'.repeat(3-V.hp):'';$('tk').textContent=SV.tk?'●'+SV.tk:'';$('got').innerHTML=WORD.split('').map(function(c,i){return'<span class="'+(SV.got[i]?'on':'')+(n===i?' new':'')+'">'+(SV.got[i]?c:'?')+'</span>'}).join('')}
var msgT=0;function msg(a,b,s){if(SIM)return;MSG.innerHTML=(a||'')+(b?'<small>'+b+'</small>':'');msgT=s||2.5}
function puff(x,y,n,c){if(SIM)return;for(var i=0;i<n;i++)parts.push({x:x,y:y,vx:(Math.random()-.5)*130,vy:40+Math.random()*120,t:.5+Math.random()*.3,c:c||'#ffd447',s:2})}
function letter(i,x,y){SV.got[i]=1;save();hud(i);jingle([659,784,988,1319],.07);puff(x,y,16);var n=SV.got.reduce(function(a,b){return a+b},0);msg(WORD[i],n<6?n+' sur 6':'Tu as toutes les lettres !',1.8)}
function token(x,y){SV.tk++;if(!SIM)$('tk').textContent='●'+SV.tk;beep(988,.07,'square',.035);beep(1319,.16,'square',.035,.07);puff(x,y,4)}
function hurt(){if(V.inv>0||V.sh>0||V.dead)return;V.hp--;hud();beep(200,.3,'sawtooth',.06,0,90);shake=.25;if(V.hp<=0){die();return}V.inv=1.6;V.vy=190;V.vx=-V.face*70}
function die(){if(V.dead)return;V.dead=.9;V.vy=260;beep(330,.6,'triangle',.12,0,70)}
function respawn(){V.dead=0;V.falls++;V.hp=3;V.ride=null;if(L.boss&&!L.boss.off){L.boss.go=0;music('mer');L.boss.on=true;L.boss.y=2*T;L.boss.x=L.boss.x1-L.boss.w-40;L.boss.t=1;L.ents.forEach(function(e){if(e.k==='x')e.off=true})}V.x=L.cps[V.cp];V.y=ground(V.x);V.vx=V.vy=0;V.inv=1.5;if(V.falls>=4){V.sh=10;V.falls=0;msg('','Bouclier ! Rien ne t’arrête pendant 10 secondes.',2.6)}hud()}
function ground(x){for(var y=ROWS-1,c=Math.floor(x/T);y>=0;y--)if(cell(c,y)==='#')return(y+1)*T;return 2*T}
function bump(tx,ty){var c=cell(tx,ty);if(!c||'#=u^t'.indexOf(c)>=0)return;var X=tx*T+8,Y=ty*T+20;if(c==='?')token(X,Y);else{letter(+c-1,X,Y);parts.push({x:X,y:Y,vx:0,vy:70,t:.9,l:WORD[+c-1]})}L.M[tx][ty]='u';L.bump={x:tx,y:ty,t:.18};L.ents.forEach(function(e){if((e.k==='e'||e.k==='d')&&Math.abs(e.x+7-X)<16&&Math.abs(e.y-(ty+1)*T)<4)squash(e)})}
function squash(e){e.dead=.45;SV.tk++;if(!SIM)$('tk').textContent='●'+SV.tk;beep(260,.12,'square',.05,0,120);puff(e.x+7,e.y+6,7,e.k==='e'?'#d8307a':'#fff8ea')}
function move(o,dt,pl){var nx=o.x+o.vx*dt,hw=o.w/2,cx0=pl?0:hw,y0=Math.floor((o.y+.1)/T),y1=Math.floor((o.y+o.h-.1)/T),y,tx,x,hit=false;
 var c=nx+cx0,dir=o.vx>0?1:-1;if(o.vx){tx=Math.floor((c+dir*hw)/T);for(y=y0;y<=y1;y++)if(solid(cell(tx,y))){c=dir>0?tx*T-hw-.01:(tx+1)*T+hw+.01;hit=true;break}}o.x=c-cx0;
 var py=o.y;o.y+=o.vy*dt;o.on=false;var a=Math.floor((c-hw+.5)/T),b=Math.floor((c+hw-.5)/T);
 if(o.vy<=0){y=Math.floor(o.y/T);for(x=a;x<=b;x++){var k=cell(x,y),top=(y+1)*T;if((solid(k)||(k==='='&&py>=top-.5))&&o.y<=top&&py>=top-6){o.y=top;o.vy=0;o.on=true;break}}}
 else if(pl){y=Math.floor((o.y+o.h)/T);var m=Math.floor(c/T),h=solid(cell(m,y))?m:solid(cell(a,y))?a:solid(cell(b,y))?b:-1;if(h>=0){o.y=y*T-o.h-.01;o.vy=-20;bump(h,y);beep(140,.08,'square',.05)}}
 return hit}
function tick(dt){time+=dt;if(msgT>0&&(msgT-=dt)<=0)MSG.innerHTML='';if(flash>0)flash-=dt*1.5;if(shake>0)shake-=dt;
 parts=parts.filter(function(p){p.t-=dt;if(!p.l&&!p.f)p.vy-=320*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return p.t>0});
 if(mode!=='play'&&mode!=='exit'){if(auto)auto(dt);return}
 if(L.bump&&(L.bump.t-=dt)<=0)L.bump=null;
 if(TF){tfTick(dt);return}
 if(frz>0){frz-=dt;return}
 if(V.dead){V.dead-=dt;V.vy-=700*dt;V.y+=V.vy*dt;if(V.dead<=0)respawn();return}
 if(mode==='exit'&&cur<2){V.vy-=620*dt;V.y+=V.vy*dt;V.x+=V.vx*dt;V.on=false;if(V.vy<0&&V.y<2*T-9)V.show=false;return}
 plats(dt);
 if(mode==='exit'&&V.x>=L.fx+40){V.x=L.fx+40;V.vx=0;V.climb=Math.min(1,(V.climb||0)+dt/1.5);if(V.climb>=1&&!V.up){V.up=1;flash=1.1;fin()}return}
 var d=mode==='exit'?1:(K.r?1:0)-(K.l?1:0),sp=mode==='exit'?62:110;
 V.vx+=(d*sp-V.vx)*Math.min(1,dt*(V.on?11:7));if(Math.abs(V.vx)<2&&!d)V.vx=0;if(d)V.face=d;
 V.co=V.on?.1:V.co-dt;if(V.on)V.dj=SV.king?1:0;K.jp-=dt;
 if(K.jp>0&&mode==='play'){if(V.co>0){V.vy=372;V.co=0;K.jp=0;V.on=false;beep(300,.16,'square',.035,0,620)}else if(V.dj>0){V.dj--;V.vy=340;K.jp=0;beep(420,.18,'square',.035,0,880);puff(V.x,V.y,8,'#ff5d3a')}}
 V.vy-=(V.vy>0&&!K.j&&V.vy<330?1900:1000)*dt;if(V.vy<-420)V.vy=-420;var py=V.y;move(V,dt,true);V.ride=null;if(V.vy<=0)L.ents.forEach(function(e){if(e.k==='P'&&!e.gone&&V.x+4>e.x&&V.x-4<e.x+e.w&&V.y<=e.y+e.h&&py>=e.y+e.h-5){V.y=e.y+e.h;V.vy=0;V.on=true;V.ride=e;if(e.f&&!e.st){e.st=1;e.t=0;snd(function(){beep(180,.1,'square',.04)})}}});if(V.x<6)V.x=6;
 if(V.vy<=0&&(cell(Math.floor((V.x-3)/T),Math.floor((V.y+2)/T))==='^'||cell(Math.floor((V.x+3)/T),Math.floor((V.y+2)/T))==='^'))hurt();
 if(V.inv>0)V.inv-=dt;if(V.sh>0)V.sh-=dt;V.t+=Math.abs(V.vx)*dt;
 for(var i=V.cp+1;i<L.cps.length;i++)if(V.x>L.cps[i]&&V.on){V.cp=i;V.falls=0}
 if(V.y<-30){if(V.sh>0){V.y=-20;V.vy=520;V.dj=1}else die()}
 L.ents.forEach(function(e){if(e.off)return;if(e.dead){e.dead-=dt;if(e.dead<=0)e.off=true;return}
  if(e.k==='e'||e.k==='d'){if(Math.abs(e.x-V.x)>210)return;e.t+=dt;var ov=e.vx;if(e.k==='d'&&e.on){e.vx=0;if(e.t>1.1){e.t=0;e.dir=-(e.dir||1);e.vx=e.dir*26;e.vy=230}}else if(e.k==='e'&&e.on){var ax=Math.floor((e.x+7+(e.vx>0?9:-9))/T);if(!solid(cell(ax,Math.floor(e.y/T)-1)))e.vx=-e.vx}
   e.vy-=900*dt;ov=e.vx;if(move(e,dt)&&e.k==='e')e.vx=-ov;if(e.y<-40)e.off=true}
  if(danger(e,dt))return;
  if(e.k==='K'){if(V.x>=e.x){e.off=true;crown(e)}return}
  if(V.x+5>e.x&&V.x-5<e.x+e.w&&V.y<e.y+e.h&&V.y+V.h>e.y){
   if(e.k==='o'){e.off=true;token(e.x+4,e.y+4)}else if(e.k==='l'){e.off=true;letter(e.i,e.x+7,e.y+7)}
   else if(V.sh>0)squash(e);else if(V.vy<0&&V.y>e.y+5){squash(e);V.vy=K.j?330:230;V.dj=SV.king?1:0}else hurt()}});
 if(mode==='play'&&V.x>=L.fx-(cur<2?40:50)&&V.on)leave()}
function snd(f){if(!SIM)f()}
function fire(x,y,r){if(Math.abs(x-V.x)<V.w/2+r-1&&y>V.y-r+2&&y<V.y+V.h+r-2)hurt()}
function plats(dt){L.ents.forEach(function(e){if(e.k!=='P')return;var ox=e.x,oy=e.y;e.t+=dt;
 if(e.f){if(e.st===1&&e.t>.5){e.st=2;e.t=0;e.v=0}if(e.st===2){e.v-=520*dt;e.y+=e.v*dt;if(e.t>.35)e.gone=1;if(e.t>2.6){e.st=0;e.gone=0;e.y=e.y0}return}}
 else{var s=(1-Math.cos(e.t*(e.dx?1.15:1.5)))/2;e.x=e.x0+e.dx*s;e.y=e.y0+e.dy*s}
 if(V.ride===e){V.x+=e.x-ox;V.y+=e.y-oy}})}
function shot(x,y,vx,life){L.ents.push({k:'x',x:x-4,y:y-4,w:8,h:8,vx:vx,t:life})}
function danger(e,dt){var i,b;if(e.k==='P')return true;
 if(e.k==='R'){e.a+=e.sp*dt;if(Math.abs(e.x-V.x)<120)for(b=0;b<e.arms;b++)for(i=1;i<=e.n;i++)fire(e.x+8+Math.cos(e.a+b*Math.PI)*i*8,e.y+8+Math.sin(e.a+b*Math.PI)*i*8,4);return true}
 if(e.k==='J'){e.t=(e.t+dt)%2.4;e.up=e.t<.72;e.y=e.t<1.44?-18+400*e.t-278*e.t*e.t:-40;if(e.y>-20)fire(e.x+4,e.y+4,5);return true}
 if(e.k==='x'){e.x+=e.vx*dt;e.t-=dt;if(e.t<=0||solid(cell(Math.floor((e.x+4)/T),Math.floor((e.y+4)/T)))){e.off=true;return true}fire(e.x+4,e.y+4,4);return true}
 if(e.k==='T'){var dx=e.x-V.x;if(dx>30&&dx<230){e.t+=dt;if(e.t>1.7){e.t=0;shot(e.x-16,e.y+17,e.hi?-140:-105,2.6);e.hi=!e.hi;snd(function(){beep(120,.18,'sawtooth',.05,0,60)})}}return true}
 if(e.k==='C'){e.t+=dt;var d=e.x+14-V.x;if(e.st===0&&Math.abs(d)<34&&V.y<e.y){e.st=1;e.t=0}else if(e.st===1&&e.t>.28){e.st=2;e.v=0}else if(e.st===2){e.v-=1300*dt;e.y+=e.v*dt;var fl=ground(e.x+14);if(e.y<=fl){e.y=fl;e.st=3;e.t=0;if(!SIM){shake=.25;beep(70,.25,'sawtooth',.07);puff(e.x+14,fl+2,8,'#cbb994')}}}else if(e.st===3&&e.t>.8){e.y+=46*dt;if(e.y>=e.y0){e.y=e.y0;e.st=0}}
  /* solide partout ; il ne blesse que s'il tombe sur la tête */
  if(V.x+5>e.x&&V.x-5<e.x+e.w&&V.y<e.y+e.h&&V.y+V.h>e.y){
   if(V.vy<=0&&V.y>e.y+e.h-9){V.y=e.y+e.h-.01;V.vy=0;V.on=true}
   else if(e.st===2&&V.y<e.y&&V.x+1>e.x&&V.x-1<e.x+e.w)hurt();
   else if(e.st!==2&&V.vy>0&&V.y+V.h<e.y+9){V.y=e.y-V.h-.01;V.vy=-20}
   else{var lf=e.x-5.01,rg=e.x+e.w+5.01,to=V.x<e.x+14?lf:rg;if(solid(cell(Math.floor((to+(to===lf?-5:5))/T),Math.floor((V.y+4)/T))))to=to===lf?rg:lf;V.x=to;if((V.x===lf)===(V.vx>0))V.vx=0}}
  return true}
 if(e.k==='B')return boss(e,dt);return false}
function boss(e,dt){if(e.dead||e.off)return true;if(!e.go){if(V.x>e.x0+30){e.go=1;music('boss');if(!SIM)MUSIC.fury(3-e.hp);snd(function(){msg('LE BOSS !','Saute-lui sur la tête, trois fois.',2.4);jingle([196,185,175,165],.14)})}return true}
 if(e.inv>0)e.inv-=dt;var hard=3-e.hp;if(e.on){e.t-=dt;if(e.t<=0){e.on=false;e.vy=300+hard*25;var c=e.x+e.w/2;e.dir=V.x<c?-1:1;e.vx=e.dir*Math.min(75+hard*28,Math.max(30,Math.abs(V.x-c)*1.5))}}
 else{e.vy-=800*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.x<e.x0){e.x=e.x0;e.vx=0}if(e.x+e.w>e.x1){e.x=e.x1-e.w;e.vx=0}if(e.y<=2*T){e.y=2*T;e.on=true;e.t=.85-hard*.18;if(!SIM){shake=.3;beep(60,.3,'sawtooth',.08);puff(e.x+e.w/2,e.y+2,10,'#cbb994')}if(hard>0){shot(e.x-2,e.y+7,-(85+hard*12),1.6);shot(e.x+e.w+2,e.y+7,85+hard*12,1.6)}}}
 if(V.x+4>e.x&&V.x-4<e.x+e.w&&V.y<e.y+e.h&&V.y+V.h>e.y+2){if(V.vy<0&&V.y>e.y+e.h-14){V.vy=360;V.dj=1;V.vx=(V.x<e.x+e.w/2?-1:1)*140;if(e.inv<=0){e.hp--;e.inv=.9;snd(function(){MUSIC.fury(3-e.hp);beep(240,.3,'square',.06,0,80);puff(V.x,V.y,16,'#fff8ea')});var ow=e.w;e.w=e.h=[0,28,36,46][e.hp]||28;e.x+=(ow-e.w)/2;e.t=.5;
    if(e.hp<=0){e.off=true;L.ents.forEach(function(o){if(o.k==='x')o.off=true});var G=L.gate;for(var i=0;i<G[2];i++){L.M[G[0]][G[1]+i]=0;if(!SIM)puff(G[0]*T+8,(G[1]+i)*T+8,5,'#ff8a1f')}music('mer');snd(function(){SV.tk+=20;hud();flash=.7;for(var j=0;j<4;j++)puff(e.x+14,e.y+14,14,['#ffd447','#17b5a0','#d8307a','#fff8ea'][j]);jingle([392,523,659,784,1047,1319],.09);msg('GAGNE !','La porte est ouverte.',2.6)})}}}
  else if(e.inv<=0)hurt()}
 return true}
/* trasformazione: il mondo si ferma, la corona scende nella luce, Victor si alza, le due sagome si alternano sempre più in fretta, poi esplode l'oro */
var TF=null,BOOM=2.15,TEND=4.7;
function crown(e){SV.king=1;save();V.inv=2;if(SIM)return;TF={t:0,x0:e.x+8,y0:e.y+8,sp:[]};V.vx=0;V.on=true;V.face=1;msgT=0;MSG.innerHTML='';if(AC)MUSIC.on(AC,true);
 [262,330,392,494,523,659,784,988,1047,1319,1568,1976].forEach(function(f,i){beep(f,.22,'triangle',.09,.35+i*.14)});beep(80,1.8,'sawtooth',.03,.35,420)}
function tfTick(dt){var p=TF.t;TF.t+=dt;var t=TF.t,i;
 if(t<BOOM&&Math.random()<dt*46)TF.sp.push({a:Math.random()*6.28,r:70+Math.random()*50,k:Math.random()*4|0});
 TF.sp=TF.sp.filter(function(s){s.r-=dt*(60+t*45);s.a+=dt*(2+t*1.6);return s.r>5});
 if(p<BOOM&&t>=BOOM){flash=1.25;shake=.5;beep(55,.9,'sawtooth',.12,0,30);[[523,0],[523,.13],[523,.26],[784,.4],[1047,.56],[784,.74],[1047,.88],[1319,1.02]].forEach(function(n){beep(n[0],.24,'square',.055,n[1]);beep(n[0]*.75,.24,'square',.03,n[1])});
  for(i=0;i<46;i++){var a=i/46*6.28,v=70+Math.random()*130;parts.push({x:V.x,y:V.y+34,vx:Math.cos(a)*v,vy:Math.sin(a)*v+50,t:.9+Math.random()*.9,c:['#ffd447','#fff0b0','#ff8a1f','#e8351c'][i%4],s:i%3?2:3})}
  msg('VICTOR,<br>ROI DES JEUX !','Appuie encore une fois en l’air : double saut.',4.6)}
 if(t>=TEND){TF=null;V.y=ground(V.x);V.vy=0;V.inv=1.2;if(AC)MUSIC.on(AC,mute)}}
function ez(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function lift(){if(!TF)return 0;var t=TF.t;return 24*ez((t-.45)/1.1)*(1-ez((t-TEND+.5)/.4))+(t>.8&&t<TEND-.5?Math.sin(t*5)*1.5:0)}
function star(x,y,s,c){cx.fillStyle=c;cx.fillRect(x-s/2,y-s*1.5,s,s*3);cx.fillRect(x-s*1.5,y-s/2,s*3,s)}
var SIL={};function sil(n){if(SIL[n])return SIL[n];var f=SPR[n],c=document.createElement('canvas');c.width=f[2];c.height=f[3];var k=c.getContext('2d');k.drawImage(IM.victor,f[0],f[1],f[2],f[3],0,0,f[2],f[3]);k.globalCompositeOperation='source-in';k.fillStyle='#fff6d0';k.fillRect(0,0,f[2],f[3]);return SIL[n]=c}
function tfBack(){var q=S*DPR,t=TF.t,X=(V.x-cam)*q,Y=(H-(V.y-camY)-17-lift())*q,out=1-ez((t-TEND+.6)/.6),i,g;
 cx.fillStyle='rgba(14,5,34,'+.74*ez(t/.45)*out+')';cx.fillRect(-cv.width,-cv.height,cv.width*3,cv.height*3);
 var bw=(t<BOOM?15+Math.sin(t*9)*1.5:15+60*ez((t-BOOM)/.35))*q,ba=ez((t-.15)/.4)*(t<BOOM?.5:.5*(1-ez((t-BOOM)/.5)));if(ba>0){g=cx.createLinearGradient(X-bw,0,X+bw,0);g.addColorStop(0,'rgba(255,212,71,0)');g.addColorStop(.5,'rgba(255,246,200,'+ba+')');g.addColorStop(1,'rgba(255,212,71,0)');cx.fillStyle=g;cx.fillRect(X-bw,-cv.height,bw*2,cv.height+(H-(V.y-camY))*q)}
 if(t>=BOOM){var ra=.55*ez((t-BOOM)/.25)*out;cx.save();cx.translate(X,Y);cx.rotate(t*.5);for(i=0;i<14;i++){cx.rotate(Math.PI/7);cx.fillStyle=i%2?'rgba(255,212,71,'+ra+')':'rgba(255,138,31,'+ra*.8+')';cx.beginPath();cx.moveTo(0,0);cx.lineTo(-20*q,-170*q);cx.lineTo(20*q,-170*q);cx.fill()}cx.restore();
  g=cx.createRadialGradient(X,Y,4*q,X,Y,46*q);g.addColorStop(0,'rgba(255,250,220,'+.85*out+')');g.addColorStop(1,'rgba(255,212,71,0)');cx.fillStyle=g;cx.fillRect(X-46*q,Y-46*q,92*q,92*q);
  for(i=0;i<2;i++){var w=(t-BOOM-i*.18)/.8;if(w>0&&w<1){cx.strokeStyle='rgba(255,244,200,'+(1-w)+')';cx.lineWidth=(7-6*w)*q;cx.beginPath();cx.arc(X,Y,w*125*q,0,7);cx.stroke()}}}
 cx.fillStyle='rgba(0,0,0,'+.35*out+')';cx.beginPath();cx.ellipse(X,(H-(V.y-camY)+1)*q,(11-lift()*.18)*q,2.2*q,0,0,7);cx.fill()}
function tfFront(){var q=S*DPR,t=TF.t,X=(V.x-cam)*q,Y=(H-(V.y-camY)-17-lift())*q,C=['#ffd447','#fff6d0','#17b5a0','#ff5d9a'];
 TF.sp.forEach(function(s){star(X+Math.cos(s.a)*s.r*q,Y+Math.sin(s.a)*s.r*.62*q,(1.1+(s.k%2)*.6)*q,C[s.k])});
 if(t<BOOM){var f=SPR['o-crown'],a=ez(t/.6),b=ez((t-1)/1),px=(TF.x0-cam)*q,py=(H-(TF.y0-camY))*q,hy=Y-(cv.width>cv.height?43:62)*q,x=px+(X-px)*a,y=py+(hy-py)*a+(Y-21*q-hy)*b,w=(24-10*b)*q*Math.max(.18,Math.abs(Math.cos(t*(4+b*7)))),h=(22-9*b)*q;
  var gl=cx.createRadialGradient(x,y,q,x,y,24*q);gl.addColorStop(0,'rgba(255,236,150,.8)');gl.addColorStop(1,'rgba(255,212,71,0)');cx.fillStyle=gl;cx.fillRect(x-24*q,y-24*q,48*q,48*q);cx.drawImage(IM.objects,f[0],f[1],f[2],f[3],x-w/2,y-h/2,w,h)}
 else for(var i=0;i<9;i++){var u=(t*.6+i/9)%1,an=i*2.4;star(X+Math.cos(an)*(20+u*46)*q,Y+Math.sin(an)*(20+u*40)*q,(2.2*(1-u)+.4)*q,C[i%2])}}
function leave(){mode='exit';if(SIM)return;K.l=K.r=K.j=false;jingle([659,784,1047,784,1047,1319]);var last=cur===2,nx=cur+1;hud();V.inv=0;if(!last){V.vy=235;V.vx=(L.fx+15-V.x)/.8;V.face=1}
 if(!last)setTimeout(function(){flash=1.3;SV.lv=nx;save();start(nx)},1150)}

/* ---------- déroulé ---------- */
function play(){APP.className='play';P.innerHTML='<div id="ctl"><div><button id="Lb" aria-label="Gauche"><svg viewBox="0 0 10 10" fill="#fff4e2"><path d="M8 0v10L1 5z"/></svg></button><button id="Rb" aria-label="Droite"><svg viewBox="0 0 10 10" fill="#fff4e2"><path d="M2 0v10l7-5z"/></svg></button></div><button id="J">SAUT</button></div>';
 hold($('J'),function(on){if(on&&!K.j)K.jp=.13;K.j=on});
 /* on peut glisser le pouce d'une flèche à l'autre */
 var z=$('Lb').parentNode,id=null;function set(e){var m=$('Rb').getBoundingClientRect().left-5;K.r=e.clientX>=m;K.l=!K.r;$('Rb').classList.toggle('p',K.r);$('Lb').classList.toggle('p',K.l)}function off(e){if(e.pointerId!==id)return;id=null;K.l=K.r=false;$('Rb').classList.remove('p');$('Lb').classList.remove('p')}
 z.addEventListener('pointerdown',function(e){e.preventDefault();id=e.pointerId;try{z.setPointerCapture(id)}catch(x){}set(e)});z.addEventListener('pointermove',function(e){if(e.pointerId===id)set(e)});['pointerup','pointercancel','lostpointercapture'].forEach(function(n){z.addEventListener(n,off)});
 $('ctl').addEventListener('touchstart',function(e){e.preventDefault()},{passive:false});$('ctl').oncontextmenu=function(e){e.preventDefault()};size()}
function hold(b,f){b.addEventListener('pointerdown',function(e){e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('p');f(true)});['pointerup','pointercancel','lostpointercapture'].forEach(function(n){b.addEventListener(n,function(){b.classList.remove('p');f(false)})})}
var KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'j',Space:'j',KeyW:'j'};
addEventListener('keydown',function(e){var k=KM[e.code];if(!k||mode!=='play')return;e.preventDefault();audio();if(k==='j'&&!e.repeat)K.jp=.13;K[k]=true});
addEventListener('keyup',function(e){var k=KM[e.code];if(k)K[k]=false});addEventListener('blur',function(){K.l=K.r=K.j=false});
function start(i){if(TF){TF=null;if(AC)MUSIC.on(AC,mute)}cur=i;L=build(i);mode='play';auto=null;parts=[];V.x=L.cps[0];V.y=ground(V.x);V.vx=V.vy=0;V.hp=3;V.inv=V.sh=V.dead=V.falls=V.cp=0;V.show=true;V.face=1;V.on=true;V.climb=V.up=0;cam=0;camY=0;music(['plateau','echiquier','mer'][i]);if(!$('ctl'))play();hud();msg('MONDE '+(i+1)+'<br>'+LV[i].n,LV[i].m,3)}
function ui(h){APP.className='';P.innerHTML=h;size()}
var S0={box:0,lid:0,k:0};
function intro(){music('plateau');var po=$('poster');if(po)po.remove();mode='intro';L=null;cam=camY=0;parts=[];V.show=true;V.climb=0;V.x=0;V.y=2*T;V.vy=0;V.on=true;V.face=1;V.pose=0;S0={lid:0,k:0,in:false};MSG.innerHTML='';hud();var go=SV.lv>0;
 ui('<h1 class="t0">LA BOITE SANS NOM</h1><p id="say">Pas de titre, pas de règles. Juste une étiquette : « Pour Victor ».</p><button class="b" id="ok">'+(go?'REPRENDRE':'OUVRIR LA BOITE')+'</button>'+(go?'<button class="t" id="re">Recommencer du début</button>':''));
 function run(){$('ok').disabled=true;S0.k=1;jingle([392,523,659]);S0.lid=1;S0.t=0;var X=W/2-34;puff(X+58,64,14);
  auto=function(dt){S0.t+=dt;if(S0.t>.5&&!S0.in){S0.in=true;V.vy=250;V.vx=(X+51-W/2+34)/.84;beep(300,.2,'square',.035,0,700)}if(S0.in&&V.show){V.vy-=620*dt;V.y+=V.vy*dt;V.x+=V.vx*dt;V.on=false;if(V.vy<0&&V.y<2*T-9){V.show=false;flash=1.4;beep(200,.5,'triangle',.1)}}if(!V.show&&S0.t>1.6)start(Math.min(2,SV.lv))}}
 $('ok').onclick=run;if(go)$('re').onclick=function(){SV={lv:0,got:[0,0,0,0,0,0],tk:0,king:0};save();intro()}}
function fin(){mode='fin';SV.lv=2;SV.king=1;save();parts=[];MSG.innerHTML='';msgT=0;var t=0,n=0,miss=[];SV.got.forEach(function(g,i){if(!g)miss.push(i)});V.show=true;V.face=1;V.on=true;V.vx=0;V.climb=1;
 L=build(2);V.x=L.fx+40;V.y=2*T;cam=L.fx-W*.5+40;ui('<p id="say" style="min-height:150px;font:14px/1.6 P2;color:var(--yel)">'+(miss.length?'Il manquait encore…':'Six lettres…')+'</p>');
 auto=function(dt){t+=dt;cam=V.x-W*.5;if(Math.random()<dt*16)parts.push({x:cam+Math.random()*W,y:camY+H+4,vx:0,vy:-26,t:9,f:1,k:Math.random()*4|0});if(miss.length&&t>.9+n*.35){var i=miss.shift();n++;SV.got[i]=1;hud(i);beep(520+n*90,.15)}else if(!miss.length&&t>1.4+n*.35&&!$('gift'))gift()};hud()}
function gift(){music('plateau');save();jingle([523,659,784,1047,784,1047,1319]);flash=1;puff(V.x,V.y+40,30);mode='gift';
 ui('<div id="gift"><p class="k">CONSECRATION !</p><p>Victor, ton cadeau :</p><h1>FESTIVAL INTERNATIONAL DES JEUX</h1><p class="d">Cannes, 26, 27 et 28 février 2027</p><p class="s">Signé : '+FROM+'</p><a class="b" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent('J’ai battu le boss et ouvert la boîte sans nom : direction le Festival des Jeux de Cannes ! Merci '+FROM+' ! 👑🎲')+'">DIRE MERCI</a><button class="t" id="again">Rejouer</button></div>');
 var f=SPR['k-28'],k=.5,d=document.createElement('div');d.id='poster';d.innerHTML='<div><img src="img/cadeau.jpg" alt="Affiche du Festival International des Jeux, Cannes, 26 au 28 février 2027"><i style="width:'+f[2]*k+'px;height:'+f[3]*k+'px;background:url(img/victor.webp) -'+f[0]*k+'px -'+f[1]*k+'px / '+1400*k+'px auto no-repeat"></i></div>';$('stage').appendChild(d);
 $('again').onclick=function(){SV={lv:0,got:[0,0,0,0,0,0],tk:0,king:0};save();auto=null;intro()}}

/* ---------- dessin ---------- */
var cv=$('cv'),cx=cv.getContext('2d'),lo=document.createElement('canvas'),lx=lo.getContext('2d'),W=0,H=0,S=2,DPR=1,IM={},BG=[];
function size(){var r=$('stage').getBoundingClientRect();DPR=Math.min(3,window.devicePixelRatio||1);S=Math.max(1,Math.min(r.width/(10*T),r.height/(9.5*T)));if(r.width>r.height)S=Math.max(1,r.height/(10.5*T));W=Math.ceil(r.width/S);H=Math.ceil(r.height/S);cv.width=Math.round(r.width*DPR);cv.height=Math.round(r.height*DPR);lo.width=W;lo.height=H}
function R(c,x,y,w,h){lx.fillStyle=c;lx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function mk(i){var c=document.createElement('canvas');c.width=320;c.height=280;var g=c.getContext('2d'),x,y,k;function q(col,a,b,w,h){g.fillStyle=col;for(var o=-320;o<=320;o+=320)g.fillRect(Math.round(a)+o,Math.round(b),Math.round(w),Math.round(h))}
 var SK=[['#170a33','#241048','#33185e','#432575','#3d3a86','#2d5a92'],['#141a45','#2a2560','#54306f','#8a4168','#c4603f','#e89048'],['#3b2a6b','#6b3b83','#b04d80','#e8705f','#f99a55','#ffc873']][i],b=47;
 SK.forEach(function(s,j){q(s,0,j*b,320,b+1);for(x=0;x<320;x+=2)if(j)q(s,x+j%2,j*b-1,1,1),q(s,(x*2+j)%320,j*b-3,1,1)});
 if(i===0){for(k=0;k<30;k++)q('#8c78c9',(k*71)%320,(k*47)%130,1,1);['#17b5a0','#ff8a1f','#d8307a'].forEach(function(s,j){for(x=0;x<320;x+=2)q(s,x,95+j*14+Math.sin(x/320*Math.PI*2*(j+1)+j*2)*26,2,3)});
  [[10,70,44,'#5b3f9e'],[70,95,40,'#8a2f66'],[128,60,50,'#2b6f86'],[190,105,38,'#a3541f'],[246,75,46,'#5b3f9e']].forEach(function(a){for(k=0;k*18<a[1];k++){var d=(k*13)%9;q('#1a0c38',a[0]+d-1,279-(k+1)*18,a[2]+2,18);q(a[3],a[0]+d,280-(k+1)*18,a[2],16);q('rgba(255,255,255,.16)',a[0]+d,280-(k+1)*18,a[2],3)}});
  [[56,40],[178,46],[234,36],[300,44]].forEach(function(a){q('#1a0c38',a[0]-1,279-a[1],20,a[1]+1);q('#b9abd6',a[0],280-a[1],18,a[1]);q('#6d5a99',a[0]+2,280-a[1]/2,14,1);[[3,5],[11,12]].forEach(function(d){q('#33185e',a[0]+d[0],280-a[1]+d[1],3,3)})})}
 if(i===1){q('#ffd9a0',220,120,26,26);for(x=0;x<320;x+=8)for(y=0;y<9;y++){var hh=52+Math.sin(x/320*Math.PI*4)*18;q((x/8+y)%2?'#3a2558':'#59366e',x,280-hh+y*8,8,8)}
  [[20,120,30],[62,84,22],[150,140,34],[196,90,24],[262,110,28]].forEach(function(a){var c1='#261a4d',X=a[0],Y=280-a[1],w=a[2];q(c1,X,Y+12,w,a[1]);q(c1,X-4,Y+6,w+8,8);for(k=0;k<4;k++)q(c1,X-4+k*(w+2)/3,Y,5,7);for(y=0;y<3;y++)q('#ffc65c',X+w/2-2,Y+26+y*22,4,7)})}
 if(i===2){q('#fff0c0',60,150,30,30);q('#2f6f9f',0,196,320,84);for(k=0;k<26;k++)q(k%3?'#4d92b8':'#ffc873',(k*37)%320,200+(k*19)%44,12,1);
  q('#5c3a6e',196,168,124,30);q('#5c3a6e',214,152,70,20);q('#4b2d60',240,126,12,30);q('#4b2d60',238,122,16,5);
  [[20,212],[120,206]].forEach(function(a){q('#fff4e2',a[0],a[1]-16,1,16);for(k=0;k<9;k++)q('#fff4e2',a[0]+1,a[1]-14+k,k+1,1);q('#7a3040',a[0]-6,a[1],16,3)});
  [[130,58,64],[204,46,48]].forEach(function(a){q('#d9b9a8',a[0],280-a[2],a[1],a[2]);q('#8a5f86',a[0]-2,276-a[2],a[1]+4,5);for(x=5;x<a[1]-5;x+=9)for(y=8;y<a[2];y+=13)q('#7a4f7c',a[0]+x,280-a[2]+y,4,7)});
  [30,100,280].forEach(function(X,j){for(y=0;y<78;y++)q('#4a2540',X+Math.sin(y/30)*4,280-y,3,1);[-1,1].forEach(function(s){for(k=0;k<18;k++){q('#24584f',X+4+s*k,200+k*k/14,3,3);q('#2f7a62',X+4+s*k*.8,199-k*.5+k*k/16,3,2)}})})}
 return c}
for(var bi=0;bi<3;bi++)BG.push(mk(bi));
function bg(i){var im=IM['bg-'+(i+1)];if(im&&im.naturalWidth){var h=Math.max(H-20,150),w=im.naturalWidth*h/im.naturalHeight,q=S*DPR,x=-((cam*.3)%w);cx.fillStyle=['#3d256d','#3f3d80','#454382'][i];cx.fillRect(0,0,cv.width,cv.height);cx.imageSmoothingEnabled=true;for(;x<W;x+=w)cx.drawImage(im,Math.floor(x*q),camY*.05*q,Math.ceil(w*q)+1,h*q);return}
 var b=BG[i],o=-Math.round((cam*.35)%320),Y=H-280+22+Math.round(camY*.1);if(Y>0){lx.fillStyle=['#170a33','#141a45','#3b2a6b'][i];lx.fillRect(0,0,W,Y+1)}for(;o<W;o+=320)lx.drawImage(b,o,Y)}
function bm(rows,pal,x,y){rows.forEach(function(r,j){for(var i=0;i<r.length;i++){var c=pal[r[i]];if(c){lx.fillStyle=c;lx.fillRect(Math.round(x)+i,Math.round(y)+j,1,1)}}})}
var PAWN=['.....kkkk.....','....krrrrk....','....krRrrk....','....krrrrk....','.....krrk.....','...kkrrrrkk...','....krrrrk....','...krwkkwrk...','...krwkkwrk...','..krrrrrrrrk..','..krrkkkkrrk..','.krrrrrrrrrrk.','.kkkkkkkkkkkk.'],PP={k:'#120825',r:'#d8307a',R:'#ff8ab4',w:'#fff8ea'};
var CROWN=['.k....k....k.','kyk..kyk..kyk','kyyk.kyk.kyyk','kyyykyyykyyyk','kyyyyyyyyyyyk','kyryyybyyyryk','kyyyyyyyyyyyk','kkkkkkkkkkkkk'],CP={k:'#120825',y:'#ffd447',r:'#e0304a',b:'#17b5a0'};
var PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function pips(n,x,y,q,c){PIP[n].forEach(function(k){R(c,x+(k%3)*q,y+Math.floor(k/3)*q,2,2)})}
var hi=[];function edge(x,y,w,h){hi.push(['#',x,y,w,h])}
/* legno di Ale: un suo riquadro copre 2 x 2 case ; d = profondità sotto il bordo */
function wood(x,y,tx,d){var n=d<2?'o-top':'o-fill';if(!SPR[n]||!IM.objects.naturalWidth)return false;hi.push([null,x,y,16,16,n,0,0,((tx%2)+2)%2,d%2]);return true}
function pic(n,x,y,w,h,fl,cut){if(!SPR[n]||!IM[SPR[n][4]||'objects'].naturalWidth)return false;hi.push([null,x,y,w,h,n,fl,cut||0]);return true} /* cut: solo la parte bassa, da quella frazione in giù */
function glyph(c,x,y,s,col){hi.push([c,x,y,s,col])}
function tile(c,x,y,tx,ty){var a=(tx+ty+2)%2;if(c==='#'){var top=ty>=0&&!cell(tx,ty+1)||cell(tx,ty+1)==='=';var d=0;while(cell(tx,Math.max(0,ty+d+1))==='#'&&d<20)d++;if(wood(x,y,tx,d)){if(cell(tx-1,Math.max(0,ty))!=='#')edge(x,y,1,16);if(cell(tx+1,Math.max(0,ty))!=='#')edge(x+15,y,1,16);return}var C=[['#4a2f80','#3d256d'],['#3b3558','#2c2745'],['#c99a63','#b98650']][cur];R(C[a],x,y,16,16);R('rgba(0,0,0,.18)',x,y+15,16,1);R('rgba(0,0,0,.18)',x+15,y,1,16);if(top){var U=[['#ff8a1f','#f1dcb4','#17b5a0','#f1dcb4','#d8307a','#f1dcb4'],['#f1dcb4','#120825'],['#fff4e2','#e9c89a']][cur];R('#120825',x,y,16,7);R(U[tx%U.length],x+(cur?0:1),y+1,cur?16:14,5)}}
 else if(c==='='){for(var s=tx;cell(s-1,ty)==='=';)s--;if(SPR['o-domino']&&IM.objects.naturalWidth){if((tx-s)%2===0)pic('o-domino',x,y,32,10.4,(tx-s)%4===2);return}R('#120825',x,y,16,9);R('#fff8ea',x+(tx%2?0:1),y+1,15,6);R('#cbb994',x,y+6,16,2);pips(2+tx%4,x+4,y+1,3,'#3a2160')}
 else if(c==='^'){if(cell(tx-1,ty)!=='^'){for(var ns=1;cell(tx+ns,ty)==='^';)ns++;pic('o-spikes',x,y+16-(ns>1?9.5:8),ns*16,ns>1?10:8.5)}if(SPR['o-spikes'])return;for(var sp=0;sp<2;sp++){var u=x+sp*8;R('#120825',u+3,y+4,2,12);R('#120825',u+2,y+7,4,9);R('#120825',u+1,y+11,6,5);R('#d9dff0',u+3,y+6,2,10);R('#aab3d0',u+2,y+12,4,4)}}
 else if(c==='t'){if(cell(tx,ty+1)==='t'||pic('o-rook',x-17,y-2.5,34.5,35))return;R('#120825',x-2,y-1,20,33);R('#4a4668',x,y+8,16,23);R('#6a6590',x+1,y+8,4,23);for(var m=0;m<3;m++)R('#6a6590',x-1+m*6.5,y,5,7);R('#4a4668',x-1,y+6,18,4);R('#120825',x-2,y+17,8,7);R('#ff8a1f',x-1,y+19,4,3);R('#35314f',x-1,y+27,18,4)}
 else if(c==='u'){if(pic('o-used',x-.5,y-.5,17,17))return;R('#120825',x,y,16,16);R('#8a6a55',x+1,y+1,14,14);pips(4,x+3,y+3,4,'#5f4436')}
 else{if(pic('o-block',x-.5,y-.5,17,17))return;var gl=Math.sin(time*5)>.6;R('#120825',x,y,16,16);R('#c9500c',x+1,y+1,14,14);R(gl?'#ffb45c':'#ff8a1f',x+1,y+1,13,13);pips(5,x+3,y+3,4,'#fff8ea')}}
var FI=['..kkkk..','.krrrrk.','krroorrk','kroyyork','kroyyork','krroorrk','.krrrrk.','..kkkk..'],FP={k:'#5a1010',r:'#e8351c',o:'#ff8a1f',y:'#fff0a0'};
function flame(cx0,cy0,big){var x=cx0-cam,y=H-(cy0-camY),s=big?14:9.5;if(pic('o-fire',x-s/2-1,y-s/2-1,s+2,s+2))return;var fl=Math.floor(time*12+cx0)%2;R('rgba(255,120,20,.28)',x-6-fl,y-6-fl,12+fl*2,12+fl*2);bm(FI,FP,x-4,y-4)}
function ent2(e){var x=e.x-cam,y=H-(e.y-camY)-e.h,i,b;
 if(e.k==='R'){for(b=0;b<e.arms;b++)for(i=1;i<=e.n;i++)flame(e.x+8+Math.cos(e.a+b*Math.PI)*i*8,e.y+8+Math.sin(e.a+b*Math.PI)*i*8);return}
 if(e.k==='J'){if(e.y>-20){flame(e.x+4,e.y+4,1);R('#ff8a1f',x+2+Math.sin(time*20)*2,y+(e.up?12:-6),2,3);R('#ffd447',x+5,y+(e.up?16:-10),1,3)}return}
 if(e.k==='x'){flame(e.x+4,e.y+4,1);return}
 if(e.k==='P'){if(e.gone)return;var j=e.st===1?Math.sin(time*60):0;if(e.f)R('#e8351c',x+2+j,y+10,28,2);else{R('#120825',x+1,y+9,30,4);R('#17b5a0',x+2,y+10,28,2)}if(!pic('o-domino',x+j,y,32,10.4)){R('#120825',x+j,y,32,10);R('#fff8ea',x+1+j,y+1,30,7)}return}
 if(e.k==='C'){var k=e.st===1?Math.sin(time*70)*1.5:0;if(!pic('o-crusher',x-2+k,y-2,32,32)&&!pic('o-used',x-1+k,y-1,30,30))R('#8a6a55',x,y,28,28);return}
 if(e.k==='B'){var bn=SPR['o-boss']?(e.inv>0?'o-boss2':'o-boss'):'o-die',sq=e.on?Math.max(0,.12-Math.abs(e.t-.7)*.3):0,w=e.w*1.08*(1+sq),h=e.w*1.08*SPR[bn][3]/SPR[bn][2]*(1-sq);pic(bn,x+e.w/2-w/2,y+e.h-h,w,h,e.dir<0)}}
function ent(e){if(e.off)return;if('RJxPCTB'.indexOf(e.k)>=0){if(Math.abs(e.x-cam-W/2)<W/2+90)ent2(e);return}var x=e.x-cam,y=H-(e.y-camY)-e.h;if(x<-40||x>W+40)return;var f=Math.floor(time*6)%2;
 if(e.k==='o'){var b=Math.sin(time*4+e.x)*1.5;var tw=12*Math.max(.25,Math.abs(Math.cos(time*3+e.x*.02)));if(pic('o-token',x+4-tw/2,y-2+b,tw,12))return;var w=[8,6,2,6][Math.floor(time*7+e.x/16)%4];R('#120825',x+4-w/2-1,y+b,w+2,9);R('#ffd447',x+4-w/2,y+1+b,w,7);if(w>4)R('#fff0b0',x+4-w/2+1,y+2+b,1,4)}
 else if(e.k==='l'){var z=Math.sin(time*3)*2;R('#120825',x-1,y-1+z,16,16);R('#ffd447',x,y+z,14,14);R('#fff0b0',x,y+z,14,2);glyph(WORD[e.i],x+7,y+7.5+z,9,'#2a1500')}
 else if(e.k==='K'){var v=Math.sin(time*3)*2-6;if(!pic('o-crown',x-3,y-5+v,22,20))bm(CROWN,CP,x+1,y+3+v)}
 else if(e.k==='e'){if(e.dead){if(!pic('o-pawn3',x-2,y+3,18,13)){R('#120825',x,y+10,14,5);R('#d8307a',x+1,y+11,12,3)}return}if(pic('o-pawn'+(f+1),x-1,y-6-f,15.5,22,e.vx<0))return;bm(PAWN,PP,x,y+f*.6);R('#120825',x+2+f,y+13,4,2);R('#120825',x+9-f,y+13,4,2)}
 else if(e.k==='d'){if(e.dead){if(pic('o-die',x-3,y+7,20,8))return;R('#120825',x,y+10,14,5);R('#fff8ea',x+1,y+11,12,3);return}if(pic('o-die',x-2,y-4,18,19.5,(e.dir||-1)<0))return;R('#120825',x,y,14,13);R('#fff8ea',x+1,y+1,12,11);R('#d8c7a5',x+1,y+10,12,2);R('#3a2160',x+3,y+4,2,3);R('#3a2160',x+9,y+4,2,3);R('#3a2160',x+4,y+8,6,1);var o=e.on?0:1;R('#120825',x+2-o,y+13,3,2);R('#120825',x+9+o,y+13,3,2)}}
var BW=42,BO=SPR['o-boxo'][3]/SPR['o-boxo'][2]*42,BC=SPR['o-boxc'][3]/SPR['o-boxc'][2]*40; /* misure della scatola, in unità */
function box(x,g,lid,open){if(pic(open?'o-boxo':'o-boxc',x-(open?6:4),g-(open?BO:BC),open?BW:40,(open?BO:BC)+.6))return;if(open){R('#120825',x-1,g-35,48,35);R('#5a1f08',x+2,g-34,42,8);R('#ffe9a0',x+5,g-32,36,5)}}
function boxF(x,g,lid){if(!lid&&SPR['o-boxc'])return;if(lid&&pic('o-boxo',x-6,g-BO,BW,BO+.6,0,.605))return;R('#120825',x,g-23,32,23);R('#c9500c',x+1,g-22,30,21);R('#ff8a1f',x+2,g-20,28,18);R('#fff8ea',x+9,g-14,14,10);bm(['.##.','#..#','..#.','.#..','....','.#..'],{'#':'#c9500c'},x+14,g-12);R('#120825',x-2,g-29,36,8);R('#ff8a1f',x-1,g-28,34,6);R('#ffb45c',x-1,g-28,34,2)}
var PW=170,PH=SPR['o-palais'][3]/SPR['o-palais'][2]*170;
function palais(x,g){if(pic('o-palais',x+40-PW/2,g-PH,PW,PH+.6))return;var i;R('#120825',x-9,g-91,98,91);R('#fff4e2',x-8,g-90,96,90);R('#d9b9a8',x-8,g-90,96,4);R('#120825',x-13,g-97,106,8);R('#ffd447',x-12,g-96,104,5);
 for(i=0;i<4;i++){R('#d9c2a8',x-4+i*24,g-84,10,70);R('#fff',x-3+i*24,g-84,5,70)}R('#2f6f9f',x+12,g-80,14,22);R('#2f6f9f',x+58,g-80,14,22);R('#120825',x+27,g-58,26,46);R('#ffe9a0',x+28,g-57,24,45);R('#ffc65c',x+32,g-50,16,38);
 for(i=0;i<4;i++){R('#cdb9a5',x-16-i*3,g-12+i*3,112+i*6,3);R('#d3202f',x+24-i*2,g-12+i*3,32+i*4,2);R('#a01020',x+24-i*2,g-10+i*3,32+i*4,1)}}
function victor(){if(!V.show)return;var s=SV.king&&mode!=='intro'?'k':'v',n,run=Math.floor(V.t/9)%6,off=0,white=0;
 if(mode==='fin'||mode==='gift')n=$('gift')?(time%5<3.4?28:5):25;else if(mode==='exit'&&V.climb>0){n=4;off=Math.abs(Math.sin(V.climb*22))*9}else if(V.dead)n=25;else if(TF){var tt=TF.t;if(tt<.45){s='v';n=25}else if(tt<1.15){s='v';n=22}else if(tt<BOOM){var ph=Math.pow((tt-1.15)/(BOOM-1.15),1.6)*9;s=Math.floor(ph)%2?'k':'v';n=22;white=1}else n=tt<TEND-.55?28:22}else if(frz>0)n=28;else if(!V.on)n=V.vy>0?21:22;else if(mode==='intro')n=time%6>5.2?6:S0.k?25:1;else if(Math.abs(V.vx)>12){n=(Math.abs(V.vx)<70?7:13)+run;if(n===13)off=16;if(n===16)off=s==='v'?13:19}else n=V.idle>4&&time%7<3?6:1;
 V.idle=Math.abs(V.vx)<5&&V.on?(V.idle||0)+.016:0;if(V.inv>0&&!TF&&frz<=0&&Math.floor(time*14)%2)return;
 var im=IM.victor,f=SPR[s+'-'+n];if(!im.naturalWidth||!f)return;var cl=V.climb||0,k=31/213*(1-.28*cl),w=f[2]*k,h=f[3]*k,q=S*DPR,X=mode==='intro'?W/2-34+V.x:V.x-cam,x=(X-w/2)*q,y=(H-(V.y-camY)-h-off*k+1-cl*PH*.225-lift())*q;
 if(white){cx.imageSmoothingEnabled=true;cx.drawImage(sil(s+'-'+n),x,y,w*q,h*q);return}

 if(V.sh>0){cx.strokeStyle='rgba(120,240,220,'+(.5+.4*Math.sin(time*9))+')';cx.lineWidth=2*q;cx.beginPath();cx.arc(X*q,y+h*q/2,21*q,0,7);cx.stroke()}
 cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.save();if((mode==='intro'&&S0.in)||(mode==='exit'&&cur<2)){cx.beginPath();cx.rect(0,0,cv.width,(H+camY-2*T)*q);cx.clip()}if(V.face<0){cx.translate(x+w*q,y);cx.scale(-1,1);cx.drawImage(im,f[0],f[1],f[2],f[3],0,0,w*q,h*q)}else cx.drawImage(im,f[0],f[1],f[2],f[3],x,y,w*q,h*q);cx.restore()}
function blit(){cx.imageSmoothingEnabled=false;cx.drawImage(lo,0,0,W*S*DPR,H*S*DPR);lx.clearRect(0,0,W,H);var q=S*DPR;hi.forEach(function(a){if(a[0]==='#'){cx.fillStyle='#1a0c20';cx.fillRect(Math.round(a[1]*q),Math.round(a[2]*q),Math.ceil(a[3]*q),Math.ceil(a[4]*q))}else if(a[0]===null&&a.length>8){var F=SPR[a[5]],X0=Math.round(a[1]*q),Y0=Math.round(a[2]*q);cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.drawImage(IM.objects,F[0]+a[8]*F[2]/2,F[1]+a[9]*F[3]/2,F[2]/2,F[3]/2,X0,Y0,Math.round((a[1]+16)*q)-X0,Math.round((a[2]+16)*q)-Y0)}else if(typeof a[0]==='string'){cx.fillStyle=a[4];cx.font=a[3]*q+'px P2';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(a[0],a[1]*q,a[2]*q)}else{var f=SPR[a[5]],k=a[7],x0=Math.round(a[1]*q),x1=Math.round((a[1]+a[3])*q),y0=Math.round((a[2]+a[4]*k)*q),y1=Math.round((a[2]+a[4])*q);cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';if(a[6]){cx.save();cx.translate(x0+x1,0);cx.scale(-1,1)}cx.drawImage(IM[f[4]||'objects'],f[0],f[1]+f[3]*k,f[2],f[3]*(1-k),x0,y0,x1-x0,y1-y0);if(a[6])cx.restore()}});hi=[]}
function mini(k,x,y){if(k===0){R('#fff8ea',x,y,6,6);R('#3a2160',x+1,y+1,1,1);R('#3a2160',x+4,y+4,1,1)}else if(k===1){R('#ffd447',x+1,y,3,3);R('#ffd447',x,y+3,5,4)}else if(k===2){R('#fff8ea',x,y,5,7);R('#d8307a',x+1,y+2,3,3)}else R('#17b5a0',x,y,5,5)}
function draw(dt){var i=cur,g,x,y;if(mode==='intro')i=0;var Z=0;if(TF&&L){Z=1+.65*ez((TF.t-.2)/1)*(1-ez((TF.t-TEND+.7)/.7));var zq=S*DPR,zx=(V.x-cam)*zq,zy=(H-(V.y-camY)-20)*zq,ze=(Z-1)/.65,tx0=zx+(cv.width/2-zx)*ze,ty0=Math.max(zy+(cv.height*(cv.width>cv.height?.7:.56)-zy)*ze,cv.height-(cv.height-zy)*Z);cx.save();cx.translate(tx0,ty0);cx.scale(Z,Z);cx.translate(-zx,-zy)}
 bg(i);
 if(mode==='intro'){cur=0;g=H-32;var X=Math.round(W/2-34);for(x=-1;x<W/16+1;x++)for(y=0;y<2;y++){var Y=H-32+y*16;if(wood(x*16,Y,x,y))continue;R((x+y)%2?'#4a2f80':'#3d256d',x*16,Y,16,16);if(!y){R('#120825',x*16,Y,16,7);R(['#ff8a1f','#f1dcb4','#17b5a0','#f1dcb4','#d8307a','#f1dcb4'][(x+6)%6],x*16+1,Y+1,14,5)}}
  if(S0.lid<1&&S0.k)S0.lid=1;box(X+36,g,0,S0.lid);blit();if(S0.in)victor();boxF(X+36,g,S0.lid);dparts();blit();if(!S0.in)victor()}
 else if(L){if(mode!=='fin'&&mode!=='gift'){var tx=V.x-W*.4+V.face*8;cam+=(tx-cam)*Math.min(1,dt*6)}cam=Math.max(0,Math.min(L.w-W,cam));var ty=Math.max(W>H&&mode==='play'?-22:0,V.y-H*.52);camY+=(ty-camY)*Math.min(1,dt*5);if(!isFinite(camY))camY=0;var c0=cam,c1=camY;cam=Math.round(cam*S*DPR)/(S*DPR);cam=Math.round(cam);camY=Math.round(camY);if(shake>0)cam+=Math.round(Math.sin(time*70)*2);
  g=H+camY-32;x=L.fx-cam;if(x<W+60){if(cur===2)palais(x,g);else box(x,g,1,true)}
  for(x=Math.floor(cam/16);x<=(cam+W)/16;x++)for(y=-2;y<ROWS;y++){var c=cell(x,Math.max(0,y));if(x<0||!c)continue;var b=L.bump&&L.bump.x===x&&L.bump.y===y?Math.sin(L.bump.t/.18*3.14)*5:0;tile(c,x*16-cam,H+camY-(y+1)*16-b,x,y)}
  L.ents.forEach(ent);if(mode!=='exit'&&!TF)dparts();blit();if(TF){tfBack();dparts();blit();victor();tfFront()}else victor();if(cur<2&&L.fx-cam<W+60){boxF(L.fx-cam,g,1)}if(mode==='exit')dparts();blit();cam=c0;camY=c1}
 if(Z)cx.restore();
 if(flash>0){cx.fillStyle='rgba(255,236,170,'+Math.min(1,flash)+')';cx.fillRect(0,0,cv.width,cv.height)}}
function dparts(){parts.forEach(function(p){var x=p.x-cam,y=H-(p.y-camY);if(p.l){R('#120825',x-8,y-8,16,16);R('#ffd447',x-7,y-7,14,14);glyph(p.l,x,y+.5,9,'#2a1500')}else if(p.f)mini(p.k,x,y);else R(p.c,x,y,p.s,p.s)})}

/* ---------- aperçu ---------- */
function skip(){audio();if(mode==='intro'){$('ok').click()}else if(mode==='play'){if(cur===1)SV.king=1;if(cur<2){SV.lv=cur+1;save();flash=1;start(cur+1)}else fin()}else if(mode==='gift'&&$('again'))$('again').click()}
if(PREV){$('skip').hidden=false;$('skip').onclick=skip}
var names=ART.concat('victor','objects','traps','palais');
new Image().src='img/cadeau.jpg';
names.forEach(function(n){var i=new Image();i.src='img/'+n+'.webp';IM[n]=i});
addEventListener('resize',size);size();if(document.fonts&&document.fonts.load)document.fonts.load('16px P2').then(size);
var last=0,acc=0;function loop(t){var dt=Math.min(.05,(t-last)/1000||0);last=t;if(!window.__pause){acc+=dt;while(acc>=1/120){tick(1/120);acc-=1/120}}draw(dt);requestAnimationFrame(loop)}
intro();requestAnimationFrame(loop);
if(/[?&]test=1/.test(location.search))window.__g={V:V,K:K,SV:SV,tick:tick,draw:draw,start:start,skip:skip,get L(){return L},get mode(){return mode},get cur(){return cur},get AC(){return AC},get TF(){return TF},get SV2(){return SV},cell:cell,snap:function(){return JSON.stringify([V,L.ents,L.M,SV,mode,L.ents.indexOf(V.ride),L.ents.indexOf(L.boss)])},back:function(s){s=JSON.parse(s);Object.assign(V,s[0]);L.ents=s[1];L.M=s[2];SV=s[3];mode=s[4];V.ride=s[5]<0?null:L.ents[s[5]];L.boss=s[6]<0?null:L.ents[s[6]]},sim:function(v){SIM=v}};
})();
