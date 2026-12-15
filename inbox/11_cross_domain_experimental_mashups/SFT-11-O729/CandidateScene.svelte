<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 4, 5, 7, 9, 11],score=[0, 3, 5, 2, 4, 1, 0, 3, 0, 3, 4, 2];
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
   for(const multiple of [1,2.012]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type='sine';
     note.frequency.value=multiple*196*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.097);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.48);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.48);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>tone(score[step++%score.length]);
   beat();timer=window.setInterval(beat,315);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <article><small>Sparks over a pedal note</small><h1>Toccata</h1></article>
 <section>
 <svg viewBox="-310 -238 620 476" aria-hidden="true">
 {#each score as note,i (i)}
 <g transform={"translate("+(42*i-231)+" "+(129*Math.cos(4*i/6))+") scale("+(.73+.28*s)+")"}>
 <g class="sign" opacity={key===-1||key===note?1:.26} stroke={i%3===1?'#161d35':i%3===2?'#415798':'#f37442'} fill={i%3===1?'#161d35':i%3===2?'#415798':'#f37442'} style:animation-delay={-i*.21+'s'}>
 <g fill="none" stroke-width="6"><rect x="-41" y="-41" width="82" height="82"/><path d="M-41 41L41 -41"/></g>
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
 main{display:grid;align-content:space-between;position:relative;min-height:100dvh;padding:4dvh 5vw;overflow:clip;isolation:isolate;color:oklch(from #161d35 l c h);background:#e8dfcb;font:500 15px system-ui}
 h1{font:730 clamp(2.8rem,17.714285714285715vw,13rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.05em;margin:.18em 0 0}
 small{font:500 clamp(.63rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.08em}
 section{margin:0;display:grid;place-items:center}
 svg{width:min(88vw,58dvh);overflow:visible}
 footer{display:grid;justify-items:center;gap:1em}
 div{display:flex;border:1px solid}
 button{border:0;min-width:44px;width:min(14vw,67px);min-height:58px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 button+button{border-left:1px solid}
 button[aria-pressed=true]{background:#415798;color:#e8dfcb}
 footer>button{background:#161d35;color:#e8dfcb;min-width:119px;min-height:49px;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #f37442;outline-offset:-5px}}
 @media(prefers-reduced-motion:no-preference){
 .sign{animation:swing 1.83s ease-in-out infinite alternate}
 @keyframes swing{from{transform:translateY(-18px) rotate(-21deg)}to{transform:translateY(15px) rotate(21deg)}}}
 @media(min-width:880px) and (orientation:landscape){
 h1{font-size:min(8.285714285714286vw,12dvh)}button{width:min(6.1vw,68px)}main{align-content:center;gap:2em}section{position:absolute;right:2vw;top:17dvh}svg{width:min(54vw,90dvh)}footer{justify-items:start}
 }
</style>
