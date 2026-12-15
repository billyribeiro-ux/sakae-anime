<script lang="ts">
  import '@fontsource-variable/newsreader';
 import type { Attachment } from 'svelte/attachments';
 let active=$state(false);
 let pitch=$state(0);
 const melody=[0, 7, 3, 12, 8, 14, 10, 19];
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
     osc.frequency.value=246*2**((melody[index++%8]+pitch)/12);
     amp.gain.setValueAtTime(0,now);
     amp.gain.linearRampToValueAtTime(.064,now+.021);
     amp.gain.exponentialRampToValueAtTime(.0001,now+0.73);
     osc.connect(amp).connect(bus);
     osc.start(now);
     osc.stop(now+0.73);
   }
   note();
   timer=window.setInterval(note,420);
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
     for(let i=0;i<29;i++){
       const u=i/29;
       const peak=meter&&!motion.matches?spectrum[1+i%6]/255:0;
       const b=.53+.27*Math.sin(t*2.818+u*22+pitch*.14)+.178*Math.cos(u*17-t)+.25*peak;
       const ink=i%3===0?'#ffece0':b>.53?'#d2a45c':'#957747';
       c.save();
       c.translate(520,450);c.scale(1.84,1.84);
       c.fillStyle=ink;
       c.rotate(TAU*u);bar(0,54,13,b*160);dot(0,54+166*b,6);bar(0,21,4,29);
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
 <div><span>the spokes of a gong</span><h1>Copper</h1></div>
 <section><canvas width="1040" height="900" aria-label="the spokes of a gong" {@attach music}></canvas></section>
 <article><button onclick={play} aria-pressed={active}>{active?'Stop':'Listen'}</button>
 <label>Pitch<input aria-label="Pitch in semitones" type="range" min="-7" max="12" bind:value={pitch}/></label></article>
</main>
<style>
 main{font:500 15px system-ui;color:oklch(from #ffece0 l c h);background:#211a24;position:relative;display:grid;align-content:space-between;min-height:100dvh;padding:5dvh 5vw;box-sizing:border-box;overflow:clip}
 div{display:grid;gap:1rem}
 span{font:500 clamp(.7rem,1vw,1rem) monospace;letter-spacing:.1em;text-transform:uppercase}
 h1{margin:0;font:570 clamp(3.8rem,20.833333333333332vw,14rem)/1 'Newsreader Variable',serif;letter-spacing:-.05em}
 section{margin:0;display:grid;place-items:center}
 canvas{display:block;width:min(90vw,55dvh);height:auto}
 article,label{display:flex;align-items:center;gap:.9em;justify-content:space-between}
 button{padding:0 1.45em;cursor:pointer;min-width:98px;min-height:50px;font:inherit;background:#ffece0;color:#211a24;border:0;border-radius:8px}
 input{margin:0;cursor:pointer;accent-color:#ffece0;width:min(35vw,12rem);min-height:44px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid #ffece0;outline-offset:4px}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(9.5vw,18dvh)} main{grid-template-columns:43% 57%;align-items:center;align-content:center}section{grid-row:1 / span 2;grid-column:2}canvas{width:min(49vw,90dvh)}article{align-self:start;max-width:34vw}input{width:14vw}}
</style>
