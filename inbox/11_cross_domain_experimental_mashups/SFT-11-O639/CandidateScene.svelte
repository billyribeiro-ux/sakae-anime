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
     const noise=(n:number)=>Math.abs(Math.sin(n*351.132+1486)*3981.235)%1;
     const sky=c.createLinearGradient(0,-H,0,H);
     sky.addColorStop(0,'#1c1422');sky.addColorStop(.59,'#924a6c');sky.addColorStop(1,'#361938');
     c.fillStyle=sky;c.fillRect(-W,-H,W*2,H*2);
     const disc=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
     c.fillStyle='#f9ce91';
     disc(W*0.22,-H*0.345,106);
     c.fillStyle='#361938';c.fillRect(-W,28,W*2,H);
     for(let j=0;j<512;j++){
       const y=30+noise(j+90)*H;
       const x=noise(j)*2*W-W+32*Math.sin(t*(.72+v)+y*.12);
       c.globalAlpha=.16+.7*noise(j+35);
       c.fillStyle=Math.abs(x+W*.1)<77?'#f9ce91':'#1c1422';
       c.fillRect(x,y,24+54*noise(j),8);
     }
     c.globalAlpha=1;
     
     c.fillStyle='#1c1422';
     for(let j=0;j<42;j++){
       const x=(noise(j)*2-1)*W;
       if(Math.abs(x)<W*.24)continue;
       const y=H*(.16+noise(j)*.57);
       c.beginPath();c.moveTo(x-46,37);c.lineTo(x,-y);c.lineTo(x+28,37);c.fill();
       c.globalAlpha=.5;c.fillRect(x-10,28,21,y*.73);c.globalAlpha=1;
     }
     c.fillStyle='#fde3ce';
     for(let i=0;i<72;i++)disc(noise(i)*2*W-W,-noise(i+32)*H,noise(i)*2);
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
 <section><canvas aria-label="A broken moon shivers on a lake." {@attach mount}></canvas></section>
 <div><small>Weather sketches　 /　14</small><h1>Mirage</h1></div>
 <footer><p>A broken moon shivers on a lake.</p><label>Breeze<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></footer>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #1c1422 l c h);color:#fde3ce;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,17.17vw,12rem)/1 'Archivo Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 section{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 footer{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#fde3ce;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 section{position:absolute;inset:0;z-index:-1}canvas{height:100%}div,footer{margin:0 -6vw;padding:0 6vw}div{background:linear-gradient(#1c1422,transparent);padding-block:5dvh 11dvh}footer{background:linear-gradient(transparent,#1c1422 72%);padding-block:13dvh 4dvh}main{padding-block:0}
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(8.83vw,16dvh)}
 footer{flex-direction:row;align-items:center;justify-content:space-between}div{text-align:right}
 }
</style>
