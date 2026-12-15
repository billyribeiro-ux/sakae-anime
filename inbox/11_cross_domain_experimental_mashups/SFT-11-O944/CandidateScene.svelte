<script lang="ts">
  import '@fontsource-variable/fraunces';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 5, 7, 9, 12, 17],score=[0, 1, 3, 2, 3, 4, 2, 1, 3, 4, 5, 2];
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
   for(const multiple of [1, 2, 5]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type=multiple===1?'sine':'sine';
     note.frequency.value=multiple*246.94*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.062);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.542);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.542);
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
   beat();timer=window.setInterval(beat,249);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>Music box　/　19</small><h1>Edison</h1></header>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="A wind-up gramophone.">
 
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <path d="M82 406H499V550H82Z" fill="#f5dac1"/>
    <ellipse cx="286" cy="401" rx="168" ry="24" fill="#f37562"/>
    <path d="M275 401Q138 241 248 133L284 176Q190 290 315 404Z" fill="#448a75"/>
    <path d="M238 231Q376 163 423 26L509 347Q322 225 238 268Z" fill="#e5ac33"/>
    <ellipse cx="464" cy="184" rx="72" ry="175" fill="#f37562"/><g class="spin" style="transform-origin:202px 476px">{#each Array(6) as _, i (i)}<g transform={"rotate(" + i * 60.0 + " 202 476)"}><path d="M198 476H209V431H198Z" fill="#e5ac33"/></g>{/each}</g>
 </g>
 </g>
 </svg>
 </section>
 <footer>
 <p>A wind-up gramophone.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#f5dac1;background:oklch(from #133734 l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:570 clamp(2.8rem,18.33vw,11rem)/1 'Fraunces Variable',serif;letter-spacing:-.054em}
 section{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#f5dac1;color:#133734}
 .listen{padding:0 1.5rem;border-radius:6px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 2.08s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-7deg;translate:0 -7px}to{rotate:7deg;translate:0 9px}}
 .spin{animation:turn 13s linear infinite}@keyframes turn{to{rotate:360deg}}
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(8.17vw,14dvh)}
 header{text-align:center}h1{font-size:10dvh}svg{width:55dvh}.listen{order:-1}
 }
</style>
