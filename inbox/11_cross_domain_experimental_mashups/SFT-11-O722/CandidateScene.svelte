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
     c.beginPath();c.rotate(-.33);c.fillStyle="#bdaadc";c.fillRect(-165,-302,329,606);
     c.fillStyle="#302b58";c.fillRect(-140,-280,280,560);
     c.fillStyle="#fcbeaa";
     for(let j=-6;j<=6;j++){
       c.fillRect(j*24-8,-335,13,82);c.fillRect(j*24-8,251,13,82);
     }
     c.rect(-140,-249,280,498);c.clip();
     for(let m=-8;m<=8;m++)for(let n=-8;n<=8;n++){
       const S=Math.sin(t*0.4+Math.hypot(m,n)*v);
       const grid=(m+n+20)%2;
       const ink=grid?"#e0c1f1":S>0?"#58528f":"#ffa5c1";
       c.save();
       c.translate(n*48+23*(m%2),m*48);
       c.fillStyle=ink;
       const bar=(x:number,y:number,a:number,b:number)=>c.fillRect(x-a*.5,y-b*.5,a,b);
       
       c.transform(1,.47*S,.31,1,0,0);bar(0,0,14,42);c.fillStyle="#e0c1f1";bar(-10,3,4,33);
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
 <section><canvas aria-label="A clutch of tilted prisms." {@attach mount}></canvas></section>
 <header><small>Textile tests　 /　22</small><h1>Quartz</h1></header>
 <aside><p>A clutch of tilted prisms.</p><label>Tension<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></aside>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #101121 l c h);color:#e0c1f1;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,17.17vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 section{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 aside{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#e0c1f1;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(8.83vw,16dvh)}
 header,aside{display:flex;flex-direction:row;align-items:center;justify-content:space-between}header{border-bottom:1px solid;padding-bottom:1.4rem}h1{font-size:10dvh}canvas{height:62dvh}
 }
</style>
