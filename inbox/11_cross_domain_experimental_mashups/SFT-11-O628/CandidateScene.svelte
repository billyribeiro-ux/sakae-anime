<script lang="ts">
  import '@fontsource-variable/fraunces';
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
     const noise=(n:number)=>Math.abs(Math.sin(n*351.132+375)*3981.235)%1;
     const sky=c.createLinearGradient(0,-H,0,H);
     sky.addColorStop(0,'#021f23');sky.addColorStop(.59,'#1f706a');sky.addColorStop(1,'#113538');
     c.fillStyle=sky;c.fillRect(-W,-H,W*2,H*2);
     const disc=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
     c.fillStyle='#f4ec87';
     disc(W*-0.1,-H*0.26,12);
     for(let i=0;i<390;i++){
       const x=(noise(i)*2-1)*W, h=H*(.18+noise(i+61)*1.14);
       const sway=h*(v+.07)*Math.sin(2*t+x*.009)*.62;
       const y=H-h+Math.abs(sway)*.33;
       c.beginPath();c.moveTo(x,H);c.quadraticCurveTo(x,H-h*.6,x+sway,y);c.lineWidth=1.5;
       c.strokeStyle=i%4?'#021f23':'#113538';c.stroke();
       c.fillStyle=i%5?'#f4ec87':'#eff597';
       c.globalAlpha=.56+.41*Math.sin(i+t*3);disc(x+sway,y,2+i%4);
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
 <figure><canvas aria-label="An evening of sparks over the reeds." {@attach mount}></canvas></figure>
 <article><small>Weather sketches　 /　03</small><h1>Mayflies</h1></article>
 <footer><p>An evening of sparks over the reeds.</p><label>Breeze<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></footer>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #021f23 l c h);color:#eff597;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:570 clamp(2.75rem,12.88vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 figure{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 footer{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#eff597;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 figure{position:absolute;inset:0;z-index:-1}canvas{height:100%}article,footer{margin:0 -6vw;padding:0 6vw}article{background:linear-gradient(#021f23,transparent);padding-block:5dvh 11dvh}footer{background:linear-gradient(transparent,#021f23 72%);padding-block:13dvh 4dvh}main{padding-block:0}
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(6.62vw,16dvh)}
 footer{flex-direction:row;align-items:center;justify-content:space-between}article{padding-top:6dvh}footer{flex-direction:row-reverse}
 }
</style>
