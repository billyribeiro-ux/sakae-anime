<script lang="ts">
  import '@fontsource-variable/archivo';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 2, 5, 7, 9, 14],score=[0, 2, 4, 5, 4, 3, 5, 0, 1, 4, 2, 3];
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
   for(const multiple of [1, 3]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type=multiple===1?'sine':'sine';
     note.frequency.value=multiple*164.81*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.032);
     amp.gain.exponentialRampToValueAtTime(.0001,t+1.214);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+1.214);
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
   beat();timer=window.setInterval(beat,288);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>Music box　/　16</small><h1>Organo</h1></header>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="Organ pipes rise in a staircase.">
 
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <path d="M47 491H553V537H47Z" fill="#973764"/>{#each Array(9) as _, i (i)}<g transform={"translate("+(57+i*55)+" "+(24+Math.abs(i-4)*77)+")"}><rect width="47" height={467-Math.abs(i-4)*77} fill="#fce3a0"/><rect x="7" width="11" height={453-Math.abs(i-4)*77} fill="#91d3c2"/><ellipse cx="23" rx="23" ry="12" fill="#ed6045"/><path d="M3 66H46" stroke="#211733" stroke-width="22"/></g>{/each}
 </g>
 </g>
 </svg>
 </section>
 <aside>
 <p>Organ pipes rise in a staircase.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#fce3a0;background:oklch(from #211733 l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:730 clamp(2.8rem,18.33vw,11rem)/1 'Archivo Variable',serif;letter-spacing:-.054em}
 section{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#fce3a0;color:#211733}
 .listen{padding:0 1.5rem;border-radius:6px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 2.77s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-4deg;translate:0 -7px}to{rotate:4deg;translate:0 9px}}
 
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(8.17vw,14dvh)}
 header{text-align:right}aside{flex-direction:column;align-items:end;text-align:right}section{position:absolute;left:4vw;top:50%;translate:0 -50%}svg{width:min(54vw,86dvh)}
 }
</style>
