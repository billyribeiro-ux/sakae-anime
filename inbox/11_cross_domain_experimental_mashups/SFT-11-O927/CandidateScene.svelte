<script lang="ts">
  import '@fontsource-variable/fraunces';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 4, 7, 11, 14, 19],score=[0, 0, 0, 3, 4, 2, 1, 0, 4, 1, 3, 1, 0, 5, 5, 1];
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
     note.frequency.value=multiple*164.81*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.032);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.654);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.654);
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
   beat();timer=window.setInterval(beat,310);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>Music box　/　02</small><h1>Swell</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="Bass pulses from a ported cabinet.">
 
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <path d="M116 5H492V583H116Z" fill="#eae5fa"/>
    <circle cx="302" cy="388" r="163" fill="#734e8f"/>
    <circle cx="302" cy="388" r="143" fill="#27264b"/>
    <circle cx="302" cy="388" r="116" fill="#eae5fa"/>
    <circle cx="302" cy="388" r="71" fill="#ec8681"/>
    <circle cx="302" cy="388" r="24" fill="#27264b"/>
    <circle cx="296" cy="128" r="88" fill="#f7c477"/>
    <circle cx="296" cy="128" r="66" fill="#27264b"/>
    <circle cx="296" cy="128" r="35" fill="#ec8681"/>
 </g>
 </g>
 </svg>
 </article>
 <footer>
 <p>Bass pulses from a ported cabinet.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#eae5fa;background:oklch(from #27264b l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:570 clamp(2.8rem,19vw,11rem)/1 'Fraunces Variable',serif;letter-spacing:-.054em}
 article{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#eae5fa;color:#27264b}
 .listen{padding:0 1.5rem;border-radius:30px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 2.31s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-6deg;translate:0 -7px}to{rotate:6deg;translate:0 9px}}
 
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(9.8vw,14dvh)}
 header{display:flex;align-items:center;justify-content:space-between}h1{font-size:9dvh}svg{width:59dvh}footer{border-top:1px solid;padding-top:.9em}
 }
</style>
