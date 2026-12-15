<script lang="ts">
  import '@fontsource-variable/fraunces';
 import type { Attachment } from 'svelte/attachments';
 let active=$state(false);
 let pitch=$state(0);
 const melody=[7, 19, 15, 3, 17, 2, 5, 8];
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
     osc.frequency.value=147*2**((melody[index++%8]+pitch)/12);
     amp.gain.setValueAtTime(0,now);
     amp.gain.linearRampToValueAtTime(.064,now+.021);
     amp.gain.exponentialRampToValueAtTime(.0001,now+1.16);
     osc.connect(amp).connect(bus);
     osc.start(now);
     osc.stop(now+1.16);
   }
   note();
   timer=window.setInterval(note,186);
 }
 const music: Attachment<HTMLCanvasElement> = node=>{
   const c=node.getContext('2d')!;
   const spectrum=new Uint8Array(128);
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   
   let frame=0;
   const bar=(x:number,y:number,w:number,h:number)=>c.fillRect(x-w/2,y,w,h);
   function paint(ms:number){
     const t=motion.matches?.74:ms*.001;
     const sin=Math.sin(t);
     if(meter)meter.getByteFrequencyData(spectrum);
     c.clearRect(0,0,1040,900);
     for(let i=0;i<29;i++){
       const u=i/29;
       const peak=meter&&!motion.matches?spectrum[1+i%6]/255:0;
       const b=.53+.27*Math.sin(t*3.185+u*8+pitch*.14)+.178*Math.cos(u*17-t)+.25*peak;
       const ink=i%4===0?'#d6e4b0':b>.53?'#f5b93a':'#df7720';
       c.save();
       c.translate(520,450);c.scale(1.84,1.84);
       c.fillStyle=ink;
       c.rotate(.9);c.translate(455*u-228,0);c.rotate(.23*sin);bar(0,-150*b-53,9,344*b);bar(0,210*b-29,14,8);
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
 <aside><span>a pair of reed beds</span><h1>Drift</h1></aside>
 <figure><canvas width="1040" height="900" aria-label="a pair of reed beds" {@attach music}></canvas></figure>
 <footer><button onclick={play} aria-pressed={active}>{active?'Stop':'Listen'}</button>
 <label>Pitch<input aria-label="Pitch in semitones" type="range" min="-7" max="12" bind:value={pitch}/></label></footer>
</main>
<style>
 main{font:500 15px system-ui;color:oklch(from #d6e4b0 l c h);background:#193a2c;position:relative;display:grid;align-content:space-between;min-height:100dvh;padding:5dvh 5vw;box-sizing:border-box;overflow:clip}
 aside{display:grid;gap:1rem}
 span{font:500 clamp(.7rem,1vw,1rem) monospace;letter-spacing:.1em;text-transform:uppercase}
 h1{margin:0;font:570 clamp(3.8rem,22vw,14rem)/1 'Fraunces Variable',serif;letter-spacing:-.05em}
 figure{margin:0;display:grid;place-items:center}
 canvas{display:block;width:min(90vw,55dvh);height:auto}
 footer,label{display:flex;align-items:center;gap:.9em;justify-content:space-between}
 button{padding:0 1.45em;cursor:pointer;min-width:98px;min-height:50px;font:inherit;background:#d6e4b0;color:#193a2c;border:0;border-radius:99px}
 input{margin:0;cursor:pointer;accent-color:#d6e4b0;width:min(35vw,12rem);min-height:44px}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid #d6e4b0;outline-offset:4px}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11vw,18dvh)} main{grid-template-columns:43% 57%;align-items:center;align-content:center}figure{grid-row:1 / span 2;grid-column:2}canvas{width:min(49vw,90dvh)}footer{align-self:start;max-width:34vw}input{width:14vw}}
</style>
