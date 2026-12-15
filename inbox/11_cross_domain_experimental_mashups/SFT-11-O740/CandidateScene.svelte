<script lang="ts">
  import '@fontsource-variable/syne';
 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 3, 5, 7, 9, 14],score=[4, 5, 2, 3, 1, 0, 4, 5, 4, 2, 1, 5];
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
     note.type='sine';
     note.frequency.value=multiple*130.81*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.012);
     amp.gain.exponentialRampToValueAtTime(.0001,t+1.23);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+1.23);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>tone(score[step++%score.length]);
   beat();timer=window.setInterval(beat,214);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>Cold air and silver chimes</small><h1>Noel</h1></header>
 <section>
 <svg viewBox="-310 -238 620 476" aria-hidden="true">
<rect x="-147" y="-233" width="294" height="462" fill="#5195bd"/> {#each score as note,i (i)}
 <g transform={"translate("+(note*41-103)+" "+(-185+i*33)+") rotate("+(s*35)+")"}>
 <g class="sign" opacity={key===-1||key===note?1:.26} stroke={i%3===1?'#c8e8e8':i%3===2?'#5195bd':'#cdc2f3'} fill={i%3===1?'#c8e8e8':i%3===2?'#5195bd':'#cdc2f3'} style:animation-delay={-i*.21+'s'}>
 <path d="M-96 -14H70" stroke-width="15"/><circle r="21" cx="82"/>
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
 main{display:grid;align-content:space-between;position:relative;min-height:100dvh;padding:4dvh 5vw;overflow:clip;isolation:isolate;color:oklch(from #c8e8e8 l c h);background:#091e30;font:500 15px system-ui}
 h1{font:730 clamp(2.8rem,19vw,13rem)/1 'Syne Variable',serif;letter-spacing:-.05em;margin:.18em 0 0}
 small{font:500 clamp(.63rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.08em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(88vw,58dvh);overflow:visible}
 aside{display:grid;justify-items:center;gap:1em}
 div{display:flex;border:1px solid}
 button{border:0;min-width:44px;width:min(14vw,67px);min-height:58px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 button+button{border-left:1px solid}
 button[aria-pressed=true]{background:#5195bd;color:#091e30}
 aside>button{background:#c8e8e8;color:#091e30;min-width:119px;min-height:49px;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #cdc2f3;outline-offset:-5px}}
 @media(prefers-reduced-motion:no-preference){
 .sign{animation:swing 2.25s ease-in-out infinite alternate}
 @keyframes swing{from{transform:translateY(-18px) rotate(-6deg)}to{transform:translateY(15px) rotate(6deg)}}}
 @media(min-width:880px) and (orientation:landscape){
 h1{font-size:min(10vw,12dvh)}button{width:min(6.1vw,68px)}main{align-items:center;grid-template-columns:auto 1fr auto;align-content:center}header{writing-mode:vertical-lr}svg{width:min(52vw,90dvh)}div{flex-direction:column}button+button{border-left:none;border-top:1px solid}button{min-height:46px}
 }
</style>
