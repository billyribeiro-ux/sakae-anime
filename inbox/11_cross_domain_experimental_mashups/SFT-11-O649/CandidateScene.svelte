<script lang="ts">
  import '@fontsource-variable/archivo';
 import type { Attachment } from 'svelte/attachments';
 import { untrack } from 'svelte';
 let value=$state(42);
 let update=()=>{};
 const mount:Attachment<HTMLCanvasElement> = screen=>{
   const c=screen.getContext('2d')!;
   const quiet=matchMedia('(prefers-reduced-motion: reduce)');
   let raf=0,time=.53,prev=0;
   function paint(){
     const w=screen.width,h=screen.height;
     const v=untrack(()=>value)/100,t=time;
     c.setTransform(1,0,0,1,0,0);
     c.clearRect(0,0,w,h);
     c.translate(w/2,h/2);
     const scale=Math.min(w,h)/600;
     c.scale(scale,scale);
     const W=w/scale/2,H=h/scale/2;
     const noise=(n:number)=>Math.abs(Math.sin(n*351.132+2496)*3981.235)%1;
     const sky=c.createLinearGradient(0,-H,0,H);
     sky.addColorStop(0,'#192546');sky.addColorStop(.59,'#5596cb');sky.addColorStop(1,'#343966');
     c.fillStyle=sky;c.fillRect(-W,-H,W*2,H*2);
     const disc=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
     c.fillStyle='#cdefff';
     disc(W*-0.1,-H*0.345,157);
     c.fillStyle='#343966';c.fillRect(-W,28,W*2,H);
     for(let j=0;j<512;j++){
       const y=30+noise(j+90)*H;
       const x=noise(j)*2*W-W+32*Math.sin(t*(.72+v)+y*.12);
       c.globalAlpha=.16+.7*noise(j+35);
       c.fillStyle=j%5?'#192546':'#cdefff';
       c.fillRect(x,y,94+51*noise(j),11);
     }
     c.globalAlpha=1;
     
     c.fillStyle='#cdefff';c.beginPath();c.moveTo(-W,27);c.lineTo(-W*.64,-H*.48);c.lineTo(-W*.32,-H*.31);c.lineTo(-W*.05,34);c.fill();
     c.fillStyle='#5596cb';c.beginPath();c.moveTo(-W,27);c.lineTo(-W*.64,-H*.48);c.lineTo(-W*.56,27);c.fill();
     c.fillStyle='#343966';c.beginPath();c.moveTo(W,29);c.lineTo(W*.39,-H*.08);c.lineTo(W*.31,31);c.fill();
   }
   update=paint;
   function frame(ms:number){
     if(prev)time+=Math.min(.065,(ms-prev)*.001);
     prev=ms;
     paint();
     raf=requestAnimationFrame(frame);
   }
   function fit(){
     cancelAnimationFrame(raf);
     prev=0;
     const pixel=Math.min(devicePixelRatio,1.75,1600/screen.clientWidth);
     screen.width=Math.round(pixel*screen.clientWidth);
     screen.height=Math.round(pixel*screen.clientHeight);
     paint();
     if(!quiet.matches&&!document.hidden)raf=requestAnimationFrame(frame);
   }
   const obs=new ResizeObserver(fit);
   obs.observe(screen);fit();
   quiet.addEventListener('change',fit);
   document.addEventListener('visibilitychange',fit);
   return ()=>{
     cancelAnimationFrame(raf);
     update=()=>{};
     obs.disconnect();
     quiet.removeEventListener('change',fit);
     document.removeEventListener('visibilitychange',fit);
   };
 };
</script>
<main>
 <section><canvas aria-label="Sheets of ice split apart at daybreak." {@attach mount}></canvas></section>
 <article><small>Weather sketches　 /　24</small><h1>Rime</h1></article>
 <aside><p>Sheets of ice split apart at daybreak.</p><label>Breeze<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></aside>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #192546 l c h);color:#fbf1ec;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,19vw,12rem)/1 'Archivo Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 section{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 aside{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#fbf1ec;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 section{position:absolute;inset:0;z-index:-1}canvas{height:100%}article,aside{margin:0 -6vw;padding:0 6vw}article{background:linear-gradient(#192546,transparent);padding-block:5dvh 11dvh}aside{background:linear-gradient(transparent,#192546 72%);padding-block:13dvh 4dvh}main{padding-block:0}
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(12vw,16dvh)}
 aside{flex-direction:row;align-items:center;justify-content:space-between}article{padding-top:6dvh}aside{flex-direction:row-reverse}
 }
</style>
