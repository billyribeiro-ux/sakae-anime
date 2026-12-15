<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 import type { Attachment } from 'svelte/attachments';
 import { untrack } from 'svelte';
 let value=$state(50);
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
     const {sin,max}=Math;
     const pitch=.15+v*.81;
     c.strokeStyle="#cc6050";c.strokeRect(-247,-247,494,494);
     c.rotate(0);
     c.lineWidth=0.98;
     c.lineJoin='round';
     for(let j=0;j<=51;j++){
       const z=2*j/51-1;
       c.strokeStyle=j<51*.48?"#fba744":"#f3e9c7";
       c.fillStyle=j<51*.48?"#fba744":"#f3e9c7";
       c.beginPath();
       for(let s=0;s<=120;s++){
         const x=s/60-1;
         const r=Math.hypot(x,z),a=Math.atan2(z,x);
         const y=max(0,1-r+.25*sin(5*a+t)*r);
         const px=x*205+z*-34;
         const py=z*224*pitch+188*(.43-y)*(1.4-pitch);
         c.lineTo(px,py);
       }
       c.stroke();
     }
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
 <figure><canvas aria-label="Five folded spurs connect at the peak." {@attach mount}></canvas></figure>
 <div><small>Land forms　 /　17</small><h1>Lobes</h1></div>
 <aside><p>Five folded spurs connect at the peak.</p><label>Pitch<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></aside>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #813b2c l c h);color:#f3e9c7;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,19vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 figure{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 aside{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#f3e9c7;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(10.6vw,16dvh)}
 main{justify-items:center;text-align:center}aside{width:100%;flex-direction:row;text-align:left;justify-content:space-between}h1{font-size:10dvh}canvas{width:90vw;height:65dvh}
 }
</style>
