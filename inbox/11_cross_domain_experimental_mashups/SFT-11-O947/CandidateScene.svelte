<script lang="ts">
  import '@fontsource-variable/fraunces';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 4, 7, 11, 14, 19],score=[2, 2, 0, 1, 3, 2, 5, 0, 4, 5, 3, 4];
 function stop(){
   clearInterval(timer);
   clearTimeout(release);
   cancelAnimationFrame(read);
   playing=false;key=-1;
   void audio?.close();audio=undefined;
 }
 let bus:AnalyserNode;
 function tone(i:number){
   if(!audio){
     const device=new AudioContext();
     audio=device;
     void device.resume();
     bus=device.createAnalyser();
     bus.fftSize=256;
     bus.connect(device.destination);
     const quiet=matchMedia('(prefers-reduced-motion: reduce)');
     const listen=()=>{
       bus.getByteFrequencyData(bins);
       if(!quiet.matches)s=Math.max(...bins)/255;
       read=requestAnimationFrame(listen);
     };
     listen();
   }
   const t=audio.currentTime;
   key=i;
   for(const multiple of [1, 2]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type=multiple===1?'sine':'sine';
     note.frequency.value=multiple*146.83*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.022);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.878);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.878);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>{
     const index=step++%score.length;
     if(index%4===0&&score[index]!==0)tone(0);
     tone(score[index]);
   };
   beat();timer=window.setInterval(beat,210);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>Music box　/　22</small><h1>Orbitone</h1></header>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="Twin tape heads read a loop.">
 
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <path d="M17 76H583V488H17Z" fill="#734e8f"/>
    <path d="M50 114H550V351H50Z" fill="#eae5fa"/>
    <circle cx="171" cy="233" r="108" fill="#27264b"/>
    <circle cx="431" cy="233" r="108" fill="#27264b"/>
    <path d="M182 401H415V442H182Z" fill="#eae5fa"/>
    <circle cx="91" cy="426" r="33" fill="#ec8681"/><g class="spin" style="transform-origin:171px 233px">{#each Array(4) as _, i (i)}<g transform={"rotate(" + i * 90.0 + " 171 233)"}><circle cx="171" cy="166" r="31" fill="#f7c477"/></g>{/each}</g><g class="spin" style="transform-origin:431px 233px">{#each Array(5) as _, i (i)}<g transform={"rotate(" + i * 72.0 + " 431 233)"}><circle cx="431" cy="166" r="31" fill="#f7c477"/></g>{/each}</g>
 </g>
 </g>
 </svg>
 </section>
 <aside>
 <p>Twin tape heads read a loop.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#eae5fa;background:oklch(from #27264b l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:570 clamp(2.8rem,13.75vw,11rem)/1 'Fraunces Variable',serif;letter-spacing:-.054em}
 section{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#eae5fa;color:#27264b}
 .listen{padding:0 1.5rem;border-radius:6px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 2.77s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-10deg;translate:0 -7px}to{rotate:10deg;translate:0 9px}}
 .spin{animation:turn 13s linear infinite}@keyframes turn{to{rotate:360deg}}
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(6.12vw,14dvh)}
 header{display:flex;align-items:center;justify-content:space-between}h1{font-size:9dvh}svg{width:59dvh}aside{border-top:1px solid;padding-top:.9em}
 }
</style>
