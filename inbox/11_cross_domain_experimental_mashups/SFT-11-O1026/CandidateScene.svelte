<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
 import {onDestroy} from 'svelte';
 let playing=$state(false),tempo=$state(72);
 let device:AudioContext|undefined,analyser:AnalyserNode|undefined;
 let timer=0,index=0;
 const score=[0,7,7,9,2,4,9,9,0,7,4,14,7,12,7,2],spectrum=new Uint8Array(128);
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
     pan.pan.value=Math.sin(index*0.4)*.77;
     pan.connect(bus);
     for(const factor of [1,1.5]){
       const osc=ac.createOscillator(),gain=ac.createGain();
       osc.type=factor===1?'sine':'sine';
       osc.frequency.value=110*factor*2**(score[index%score.length]/12);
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
   const ctx=canvas.getContext('2d',{willReadFrequently:true})!;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   let raf=0,time=0,prev=0;
   function paint(ms:number){
     if(prev)time+=Math.min(.075,(ms-prev)*.001);
     prev=ms;
     analyser?.getByteFrequencyData(spectrum);
     const t=time*.59,v=analyser?Math.max(...spectrum)/255:.32+.13*Math.sin(t*2);
     const {cos,sin,PI}=Math;
     const size=Math.min(canvas.width,canvas.height)*.42;
     ctx.setTransform(size,0,0,size,canvas.width*.5,canvas.height*.5);
     ctx.clearRect(-6,-6,12,12);
     ctx.globalCompositeOperation='lighter';
     ctx.lineCap='round';
     for(let layer=0;layer<12;layer++){
       ctx.beginPath();
       for(let j=layer;j<260;j+=12){
       const u=j/260,a=u*PI*2;
       const band=analyser?spectrum[j%22]/255:v;
       const r=.81+.12*cos(t*3+a*6);
       ctx.moveTo(cos(a)*r,sin(a)*r);
       ctx.bezierCurveTo(-.9*sin(t+u),v,.4,-.4,cos(a+t)*(.22+band*.39),sin(a+t)*.4);
       }
       ctx.strokeStyle=['#263583','#d14c81','#fff3d3'][layer%3];
       ctx.globalAlpha=.46;
       ctx.lineWidth=.0029;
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
 <canvas {@attach stage} aria-label="Harmonic threads bow around a moving center."></canvas>
 <article><small>STEREO　/　01</small><h1>Silk Observatory</h1></article>
 <aside><p>Harmonic threads bow around a moving center.</p><button onclick={listen}>{playing?'Stop':'Listen'}</button>
 <label>{tempo} BPM<input type="range" min="60" max="168" bind:value={tempo}/></label></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;isolation:isolate;position:relative;display:grid;align-content:space-between;padding:4dvh 5vw;background:oklch(from #100f26 l c h);color:#fff3d3;font:500 16px/1.38 system-ui}
 canvas{position:absolute;z-index:-1;inset:0;width:100%;height:100%}
 h1{font:730 clamp(2.7rem,7.25vw,12rem)/.94 'Plus Jakarta Sans Variable',serif;margin:.18em 0 0;letter-spacing:-.047em}
 small{letter-spacing:.11em;font:12px monospace}
 aside{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem 1.2rem}
 p{width:100%;max-width:28ch;margin:0;font-size:clamp(1rem,1.4vw,1.8rem);text-wrap:balance}
 label{display:flex;align-items:center;gap:1rem;font:13px monospace}
 input{width:clamp(88px,23vw,256px);min-height:48px;accent-color:#fff3d3;cursor:pointer}
 button{font:inherit;color:#100f26;background:#fff3d3;border:0;min-height:48px;width:104px;border-radius:0px;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #fff3d3;outline-offset:4px}}
 @media(min-width:860px) and (orientation:landscape){aside{justify-content:end}p{margin-right:auto}input{width:14vw}article{text-align:right}h1{font-size:7dvh}aside{flex-direction:row-reverse}p{margin:0 0 0 auto;text-align:right}}
</style>
