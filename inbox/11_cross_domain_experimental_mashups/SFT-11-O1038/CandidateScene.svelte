<script lang="ts">
  import '@fontsource-variable/newsreader';
 import {onDestroy} from 'svelte';
 let playing=$state(false),tempo=$state(96);
 let device:AudioContext|undefined,analyser:AnalyserNode|undefined;
 let timer=0,index=0;
 const score=[0,3,7,7,2,3,9,9,0,7,9,14,9,12,7,2],spectrum=new Uint8Array(128);
 function stop(){
   clearTimeout(timer);playing=false;index=0;
   void device?.close();device=undefined;analyser=undefined;
 }
 function listen(){
   if(playing){stop();return}
   const ac=new AudioContext();
   device=ac;void ac.resume();
   const bus=ac.createAnalyser();
   analyser=bus;bus.fftSize=256;bus.connect(ac.destination);
   playing=true;
   function play(){
     const t=ac.currentTime;
     const pan=ac.createStereoPanner();
     pan.pan.value=Math.sin(index*1.2999999999999998)*.77;
     pan.connect(bus);
     for(const factor of [1,1.5]){
       const osc=ac.createOscillator(),gain=ac.createGain();
       osc.type=factor===1?'sine':'sine';
       osc.frequency.value=220*factor*2**(score[index%score.length]/12);
       gain.gain.setValueAtTime(0,t);
       gain.gain.linearRampToValueAtTime(.052/factor,t+.035);
       gain.gain.exponentialRampToValueAtTime(.0001,t+0.56);
       osc.connect(gain).connect(pan);
       osc.start();osc.stop(t+0.56);
     }
     index++;timer=window.setTimeout(play,30000/tempo);
   }
   play();
 }
 onDestroy(stop);
 function stage(canvas:HTMLCanvasElement){
   const ctx=canvas.getContext('2d')!;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   let raf=0,time=0,prev=0;
   function paint(ms:number){
     if(prev)time+=Math.min(.075,(ms-prev)*.001);
     prev=ms;
     analyser?.getByteFrequencyData(spectrum);
     const t=time*.59,v=analyser?Math.max(...spectrum)/255:.32+.13*Math.sin(t*2);
     const {cos,sin,PI,pow,abs}=Math;
     const size=Math.min(canvas.width,canvas.height)*.42;
     ctx.setTransform(size,0,0,size,canvas.width*.5,canvas.height*.5);
     ctx.clearRect(-6,-6,12,12);
     ctx.globalCompositeOperation='lighter';
     ctx.lineCap='round';
     for(let j=0;j<50;j++){
       const u=j/50,a=u*PI*2,s=sin(a+t);
       const band=analyser?spectrum[j%22]/255:v;
       ctx.beginPath();
       const b=a*.34-.93+.28*cos(t);ctx.moveTo(-.18,.81);ctx.lineTo(1.02*sin(b),-.28-.41*cos(b)-.26*band);ctx.lineTo(.96*sin(b+.1),-.34-.25*band);ctx.closePath();
       ctx.strokeStyle=ctx.fillStyle=['#0c585b','#57efdb','#fff4d7'][j%5===0?1:0];
       ctx.globalAlpha=.36;
       ctx.lineWidth=.004;
       ctx.fill();
     }
     if(!reduce.matches&&!document.hidden)raf=requestAnimationFrame(paint);
   }
   function fit(){
     cancelAnimationFrame(raf);
     canvas.width=Math.round(canvas.clientWidth*Math.min(1.5,devicePixelRatio));
     canvas.height=Math.round(canvas.clientHeight*Math.min(1.5,devicePixelRatio));
     prev=0;paint(performance.now());
   }
   const observer=new ResizeObserver(fit);
   observer.observe(canvas);
   reduce.addEventListener('change',fit);
   document.addEventListener('visibilitychange',fit);
   fit();
   return ()=>{cancelAnimationFrame(raf);observer.disconnect();reduce.removeEventListener('change',fit);document.removeEventListener('visibilitychange',fit)};
 }
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<main>
 <canvas {@attach stage} aria-label="A folded fan lifts in the wind."></canvas>
 <article><small>STEREO　/　13</small><h1>Sails</h1></article>
 <aside><p>A folded fan lifts in the wind.</p><button onclick={listen}>{playing?'Stop':'Listen'}</button>
 <label>{tempo} BPM<input type="range" min="60" max="168" bind:value={tempo}/></label></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;isolation:isolate;position:relative;display:grid;align-content:space-between;padding:4dvh 5vw;background:oklch(from #081d24 l c h);color:#fff4d7;font:500 16px/1.38 system-ui}
 canvas{position:absolute;z-index:-1;inset:0;width:100%;height:100%}
 h1{font:570 clamp(2.7rem,19vw,12rem)/.94 'Newsreader Variable',serif;margin:.18em 0 0;letter-spacing:-.047em}
 small{letter-spacing:.11em;font:12px monospace}
 aside{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem 1.2rem}
 p{width:100%;max-width:28ch;margin:0;font-size:clamp(1rem,1.4vw,1.8rem);text-wrap:balance}
 label{display:flex;align-items:center;gap:1rem;font:13px monospace}
 input{width:clamp(88px,23vw,256px);min-height:48px;accent-color:#fff4d7;cursor:pointer}
 button{font:inherit;color:#081d24;background:#fff4d7;border:0;min-height:48px;width:104px;border-radius:0px;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #fff4d7;outline-offset:4px}}
 @media(min-width:860px) and (orientation:landscape){aside{justify-content:end}p{margin-right:auto}input{width:14vw}article{text-align:right}h1{font-size:7dvh}aside{flex-direction:row-reverse}p{margin:0 0 0 auto;text-align:right}}
</style>
