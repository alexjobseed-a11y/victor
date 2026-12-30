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
 boss:{st:.118,sw:0,ch:'Em Em C B7 Em Em Am B7',lead:
  'E5 E5 . G5 . E5 A5 G5 | E5 E5 . B4 . D5 D#5 . | E5 . G5 . C6 . B5 G5 | F#5 . D#5 . B4 D#5 F#5 . |'+
  'E5 E5 . G5 . E5 B5 A5 | G5 E5 . B4 . E5 G5 . | A5 . C6 . B5 A5 . E5 | D#5 F#5 A5 . B5 . B4 .'}};
var N={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11,Bb:10};
function hz(m){return 440*Math.pow(2,(m-69)/12)}
function midi(s){var m=/^([A-G]#?)(\d)$/.exec(s);return N[m[1]]+12*(+m[2]+1)}
function chord(c){var m=/^(Bb|[A-G]#?)(m?)(7?)$/.exec(c);return{r:N[m[1]],t:m[2]?3:4,s:m[3]?10:12}}
Object.keys(SONGS).forEach(function(k){var s=SONGS[k];s.l=s.lead.replace(/\|/g,' ').trim().split(/\s+/);s.c=s.ch.split(' ').map(chord);if(s.l.length!==s.c.length*8)throw k+' '+s.l.length});
function tone(ac,out,f,t,d,ty,v){var o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.setValueAtTime(v*.75,t+d*.6);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}
var NB=null,NA=null;function hit(ac,out,t,d,v,f){if(NA!==ac){NA=ac;NB=ac.createBuffer(1,ac.sampleRate*.2,ac.sampleRate);var a=NB.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 var b=ac.createBufferSource(),g=ac.createGain(),q=ac.createBiquadFilter();b.buffer=NB;q.type='highpass';q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);b.connect(q);q.connect(g);g.connect(out);b.start(t);b.stop(t+d)}
function step(ac,out,s,i,t){var st=s.st,n=s.l[i],b=i%8,c=s.c[i/8|0],h,r=36+c.r;if(r>43)r-=12;
 if(n!=='.'&&n!=='-'){for(h=1;s.l[i+h]==='-';)h++;tone(ac,out,hz(midi(n)),t,st*h*.92,'square',.085)}
 if(b===0||b===4)tone(ac,out,hz(r+12+(b?7:0)),t,st*1.7,'triangle',.26);if(b===7)tone(ac,out,hz(r+12+c.s-(c.s===12?0:0)),t,st*.8,'triangle',.18);
 if(b===2||b===6||(s===SONGS.boss&&b%2)){var q=60+c.r;if(q>66)q-=12;[0,c.t,7].forEach(function(x){tone(ac,out,hz(q+x),t,st*.55,'square',.022)})}
 if(b===0||b===3)tone(ac,out,62,t,.09,'sine',.3);if(b===2||b===6)hit(ac,out,t,.09,.13,1800);hit(ac,out,t,.03,b%2?.03:.05,7000)}
var ac=null,out=null,cur=null,pos=0,next=0;
function pump(){if(!ac||!cur||ac.state!=='running')return;var s=SONGS[cur];if(next<ac.currentTime)next=ac.currentTime+.05;while(next<ac.currentTime+.3){step(ac,out,s,pos,next+(pos%2?s.st*s.sw:0));next+=s.st;pos=(pos+1)%s.l.length}}
setInterval(pump,60);
return{want:null,on:function(a,mute){if(!ac){ac=a;out=ac.createGain();out.connect(ac.destination)}out.gain.value=mute?0:.62},
 play:function(k){if(cur===k)return;cur=k;pos=0;if(ac)next=ac.currentTime+.12},
 now:function(){return cur},
 render:function(k,sec){var o=new OfflineAudioContext(1,44100*sec,44100),g=o.createGain(),s=SONGS[k];g.gain.value=.62;g.connect(o.destination);for(var i=0,t=0;t<sec-.5;i++,t+=s.st)step(o,g,s,i%s.l.length,t+(i%2?s.st*s.sw:0));return o.startRendering()}}
})();
