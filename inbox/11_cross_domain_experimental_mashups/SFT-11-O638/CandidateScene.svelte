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
     const noise=(n:number)=>Math.abs(Math.sin(n*351.132+1385)*3981.235)%1;
     const sky=c.createLinearGradient(0,-H,0,H);
     sky.addColorStop(0,'#241b37');sky.addColorStop(.59,'#946aaa');sky.addColorStop(1,'#443058');
     c.fillStyle=sky;c.fillRect(-W,-H,W*2,H*2);
     const disc=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
     c.fillStyle='#eaccf8';
     disc(W*0.52,-H*0.26,39);
     for(let i=0;i<68;i++){
       const x=(noise(i)*2-1)*W, h=H*(.18+noise(i+61)*1.14);
       const sway=h*(v+.07)*Math.sin(2*t+x*.009)*.62;
       const y=H-h+Math.abs(sway)*.33;
       c.beginPath();c.moveTo(x,H);c.quadraticCurveTo(x,H-h*.6,x+sway,y);c.lineWidth=4;
       c.strokeStyle=i%4?'#241b37':'#443058';c.stroke();
       c.fillStyle=i%5?'#eaccf8':'#f8ddfc';
       if(i%3===0){disc(x+sway,y,20);c.fillStyle="#f8ddfc";disc(x+sway-7,y-6,7)}
     }
     c.globalAlpha=.85;c.strokeStyle='#f8ddfc';c.lineWidth=3;
     c.save();c.translate(-60,-78);c.rotate(.25*Math.sin(t));
     for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.beginPath();c.ellipse(80,0,79,38,.2,0,7);c.stroke()} c.restore();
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
 <figure><canvas aria-label="Beads of water bend the stems." {@attach mount}></canvas></figure>
 <header><small>Weather sketches　 /　13</small><h1>Dewdrop</h1></header>
 <footer><p>Beads of water bend the stems.</p><label>Breeze<input type="range" value={value} oninput={event=>{value=+event.currentTarget.value;update()}}/></label></footer>
</main>
<style>
 main{position:relative;display:grid;align-content:space-between;min-height:100dvh;overflow:clip;background:oklch(from #241b37 l c h);color:#f8ddfc;box-sizing:border-box;font:500 15px system-ui;padding:5dvh 6vw;gap:1rem;isolation:isolate}
 h1{margin:.12em 0 0;font:570 clamp(2.75rem,14.71vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.052em}
 small{font:500 clamp(.66rem,.94vw,1rem) monospace;letter-spacing:.08em;text-transform:uppercase}
 p{font-size:clamp(1rem,1.4vw,1.42rem);margin:0;max-width:29ch;text-wrap:balance}
 figure{order:1;margin:0}
 canvas{width:100%;display:block;height:51dvh}
 footer{order:2;display:flex;flex-direction:column;gap:1.4em}
 label{display:flex;align-items:center;justify-content:space-between;font:500 .95rem system-ui;gap:1.2em;cursor:pointer}
 input{width:min(43vw,183px);min-height:46px;accent-color:#f8ddfc;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.34)}}
 figure{position:absolute;inset:0;z-index:-1}canvas{height:100%}header,footer{margin:0 -6vw;padding:0 6vw}header{background:linear-gradient(#241b37,transparent);padding-block:5dvh 11dvh}footer{background:linear-gradient(transparent,#241b37 72%);padding-block:13dvh 4dvh}main{padding-block:0}
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(7.57vw,16dvh)}
 footer{flex-direction:row;align-items:center;justify-content:space-between}header{writing-mode:vertical-lr;margin-inline:0;margin-block:0;padding:6dvh 4vw;background:linear-gradient(90deg,#241b37,transparent);position:absolute;top:0;bottom:0;left:0}h1{font-size:11dvh}footer{align-self:end;flex-direction:column;align-items:end;justify-content:end;margin-top:68dvh;text-align:right;background:none;position:relative}label,p{background:#241b37;padding:.6em 1em}
 }
</style>
