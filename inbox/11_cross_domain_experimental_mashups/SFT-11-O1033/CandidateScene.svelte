<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 import {onDestroy} from 'svelte';
 let playing=$state(false),tempo=$state(149);
 let device:AudioContext|undefined,analyser:AnalyserNode|undefined;
 let timer=0,index=0;
 const score=[0,7,7,7,2,3,9,9,0,7,12,14,3,12,7,2],spectrum=new Uint8Array(128);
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
     pan.pan.value=Math.sin(index*0.925)*.77;
     pan.connect(bus);
     for(const factor of [1,4]){
       const osc=ac.createOscillator(),gain=ac.createGain();
       osc.type=factor===1?'triangle':'sine';
       osc.frequency.value=110*factor*2**(score[index%score.length]/12);
       gain.gain.setValueAtTime(0,t);
       gain.gain.linearRampToValueAtTime(.052/factor,t+.035);
       gain.gain.exponentialRampToValueAtTime(.0001,t+0.69);
       osc.connect(gain).connect(pan);
       osc.start();osc.stop(t+0.69);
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
     for(let j=0;j<640;j++){
       const u=j/640,a=u*PI*2,s=sin(a+t);
       const band=analyser?spectrum[j%22]/255:v;
       ctx.beginPath();
       ctx.arc(.89*sin(3*a+t),(.55+band*.4)*cos(4*a+t*.67),.008+.006*cos(a*8+t),0,2*PI);
       ctx.strokeStyle=ctx.fillStyle=['#254778','#44aae7','#fbf7ce'][j%4===0?2:1];
       ctx.globalAlpha=.85;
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
 <canvas {@attach stage} aria-label="Dots trace a changing Lissajous orbit."></canvas>
 <article><small>STEREO　/　08</small><h1>Comet</h1></article>
 <footer><p>Dots trace a changing Lissajous orbit.</p><button onclick={listen}>{playing?'Stop':'Listen'}</button>
 <label>{tempo} BPM<input type="range" min="60" max="168" bind:value={tempo}/></label></footer>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;overflow:clip;isolation:isolate;position:relative;display:grid;align-content:space-between;padding:4dvh 5vw;background:oklch(from #101932 l c h);color:#fbf7ce;font:500 16px/1.38 system-ui}
 canvas{position:absolute;z-index:-1;inset:0;width:100%;height:100%}
 h1{font:730 clamp(2.7rem,19vw,12rem)/.94 'Bricolage Grotesque Variable',serif;margin:.18em 0 0;letter-spacing:-.047em}
 small{letter-spacing:.11em;font:12px monospace}
 footer{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem 1.2rem}
 p{width:100%;max-width:28ch;margin:0;font-size:clamp(1rem,1.4vw,1.8rem);text-wrap:balance}
 label{display:flex;align-items:center;gap:1rem;font:13px monospace}
 input{width:clamp(88px,23vw,256px);min-height:48px;accent-color:#fbf7ce;cursor:pointer}
 button{font:inherit;color:#101932;background:#fbf7ce;border:0;min-height:48px;width:104px;border-radius:28px;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:2px solid #fbf7ce;outline-offset:4px}}
 @media(min-width:860px) and (orientation:landscape){footer{justify-content:end}p{margin-right:auto}input{width:14vw}main{align-content:center;gap:2rem;padding-right:64vw}canvas{width:69%;left:31%}footer{justify-content:start}p{width:100%}h1{font-size:7vw}}
</style>
