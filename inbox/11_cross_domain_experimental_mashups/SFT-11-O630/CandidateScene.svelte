<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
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
     const noise=(n:number)=>Math.abs(Math.sin(n*351.132+577)*3981.235)%1;
     const sky=c.createLinearGradient(0,-H,0,H);
     sky.addColorStop(0,'#121b25');sky.addColorStop(.59,'#346389');sky.addColorStop(1,'#0e2d42');
     c.fillStyle=sky;c.fillRect(-W,-H,W*2,H*2);
     const disc=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
     c.fillStyle='#9bd0d5';
     disc(W*-0.33,-H*0.43,39);
     for(let j=0;j<462;j++){const y=(noise(j)*2*H+t*(200+502*v))%(2*H)-H;const x=noise(j+97)*2*W-W;c.fillStyle="#ccebef";c.globalAlpha=.4;c.fillRect(x,y,1,49);if(y>97){c.strokeStyle="#9bd0d5";c.beginPath();c.ellipse(x,noise(j+36)*188+101,32,8,0,0,7);c.stroke()}}c.globalAlpha=1;c.fillStyle="#121b25";for(let i=0;i<141;i++)c.fillRect(W*(i/70-1),H*.54+43*Math.sin(i*.07)+noise(i)*23,2*W/70,H);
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
 <figure><canvas aria-label="The first downpour draws silver rings." {@attach mount}></canvas></figure>
 <div><small>Weather sketches　 /　05</small><h1>Monsoon</h1></div>
 <aside><p>The first downpour draws silver rings.</p><label>Breeze<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></aside>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #121b25 l c h);color:#ccebef;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:400 clamp(2.75rem,14.71vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 figure{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 aside{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#ccebef;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 figure{position:absolute;inset:0;z-index:-1}canvas{height:100%}div,aside{margin:0 -6vw;padding:0 6vw}div{background:linear-gradient(#121b25,transparent);padding-block:5dvh 11dvh}aside{background:linear-gradient(transparent,#121b25 72%);padding-block:13dvh 4dvh}main{padding-block:0}
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(7.57vw,16dvh)}
 aside{flex-direction:row;align-items:center;justify-content:space-between}div{writing-mode:vertical-lr;margin-inline:0;margin-block:0;padding:6dvh 4vw;background:linear-gradient(90deg,#121b25,transparent);position:absolute;top:0;bottom:0;left:0}h1{font-size:11dvh}aside{align-self:end;flex-direction:column;align-items:end;justify-content:end;margin-top:68dvh;text-align:right;background:none;position:relative}label,p{background:#121b25;padding:.6em 1em}
 }
</style>
