/* Musique 8 bits originale, jouée par le navigateur (aucun fichier audio).
   lead : une case = une croche ; note, '.' silence, '-' tenue. ch : un accord par mesure ; basse, accords et batterie en sont tirés. */
window.MUSIC=(function(){
var SONGS={
 plateau:{st:.152,sw:.16,ch:'C A7 Dm G7 C F G7 C F C F G7 Fm C G7 C',lead:
  'G4 . C5 E5 . D5 C5 . | A4 . C#5 E5 . G5 E5 . | F5 . D5 A4 . D5 F5 . | E5 D5 . B4 G4 . . . |'+
  'G4 . C5 E5 . D5 C5 . | A5 . F5 C5 . F5 A5 . | G5 F5 D5 B4 . D5 F5 . | E5 . C5 . C5 . . . |'+
  'A5 - F5 A5 . C6 A5 . | G5 - E5 G5 . C5 . . | A5 . A5 F5 . A5 C6 . | B5 A5 G5 . D5 . . . |'+
  'G#5 - F5 G#5 . C6 G#5 . | G5 - E5 C5 . E5 G5 . | F5 E5 D5 . B4 . D5 . | C5 . G4 . C5 . . .'},
 echiquier:{st:.158,sw:.1,ch:'Am Am Dm E7 Am F E7 Am Dm Am E7 Am Dm Am E7 Am',lead:
  'A4 . E5 . D#5 E5 . C5 | A4 . C5 B4 . A4 . . | D5 . F5 . E5 D5 . A4 | G#4 B4 D5 . E5 . . . |'+
  'A4 . E5 . D#5 E5 . A5 | A5 . F5 C5 . F5 . . | E5 D5 B4 G#4 . B4 D5 . | C5 . A4 . A4 . . . |'+
  'F5 - D5 F5 . A5 F5 . | E5 - C5 E5 . A5 . . | D5 . B4 D5 . G#5 E5 . | C5 B4 A4 . E4 . . . |'+
  'F5 - D5 A5 . G5 F5 . | E5 - A4 C5 . E5 . . | B4 C5 D5 . E5 . G#5 . | A5 . E5 . A4 . . .'},
 mer:{st:.148,sw:.12,ch:'F Gm C7 F Bb F C7 F Bb C7 Am Dm Gm C7 F F',lead:
  'C5 . A4 C5 . F5 . A5 | G5 - . D5 . A#4 D5 . | E5 . G5 . A#5 G5 . E5 | A5 - F5 . C5 . . . |'+
  'D5 . F5 A#5 . A5 . F5 | C5 . F5 . A5 . G5 F5 | G5 E5 . C5 . D5 E5 . | F5 . C5 . F5 . . . |'+
  'A#5 - A5 F5 . D5 F5 . | G5 - E5 C5 . E5 G5 . | A5 . E5 . C5 E5 A5 . | F5 - D5 . A4 . D5 . |'+
  'G5 . A#5 . A5 G5 . D5 | E5 . G5 . C6 . A#5 G5 | A5 . F5 . C5 . A4 C5 | F5 . . F5 F5 . . .'},
 /* le boss : ré phrygien, tritons, basse chromatique saturée, orgue diminué, glas ; accélère à chaque coup reçu */
 boss:{st:.122,sw:0,evil:1,ch:'D D D D D# D# D A D D C G# D D A# A',lead:
  'D5 - - - D#5 - D5 - | G#4 - - - A4 - - . | D5 - - - F5 - D#5 - | D5 C#5 . A#4 A4 - - . |'+
  'D#5 - - - G5 - F#5 - | D#5 - A#4 - A4 - - . | D5 D5 . G#5 - G5 F5 D5 | C#5 - E5 - G5 - A#5 - |'+
  'A5 - - . G#5 - A5 . | F5 - D5 - C#5 - D5 . | G5 - F#5 G5 . D#5 . C5 | F#5 - - - D#5 - C5 - |'+
  'D6 C#6 D6 . A5 G#5 A5 . | F5 E5 F5 . D5 C#5 D5 . | A#4 B4 C5 C#5 D5 D#5 E5 F5 | F#5 G5 G#5 A5 A#5 - C#6 .'}};
var N={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11,Bb:10};
function hz(m){return 440*Math.pow(2,(m-69)/12)}
function midi(s){var m=/^([A-G]#?)(\d)$/.exec(s);return N[m[1]]+12*(+m[2]+1)}
function chord(c){var m=/^(Bb|[A-G]#?)(m?)(7?)$/.exec(c);return{r:N[m[1]],t:m[2]?3:4,s:m[3]?10:12}}
Object.keys(SONGS).forEach(function(k){var s=SONGS[k];s.l=s.lead.replace(/\|/g,' ').trim().split(/\s+/);s.c=s.ch.split(' ').map(chord);if(s.l.length!==s.c.length*8)throw k+' '+s.l.length});
function tone(ac,out,f,t,d,ty,v){var o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.setValueAtTime(v*.75,t+d*.6);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}
var NB=null,NA=null;function hit(ac,out,t,d,v,f){if(NA!==ac){NA=ac;NB=ac.createBuffer(1,ac.sampleRate*.2,ac.sampleRate);var a=NB.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 var b=ac.createBufferSource(),g=ac.createGain(),q=ac.createBiquadFilter();b.buffer=NB;q.type='highpass';q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);b.connect(q);q.connect(g);g.connect(out);b.start(t);b.stop(t+d)}
function saw(ac,out,f,t,d,v,cut,vib){var o=ac.createOscillator(),o2=ac.createOscillator(),q=ac.createBiquadFilter(),g=ac.createGain();o.type=o2.type='sawtooth';o.frequency.value=f;o2.frequency.value=f;o.detune.value=-11;o2.detune.value=11;
 if(vib){var l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=6.5;lg.gain.value=22;l.connect(lg);lg.connect(o.detune);lg.connect(o2.detune);l.start(t);l.stop(t+d+.02)}
 q.type='lowpass';q.Q.value=5;q.frequency.setValueAtTime(cut,t);q.frequency.exponentialRampToValueAtTime(cut*.35,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v*.8,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);
 o.connect(q);o2.connect(q);q.connect(g);g.connect(out);[o,o2].forEach(function(x){x.start(t);x.stop(t+d+.02)})}
function drop(ac,out,t,f,f2,d,v,ty){var o=ac.createOscillator(),g=ac.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}
var OST=[0,0,12,0,1,0,6,5];
function evil(ac,out,s,i,t,st){var n=s.l[i],b=i%8,bar=i/8|0,c=s.c[bar],h,r=36+c.r;if(r>43)r-=12;
 saw(ac,out,hz(r+OST[b]),t,st*.95,b===4||b===6?.15:.12,b%2?700:1100);
 if(n!=='.'&&n!=='-'){for(h=1;s.l[i+h]==='-';)h++;var f=hz(midi(n)),d=st*h*.95;saw(ac,out,f,t,d,.052,4200,h>2);tone(ac,out,f/2,t,d,'square',.034)}
 if(b===0){[0,3,6].concat(bar%2?[9]:[]).forEach(function(x){tone(ac,out,hz(r+24+x),t,st*7.6,'square',.013);tone(ac,out,hz(r+12+x),t,st*7.6,'triangle',.035)})}
 if(b===3||b===6)[0,1,6].forEach(function(x){tone(ac,out,hz(r+24+x),t,st*.4,'sawtooth',.022)});
 if(b===0||b===3||b===5)drop(ac,out,t,150,42,.16,.42);if(b===4){hit(ac,out,t,.16,.2,1100);drop(ac,out,t,210,110,.1,.14,'triangle')}
 if(bar%4===3&&b>3)drop(ac,out,t,170-b*12,60,.2,.3);hit(ac,out,t,.03,b%2?.03:.055,7000);
 if(i%32===0){[[1,.11],[2.4,.06],[2.98,.045],[4.2,.03]].forEach(function(p){drop(ac,out,t,hz(62)*p[0],hz(62)*p[0]*.995,2.2,p[1],'sine')});hit(ac,out,t,.19,.16,400)}}
function step(ac,out,s,i,t){if(s.evil)return evil(ac,out,s,i,t,s.st*fast);var st=s.st,n=s.l[i],b=i%8,c=s.c[i/8|0],h,r=36+c.r;if(r>43)r-=12;
 if(n!=='.'&&n!=='-'){for(h=1;s.l[i+h]==='-';)h++;tone(ac,out,hz(midi(n)),t,st*h*.92,'square',.085)}
 if(b===0||b===4)tone(ac,out,hz(r+12+(b?7:0)),t,st*1.7,'triangle',.26);if(b===7)tone(ac,out,hz(r+12+c.s-(c.s===12?0:0)),t,st*.8,'triangle',.18);
 if(b===2||b===6){var q=60+c.r;if(q>66)q-=12;[0,c.t,7].forEach(function(x){tone(ac,out,hz(q+x),t,st*.55,'square',.022)})}
 if(b===0||b===3)tone(ac,out,62,t,.09,'sine',.3);if(b===2||b===6)hit(ac,out,t,.09,.13,1800);hit(ac,out,t,.03,b%2?.03:.05,7000)}
var ac=null,out=null,cur=null,pos=0,next=0,fast=1;
function pump(){if(!ac||!cur||ac.state!=='running')return;var s=SONGS[cur];if(next<ac.currentTime)next=ac.currentTime+.05;while(next<ac.currentTime+.3){step(ac,out,s,pos,next+(pos%2?s.st*s.sw:0));next+=s.st*fast;pos=(pos+1)%s.l.length}}
setInterval(pump,60);
return{want:null,on:function(a,mute){if(ac!==a){ac=a;next=0;out=ac.createGain();out.connect(ac.destination)}out.gain.value=mute?0:.62},
 play:function(k){if(cur===k)return;cur=k;pos=0;fast=1;if(ac)next=ac.currentTime+.12},
 fury:function(n){fast=1-.09*n},
 now:function(){return cur},rate:function(){return fast},
 render:function(k,sec){var o=new OfflineAudioContext(1,44100*sec,44100),g=o.createGain(),s=SONGS[k];g.gain.value=.62;g.connect(o.destination);for(var i=0,t=0;t<sec-.5;i++,t+=s.st)step(o,g,s,i%s.l.length,t+(i%2?s.st*s.sw:0));return o.startRendering()}}
})();
