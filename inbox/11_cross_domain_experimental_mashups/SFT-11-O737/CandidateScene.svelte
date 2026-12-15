<script lang="ts">
  import '@fontsource-variable/fraunces';
 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 4, 5, 7, 9, 11],score=[5, 1, 3, 0, 2, 4, 5, 1, 0, 5, 4, 1];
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
   for(const multiple of [1,2]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type='sine';
     note.frequency.value=multiple*110*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.086);
     amp.gain.exponentialRampToValueAtTime(.0001,t+1.02);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+1.02);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>tone(score[step++%score.length]);
   beat();timer=window.setInterval(beat,436);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <article><small>Letter to a quiet room</small><h1>Ballad</h1></article>
 <section>
 <svg viewBox="-310 -238 620 476" aria-hidden="true">
 {#each score as note,i (i)}
 <g transform={"rotate("+i*30+") translate(0 "+(127+note*9)+") scale("+(.8+.15*s)+")"}>
 <g class="sign" opacity={key===-1||key===note?1:.26} stroke={i%3===1?'#222021':i%3===2?'#b01b1e':'#c19751'} fill={i%3===1?'#222021':i%3===2?'#b01b1e':'#c19751'} style:animation-delay={-i*.21+'s'}>
 <circle r="35"/><path d="M34 0V-87" stroke-width="5"/>
 </g></g>
 {/each}
 </svg>
 </section>
 <footer>
 <button onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play notes">
 {#each scale as pitch,i (pitch)}<button aria-pressed={key===i} onclick={()=>tone(i)}>{['I','II','III','IV','V','VI'][i]}</button>{/each}
 </div>
 </footer>
</main>
<style>
 main{display:grid;align-content:space-between;position:relative;min-height:100dvh;padding:4dvh 5vw;overflow:clip;isolation:isolate;color:oklch(from #222021 l c h);background:#eee8e1;font:500 15px system-ui}
 h1{font:570 clamp(2.8rem,19vw,13rem)/1 'Fraunces Variable',serif;letter-spacing:-.05em;margin:.18em 0 0}
 small{font:500 clamp(.63rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.08em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(88vw,58dvh);overflow:visible}
 footer{display:grid;justify-items:center;gap:1em}
 div{display:flex;border:1px solid}
 button{border:0;min-width:44px;width:min(14vw,67px);min-height:58px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 button+button{border-left:1px solid}
 button[aria-pressed=true]{background:#b01b1e;color:#eee8e1}
 footer>button{background:#222021;color:#eee8e1;min-width:119px;min-height:49px;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #c19751;outline-offset:-5px}}
 @media(prefers-reduced-motion:no-preference){
 .sign{animation:swing 1.62s ease-in-out infinite alternate}
 @keyframes swing{from{transform:translateY(-18px) rotate(-26deg)}to{transform:translateY(15px) rotate(26deg)}}}
 @media(min-width:880px) and (orientation:landscape){
 h1{font-size:min(9.666666666666666vw,12dvh)}button{width:min(6.1vw,68px)}main{grid-template-columns:45% 55%;align-content:center}article{align-self:end}footer{justify-items:start;align-content:start;margin-top:2em}section{grid-column:2;grid-row:1/span 2}svg{width:min(49vw,90dvh)}
 }
</style>
