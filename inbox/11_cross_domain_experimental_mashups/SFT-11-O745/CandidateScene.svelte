<script lang="ts">
  import '@fontsource-variable/fraunces';
 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 2, 3, 7, 10, 12],score=[4, 2, 3, 0, 1, 5, 4, 2, 4, 1, 3, 5];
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
   for(const multiple of [1,4]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type='triangle';
     note.frequency.value=multiple*220*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.116);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.25);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.25);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>tone(score[step++%score.length]);
   beat();timer=window.setInterval(beat,371);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <article><small>Night music under glass</small><h1>Adagio</h1></article>
 <section>
 <svg viewBox="-310 -238 620 476" aria-hidden="true">
 {#each score as note,i (i)}
 <g transform={"rotate("+(i*30+22*s)+") translate(0 124) scale(.73)"}>
 <g class="sign" opacity={key===-1||key===note?1:.26} stroke={i%3===1?'#cceefc':i%3===2?'#35b1de':'#aec095'} fill={i%3===1?'#cceefc':i%3===2?'#35b1de':'#aec095'} style:animation-delay={-i*.21+'s'}>
 <path d="M-76 0Q0 -96 76 0T228 0" fill="none" stroke-width="5"/>
 </g></g>
 {/each}
 </svg>
 </section>
 <aside>
 <button onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play notes">
 {#each scale as pitch,i (pitch)}<button aria-pressed={key===i} onclick={()=>tone(i)}>{['I','II','III','IV','V','VI'][i]}</button>{/each}
 </div>
 </aside>
</main>
<style>
 main{display:grid;align-content:space-between;position:relative;min-height:100dvh;padding:4dvh 5vw;overflow:clip;isolation:isolate;color:oklch(from #cceefc l c h);background:#002864;font:500 15px system-ui}
 h1{font:570 clamp(2.8rem,19vw,13rem)/1 'Fraunces Variable',serif;letter-spacing:-.05em;margin:.18em 0 0}
 small{font:500 clamp(.63rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.08em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(88vw,58dvh);overflow:visible}
 aside{display:grid;justify-items:center;gap:1em}
 div{display:flex;border:1px solid}
 button{border:0;min-width:44px;width:min(14vw,67px);min-height:58px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 button+button{border-left:1px solid}
 button[aria-pressed=true]{background:#35b1de;color:#002864}
 aside>button{background:#cceefc;color:#002864;min-width:119px;min-height:49px;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #aec095;outline-offset:-5px}}
 @media(prefers-reduced-motion:no-preference){
 .sign{animation:swing 1.41s ease-in-out infinite alternate}
 @keyframes swing{from{transform:translateY(-18px) rotate(-31deg)}to{transform:translateY(15px) rotate(31deg)}}}
 @media(min-width:880px) and (orientation:landscape){
 h1{font-size:min(9.666666666666666vw,12dvh)}button{width:min(6.1vw,68px)}main{align-items:center;grid-template-columns:auto 1fr auto;align-content:center}article{writing-mode:vertical-lr}svg{width:min(52vw,90dvh)}div{flex-direction:column}button+button{border-left:none;border-top:1px solid}button{min-height:46px}
 }
</style>
