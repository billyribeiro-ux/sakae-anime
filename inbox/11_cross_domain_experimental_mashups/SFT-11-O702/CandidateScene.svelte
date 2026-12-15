<script lang="ts">
  import '@fontsource-variable/rethink-sans';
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
     c.beginPath();c.moveTo(-184,-239);c.lineTo(-77,-290);c.lineTo(-36,-228);
     c.lineTo(36,-228);c.lineTo(77,-290);c.lineTo(184,-239);
     c.lineTo(330,-97);c.lineTo(241,-10);c.lineTo(159,-74);
     c.lineTo(160,281);c.lineTo(-160,281);c.lineTo(-159,-74);c.lineTo(-241,-10);c.lineTo(-330,-97);
     c.closePath();c.fillStyle="#7f3841";c.fill();c.strokeStyle="#ffc99d";c.lineWidth=10;c.stroke();c.clip();
     for(let m=-8;m<=8;m++)for(let n=-8;n<=8;n++){
       const S=Math.sin(t*0.61+Math.hypot(m,n)*v);
       const grid=(m+n+20)%2;
       const ink=grid?Math.abs(m)<3?"#da527c":"#f8de9c":"#72355f";
       c.save();
       c.translate(n*48+23*(m%2),m*48);
       c.fillStyle=ink;
       const bar=(x:number,y:number,a:number,b:number)=>c.fillRect(x-a*.5,y-b*.5,a,b);
       
       c.rotate(.785);bar(0,0,30+8*S,30+8*S);c.strokeStyle="#3f1425";c.lineWidth=1.6;c.strokeRect(-19,-19,38,38);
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
 <section><canvas aria-label="Two sets of diamonds drift apart." {@attach mount}></canvas></section>
 <div><small>Textile tests　 /　02</small><h1>Argyle</h1></div>
 <footer><p>Two sets of diamonds drift apart.</p><label>Tension<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></footer>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #3f1425 l c h);color:#f8de9c;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,17.17vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 section{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 footer{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#f8de9c;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(8.83vw,16dvh)}
 main{grid-template-columns:62% 38%;align-content:center;align-items:center;padding:3vw}div{order:1;align-self:end}section{grid-row:span 2;order:0}canvas{height:87dvh}footer{align-self:start;margin-top:1em;align-items:start}
 }
</style>
