<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 4, 7, 11, 14, 19],score=[0, 2, 2, 0, 4, 2, 2, 0, 0, 2, 3, 5];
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
   for(const multiple of [1, 2, 4]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type=multiple===1?'sine':'sine';
     note.frequency.value=multiple*196.0*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.041999999999999996);
     amp.gain.exponentialRampToValueAtTime(.0001,t+1.326);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+1.326);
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
   beat();timer=window.setInterval(beat,355);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <section><small>Music box　/　17</small><h1>Cadenza</h1></section>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="A red metronome keeps the downbeat.">
 
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <path d="M41 532L244 39H363L562 532Z" fill="#2c1b28"/>
    <path d="M192 425L273 76H322L390 425Z" fill="#f6b955"/>
    <path d="M169 445H421V485H169Z" fill="#ffe8ab"/><g class="spin" style="transform-origin:300px 318px"><path d="M293 317L291 95H309V317Z" fill="#e3472b"/>
    <path d="M269 149H330V192H269Z" fill="#ffe8ab"/>
    <circle cx="301" cy="320" r="21" fill="#83464e"/></g>
 </g>
 </g>
 </svg>
 </article>
 <aside>
 <p>A red metronome keeps the downbeat.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#2c1b28;background:oklch(from #f6b955 l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:730 clamp(2.8rem,15.71vw,11rem)/1 'Plus Jakarta Sans Variable',serif;letter-spacing:-.054em}
 article{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#2c1b28;color:#f6b955}
 .listen{padding:0 1.5rem;border-radius:30px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 3.0s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-5deg;translate:0 -7px}to{rotate:5deg;translate:0 9px}}
 .spin{animation:turn 13s linear infinite}@keyframes turn{to{rotate:360deg}}
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(7.0vw,14dvh)}
 section{display:flex;align-items:center;justify-content:space-between}h1{font-size:9dvh}svg{width:59dvh}aside{border-top:1px solid;padding-top:.9em}
 }
</style>
