<script lang="ts">
  import '@fontsource-variable/newsreader';
 import type { Attachment } from 'svelte/attachments';
 import { untrack } from 'svelte';
 let value=$state(43);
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
     const noise=(n:number)=>Math.abs(Math.sin(n*173+4417)*8295.7)%1;
     const pitch=.32+v*.42;
     const block=(x:number,y:number,size:number,height:number,id:number)=>{
       c.save();
       c.translate(x,y);
       const rise=size*pitch;
       c.fillStyle='#253461';
       c.beginPath();c.moveTo(-size,0);c.lineTo(0,rise);c.lineTo(size,0);c.lineTo(size,-height);c.lineTo(0,-height+rise);c.lineTo(-size,-height);c.fill();
       c.fillStyle='#57548d';
       c.beginPath();c.moveTo(-size,0);c.lineTo(0,rise);c.lineTo(0,-height+rise);c.lineTo(-size,-height);c.fill();
       c.fillStyle=id%5?'#ddb897':'#e5c5cb';
       c.beginPath();c.moveTo(-size,-height);c.lineTo(0,-height-rise*2.4);c.lineTo(size,-height);c.lineTo(0,rise-height);c.fill();
       for(let z=12;z<height-10;z+=12)for(let j=0;j<4;j++){c.fillStyle=noise(id+j+z+Math.floor(t*2))>.7?'#e5c5cb':'#161b3f';c.fillRect(j*6+2,rise*(1-j*.23)-z,3,6)}
       c.restore();
     };
     c.fillStyle="#57548d";c.beginPath();c.arc(-79,-69,165,0,7);c.fill();c.fillStyle="#e5c5cb";for(let i=0;i<62;i++)c.fillRect(noise(i)*540-270,noise(i+77)*161-255,2,2);
     c.translate(0,64);
     for(let sum=-6;sum<=6;sum++)for(let j=-3;j<=3;j++){
       const i=sum-j;if(i< -3||i>3)continue;
       const x=(i-j)*36,y=sum*36*pitch,id=(i+4)*9+j+5;
       const r=Math.hypot(i,j);
       block(x,y,36,11,id);
       if(i+j>1)continue;
       const h=Math.max(5,(r>2.5?57:14)+13*Math.sin(t*1.5+id));
       block(x,y-11,20,h,id);
       if(h>110)block(x,y-11-h,8,37,id+1);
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
 <figure><canvas aria-label="A sleepy harbor after sunset." {@attach mount}></canvas></figure>
 <article><small>City model　 /　21</small><h1>Nightfall</h1></article>
 <footer><p>A sleepy harbor after sunset.</p><label>Elevation<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></footer>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #161b3f l c h);color:#e5c5cb;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:570 clamp(2.75rem,11.44vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 figure{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 footer{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#e5c5cb;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(5.89vw,16dvh)}
 main{align-content:center;gap:2em}footer{align-items:start}figure{position:absolute;right:1vw;top:0;width:55%}canvas{height:100dvh}article{border-top:1px solid;padding-top:1rem;width:38vw}
 }
</style>
