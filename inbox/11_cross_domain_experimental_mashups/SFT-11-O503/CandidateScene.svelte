<script lang="ts">
  import '@fontsource-variable/fraunces';
 import type { Attachment } from 'svelte/attachments';
 let active=$state(false);
 let pitch=$state(0);
 const melody=[12, 15, 14, 0, 5, 3, 8, 2];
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
     osc.frequency.value=165*2**((melody[index++%8]+pitch)/12);
     amp.gain.setValueAtTime(0,now);
     amp.gain.linearRampToValueAtTime(.064,now+.021);
     amp.gain.exponentialRampToValueAtTime(.0001,now+0.41);
     osc.connect(amp).connect(bus);
     osc.start(now);
     osc.stop(now+0.41);
   }
   note();
   timer=window.setInterval(note,343);
 }
 const music: Attachment<HTMLCanvasElement> = node=>{
   const c=node.getContext('2d')!;
   const spectrum=new Uint8Array(128);
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   
   let frame=0;
   const bar=(x:number,y:number,w:number,h:number)=>c.fillRect(x-w/2,y,w,h);
   function paint(ms:number){
     const t=motion.matches?.74:ms*.001;
     
     if(meter)meter.getByteFrequencyData(spectrum);
     c.clearRect(0,0,1040,900);
     for(let i=0;i<21;i++){
       const u=i/21;
       const peak=meter&&!motion.matches?spectrum[1+i%6]/255:0;
       const b=.53+.27*Math.sin(t*2.154+u*20+pitch*.14)+.178*Math.cos(u*17-t)+.25*peak;
       const ink=i%4===0?'#d6e4b0':b>.53?'#f5b93a':'#df7720';
       c.save();
       c.translate(520,450);c.scale(1.84,1.84);
       c.fillStyle=ink;
       c.translate(500*u-250,178);bar(0,-320*b,18,320*b);bar(0,-330*b,18,4);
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
 <div><span>organ pipes</span><h1>Basalt</h1></div>
 <figure><canvas width="1040" height="900" aria-label="organ pipes" {@attach music}></canvas></figure>
 <footer><button onclick={play} aria-pressed={active}>{active?'Stop':'Listen'}</button>
 <label>Pitch<input aria-label="Pitch in semitones" type="range" min="-7" max="12" bind:value={pitch}/></label></footer>
</main>
<style>
 main{font:500 15px system-ui;color:oklch(from #d6e4b0 l c h);background:#193a2c;position:relative;display:grid;align-content:space-between;min-height:100dvh;padding:5dvh 5vw;box-sizing:border-box;overflow:clip}
 div{display:grid;gap:1rem}
 span{font:500 clamp(.7rem,1vw,1rem) monospace;letter-spacing:.1em;text-transform:uppercase}
 h1{margin:0;font:570 clamp(3.8rem,20.833333333333332vw,14rem)/1 'Fraunces Variable',serif;letter-spacing:-.05em}
 figure{margin:0;display:grid;place-items:center}
 canvas{display:block;width:min(90vw,55dvh);height:auto}
 footer,label{display:flex;align-items:center;gap:.9em;justify-content:space-between}
 button{padding:0 1.45em;cursor:pointer;min-width:98px;min-height:50px;font:inherit;background:#d6e4b0;color:#193a2c;border:0;border-radius:8px}
 input{margin:0;cursor:pointer;accent-color:#d6e4b0;width:min(35vw,12rem);min-height:44px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid #d6e4b0;outline-offset:4px}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(9.5vw,18dvh)} div{text-align:right}main{justify-items:end}figure{position:absolute;left:3vw;top:10dvh}canvas{width:min(55vw,91dvh)} footer{flex-direction:column-reverse;align-items:end}}
</style>
