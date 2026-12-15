<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import type { Attachment } from 'svelte/attachments';
  let active=$state(false), bpm=$state(110);
  let audio:AudioContext|undefined;
  let meter:AnalyserNode|undefined;
  let timer=0;
  const notes=[0, 7, 14, 21, 7, 14, 2, 9];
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
        note.type='sine';
        note.frequency.value=110*2**(notes[step++%notes.length]/12);
        gain.gain.setValueAtTime(.0001,next);
        gain.gain.exponentialRampToValueAtTime(.052,next+.026);
        gain.gain.exponentialRampToValueAtTime(.0001,next+0.45);
        note.connect(gain).connect(analyser);
        note.start(next);note.stop(next+0.45);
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
    const ink='#e0ece4', accent='#f7aa3c';
    let frame=0;
    const paint=(now:number)=>{
      const t=now/1000;
      meter?.getByteFrequencyData(bins);
      const signal=(i:number)=>meter ? bins[3+i%29]/255 : .52+.36*Math.cos(t*1.73+0.77*i);
      c.clearRect(0,0,node.width,node.height);
      c.save();
      c.translate(node.width/2,node.height/2);
      const ratio=Math.min(node.width,node.height)/580;
      c.scale(ratio,ratio);
      c.lineWidth=1.7;
      for(let i=-6;i<=6;i++){
       c.lineWidth=i===0?5:1.8;c.strokeStyle=i===0?accent:ink;c.beginPath();
       for(let j=-270;j<=270;j+=2){const a=signal(i+6)*68;
       c.lineTo(j,i*32+a*Math.sin(j*.034+i+t*1.8)*Math.exp(-j*j/29000))}c.stroke()}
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

<main><header><small>Sound study　/　09</small><output>{active ? "Live spectrum" : "Silent preview"}</output></header><footer><button aria-pressed={active} onclick={play}>{active?'Stop':'Listen'}</button>
  <label>{bpm} BPM<input type="range" min="60" max="162" bind:value={bpm} aria-label="Tempo"/></label></footer><canvas aria-label="a bank of spectral oscilloscopes" {@attach listen}></canvas><h1>Phase</h1></main>
<style>
 main {font:500 14px system-ui;position:relative;isolation:isolate;display:grid;min-height:100dvh;align-content:space-between;gap:2vh;padding:4vh 6vw;color:oklch(from #e0ece4 l c h);background:oklch(from #15161e l c h);overflow:clip}
 small,output {text-transform:uppercase;font:500 11px/1.6 ui-monospace,monospace;letter-spacing:.09em}
 canvas {width:100%;display:block;height:49dvh}
 h1 {margin:0;letter-spacing:-.065em;font:730 clamp(3.5rem,22vw,14rem)/1 'Plus Jakarta Sans Variable',serif}
 button {border:none;border-radius:2rem;background:#e0ece4;color:#15161e;min-height:50px;padding:0 1.6rem;cursor:pointer;font:inherit}
 input {accent-color:#e0ece4;width:min(37vw,200px);min-height:44px;margin:0}
 label,footer,header {display:flex;align-items:center;justify-content:space-between;gap:12px}
 label {font-variant-numeric:tabular-nums}
 :focus-visible {outline:3px solid currentColor;outline-offset:4px}
 @media(hover: hover) and (pointer: fine){button:hover{transform:translateY(-3px)}}
h1{text-transform:uppercase} footer{border-block:1px solid;padding:.6rem 0} @media(min-width:940px){main{grid-template-columns:49% 47%;align-items:center;grid-template-rows:auto 1fr auto}canvas{grid-area:1/2/4/3;height:91dvh}h1{grid-area:2/1;font-size:10.8vw}}
</style>
