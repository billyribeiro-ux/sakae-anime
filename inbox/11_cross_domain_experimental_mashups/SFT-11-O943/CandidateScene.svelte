<script lang="ts">
  import '@fontsource-variable/rethink-sans';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 2, 3, 7, 10, 12],score=[3, 1, 3, 2, 2, 5, 3, 0, 0, 4, 5, 1];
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
     note.type=multiple===1?'triangle':'sine';
     note.frequency.value=multiple*220.0*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.052000000000000005);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.43);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.43);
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
   beat();timer=window.setInterval(beat,182);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>Music box　/　18</small><h1>Mambo</h1></header>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="Two congas answer each other.">
 
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 <path d="M45 192H299L225 528H115Z" fill="#f04b37"/>
    <ellipse cx="172" cy="199" rx="127" ry="61" fill="#17263e"/>
    <ellipse cx="172" cy="188" rx="109" ry="51" fill="#ffc959"/>
    <path d="M289 97H555L479 495H375Z" fill="#685f98"/>
    <ellipse cx="421" cy="115" rx="134" ry="66" fill="#17263e"/>
    <ellipse cx="421" cy="104" rx="118" ry="49" fill="#ffc959"/>{#each Array(4) as _, i (i)}<path d={"M"+(84+i*56)+" 251v74M"+(336+i*55)+" 168v84"} stroke="#17263e" stroke-width="8"/>{/each}
 </g>
 </g>
 </svg>
 </figure>
 <footer>
 <p>Two congas answer each other.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#17263e;background:oklch(from #d5e6ec l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:730 clamp(2.8rem,19vw,11rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.054em}
 figure{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#17263e;color:#d5e6ec}
 .listen{padding:0 1.5rem;border-radius:0px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 1.85s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-6deg;translate:0 -7px}to{rotate:6deg;translate:0 9px}}
 
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(9.8vw,14dvh)}
 main{align-content:center;gap:2rem;padding-left:55vw}figure{position:absolute;left:2vw;top:50%;translate:0 -50%}svg{width:min(89dvh,50vw)}footer{justify-content:start}header{font-style:italic}div{order:-1}
 }
</style>
