<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 2, 3, 7, 10, 12],score=[5, 2, 1, 0, 1, 3, 4, 0, 2, 1, 2, 5];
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
     note.type=multiple===1?'triangle':'sine';
     note.frequency.value=multiple*196.0*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.041999999999999996);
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
   beat();timer=window.setInterval(beat,377);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <section><small>Music box　/　03</small><h1>Bolero</h1></section>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Painted castanets touch and part.">
 <circle cx="302" cy="289" r="271" fill="#fff4e4"/>
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <path d="M90 307Q12 200 149 116L257 64Q339 72 285 209L212 443Q126 538 63 426Z" fill="#152f2d"/>
    <path d="M376 91Q442 95 489 159L567 397Q545 544 421 470L342 297Z" fill="#367c72"/>
    <circle cx="168" cy="321" r="69" fill="#f7dfad"/>
    <circle cx="461" cy="339" r="68" fill="#fff4e4"/>
    <circle cx="177" cy="323" r="33" fill="#e56841"/>
    <circle cx="460" cy="342" r="36" fill="#152f2d"/>
    <path fill="none" d="M191 139Q285 -10 429 157" stroke="#f7dfad" stroke-width="8"/>
 </g>
 </g>
 </svg>
 </figure>
 <aside>
 <p>Painted castanets touch and part.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#152f2d;background:oklch(from #f7dfad l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:730 clamp(2.8rem,18.33vw,11rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.054em}
 figure{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#152f2d;color:#f7dfad}
 .listen{padding:0 1.5rem;border-radius:0px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 2.54s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-7deg;translate:0 -7px}to{rotate:7deg;translate:0 9px}}
 
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(8.17vw,14dvh)}
 main{align-content:center;gap:2rem;padding-left:55vw}figure{position:absolute;left:2vw;top:50%;translate:0 -50%}svg{width:min(89dvh,50vw)}aside{justify-content:start}section{font-style:italic}div{order:-1}
 }
</style>
