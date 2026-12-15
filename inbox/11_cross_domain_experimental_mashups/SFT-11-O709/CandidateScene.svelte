<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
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
     c.beginPath();c.ellipse(0,0,216,327,0,0,7);c.clip();
     for(let m=-8;m<=8;m++)for(let n=-8;n<=8;n++){
       const S=Math.sin(t*0.61+(m-n)*v*2);
       const grid=(m+n+20)%2;
       const ink=grid?Math.abs(n)<4?"#ebca86":"#7d6359":"#c85056";
       c.save();
       c.translate(n*48+0,m*48);
       c.fillStyle=ink;
       
       
       c.rotate(S);for(let f=0;f<4;f++){c.rotate(Math.PI/2);c.beginPath();c.ellipse(0,14,5,11,.26,0,6.29);c.fill()};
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
 <figure><canvas aria-label="A four-lobed eye blinks." {@attach mount}></canvas></figure>
 <article><small>Textile tests　 /　09</small><h1>Fleur</h1></article>
 <footer><p>A four-lobed eye blinks.</p><label>Tension<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></footer>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #381629 l c h);color:#ebca86;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,19vw,12rem)/1 'Plus Jakarta Sans Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 figure{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 footer{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#ebca86;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(10.6vw,16dvh)}
 main{grid-template-columns:40% 60%;align-items:center;align-content:center}figure{grid-row:span 2;grid-column:2}canvas{height:88dvh}footer{align-items:start;align-self:start}article{align-self:end}
 }
</style>
