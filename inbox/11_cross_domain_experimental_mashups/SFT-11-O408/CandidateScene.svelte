<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import type { Attachment } from 'svelte/attachments';
  let active=$state(false), bpm=$state(106);
  let audio:AudioContext|undefined;
  let meter:AnalyserNode|undefined;
  let timer=0;
  const notes=[0, 12, 7, 4, 9, 16, 11, 7];
  function stop(){
    clearInterval(timer);
    if(audio) void audio.close();
    meter=audio=undefined;
    active=false;
  }
  function play(){
    if(audio){stop();return;}
    const ctx=new AudioContext();
    audio=ctx;
    void ctx.resume();
    const analyser=ctx.createAnalyser();
    analyser.fftSize=2048;
    analyser.smoothingTimeConstant=.76;
    analyser.connect(ctx.destination);
    meter=analyser;
    active=true;
    let next=ctx.currentTime,step=0;
    function schedule(){
      next=Math.max(ctx.currentTime,next);
      while(next<ctx.currentTime+.12){
        const note=ctx.createOscillator(),gain=ctx.createGain();
        note.type='sawtooth';
        note.frequency.value=164.81*2**(notes[step++%notes.length]/12);
        gain.gain.setValueAtTime(.0001,next);
        gain.gain.exponentialRampToValueAtTime(.052,next+.026);
        gain.gain.exponentialRampToValueAtTime(.0001,next+0.8400000000000001);
        note.connect(gain).connect(analyser);
        note.start(next);note.stop(next+0.8400000000000001);
        next+=30/bpm;
      }
    }
    schedule();
    timer=window.setInterval(schedule,50);
  }
  const listen:Attachment<HTMLCanvasElement>=node=>{
    const c=node.getContext('2d');
    if(!c)return;
    const bins=new Uint8Array(1024);
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const ink='#f4f3cf', accent='#d7ef67',tau=2*Math.PI;
    let frame=0;
    const paint=(now:number)=>{
      const t=now/1000;
      meter?.getByteFrequencyData(bins);
      const signal=(i:number)=>meter ? bins[3+i%29]/255 : .52+.36*Math.cos(t*1.73+0.69*i);
      const low=signal(3);
      c.clearRect(0,0,node.width,node.height);
      c.save();
      c.translate(node.width/2,node.height/2);
      const ratio=Math.min(node.width,node.height)/580;
      c.scale(ratio,ratio);
      c.lineWidth=1.7;
      for(let i=1;i<480;i++){const f=i*2.39996+t*.07;
       const r=Math.sqrt(i)*(8+low*2.2),s=signal(i%17);
       c.fillStyle=i%8?ink:accent;c.beginPath();
       c.ellipse(r*Math.cos(f),r*Math.sin(f),3+9*s,2+4*s,f,0,tau);c.fill()}
      c.restore();
      if(!reduce.matches && !document.hidden)frame=requestAnimationFrame(paint);
    };
    const resize=()=>{
      const d=Math.min(2,devicePixelRatio);
      node.width=Math.round(node.clientWidth*d);
      node.height=Math.round(node.clientHeight*d);
      cancelAnimationFrame(frame);
      paint(reduce.matches?0:performance.now());
    };
    const sync=()=>{ if(document.hidden)stop();resize(); };
    const observer=new ResizeObserver(resize);
    observer.observe(node);
    document.addEventListener('visibilitychange',sync);
    reduce.addEventListener('change',resize);
    return ()=>{stop();observer.disconnect();cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange',sync);
      reduce.removeEventListener('change',resize);};
  };
</script>

<main><header><small>Sound study　/　08</small><output>{active ? "Live spectrum" : "Silent preview"}</output></header><article><canvas aria-label="a phyllotactic seed head" {@attach listen}></canvas><h1>Pollen</h1></article><footer><button aria-pressed={active} onclick={play}>{active?'Stop':'Listen'}</button>
  <label>{bpm} BPM<input type="range" min="60" max="162" bind:value={bpm} aria-label="Tempo"/></label></footer></main>
<style>
 main {font:500 14px system-ui;position:relative;isolation:isolate;display:grid;min-height:100dvh;align-content:space-between;gap:2vh;padding:4vh 6vw;color:oklch(from #f4f3cf l c h);background:oklch(from #132824 l c h);overflow:clip}
 small,output {text-transform:uppercase;font:500 11px/1.6 ui-monospace,monospace;letter-spacing:.09em}
 canvas {width:100%;display:block;height:49dvh}
 h1 {margin:0;letter-spacing:-.065em;font:730 clamp(3.5rem,19.166666666666668vw,14rem)/1 'Bricolage Grotesque Variable',serif}
 button {border:none;border-radius:0;background:#f4f3cf;color:#132824;min-height:50px;padding:0 1.6rem;cursor:pointer;font:inherit}
 input {accent-color:#f4f3cf;width:min(37vw,200px);min-height:44px;margin:0}
 label,footer,header {display:flex;align-items:center;justify-content:space-between;gap:12px}
 label {font-variant-numeric:tabular-nums}
 :focus-visible {outline:3px solid currentColor;outline-offset:4px}
 @media(hover: hover) and (pointer: fine){button:hover{transform:translateY(-3px)}}
article{text-align:center}canvas{height:53dvh} h1{font-style:italic} @media(min-width:900px){canvas{height:58dvh} h1{font-size:15dvh}}
</style>
