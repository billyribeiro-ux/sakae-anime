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
     const noise=(n:number)=>Math.abs(Math.sin(n*351.132+274)*3981.235)%1;
     const sky=c.createLinearGradient(0,-H,0,H);
     sky.addColorStop(0,'#39201f');sky.addColorStop(.59,'#d55f34');sky.addColorStop(1,'#8f3623');
     c.fillStyle=sky;c.fillRect(-W,-H,W*2,H*2);
     const disc=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
     c.fillStyle='#fdc663';
     disc(W*0.31,-H*0.175,154);
     for(let j=0;j<9;j++){
       c.beginPath();c.moveTo(-W,H);
       for(let u=0;u<=132;u++){
          const x=W*(u/66-1);
          const q=x-t*(5+v*16)*(j+1);
          c.lineTo(x,-89+j*39+Math.sin(q*.008+j)*54+17*Math.cos(.016*q+j));
       }
       c.lineTo(W,H);c.fillStyle=j%2?'#39201f':'#8f3623';c.globalAlpha=.23+.084*j;c.fill();
     }
     c.globalAlpha=1;
     c.fillStyle="#fdc663";for(let j=0;j<150;j++)c.fillRect((noise(j)*2*W+t*99)%(2*W)-W,noise(j+3)*309,noise(j+18)*38,1);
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
 <section><canvas aria-label="Wind sculpts a ridge in the desert." {@attach mount}></canvas></section>
 <div><small>Weather sketches　 /　02</small><h1>Sirocco</h1></div>
 <footer><p>Wind sculpts a ridge in the desert.</p><label>Breeze<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></footer>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #39201f l c h);color:#ffe2bb;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,14.71vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 section{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 footer{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#ffe2bb;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 section{position:absolute;inset:0;z-index:-1}canvas{height:100%}div,footer{margin:0 -6vw;padding:0 6vw}div{background:linear-gradient(#39201f,transparent);padding-block:5dvh 11dvh}footer{background:linear-gradient(transparent,#39201f 72%);padding-block:13dvh 4dvh}main{padding-block:0}
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(7.57vw,16dvh)}
 footer{flex-direction:row;align-items:center;justify-content:space-between}div{display:flex;align-items:center;justify-content:space-between}h1{font-size:12dvh}
 }
</style>
