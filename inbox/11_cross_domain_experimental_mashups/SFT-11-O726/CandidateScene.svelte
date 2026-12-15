<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 3, 5, 7, 9, 14],score=[0, 4, 3, 5, 1, 2, 0, 4, 2, 4, 0, 5];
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
     note.frequency.value=multiple*130.81*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.051);
     amp.gain.exponentialRampToValueAtTime(.0001,t+1.25);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+1.25);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>tone(score[step++%score.length]);
   beat();timer=window.setInterval(beat,324);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>Staccato for six wooden keys</small><h1>Ostinato</h1></header>
 <figure>
 <svg viewBox="-310 -238 620 476" aria-hidden="true">
<path d="M-276 -159H276M-276 -97H276M-276 -35H276M-276 27H276M-276 89H276M-276 151H276" stroke="#f1d16e" stroke-width="3" opacity=".6"/> {#each score as note,i (i)}
 <g transform={"translate("+(-219+i*39)+" "+(note*62-159)+") scale("+(.65+.38*s)+")"}>
 <g class="sign" opacity={key===-1||key===note?1:.26} stroke={i%3===1?'#f1d16e':i%3===2?'#e8674e':'#78b9a2'} fill={i%3===1?'#f1d16e':i%3===2?'#e8674e':'#78b9a2'} style:animation-delay={-i*.21+'s'}>
 <ellipse rx="39" ry="31" stroke-width="7"/><rect x="32" width="6" height="84" y="-84"/>
 </g></g>
 {/each}
 </svg>
 </figure>
 <aside>
 <button onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play notes">
 {#each scale as pitch,i (pitch)}<button aria-pressed={key===i} onclick={()=>tone(i)}>{['I','II','III','IV','V','VI'][i]}</button>{/each}
 </div>
 </aside>
</main>
<style>
 main{display:grid;align-content:space-between;position:relative;min-height:100dvh;padding:4dvh 5vw;overflow:clip;isolation:isolate;color:oklch(from #f1d16e l c h);background:#042d32;font:500 15px system-ui}
 h1{font:400 clamp(2.8rem,15.5vw,13rem)/1 'Instrument Serif',serif;letter-spacing:-.05em;margin:.18em 0 0}
 small{font:500 clamp(.63rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.08em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(88vw,58dvh);overflow:visible}
 aside{display:grid;justify-items:center;gap:1em}
 div{display:flex;border:1px solid}
 button{border:0;min-width:44px;width:min(14vw,67px);min-height:58px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 button+button{border-left:1px solid}
 button[aria-pressed=true]{background:#e8674e;color:#042d32}
 aside>button{background:#f1d16e;color:#042d32;min-width:119px;min-height:49px;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #78b9a2;outline-offset:-5px}}
 @media(prefers-reduced-motion:no-preference){
 .sign{animation:swing 1.2s ease-in-out infinite alternate}
 @keyframes swing{from{transform:translateY(-18px) rotate(-6deg)}to{transform:translateY(15px) rotate(6deg)}}}
 @media(min-width:880px) and (orientation:landscape){
 h1{font-size:min(7.25vw,12dvh)}button{width:min(6.1vw,68px)}header{text-align:center}aside{display:flex;justify-content:space-between}svg{width:64dvh}
 }
</style>
