<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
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
     const noise=(n:number)=>Math.abs(Math.sin(n*351.132+1789)*3981.235)%1;
     const sky=c.createLinearGradient(0,-H,0,H);
     sky.addColorStop(0,'#1d2856');sky.addColorStop(.59,'#7591bd');sky.addColorStop(1,'#3c4e7c');
     c.fillStyle=sky;c.fillRect(-W,-H,W*2,H*2);
     const disc=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
     c.fillStyle='#fcae9b';
     disc(W*-0.1,-H*0.175,82);
     for(let j=0;j<9;j++){
       c.beginPath();c.moveTo(-W,H);
       for(let u=0;u<=132;u++){
          const x=W*(u/66-1);
          const q=x-t*(5+v*16)*(j+1);
          c.lineTo(x,-89+j*39+Math.abs(Math.sin(q*.009+j)*94)+32*noise(u+j*89));
       }
       c.lineTo(W,H);c.fillStyle=j%2?'#1d2856':'#3c4e7c';c.globalAlpha=.23+.084*j;c.fill();
     }
     c.globalAlpha=1;
     c.strokeStyle="#1d2856";c.lineWidth=4;for(let j=0;j<11;j++){const x=noise(j)*283-108,y=noise(j+57)*106-178;c.beginPath();c.moveTo(x-16,y);c.lineTo(x,y+5+Math.sin(t*5+j)*10);c.lineTo(x+16,y);c.stroke()}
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
 <figure><canvas aria-label="A flock grazes the peaks." {@attach mount}></canvas></figure>
 <div><small>Weather sketches　 /　17</small><h1>Blue hour</h1></div>
 <aside><p>A flock grazes the peaks.</p><label>Breeze<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></aside>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #1d2856 l c h);color:#f9e0dc;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:730 clamp(2.75rem,11.44vw,12rem)/1 'Bricolage Grotesque Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 figure{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 aside{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#f9e0dc;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 figure{position:absolute;inset:0;z-index:-1}canvas{height:100%}div,aside{margin:0 -6vw;padding:0 6vw}div{background:linear-gradient(#1d2856,transparent);padding-block:5dvh 11dvh}aside{background:linear-gradient(transparent,#1d2856 72%);padding-block:13dvh 4dvh}main{padding-block:0}
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(5.89vw,16dvh)}
 aside{flex-direction:row;align-items:center;justify-content:space-between}div{writing-mode:vertical-lr;margin-inline:0;margin-block:0;padding:6dvh 4vw;background:linear-gradient(90deg,#1d2856,transparent);position:absolute;top:0;bottom:0;left:0}h1{font-size:11dvh}aside{align-self:end;flex-direction:column;align-items:end;justify-content:end;margin-top:68dvh;text-align:right;background:none;position:relative}label,p{background:#1d2856;padding:.6em 1em}
 }
</style>
