<script lang="ts">
  import '@fontsource-variable/fraunces';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 4, 7, 11, 14, 19],score=[2, 1, 2, 4, 1, 3, 0, 5, 0, 5, 2, 5];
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
   for(const multiple of [1, 3]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type=multiple===1?'triangle':'sine';
     note.frequency.value=multiple*246.94*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.062);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.766);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.766);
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
   beat();timer=window.setInterval(beat,260);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>Music box　/　12</small><h1>Rosin</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="A violin and a long bow.">
 <circle cx="305" cy="308" r="268" fill="#f7c477"/>
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <path d="M286 64H318V371H286Z" fill="#ec8681"/>
    <path d="M263 157Q116 134 194 293Q219 309 175 350C30 550 543 595 428 350Q393 316 422 269Q471 148 339 162Z" fill="#eae5fa"/>
    <circle cx="299" cy="390" r="78" fill="#734e8f"/>
    <circle cx="299" cy="390" r="60" fill="#27264b"/>
    <path d="M286 449L275 171H319L304 449Z" fill="#ec8681"/>
    <path fill="none" d="M70 211L511 417" stroke="#27264b" stroke-width="8"/>
    <circle cx="300" cy="61" r="33" fill="#eae5fa"/>
 </g>
 </g>
 </svg>
 </figure>
 <footer>
 <p>A violin and a long bow.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#eae5fa;background:oklch(from #27264b l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:570 clamp(2.8rem,19vw,11rem)/1 'Fraunces Variable',serif;letter-spacing:-.054em}
 figure{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#eae5fa;color:#27264b}
 .listen{padding:0 1.5rem;border-radius:0px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 1.85s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-8deg;translate:0 -7px}to{rotate:8deg;translate:0 9px}}
 
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(9.8vw,14dvh)}
 header{display:flex;align-items:center;justify-content:space-between}h1{font-size:9dvh}svg{width:59dvh}footer{border-top:1px solid;padding-top:.9em}
 }
</style>
