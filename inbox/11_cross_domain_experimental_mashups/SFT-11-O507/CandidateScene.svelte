<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 import type { Attachment } from 'svelte/attachments';
 let active=$state(false);
 let pitch=$state(0);
 const melody=[10, 14, 17, 2, 3, 5, 15, 12];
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
     osc.frequency.value=130.81*2**((melody[index++%8]+pitch)/12);
     amp.gain.setValueAtTime(0,now);
     amp.gain.linearRampToValueAtTime(.064,now+.021);
     amp.gain.exponentialRampToValueAtTime(.0001,now+0.31);
     osc.connect(amp).connect(bus);
     osc.start(now);
     osc.stop(now+0.31);
   }
   note();
   timer=window.setInterval(note,224);
 }
 const music: Attachment<HTMLCanvasElement> = node=>{
   const c=node.getContext('2d')!;
   const spectrum=new Uint8Array(128);
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   
   let frame=0;
   const dot=(x:number,y:number,r:number)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
   function paint(ms:number){
     const t=motion.matches?.74:ms*.001;
     const sin=Math.sin(t);
     if(meter)meter.getByteFrequencyData(spectrum);
     c.clearRect(0,0,1040,900);
     for(let i=0;i<20;i++){
       const u=i/20;
       const peak=meter&&!motion.matches?spectrum[1+i%6]/255:0;
       const b=.53+.27*Math.sin(t*2.737+u*9+pitch*.14)+.178*Math.cos(u*17-t)+.25*peak;
       const ink=i%4===0?'#34182f':b>.53?'#602d69':'#c56db1';
       c.save();
       c.translate(520,450);c.scale(1.84,1.84);
       c.fillStyle=ink;
       c.translate(425*u-210,0);for(let j=0;j<11;j++)dot(0,34*j-170,2+9*Math.abs(Math.sin(b*4+j*.32)));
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
 <header><span>tambourine bells</span><h1>Fleck</h1></header>
 <figure><canvas width="1040" height="900" aria-label="tambourine bells" {@attach music}></canvas></figure>
 <footer><button onclick={play} aria-pressed={active}>{active?'Stop':'Listen'}</button>
 <label>Pitch<input aria-label="Pitch in semitones" type="range" min="-7" max="12" bind:value={pitch}/></label></footer>
</main>
<style>
 main{font:500 15px system-ui;color:oklch(from #34182f l c h);background:#e4def5;position:relative;display:grid;align-content:space-between;min-height:100dvh;padding:5dvh 5vw;box-sizing:border-box;overflow:clip}
 header{display:grid;gap:1rem}
 span{font:500 clamp(.7rem,1vw,1rem) monospace;letter-spacing:.1em;text-transform:uppercase}
 h1{margin:0;font:730 clamp(3.8rem,22vw,14rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.05em}
 figure{margin:0;display:grid;place-items:center}
 canvas{display:block;width:min(90vw,55dvh);height:auto}
 footer,label{display:flex;align-items:center;gap:.9em;justify-content:space-between}
 button{padding:0 1.45em;cursor:pointer;min-width:98px;min-height:50px;font:inherit;background:#34182f;color:#e4def5;border:0;border-radius:0px}
 input{margin:0;cursor:pointer;accent-color:#34182f;width:min(35vw,12rem);min-height:44px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid #34182f;outline-offset:4px}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11vw,18dvh)} header{justify-items:center}footer{border-top:1px solid;padding-top:2vh}canvas{width:63dvh}h1{font-size:14dvh}}
</style>
