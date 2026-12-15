<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 import type { Attachment } from 'svelte/attachments';
 import { untrack } from 'svelte';
 let value=$state(43);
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
     const noise=(n:number)=>Math.abs(Math.sin(n*173+2446)*8295.7)%1;
     const pitch=.32+v*.42;
     const block=(x:number,y:number,size:number,height:number,id:number)=>{
       c.save();
       c.translate(x,y);
       const rise=size*pitch;
       c.fillStyle='#254a46';
       c.beginPath();c.moveTo(-size,0);c.lineTo(0,rise);c.lineTo(size,0);c.lineTo(size,-height);c.lineTo(0,-height+rise);c.lineTo(-size,-height);c.fill();
       c.fillStyle='#407163';
       c.beginPath();c.moveTo(-size,0);c.lineTo(0,rise);c.lineTo(0,-height+rise);c.lineTo(-size,-height);c.fill();
       c.fillStyle=id%5?'#92b880':'#f9e6b6';
       c.beginPath();c.moveTo(-size,-height);c.lineTo(0,-height-rise);c.lineTo(size,-height);c.lineTo(0,rise-height);c.fill();
       if(height>20){c.strokeStyle='#f9e6b6';c.lineWidth=2;c.beginPath();c.moveTo(-size*.65,-height*.8+rise*.35);c.lineTo(-size*.65,0);c.stroke()}
       c.restore();
     };
     c.fillStyle="#92b880";c.fillRect(-205,-207,413,410);c.fillStyle="#f9e6b6";for(let i=0;i<62;i++)c.fillRect(noise(i)*540-270,noise(i+77)*161-255,2,2);
     c.translate(0,64);
     for(let sum=-6;sum<=6;sum++)for(let j=-3;j<=3;j++){
       const i=sum-j;if(i< -3||i>3)continue;
       const x=(i-j)*42,y=sum*42*pitch,id=(i+4)*9+j+5;
       const r=Math.hypot(i,j);
       block(x,y,42,11,id);
       if(r>3.25)continue;
       const h=Math.max(5,(r<1?302:r<2?10:63*noise(id))+11*Math.sin(t*1.5+id));
       block(x,y-11,24,h,id);
       if(h>39)block(x,y-14-h,7,15,id);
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
 <section><canvas aria-label="A single house above a grove." {@attach mount}></canvas></section>
 <article><small>City model　 /　12</small><h1>Spire</h1></article>
 <aside><p>A single house above a grove.</p><label>Elevation<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></aside>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #172525 l c h);color:#f9e6b6;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,19vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 section{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 aside{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#f9e6b6;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(10.6vw,16dvh)}
 main{align-content:center;gap:2em}aside{align-items:start}section{position:absolute;right:1vw;top:0;width:55%}canvas{height:100dvh}article{border-top:1px solid;padding-top:1rem;width:38vw}
 }
</style>
