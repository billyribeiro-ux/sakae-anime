<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 import type { Attachment } from 'svelte/attachments';
 import { untrack } from 'svelte';
 let value=$state(48);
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
     c.save();c.scale(.86,.86);
     c.rotate(.46);c.beginPath();c.rect(-212,-252,424,504);c.clip();
     for(let m=-8;m<=8;m++)for(let n=-8;n<=8;n++){
       const S=Math.sin(t*0.4+.28*n+v*m*2);
       const grid=(m+n+20)%2;
       const ink=grid?Math.abs(m)<3?"#6685b9":"#f3d768":"#599686";
       c.save();
       c.translate(n*48+13*Math.sin(t*.9+m*2),m*48);
       c.fillStyle=ink;
       
       
       c.rotate(grid?Math.PI*Math.round(S):0);c.lineWidth=8;c.strokeStyle=ink;c.beginPath();c.arc(-24,-24,24,0,1.571);c.stroke();c.beginPath();c.arc(24,24,24,3.1416,4.7124);c.stroke();
       c.restore();
     }
     c.restore();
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
 <section><canvas aria-label="Silk follows a continuous quarter turn." {@attach mount}></canvas></section>
 <div><small>Textile tests　 /　08</small><h1>Circuit</h1></div>
 <footer><p>Silk follows a continuous quarter turn.</p><label>Tension<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></footer>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #262943 l c h);color:#f3d768;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,14.71vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 section{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 footer{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#f3d768;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(7.57vw,16dvh)}
 main{justify-items:center;text-align:center}footer{width:100%;flex-direction:row;text-align:left;justify-content:space-between}h1{font-size:10dvh}canvas{width:90vw;height:65dvh}
 }
</style>
