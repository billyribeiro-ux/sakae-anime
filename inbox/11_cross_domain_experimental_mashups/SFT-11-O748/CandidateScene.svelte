<script lang="ts">
  import '@fontsource-variable/archivo';
 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 3, 5, 7, 9, 14],score=[4, 3, 1, 5, 2, 0, 4, 3, 2, 1, 5, 0];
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
     note.frequency.value=multiple*164.81*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.087);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.39);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.39);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>tone(score[step++%score.length]);
   beat();timer=window.setInterval(beat,237);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>A chorus like a garden</small><h1>Cantata</h1></header>
 <section>
 <svg viewBox="-310 -238 620 476" aria-hidden="true">
 {#each score as note,i (i)}
 <g transform={"translate("+(-213+i%4*139)+" "+(-142+Math.floor(i/4)*131)+") rotate("+(note*15+25*s)+")"}>
 <g class="sign" opacity={key===-1||key===note?1:.26} stroke={i%3===1?'#fcf4bd':i%3===2?'#de5d4a':'#efae72'} fill={i%3===1?'#fcf4bd':i%3===2?'#de5d4a':'#efae72'} style:animation-delay={-i*.21+'s'}>
 <path d="M0 0C-129 -61 -41 105 0 0C103 -79 29 127 0 0"/>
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
 main{display:grid;align-content:space-between;position:relative;min-height:100dvh;padding:4dvh 5vw;overflow:clip;isolation:isolate;color:oklch(from #fcf4bd l c h);background:#532349;font:500 15px system-ui}
 h1{font:730 clamp(2.8rem,17.714285714285715vw,13rem)/1 'Archivo Variable',serif;letter-spacing:-.05em;margin:.18em 0 0}
 small{font:500 clamp(.63rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.08em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(88vw,58dvh);overflow:visible}
 footer{display:grid;justify-items:center;gap:1em}
 div{display:flex;border:1px solid}
 button{border:0;min-width:44px;width:min(14vw,67px);min-height:58px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 button+button{border-left:1px solid}
 button[aria-pressed=true]{background:#de5d4a;color:#532349}
 footer>button{background:#fcf4bd;color:#532349;min-width:119px;min-height:49px;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #efae72;outline-offset:-5px}}
 @media(prefers-reduced-motion:no-preference){
 .sign{animation:swing 2.04s ease-in-out infinite alternate}
 @keyframes swing{from{transform:translateY(-18px) rotate(-11deg)}to{transform:translateY(15px) rotate(11deg)}}}
 @media(min-width:880px) and (orientation:landscape){
 h1{font-size:min(8.285714285714286vw,12dvh)}button{width:min(6.1vw,68px)}main{justify-items:end;text-align:right}section{position:absolute;left:4vw;top:16dvh}svg{width:min(49vw,81dvh)}footer{justify-items:end}
 }
</style>
