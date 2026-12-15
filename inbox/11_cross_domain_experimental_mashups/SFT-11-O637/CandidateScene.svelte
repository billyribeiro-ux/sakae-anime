<script lang="ts">
  import '@fontsource-variable/rethink-sans';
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
     const noise=(n:number)=>Math.abs(Math.sin(n*351.132+1284)*3981.235)%1;
     const sky=c.createLinearGradient(0,-H,0,H);
     sky.addColorStop(0,'#17343a');sky.addColorStop(.59,'#77b8b1');sky.addColorStop(1,'#1c7276');
     c.fillStyle=sky;c.fillRect(-W,-H,W*2,H*2);
     const disc=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
     c.fillStyle='#ff3520';
     disc(W*-0.33,-H*0.175,131);
     for(let j=0;j<9;j++){
       c.beginPath();c.moveTo(-W,H);
       for(let u=0;u<=132;u++){
          const x=W*(u/66-1);
          const q=x-t*(5+v*16)*(j+1);
          c.lineTo(x,-89+j*39+28*Math.sin(q*.022+j)+18*Math.cos(q*.03)+41*Math.cos(q*.007));
       }
       c.lineTo(W,H);c.fillStyle=j%2?'#17343a':'#1c7276';c.globalAlpha=.23+.084*j;c.fill();
     }
     c.globalAlpha=1;
     c.save();c.translate(21+Math.sin(t)*43,-169+Math.cos(t)*13);c.rotate(.37);c.strokeStyle="#f9efb1";c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-81,110,90,191);c.stroke();c.fillStyle="#ff3520";c.beginPath();c.moveTo(0,-52);c.lineTo(37,0);c.lineTo(0,71);c.lineTo(-37,0);c.fill();c.restore();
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
 <section><canvas aria-label="A red kite rises over the valley." {@attach mount}></canvas></section>
 <article><small>Weather sketches　 /　12</small><h1>Updraft</h1></article>
 <aside><p>A red kite rises over the valley.</p><label>Breeze<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></aside>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #17343a l c h);color:#f9efb1;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,14.71vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 section{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 aside{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#f9efb1;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 section{position:absolute;inset:0;z-index:-1}canvas{height:100%}article,aside{margin:0 -6vw;padding:0 6vw}article{background:linear-gradient(#17343a,transparent);padding-block:5dvh 11dvh}aside{background:linear-gradient(transparent,#17343a 72%);padding-block:13dvh 4dvh}main{padding-block:0}
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(7.57vw,16dvh)}
 aside{flex-direction:row;align-items:center;justify-content:space-between}article{align-self:start;justify-self:start;background:#17343a;padding:4vw}h1{font-size:6vw}
 }
</style>
