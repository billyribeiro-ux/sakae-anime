<script lang="ts">
  import '@fontsource-variable/fraunces';
 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 1, 5, 7, 8, 12],score=[3, 1, 4, 5, 2, 0, 3, 1, 1, 3, 0, 2];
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
     note.frequency.value=multiple*146.83*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.042);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.54);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.54);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>tone(score[step++%score.length]);
   beat();timer=window.setInterval(beat,428);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <article><small>Six tiles on the move</small><h1>Allegro</h1></article>
 <figure>
 <svg viewBox="-310 -238 620 476" aria-hidden="true">
 {#each score as note,i (i)}
 <g transform={"rotate("+(i*30+22*s)+") translate(0 124) scale(.73)"}>
 <g class="sign" opacity={key===-1||key===note?1:.26} stroke={i%3===1?'#f1ecff':i%3===2?'#cf7c9e':'#9e89ee'} fill={i%3===1?'#f1ecff':i%3===2?'#cf7c9e':'#9e89ee'} style:animation-delay={-i*.21+'s'}>
 <path d="M-57 -40H24L57 40H-24Z"/>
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
 main{display:grid;align-content:space-between;position:relative;min-height:100dvh;padding:4dvh 5vw;overflow:clip;isolation:isolate;color:oklch(from #f1ecff l c h);background:#4e259c;font:500 15px system-ui}
 h1{font:570 clamp(2.8rem,17.714285714285715vw,13rem)/1 'Fraunces Variable',serif;letter-spacing:-.05em;margin:.18em 0 0}
 small{font:500 clamp(.63rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.08em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(88vw,58dvh);overflow:visible}
 footer{display:grid;justify-items:center;gap:1em}
 div{display:flex;border:1px solid}
 button{border:0;min-width:44px;width:min(14vw,67px);min-height:58px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 button+button{border-left:1px solid}
 button[aria-pressed=true]{background:#cf7c9e;color:#4e259c}
 footer>button{background:#f1ecff;color:#4e259c;min-width:119px;min-height:49px;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #9e89ee;outline-offset:-5px}}
 @media(prefers-reduced-motion:no-preference){
 .sign{animation:swing 1.2s ease-in-out infinite alternate}
 @keyframes swing{from{transform:translateY(-18px) rotate(-16deg)}to{transform:translateY(15px) rotate(16deg)}}}
 @media(min-width:880px) and (orientation:landscape){
 h1{font-size:min(8.285714285714286vw,12dvh)}button{width:min(6.1vw,68px)}main{align-items:center;grid-template-columns:auto 1fr auto;align-content:center}article{writing-mode:vertical-lr}svg{width:min(52vw,90dvh)}div{flex-direction:column}button+button{border-left:none;border-top:1px solid}button{min-height:46px}
 }
</style>
