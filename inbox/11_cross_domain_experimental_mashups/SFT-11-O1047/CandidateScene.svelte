<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 import {onDestroy} from 'svelte';
 let playing=$state(false),tempo=$state(135);
 let device:AudioContext|undefined,analyser:AnalyserNode|undefined;
 let timer=0,index=0;
 const score=[0,3,7,15,3,5,10,10,0,7,7,15,5,12,7,3],spectrum=new Uint8Array(128);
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
     pan.pan.value=Math.sin(index*1.975)*.77;
     pan.connect(bus);
     for(const factor of [1,2]){
       const osc=ac.createOscillator(),gain=ac.createGain();
       osc.type=factor===1?'triangle':'sine';
       osc.frequency.value=110*factor*2**(score[index%score.length]/12);
       gain.gain.setValueAtTime(0,t);
       gain.gain.linearRampToValueAtTime(.052/factor,t+.035);
       gain.gain.exponentialRampToValueAtTime(.0001,t+0.95);
       osc.connect(gain).connect(pan);
       osc.start();osc.stop(t+0.95);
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
     for(let j=0;j<76;j++){
       const u=j/76,a=u*PI*2,s=sin(a+t);
       const band=analyser?spectrum[j%22]/255:v;
       ctx.beginPath();
       const x=u*1.94-.97,y=.17*sin(j*2.22+t)-band*.8;ctx.moveTo(x,.79);ctx.quadraticCurveTo(x,.1,x+.23*s,y);ctx.lineTo(x+.14*s,y-.22);
       ctx.strokeStyle=ctx.fillStyle=['#496537','#c7ed50','#fff8ea'][j%11===0?2:j%2];
       ctx.globalAlpha=.66;
       ctx.lineWidth=.012;
       ctx.stroke();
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
 <canvas {@attach stage} aria-label="A stand of luminous reeds leans into each chord."></canvas>
 <header><small>STEREO　/　22</small><h1>Reed</h1></header>
 <aside><p>A stand of luminous reeds leans into each chord.</p><button onclick={listen}>{playing?'Stop':'Listen'}</button>
 <label>{tempo} BPM<input type="range" min="60" max="168" bind:value={tempo}/></label></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;isolation:isolate;position:relative;display:grid;align-content:space-between;padding:4dvh 5vw;background:oklch(from #111e17 l c h);color:#fff8ea;font:500 16px/1.38 system-ui}
 canvas{position:absolute;z-index:-1;inset:0;width:100%;height:100%}
 h1{font:400 clamp(2.7rem,19vw,12rem)/.94 'Instrument Serif',serif;margin:.18em 0 0;letter-spacing:-.047em}
 small{letter-spacing:.11em;font:12px monospace}
 aside{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem 1.2rem}
 p{width:100%;max-width:28ch;margin:0;font-size:clamp(1rem,1.4vw,1.8rem);text-wrap:balance}
 label{display:flex;align-items:center;gap:1rem;font:13px monospace}
 input{width:clamp(88px,23vw,256px);min-height:48px;accent-color:#fff8ea;cursor:pointer}
 button{font:inherit;color:#111e17;background:#fff8ea;border:0;min-height:48px;width:104px;border-radius:0px;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #fff8ea;outline-offset:4px}}
 @media(min-width:860px) and (orientation:landscape){aside{justify-content:end}p{margin-right:auto}input{width:14vw}main{padding-left:67vw;align-content:center;gap:7dvh}canvas{width:66%}h1{font-size:7vw}aside{justify-content:start;flex-direction:column;align-items:start}}
</style>
