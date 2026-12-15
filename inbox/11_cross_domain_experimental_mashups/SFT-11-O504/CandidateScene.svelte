<script lang="ts">
  import '@fontsource-variable/archivo';
 import type { Attachment } from 'svelte/attachments';
 let active=$state(false);
 let pitch=$state(0);
 const melody=[10, 8, 5, 3, 19, 7, 17, 14];
 let ctx:AudioContext|undefined;
 let meter:AnalyserNode|undefined;
 let timer=0;
 function stop(){
   clearInterval(timer);
   active=false;
   meter=undefined;
   void ctx?.close();
   ctx=undefined;
 }
 function play(){
   if(ctx){stop();return;}
   const synth=new AudioContext();
   void synth.resume();
   ctx=synth;
   active=true;
   const bus=synth.createAnalyser();
   bus.fftSize=256;
   bus.connect(synth.destination);
   meter=bus;
   let index=0;
   function note(){
     const now=synth.currentTime;
     const osc=synth.createOscillator(),amp=synth.createGain();
     osc.type='sine';
     osc.frequency.value=196*2**((melody[index++%8]+pitch)/12);
     amp.gain.setValueAtTime(0,now);
     amp.gain.linearRampToValueAtTime(.064,now+.021);
     amp.gain.exponentialRampToValueAtTime(.0001,now+0.83);
     osc.connect(amp).connect(bus);
     osc.start(now);
     osc.stop(now+0.83);
   }
   note();
   timer=window.setInterval(note,361);
 }
 const music: Attachment<HTMLCanvasElement> = node=>{
   const c=node.getContext('2d')!;
   const spectrum=new Uint8Array(128);
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   const TAU=2*Math.PI;
   let frame=0;
   function paint(ms:number){
     const t=motion.matches?.74:ms*.001;
     const sin=Math.sin(t);
     if(meter)meter.getByteFrequencyData(spectrum);
     c.clearRect(0,0,1040,900);
     for(let i=0;i<19;i++){
       const u=i/19;
       const peak=meter&&!motion.matches?spectrum[1+i%6]/255:0;
       const b=.53+.27*Math.sin(t*3.304+u*24+pitch*.14)+.178*Math.cos(u*17-t)+.25*peak;
       const ink=i%5===0?'#170f19':b>.53?'#fad875':'#fdeec4';
       c.save();
       c.translate(520,450);c.scale(1.84,1.84);
       c.fillStyle=ink;
       c.rotate(.57*sin+u*2.3);c.strokeStyle=ink;c.lineWidth=6;c.beginPath();c.ellipse(0,u*210-105,125+77*b,27,0,0,TAU);c.stroke();
       c.restore();
     }
     frame=requestAnimationFrame(paint);
   }
   const sync=()=>{cancelAnimationFrame(frame);if(document.hidden)stop();else frame=requestAnimationFrame(paint)};
   sync();
   document.addEventListener('visibilitychange',sync);
   return ()=>{stop();cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',sync)};
 };
</script>
<main>
 <header><span>a coiled spring</span><h1>Twist</h1></header>
 <section><canvas width="1040" height="900" aria-label="a coiled spring" {@attach music}></canvas></section>
 <article><button onclick={play} aria-pressed={active}>{active?'Stop':'Listen'}</button>
 <label>Pitch<input aria-label="Pitch in semitones" type="range" min="-7" max="12" bind:value={pitch}/></label></article>
</main>
<style>
 main{font:500 15px system-ui;color:oklch(from #170f19 l c h);background:#e84e1c;position:relative;display:grid;align-content:space-between;min-height:100dvh;padding:5dvh 5vw;box-sizing:border-box;overflow:clip}
 header{display:grid;gap:1rem}
 span{font:500 clamp(.7rem,1vw,1rem) monospace;letter-spacing:.1em;text-transform:uppercase}
 h1{margin:0;font:730 clamp(3.8rem,22vw,14rem)/1 'Archivo Variable',serif;letter-spacing:-.05em}
 section{margin:0;display:grid;place-items:center}
 canvas{display:block;width:min(90vw,55dvh);height:auto}
 article,label{display:flex;align-items:center;gap:.9em;justify-content:space-between}
 button{padding:0 1.45em;cursor:pointer;min-width:98px;min-height:50px;font:inherit;background:#170f19;color:#e84e1c;border:0;border-radius:0px}
 input{margin:0;cursor:pointer;accent-color:#170f19;width:min(35vw,12rem);min-height:44px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid #170f19;outline-offset:4px}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11vw,18dvh)} header{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr auto;align-content:center}canvas{width:min(50vw,89dvh)}article{flex-direction:column;justify-content:center}label{flex-direction:column}h1{font-size:13dvh}}
</style>
