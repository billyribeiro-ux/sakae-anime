<script lang="ts">
  import '@fontsource-variable/fraunces';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 5, 7, 9, 12, 17],score=[0, 1, 4, 0, 5, 3, 1, 1, 0, 4, 2, 4, 5, 2, 2, 0];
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
     note.type=multiple===1?'triangle':'sine';
     note.frequency.value=multiple*164.81*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.032);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.43);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.43);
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
   beat();timer=window.setInterval(beat,299);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <section><small>Music box　/　09</small><h1>Pearl</h1></section>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="A record spins beneath a stylus.">
 
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <circle cx="282" cy="300" r="247" fill="#f5dac1"/><g class="spin" style="transform-origin:282px 300px">{#each Array(16) as _, i (i)}<circle cx="282" cy="300" r={102+i*9} fill="none" stroke="#448a75" stroke-width="2"/>{/each}<path d="M286 301L84 185L146 110ZM296 305L408 501L474 441Z" fill="#133734"/>
    <circle cx="282" cy="300" r="101" fill="#f37562"/>
    <circle cx="307" cy="249" r="21" fill="#f5dac1"/>
    <circle cx="282" cy="300" r="14" fill="#133734"/></g><path fill="none" d="M537 89L507 296L447 384" stroke="#448a75" stroke-width="9"/>
    <circle cx="541" cy="87" r="36" fill="#448a75"/>
    <circle cx="442" cy="389" r="21" fill="#448a75"/>
 </g>
 </g>
 </svg>
 </figure>
 <aside>
 <p>A record spins beneath a stylus.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#f5dac1;background:oklch(from #133734 l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:570 clamp(2.8rem,19vw,11rem)/1 'Fraunces Variable',serif;letter-spacing:-.054em}
 figure{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#f5dac1;color:#133734}
 .listen{padding:0 1.5rem;border-radius:0px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 2.54s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-5deg;translate:0 -7px}to{rotate:5deg;translate:0 9px}}
 .spin{animation:turn 13s linear infinite}@keyframes turn{to{rotate:360deg}}
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(9.8vw,14dvh)}
 section{text-align:center}h1{font-size:10dvh}svg{width:55dvh}.listen{order:-1}
 }
</style>
