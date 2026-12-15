<script lang="ts">
  import '@fontsource-variable/newsreader';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 3, 7, 10, 12, 15],score=[1, 3, 2, 0, 5, 5, 4, 4, 2, 0, 1, 0];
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
   for(const multiple of [1, 2, 4]){
     const note=audio.createOscillator(),amp=audio.createGain();
     note.type=multiple===1?'sine':'sine';
     note.frequency.value=multiple*246.94*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.062);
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
   beat();timer=window.setInterval(beat,271);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <section><small>Music box　/　05</small><h1>Toffee</h1></section>
 <article>
 <svg viewBox="0 0 600 600" role="img" aria-label="A candy-striped maraca.">
 <circle cx="303" cy="305" r="265" fill="#38647c"/>
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <path d="M288 130H327V540H288Z" fill="#38647c"/>
    <circle cx="308" cy="540" r="38" fill="#e89741"/>
    <ellipse cx="307" cy="188" rx="141" ry="173" fill="#e4fcde"/>
    <path d="M175 112Q293 171 437 111L449 175Q313 241 169 181Z" fill="#f9686b"/>
    <path d="M172 223Q300 273 441 217L425 262Q316 328 187 274Z" fill="#e89741"/>{#each Array(8) as _, i (i)}<circle cx={199+i*30} cy={140+36*Math.sin(i*.45)} r="9" fill="#162740"/>{/each}
 </g>
 </g>
 </svg>
 </article>
 <aside>
 <p>A candy-striped maraca.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#e4fcde;background:oklch(from #162740 l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:570 clamp(2.8rem,18.33vw,11rem)/1 'Newsreader Variable',serif;letter-spacing:-.054em}
 article{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#e4fcde;color:#162740}
 .listen{padding:0 1.5rem;border-radius:30px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 3.0s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-9deg;translate:0 -7px}to{rotate:9deg;translate:0 9px}}
 
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(8.17vw,14dvh)}
 main{align-content:center;gap:3dvh}article{position:absolute;right:3vw;top:50%;translate:0 -50%}svg{width:min(89dvh,53vw)}aside{flex-direction:column;align-items:flex-start}
 }
</style>
