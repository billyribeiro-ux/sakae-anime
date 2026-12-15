<script lang="ts">
  import '@fontsource-variable/syne';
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
     const noise=(n:number)=>Math.abs(Math.sin(n*351.132+1688)*3981.235)%1;
     const sky=c.createLinearGradient(0,-H,0,H);
     sky.addColorStop(0,'#151517');sky.addColorStop(.59,'#753726');sky.addColorStop(1,'#372325');
     c.fillStyle=sky;c.fillRect(-W,-H,W*2,H*2);
     const disc=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
     c.fillStyle='#ff9b44';
     disc(W*0.31,-H*0.09,157);
     for(let j=0;j<26;j++){
       c.save();
       c.translate((noise(j+51)*2-1)*W,H);
       c.scale(.45+noise(j+19)*.97,.48+.9*noise(j));
       c.fillStyle=j<12?'#372325':'#151517';
       c.rotate(.17);c.fillRect(-13,-780,31,810);c.rotate(-.42);c.fillRect(114,-582,16,300);
       c.restore();
     }
     for(let i=0;i<350;i++){
       const x=(noise(i)*2-1)*W+58*Math.sin(i+t*(v+.5));
       const y=((noise(i+99)*2*H+t*(27+72*v)*(1+noise(i)))%(2*H)-H)*-1;
       c.save();c.translate(x,y);c.rotate(i+t);c.fillStyle=i%3?'#ff9b44':'#f8cf93';
       c.fillRect(0,0,2,5+i%8);
       c.restore();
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
 <section><canvas aria-label="Embers lift through dark boughs." {@attach mount}></canvas></section>
 <header><small>Weather sketches　 /　16</small><h1>Charcoal</h1></header>
 <aside><p>Embers lift through dark boughs.</p><label>Breeze<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></aside>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #151517 l c h);color:#f8cf93;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,12.88vw,12rem)/1 'Syne Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 section{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 aside{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#f8cf93;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 section{position:absolute;inset:0;z-index:-1}canvas{height:100%}header,aside{margin:0 -6vw;padding:0 6vw}header{background:linear-gradient(#151517,transparent);padding-block:5dvh 11dvh}aside{background:linear-gradient(transparent,#151517 72%);padding-block:13dvh 4dvh}main{padding-block:0}
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(6.62vw,16dvh)}
 aside{flex-direction:row;align-items:center;justify-content:space-between}header{align-self:start;justify-self:start;background:#151517;padding:4vw}h1{font-size:6vw}
 }
</style>
