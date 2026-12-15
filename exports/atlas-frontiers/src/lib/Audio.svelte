<script lang="ts">
 import {onDestroy} from 'svelte'
 import type {Site} from './site'
 import {reduced} from './motion'
 let {s}:{s:Site}=$props()
 let enabled=$state(false),tone=$state(38),error=$state(''),level=$state(0)
 let visual:HTMLCanvasElement
 let audio:AudioContext|undefined,filter:BiquadFilterNode|undefined,frame=0
 function stop(){
 cancelAnimationFrame(frame);enabled=false;level=0
 if(audio)void audio.close()
 audio=undefined;filter=undefined
 }
 function change(){
 if(filter&&audio)filter.frequency.setTargetAtTime(125+tone*tone*.45,audio.currentTime,.09)
 }
 async function toggle(){
 if(enabled){stop();return}
 try{
 const ac=audio=new AudioContext()
 enabled=true;error=''
 await ac.resume()
 if(ac!==audio)return
 const gain=ac.createGain(),analyser=ac.createAnalyser()
 filter=ac.createBiquadFilter()
 filter.type='lowpass';change()
 gain.gain.setValueAtTime(.001,ac.currentTime)
 gain.gain.exponentialRampToValueAtTime(.053,ac.currentTime+.45)
 filter.connect(gain).connect(analyser).connect(ac.destination)
 const hz=[110,98,130.81,146.83,164.81,123.47][s.style]*Math.pow(2,s.variant/12)
 for(const ratio of [1,1.5+s.style*.001]){
 const osc=ac.createOscillator()
 osc.type=s.style%2?'triangle':'sawtooth';osc.frequency.value=hz*ratio
 const lfo=ac.createOscillator(),depth=ac.createGain()
 depth.gain.value=2+s.variant*.27;lfo.frequency.value=.18*ratio
 lfo.connect(depth).connect(osc.frequency);osc.connect(filter);lfo.start();osc.start()
 }
 analyser.fftSize=2048;analyser.smoothingTimeConstant=.65
 const bins=new Uint8Array(analyser.frequencyBinCount),ctx=visual.getContext('2d')!
 const quiet=reduced()
 function draw(){
 if(!enabled)return
 analyser.getByteFrequencyData(bins)
 level=Math.max(...bins)
 if(!quiet){
 ctx.clearRect(0,0,1000,240);ctx.fillStyle=s.accent
 for(let k=0;k<111;k++){
 const idx=Math.round(3+Math.pow(Math.abs(k-55)/55,2)*85)
 const height=3+bins[idx]*.9
 ctx.fillRect(k*9,120-height/2,6,height)
 }
 }
 frame=requestAnimationFrame(draw)
 }
 draw()
 }catch{stop();error='Audio unavailable on this device.'}
 }
 onDestroy(stop)
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<section class="stage player">
 <canvas class="bg" data-gl aria-label={s.alt}></canvas>
 <header class="mast"><b>{s.direction}</b><span class="micro">Two voices • Channel {s.number}</span></header>
 <div class="center">
 <div class="micro">{enabled?'Live spectrum':'Sound off'} &nbsp; / &nbsp; {s.number}</div>
 <h1>{s.name}</h1>
 <canvas data-spectrum data-level={level} width="1000" height="240" class:muted={!enabled} aria-label="Frequency response" bind:this={visual}></canvas>
 </div>
 <div class="foot strip">
 <button class="solid" data-action aria-pressed={enabled} onclick={toggle}>{enabled?'■ Stop':'▶ Listen'}</button>
 <label class="micro">Tone {tone}<input aria-label="Filter" type="range" bind:value={tone} oninput={e=>{tone=e.currentTarget.valueAsNumber;change()}}/></label>
 <span aria-live="polite">{error}</span>
 </div>
</section>
<style>
:global(.feature) .player{display:grid;align-items:center}
.player .bg{opacity:.42;filter:saturate(.7)}
.player .center{text-align:center}
.player .center .micro{color:var(--accent)}
.player h1{font-size:calc(var(--cap)*min(21vw,23dvh));margin:.16em 0}
.center canvas{display:block;width:100%;height:18dvh}
.center canvas.muted{background:linear-gradient(transparent 49%,var(--accent) 49% 50%,transparent 50%)}
label{display:grid;width:45%;text-align:left}
.player .foot span:empty{display:none}
@media(min-width:768px){label{display:flex;align-items:center;justify-content:flex-end;gap:18px}input{width:60%}}
</style>
