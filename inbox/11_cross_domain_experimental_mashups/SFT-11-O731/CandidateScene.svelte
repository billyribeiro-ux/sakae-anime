<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 2, 4, 7, 9, 12],score=[1, 4, 2, 0, 3, 5, 1, 4, 0, 2, 5, 3];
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
   for(const multiple of [1,1.5]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type='sine';
     note.frequency.value=multiple*220*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.06);
     amp.gain.exponentialRampToValueAtTime(.0001,t+1.24);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+1.24);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>tone(score[step++%score.length]);
   beat();timer=window.setInterval(beat,476);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <article><small>A slow circular chant</small><h1>Largo</h1></article>
 <figure>
 <svg viewBox="-310 -238 620 476" aria-hidden="true">
 {#each score as note,i (i)}
 <g transform={"translate("+(-241+i%6*96)+" "+(Math.floor(i/6)*189-80+note*6)+") scale("+(.56+.38*s)+")"}>
 <g class="sign" opacity={key===-1||key===note?1:.26} stroke={i%3===1?'#f3c586':i%3===2?'#c67b5a':'#9c586f'} fill={i%3===1?'#f3c586':i%3===2?'#c67b5a':'#9c586f'} style:animation-delay={-i*.21+'s'}>
 <ellipse rx="76" ry="41" fill="none" stroke-width="14"/>
 </g></g>
 {/each}
 </svg>
 </figure>
 <footer>
 <button onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play notes">
 {#each scale as pitch,i (pitch)}<button aria-pressed={key===i} onclick={()=>tone(i)}>{['I','II','III','IV','V','VI'][i]}</button>{/each}
 </div>
 </footer>
</main>
<style>
 main{display:grid;align-content:space-between;position:relative;min-height:100dvh;padding:4dvh 5vw;overflow:clip;isolation:isolate;color:oklch(from #f3c586 l c h);background:#302831;font:500 15px system-ui}
 h1{font:730 clamp(2.8rem,19vw,13rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.05em;margin:.18em 0 0}
 small{font:500 clamp(.63rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.08em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(88vw,58dvh);overflow:visible}
 footer{display:grid;justify-items:center;gap:1em}
 div{display:flex;border:1px solid}
 button{border:0;min-width:44px;width:min(14vw,67px);min-height:58px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 button+button{border-left:1px solid}
 button[aria-pressed=true]{background:#c67b5a;color:#302831}
 footer>button{background:#f3c586;color:#302831;min-width:119px;min-height:49px;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #9c586f;outline-offset:-5px}}
 @media(prefers-reduced-motion:no-preference){
 .sign{animation:swing 2.25s ease-in-out infinite alternate}
 @keyframes swing{from{transform:translateY(-18px) rotate(-31deg)}to{transform:translateY(15px) rotate(31deg)}}}
 @media(min-width:880px) and (orientation:landscape){
 h1{font-size:min(10vw,12dvh)}button{width:min(6.1vw,68px)}article{text-align:center}footer{display:flex;justify-content:space-between}svg{width:64dvh}
 }
</style>
