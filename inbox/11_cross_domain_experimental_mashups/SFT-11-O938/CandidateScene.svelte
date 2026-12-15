<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';

 import {onDestroy} from 'svelte';
 let playing=$state(false),key=$state(-1);
 let audio:AudioContext|undefined;
 let timer=0,release=0,step=0,read=0;
 let bins=new Uint8Array(128);
 let s=$state(.45);
 const scale=[0, 2, 3, 7, 10, 12],score=[2, 5, 3, 4, 2, 1, 5, 0, 3, 1, 3, 2];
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
     note.frequency.value=multiple*261.63*2**(scale[i]/12);
     amp.gain.setValueAtTime(0,t);
     amp.gain.linearRampToValueAtTime(.047/multiple,t+0.072);
     amp.gain.exponentialRampToValueAtTime(.0001,t+0.878);
     note.connect(amp).connect(bus);
     note.start();note.stop(t+0.878);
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
   beat();timer=window.setInterval(beat,327);
 }
 onDestroy(stop);
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <header><small>Music box　/　13</small><h1>Bop</h1></header>
 <section>
 <svg viewBox="0 0 600 600" role="img" aria-label="A mallet strikes the bright bars.">
 
 <g class="band">
 <g transform={'translate(300 300) scale(' + (.88+s*.2) + ') translate(-300 -300)'}>
 {#each Array(8) as _, i (i)}<g transform={"translate("+(71+i*65)+" "+(31+i*25)+")"}><rect rx="20" width="61" height={530-i*56} fill={i%3===0?"#152f2d":i%3===1?"#367c72":"#e56841"}/><circle cx="31" cy="31" r="10" fill="#f7dfad"/></g>{/each}<path d="M106 532L383 224L391 233L132 551Z" fill="#152f2d"/>
    <circle cx="378" cy="231" r="48" fill="#fff4e4"/>
 </g>
 </g>
 </svg>
 </section>
 <footer>
 <p>A mallet strikes the bright bars.</p>
 <button class="listen" onclick={perform}>{playing?'Stop':'Listen'}</button>
 <div role="group" aria-label="Play individual notes">
 {#each scale as note,i (note)}
 <button aria-pressed={key===i} onclick={()=>tone(i)}>{i+1}</button>
 {/each}
 </div>
 </footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;display:grid;align-content:space-between;gap:.6rem;padding:5dvh 6vw;color:#152f2d;background:oklch(from #f7dfad l c h);position:relative;font:500 16px system-ui}
 small{font:550 12px monospace;letter-spacing:.13em;text-transform:uppercase}
 h1{margin:.12em 0 0;font:730 clamp(2.8rem,19vw,11rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.054em}
 section{display:grid;place-items:center;margin:0}
 svg{width:min(84vw,46dvh);overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;gap:1em;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,1.6rem);max-width:21ch;text-wrap:balance}
 button{border:1px solid;min-height:50px;min-width:44px;color:inherit;background:transparent;font:inherit;cursor:pointer}
 div{display:flex;width:min(86vw,405px)}
 div button{flex:1}div button+button{border-left:0}
 .listen,button[aria-pressed=true]{background:#152f2d;color:#f7dfad}
 .listen{padding:0 1.5rem;border-radius:6px;min-width:115px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid currentColor;outline-offset:-6px}}
 @media(prefers-reduced-motion:no-preference){
 .band{transform-origin:300px 300px;animation:lilt 2.08s ease-in-out infinite alternate}
 @keyframes lilt{from{rotate:-9deg;translate:0 -7px}to{rotate:9deg;translate:0 9px}}
 
 }
 @media(min-width:880px) and (orientation:landscape){
 div{width:min(33vw,420px)}
 h1{font-size:min(11vw,14dvh)}
 main{align-content:center;gap:2rem;padding-left:55vw}section{position:absolute;left:2vw;top:50%;translate:0 -50%}svg{width:min(89dvh,50vw)}footer{justify-content:start}header{font-style:italic}div{order:-1}
 }
</style>
