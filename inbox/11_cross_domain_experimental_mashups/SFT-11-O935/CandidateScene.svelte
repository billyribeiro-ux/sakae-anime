<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 3, 7, 10, 12, 15],score=[0, 2, 5, 4, 0, 3, 2, 4, 1, 2, 3, 0];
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
     note.frequency.value=multiple*196.0*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.041999999999999996);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.542);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.542);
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
   beat();timer=window.setInterval(beat,366);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>Music box　/　10</small><h1>Polka</h1></header>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="Air folds into an accordion.">
 
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <path d="M23 124H129V458H23ZM459 124H566V458H459Z" fill="#3c1b30"/>{#each Array(9) as _, i (i)}<path transform={"translate("+(119+i*38)+" 115)"} d="M0 23L21 0L40 23V313L22 350L0 313Z" fill={i%2?"#c42820":"#d86d3c"}/>{/each}{#each Array(10) as _, i (i)}<rect width="84" height="25" x="471" y={142+i*31} fill="#f3bca3"/>{/each}{#each Array(7) as _, i (i)}<circle cx="76" cy={162+i*43} r="12" fill="#f3bca3"/>{/each}
 </g>
 </g>
 </svg>
 </section>
 <aside>
 <p>Air folds into an accordion.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#3c1b30;background:oklch(from #f3bca3 l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:400 clamp(2.8rem,19vw,11rem)/1 'Instrument Serif',serif;letter-spacing:-.054em}
 section{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#3c1b30;color:#f3bca3}
 .listen{padding:0 1.5rem;border-radius:6px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 2.77s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-6deg;translate:0 -7px}to{rotate:6deg;translate:0 9px}}
 
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(9.8vw,14dvh)}
 main{align-content:center;gap:3dvh}section{position:absolute;right:3vw;top:50%;translate:0 -50%}svg{width:min(89dvh,53vw)}aside{flex-direction:column;align-items:flex-start}
 }
</style>
