<script lang="ts">
  import '@fontsource-variable/newsreader';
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
     const noise=(n:number)=>Math.abs(Math.sin(n*351.132+173)*3981.235)%1;
     const sky=c.createLinearGradient(0,-H,0,H);
     sky.addColorStop(0,'#182737');sky.addColorStop(.59,'#84a8b9');sky.addColorStop(1,'#304550');
     c.fillStyle=sky;c.fillRect(-W,-H,W*2,H*2);
     const disc=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
     c.fillStyle='#e9c59a';
     disc(W*-0.45,-H*0.09,82);
     for(let j=0;j<26;j++){
       c.save();
       c.translate((noise(j+51)*2-1)*W,H);
       c.scale(.45+noise(j+19)*.97,.48+.9*noise(j));
       c.fillStyle=j<12?'#304550':'#182737';
       for(let j=0;j<6;j++){c.beginPath();c.moveTo(0,-432+j*66);c.lineTo(-69-j*7,-287+j*66);c.lineTo(69+j*7,-287+j*66);c.fill()}
       c.restore();
     }
     for(let i=0;i<224;i++){
       const x=(noise(i)*2-1)*W+58*Math.sin(i+t*(v+.5));
       const y=((noise(i+99)*2*H+t*(27+72*v)*(1+noise(i)))%(2*H)-H)*1;
       c.save();c.translate(x,y);c.rotate(i+t);c.fillStyle=i%3?'#e9c59a':'#ffffff';
       disc(0,0,1+i%4);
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
 <figure><canvas aria-label="Snow drifts between the pines." {@attach mount}></canvas></figure>
 <header><small>Weather sketches　 /　01</small><h1>First thaw</h1></header>
 <footer><p>Snow drifts between the pines.</p><label>Breeze<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></footer>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #182737 l c h);color:#ffffff;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:570 clamp(2.75rem,10.3vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 figure{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 footer{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#ffffff;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 figure{position:absolute;inset:0;z-index:-1}canvas{height:100%}header,footer{margin:0 -6vw;padding:0 6vw}header{background:linear-gradient(#182737,transparent);padding-block:5dvh 11dvh}footer{background:linear-gradient(transparent,#182737 72%);padding-block:13dvh 4dvh}main{padding-block:0}
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(5.3vw,16dvh)}
 footer{flex-direction:row;align-items:center;justify-content:space-between}header{text-align:right}
 }
</style>
