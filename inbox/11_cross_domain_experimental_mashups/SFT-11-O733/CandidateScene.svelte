<script lang="ts">
  import '@fontsource-variable/newsreader';
 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 4, 5, 7, 9, 11],score=[5, 0, 3, 1, 2, 4, 5, 0, 0, 1, 3, 2];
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
   for(const multiple of [1,3.02]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type='triangle';
     note.frequency.value=multiple*130.81*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.038);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.32);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.32);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>tone(score[step++%score.length]);
   beat();timer=window.setInterval(beat,475);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <article><small>A skipping refrain</small><h1>Rondo</h1></article>
 <section>
 <svg viewBox="-310 -238 620 476" aria-hidden="true">
 {#each score as note,i (i)}
 <g transform={"translate("+(-213+i%4*139)+" "+(-142+Math.floor(i/4)*131)+") rotate("+(note*15+25*s)+")"}>
 <g class="sign" opacity={key===-1||key===note?1:.26} stroke={i%3===1?'#273323':i%3===2?'#ab5031':'#779560'} fill={i%3===1?'#273323':i%3===2?'#ab5031':'#779560'} style:animation-delay={-i*.21+'s'}>
 <path d="M-40 -40H40V40H-40Z"/><circle r="30" fill="#e1d5b1"/>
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
 main{display:grid;align-content:space-between;position:relative;min-height:100dvh;padding:4dvh 5vw;overflow:clip;isolation:isolate;color:oklch(from #273323 l c h);background:#e1d5b1;font:500 15px system-ui}
 h1{font:570 clamp(2.8rem,19vw,13rem)/1 'Newsreader Variable',serif;letter-spacing:-.05em;margin:.18em 0 0}
 small{font:500 clamp(.63rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.08em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(88vw,58dvh);overflow:visible}
 aside{display:grid;justify-items:center;gap:1em}
 div{display:flex;border:1px solid}
 button{border:0;min-width:44px;width:min(14vw,67px);min-height:58px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 button+button{border-left:1px solid}
 button[aria-pressed=true]{background:#ab5031;color:#e1d5b1}
 aside>button{background:#273323;color:#e1d5b1;min-width:119px;min-height:49px;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #779560;outline-offset:-5px}}
 @media(prefers-reduced-motion:no-preference){
 .sign{animation:swing 2.67s ease-in-out infinite alternate}
 @keyframes swing{from{transform:translateY(-18px) rotate(-6deg)}to{transform:translateY(15px) rotate(6deg)}}}
 @media(min-width:880px) and (orientation:landscape){
 h1{font-size:min(10vw,12dvh)}button{width:min(6.1vw,68px)}main{justify-items:end;text-align:right}section{position:absolute;left:4vw;top:16dvh}svg{width:min(49vw,81dvh)}aside{justify-items:end}
 }
</style>
