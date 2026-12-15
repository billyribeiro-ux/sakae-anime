<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 2, 3, 7, 10, 12],score=[0, 2, 3, 5, 4, 1, 0, 2, 0, 1, 5, 4];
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
     note.frequency.value=multiple*164.81*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.045);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.29);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.29);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>tone(score[step++%score.length]);
   beat();timer=window.setInterval(beat,251);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>A study in short phrases</small><h1>Etude</h1></header>
 <figure>
 <svg viewBox="-310 -238 620 476" aria-hidden="true">
<path d="M-295 -177L255 212L-285 212Z" fill="#f1d2bc"/> {#each score as note,i (i)}
 <g transform={"translate("+(42*i-231)+" "+(129*Math.cos(4*i/6))+") scale("+(.73+.28*s)+")"}>
 <g class="sign" opacity={key===-1||key===note?1:.26} stroke={i%3===1?'#171412':i%3===2?'#305579':'#f1d2bc'} fill={i%3===1?'#171412':i%3===2?'#305579':'#f1d2bc'} style:animation-delay={-i*.21+'s'}>
 <rect width="11" height="125" x="-6" y="-88"/><circle r="25" cy="16" fill="#ee7735" stroke-width="11"/>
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
 main{display:grid;align-content:space-between;position:relative;min-height:100dvh;padding:4dvh 5vw;overflow:clip;isolation:isolate;color:oklch(from #171412 l c h);background:#ee7735;font:500 15px system-ui}
 h1{font:730 clamp(2.8rem,19vw,13rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.05em;margin:.18em 0 0}
 small{font:500 clamp(.63rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.08em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(88vw,58dvh);overflow:visible}
 aside{display:grid;justify-items:center;gap:1em}
 div{display:flex;border:1px solid}
 button{border:0;min-width:44px;width:min(14vw,67px);min-height:58px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 button+button{border-left:1px solid}
 button[aria-pressed=true]{background:#305579;color:#ee7735}
 aside>button{background:#171412;color:#ee7735;min-width:119px;min-height:49px;border-radius:99px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #f1d2bc;outline-offset:-5px}}
 @media(prefers-reduced-motion:no-preference){
 .sign{animation:swing 2.88s ease-in-out infinite alternate}
 @keyframes swing{from{transform:translateY(-18px) rotate(-11deg)}to{transform:translateY(15px) rotate(11deg)}}}
 @media(min-width:880px) and (orientation:landscape){
 h1{font-size:min(10vw,12dvh)}button{width:min(6.1vw,68px)}main{align-content:center;gap:2em}figure{position:absolute;right:2vw;top:17dvh}svg{width:min(54vw,90dvh)}aside{justify-items:start}
 }
</style>
