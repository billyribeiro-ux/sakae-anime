<script lang="ts">
 import {onDestroy} from 'svelte'
 import type {Site} from '../site'
 import {roster,instruments} from './sites'
 let {s}:{s:Site}=$props()
 import {scoreFor,strike,interval,feel,wave} from './rhythm'
 function score(){return scoreFor(s.series??0,s.variant)}
 let busy=$state(false)
 async function bounce(){
 busy=true;warning=''
 try{
 const path=URL.createObjectURL(await wave(s.series??0,steps.slice(),bpm))
 const a=document.createElement('a');a.href=path;a.download=s.slug+'-'+bpm+'bpm.wav';a.click();setTimeout(()=>URL.revokeObjectURL(path),5000)
 }catch{warning='This browser could not export audio.'}
 finally{busy=false}
 }
 function speed(){return (roster[s.group]?.bpm??94)+s.variant*2}
 let steps=$state(score()),bpm=$state(speed()),playing=$state(false),beat=$state(-1),warning=$state('')
 let audio:AudioContext|undefined,timer=0
 function stop(){
 clearTimeout(timer);playing=false;beat=-1
 if(audio)void audio.close()
 audio=undefined
 }
 async function toggle(){
 if(playing){stop();return}
 try{
 const ac=audio=new AudioContext()
 playing=true;warning=''
 await ac.resume()
 if(ac!==audio)return
 let next=ac.currentTime
 function play(){
 if(audio!==ac)return
 beat=(beat+1)%8
 next=Math.max(next,ac.currentTime)
 for(let row=0;row<3;row++)if(steps[row*8+beat])strike(ac,s.series??0,row,next,beat)
 next+=interval(s.series??0,bpm,beat)
 timer=window.setTimeout(play,Math.max(5,1000*(next-ac.currentTime)-14))
 }
 play()
 }catch{stop();warning='Audio is unavailable in this browser.'}
 }
 onDestroy(stop)
</script>
<svelte:document onvisibilitychange={()=>{if(document.hidden)stop()}}/>
<section class="instrument" id="rhythm">
 <div class="info"><span>Rhythm sketch &nbsp; / &nbsp; {s.name.split(' · ')[1]}</span><span>{feel[s.series??0]} / 08 steps</span></div>
 <h2>Play the kit</h2>
 <div class="rail">
 {#each instruments as voice,row (voice)}
 <div class="lane">
 <b>{voice}</b>
 {#each Array(8) as _,k (k)}
 <button aria-label={voice+' step '+(k+1)} aria-pressed={steps[row*8+k]} class:hit={k===beat} onclick={()=>steps[row*8+k]=!steps[row*8+k]}>{k+1}</button>
 {/each}
 </div>
 {/each}
 </div>
 <footer><button class="play" onclick={toggle}>{playing?'■ Stop':'▶ Play rhythm'}</button>
 <label><span>{bpm} BPM</span><input aria-label="Tempo" type="range" min="54" max="192" bind:value={bpm}/></label>
 <button class="reset" disabled={busy} onclick={bounce}>{busy?'Rendering…':'WAV ↓'}</button>
 <button class="reset" onclick={()=>{stop();steps=score();bpm=speed()}}>Reset</button></footer>
 <p aria-live="polite">{warning}</p>
</section>
<style>
.instrument{padding:clamp(48px,9vw,170px) 4vw;background:var(--dark);color:var(--light)}
.info,footer,label{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
.info,label,.lane,.reset,.play{font:500 clamp(11px,1vw,17px) Mono;text-transform:uppercase}
h2{margin:6vh 0;font-size:clamp(46px,9vw,135px);letter-spacing:-.067em;line-height:1}
.rail{overflow-x:auto;padding-bottom:12px}
.lane{display:grid;grid-template-columns:repeat(8,minmax(44px,1fr));align-items:center;gap:0}
b{grid-column:1/-1;line-height:34px}
button{height:clamp(48px,5.8vw,96px);min-width:44px;background:#ffffff17;border:2px solid var(--dark);border-radius:6px}
button[aria-pressed=true]{background:var(--accent);color:#121212}
button.hit{box-shadow:inset 0 -8px white}
footer{margin-top:26px}
.play,.reset{padding:0 24px;border-radius:28px;height:52px}
.play{background:var(--light);color:var(--dark)}
input{accent-color:var(--accent);height:44px;width:clamp(100px,24vw,390px)}
@media(max-width:390px){.instrument{padding-inline:calc(max(0px,(100vw - 352px)/2))}}
@media(min-width:768px){.lane{grid-template-columns:100px repeat(8,1fr);gap:5px;margin-bottom:6px}b{grid-column:auto}}
@media(hover:hover) and (pointer:fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
</style>
