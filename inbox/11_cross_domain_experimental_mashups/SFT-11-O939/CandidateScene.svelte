<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 5, 7, 9, 12, 17],score=[0, 5, 0, 1, 0, 5, 2, 1, 3, 1, 0, 5];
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
   for(const multiple of [1, 2]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type=multiple===1?'sine':'sine';
     note.frequency.value=multiple*130.81*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.012);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.99);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.99);
   }
   if(!playing){clearTimeout(release);release=window.setTimeout(stop,1500)}
 }
 function perform(){
   if(playing){stop();return}
   clearTimeout(release);
   playing=true;step=0;
   const beat=()=>{
     const index=step++%score.length;
     if(index%4===0&&score[index]!==0)tone(0);
     tone(score[index]);
   };
   beat();timer=window.setInterval(beat,394);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>Music box　/　14</small><h1>Tambor</h1></header>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="A small drum with a zigzag sash.">
 
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <path d="M100 217H501V431Q289 552 100 431Z" fill="#ff724d"/>
    <ellipse cx="301" cy="198" rx="201" ry="88" fill="#ffd3de"/>
    <ellipse cx="301" cy="184" rx="189" ry="74" fill="#ffea82"/>{#each Array(5) as _, i (i)}<path transform={"translate("+(99+i*79)+" 270)"} d="M0 0L41 178L79 0" stroke="#ffd3de" fill="none" stroke-width="8"/>{/each}<path fill="none" d="M249 183L43 59M304 199L458 55" stroke="#4a1740" stroke-width="9"/>
    <circle cx="249" cy="183" r="21" fill="#932f58"/>
    <circle cx="304" cy="199" r="21" fill="#932f58"/>
 </g>
 </g>
 </svg>
 </article>
 <footer>
 <p>A small drum with a zigzag sash.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#ffd3de;background:oklch(from #4a1740 l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:400 clamp(2.8rem,18.33vw,11rem)/1 'Instrument Serif',serif;letter-spacing:-.054em}
 article{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#ffd3de;color:#4a1740}
 .listen{padding:0 1.5rem;border-radius:30px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 2.31s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-10deg;translate:0 -7px}to{rotate:10deg;translate:0 9px}}
 
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(8.17vw,14dvh)}
 header{text-align:center}h1{font-size:10dvh}svg{width:55dvh}.listen{order:-1}
 }
</style>
