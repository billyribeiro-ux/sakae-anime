<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 import type { Attachment } from 'svelte/attachments';
 let active=$state(false);
 let pitch=$state(0);
 const melody=[2, 8, 10, 19, 17, 15, 7, 12];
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
     osc.frequency.value=220*2**((melody[index++%8]+pitch)/12);
     amp.gain.setValueAtTime(0,now);
     amp.gain.linearRampToValueAtTime(.064,now+.021);
     amp.gain.exponentialRampToValueAtTime(.0001,now+1.08);
     osc.connect(amp).connect(bus);
     osc.start(now);
     osc.stop(now+1.08);
   }
   note();
   timer=window.setInterval(note,187);
 }
 const music: Attachment<HTMLCanvasElement> = node=>{
   const c=node.getContext('2d')!;
   const spectrum=new Uint8Array(128);
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   
   let frame=0;
   const dot=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
   const bar=(x:number,y:number,w:number,h:number)=>c.fillRect(x-w/2,y,w,h);
   function paint(ms:number){
     const t=motion.matches?.74:ms*.001;
     const sin=Math.sin(t);
     if(meter)meter.getByteFrequencyData(spectrum);
     c.clearRect(0,0,1040,900);
     for(let i=0;i<18;i++){
       const u=i/18;
       const peak=meter&&!motion.matches?spectrum[1+i%6]/255:0;
       const b=.53+.27*Math.sin(t*3.117+u*14+pitch*.14)+.178*Math.cos(u*17-t)+.25*peak;
       const ink=i%5===0?'#431e17':b>.53?'#93482d':'#cd7a45';
       c.save();
       c.translate(520,450);c.scale(1.84,1.84);
       c.fillStyle=ink;
       c.translate(u*484-242,130);c.rotate(.21*sin);bar(0,-224*b,5,224*b);dot(0,-224*b,b*14+7);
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
 <div><span>dancing mallets</span><h1>Coda</h1></div>
 <section><canvas width="1040" height="900" aria-label="dancing mallets" {@attach music}></canvas></section>
 <article><button onclick={play} aria-pressed={active}>{active?'Stop':'Listen'}</button>
 <label>Pitch<input aria-label="Pitch in semitones" type="range" min="-7" max="12" bind:value={pitch}/></label></article>
</main>
<style>
 main{font:500 15px system-ui;color:oklch(from #431e17 l c h);background:#efdabb;position:relative;display:grid;align-content:space-between;min-height:100dvh;padding:5dvh 5vw;box-sizing:border-box;overflow:clip}
 div{display:grid;gap:1rem}
 span{font:500 clamp(.7rem,1vw,1rem) monospace;letter-spacing:.1em;text-transform:uppercase}
 h1{margin:0;font:400 clamp(3.8rem,22vw,14rem)/1 'Instrument Serif',serif;letter-spacing:-.05em}
 section{margin:0;display:grid;place-items:center}
 canvas{display:block;width:min(90vw,55dvh);height:auto}
 article,label{display:flex;align-items:center;gap:.9em;justify-content:space-between}
 button{padding:0 1.45em;cursor:pointer;min-width:98px;min-height:50px;font:inherit;background:#431e17;color:#efdabb;border:0;border-radius:8px}
 input{margin:0;cursor:pointer;accent-color:#431e17;width:min(35vw,12rem);min-height:44px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid #431e17;outline-offset:4px}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11vw,18dvh)} div{justify-items:center}article{border-top:1px solid;padding-top:2vh}canvas{width:63dvh}h1{font-size:14dvh}}
</style>
