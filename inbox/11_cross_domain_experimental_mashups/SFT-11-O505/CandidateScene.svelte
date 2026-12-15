<script lang="ts">
  import '@fontsource-variable/syne';
 import type { Attachment } from 'svelte/attachments';
 let active=$state(false);
 let pitch=$state(0);
 const melody=[17, 2, 0, 7, 5, 19, 10, 15];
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
     osc.type='triangle';
     osc.frequency.value=220*2**((melody[index++%8]+pitch)/12);
     amp.gain.setValueAtTime(0,now);
     amp.gain.linearRampToValueAtTime(.064,now+.021);
     amp.gain.exponentialRampToValueAtTime(.0001,now+0.95);
     osc.connect(amp).connect(bus);
     osc.start(now);
     osc.stop(now+0.95);
   }
   note();
   timer=window.setInterval(note,444);
 }
 const music: Attachment<HTMLCanvasElement> = node=>{
   const c=node.getContext('2d')!;
   const spectrum=new Uint8Array(128);
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   const TAU=2*Math.PI;
   let frame=0;
   const dot=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
   const bar=(x:number,y:number,w:number,h:number)=>c.fillRect(x-w/2,y,w,h);
   function paint(ms:number){
     const t=motion.matches?.74:ms*.001;
     
     if(meter)meter.getByteFrequencyData(spectrum);
     c.clearRect(0,0,1040,900);
     for(let i=0;i<28;i++){
       const u=i/28;
       const peak=meter&&!motion.matches?spectrum[1+i%6]/255:0;
       const b=.53+.27*Math.sin(t*1.774+u*19+pitch*.14)+.178*Math.cos(u*17-t)+.25*peak;
       const ink=i%2===0?'#7bcef1':b>.53?'#418bfd':'#edf8fa';
       c.save();
       c.translate(520,450);c.scale(1.84,1.84);
       c.fillStyle=ink;
       c.rotate(TAU*u/2);bar(0,-219,5,430);c.translate(0,165*b);dot(0,0,b*29+3);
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
 <aside><span>crystal refractions</span><h1>Glass</h1></aside>
 <figure><canvas width="1040" height="900" aria-label="crystal refractions" {@attach music}></canvas></figure>
 <footer><button onclick={play} aria-pressed={active}>{active?'Stop':'Listen'}</button>
 <label>Pitch<input aria-label="Pitch in semitones" type="range" min="-7" max="12" bind:value={pitch}/></label></footer>
</main>
<style>
 main{font:500 15px system-ui;color:oklch(from #7bcef1 l c h);background:#0a1728;position:relative;display:grid;align-content:space-between;min-height:100dvh;padding:5dvh 5vw;box-sizing:border-box;overflow:clip}
 aside{display:grid;gap:1rem}
 span{font:500 clamp(.7rem,1vw,1rem) monospace;letter-spacing:.1em;text-transform:uppercase}
 h1{margin:0;font:730 clamp(3.8rem,22vw,14rem)/1 'Syne Variable',serif;letter-spacing:-.05em}
 figure{margin:0;display:grid;place-items:center}
 canvas{display:block;width:min(90vw,55dvh);height:auto}
 footer,label{display:flex;align-items:center;gap:.9em;justify-content:space-between}
 button{padding:0 1.45em;cursor:pointer;min-width:98px;min-height:50px;font:inherit;background:#7bcef1;color:#0a1728;border:0;border-radius:99px}
 input{margin:0;cursor:pointer;accent-color:#7bcef1;width:min(35vw,12rem);min-height:44px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid #7bcef1;outline-offset:4px}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11vw,18dvh)} main{align-content:center;gap:1em}figure{position:absolute;right:2vw;top:8dvh}canvas{width:min(56vw,94dvh)}footer{flex-direction:column;align-items:start}aside{border-top:2px solid;padding:1em 0;width:34vw}}
</style>
