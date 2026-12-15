<script lang="ts">
  import '@fontsource-variable/space-grotesk';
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
     const noise=(n:number)=>Math.abs(Math.sin(n*351.132+1890)*3981.235)%1;
     const sky=c.createLinearGradient(0,-H,0,H);
     sky.addColorStop(0,'#132b1f');sky.addColorStop(.59,'#6c8953');sky.addColorStop(1,'#325844');
     c.fillStyle=sky;c.fillRect(-W,-H,W*2,H*2);
     const disc=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
     c.fillStyle='#ff5432';
     disc(W*0.24,-H*0.26,154);
     for(let i=0;i<390;i++){
       const x=(noise(i)*2-1)*W, h=H*(.18+noise(i+61)*1.14);
       const sway=h*(v+.07)*Math.sin(2*t+x*.009)*.62;
       const y=H-h+Math.abs(sway)*.33;
       c.beginPath();c.moveTo(x,H);c.quadraticCurveTo(x,H-h*.6,x+sway,y);c.lineWidth=3;
       c.strokeStyle=i%4?'#132b1f':'#325844';c.stroke();
       c.fillStyle=i%5?'#ff5432':'#eae7c5';
       if(i%3===0){disc(x+sway,y,16);c.fillStyle="#132b1f";disc(x+sway,y,5)}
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
 <section><canvas aria-label="A field of poppies leans toward the sun." {@attach mount}></canvas></section>
 <article><small>Weather sketches　 /　18</small><h1>Pollen</h1></article>
 <aside><p>A field of poppies leans toward the sun.</p><label>Breeze<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></aside>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #132b1f l c h);color:#eae7c5;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,17.17vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 section{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 aside{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#eae7c5;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 section{position:absolute;inset:0;z-index:-1}canvas{height:100%}article,aside{margin:0 -6vw;padding:0 6vw}article{background:linear-gradient(#132b1f,transparent);padding-block:5dvh 11dvh}aside{background:linear-gradient(transparent,#132b1f 72%);padding-block:13dvh 4dvh}main{padding-block:0}
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(8.83vw,16dvh)}
 aside{flex-direction:row;align-items:center;justify-content:space-between}article{text-align:right}
 }
</style>
