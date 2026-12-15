<script lang="ts">
  import '@fontsource-variable/syne';
 import {onDestroy} from 'svelte';
 let playing=$state(false),tempo=$state(104);
 let device:AudioContext|undefined,analyser:AnalyserNode|undefined;
 let timer=0,index=0;
 const score=[0,5,7,12,3,5,3,10,0,7,5,15,5,12,7,3],spectrum=new Uint8Array(128);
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
     pan.pan.value=Math.sin(index*1.6)*.77;
     pan.connect(bus);
     for(const factor of [1,1.5]){
       const osc=ac.createOscillator(),gain=ac.createGain();
       osc.type=factor===1?'sine':'sine';
       osc.frequency.value=164.81*factor*2**(score[index%score.length]/12);
       gain.gain.setValueAtTime(0,t);
       gain.gain.linearRampToValueAtTime(.052/factor,t+.035);
       gain.gain.exponentialRampToValueAtTime(.0001,t+1.08);
       osc.connect(gain).connect(pan);
       osc.start();osc.stop(t+1.08);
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
     for(let j=0;j<860;j++){
       const u=j/860,a=u*PI*2,s=sin(a+t);
       const band=analyser?spectrum[j%22]/255:v;
       ctx.beginPath();
       const b=j%12*.5236+t*.32,r=.57+.11*sin(t+b*6);ctx.arc(r*cos(b)+(.31+v*.14)*cos(a+b),r*sin(b)+.26*sin(a+b),.006+.007*band,0,2*PI);
       ctx.strokeStyle=ctx.fillStyle=['#463452','#94a8dd','#ffffe1'][j%8===0?2:1];
       ctx.globalAlpha=.59;
       ctx.lineWidth=.003;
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
 <canvas {@attach stage} aria-label="Twelve satellites leave delicate traces."></canvas>
 <section><small>STEREO　/　17</small><h1>Moondust</h1></section>
 <footer><p>Twelve satellites leave delicate traces.</p><button onclick={listen}>{playing?'Stop':'Listen'}</button>
 <label>{tempo} BPM<input type="range" min="60" max="168" bind:value={tempo}/></label></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;isolation:isolate;position:relative;display:grid;align-content:space-between;padding:4dvh 5vw;background:oklch(from #130f18 l c h);color:#ffffe1;font:500 16px/1.38 system-ui}
 canvas{position:absolute;z-index:-1;inset:0;width:100%;height:100%}
 h1{font:730 clamp(2.7rem,14.5vw,12rem)/.94 'Syne Variable',serif;margin:.18em 0 0;letter-spacing:-.047em}
 small{letter-spacing:.11em;font:12px monospace}
 footer{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem 1.2rem}
 p{width:100%;max-width:28ch;margin:0;font-size:clamp(1rem,1.4vw,1.8rem);text-wrap:balance}
 label{display:flex;align-items:center;gap:1rem;font:13px monospace}
 input{width:clamp(88px,23vw,256px);min-height:48px;accent-color:#ffffe1;cursor:pointer}
 button{font:inherit;color:#130f18;background:#ffffe1;border:0;min-height:48px;width:104px;border-radius:28px;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #ffffe1;outline-offset:4px}}
 @media(min-width:860px) and (orientation:landscape){footer{justify-content:end}p{margin-right:auto}input{width:14vw}h1{font-size:9dvh}main{padding-inline:3vw}footer{border-top:1px solid;padding-top:1rem}}
</style>
