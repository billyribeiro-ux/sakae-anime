<script lang="ts">
 import {onMount} from 'svelte'
 import {glyph,reduced} from '../lib/motion'
 import type {Edition} from './types'
 let {s}:{s:Edition}=$props()
 let monitor:HTMLCanvasElement,stage:HTMLCanvasElement,menu:HTMLDialogElement,mark:HTMLCanvasElement
 let garden=$state<HTMLCanvasElement>()
 let active=$state(false),position=$state(0),value=$state(0),word=$state(''),saved=$state(false),notice=$state(''),sound=$state(false),sun=$state(true)
 let ready=$state(false), returnUrl=$state('/'), opened=$state(false)
 let part=$derived(Math.min(2,Math.floor(position*3)))
  let other=$derived('/records/W'+String(1001+(s.i+1)%400).padStart(5,'0')+'.html')
 let tone=$derived(s.family===7?Math.round(72+.96*value)+' BPM':value+'%')
 let level=$derived(s.colors[3])
 let now=0, spin=0,scrolling=false
 let wake=()=>{},flash=(light:boolean)=>{void light}
 let icon:Awaited<ReturnType<typeof glyph>>|undefined
 let audio:{stop:()=>void;sample:()=>{level:number}}|undefined
 let voice:((opts:Record<string,unknown>)=>NonNullable<typeof audio>)|undefined
 let groove={theme:0,variant:0,offset:0,a:.4,b:.62,pattern:[true,false,false,true,false,true,false,true,true,false,true,false,true,false,false,true]}
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 function seek(to:number){scrolling=false;position=Math.max(0,Math.min(1,to));now=position;active=false;wake()}
 function play(){if(position>=1)seek(0);active=!active;wake()}
 function choose(i:number){seek((i+.28)/3);saved=false}
 function change(v:number){value=v;groove.a=v/100;saved=false;notice='';wake()}
 function toggleSun(){sun=!sun;flash(sun);change(sun?87:14)}
 function listen(){
  if(audio){audio.stop();audio=undefined;sound=false}
  else if(voice){audio=voice(groove);sound=true}
  wake()
 }
 function toggle(){if(opened){menu.close()}else{menu.showModal();opened=true;icon?.set(true)}}
 function save(){
  try{localStorage.setItem('folio:'+s.id,JSON.stringify({value,word,position,sun}));saved=true;notice='Saved in this browser.'}
  catch{notice='Storage unavailable in this browser.'}
 }
 function reset(){
  try{localStorage.removeItem('folio:'+s.id)}catch{}
  word='';change(s.a);sun=true;flash(true);seek(0);notice='Original settings restored.'
 }
 function download(){
  const exportFrame=document.createElement('canvas')
  exportFrame.width=stage.width;exportFrame.height=stage.height
  const copy=exportFrame.getContext('2d')!
  copy.drawImage(stage,0,0)
  if(s.family===5&&garden){const size=Math.min(stage.width*.78,stage.height*.62);copy.drawImage(garden,(stage.width-size)/2,.44*stage.height-size/2,size,size)}
  exportFrame.toBlob(blob=>{
   if(!blob){notice='Export unavailable.';return}
   const a=document.createElement('a')
   a.href=URL.createObjectURL(blob);a.download=s.name+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  })
 }
 onMount(()=>{
  let dead=false,last=0,id=0,width=0,height=0,factor=1,dx=.5,dy=.5,seen=true
  const signal=new AbortController(), events={signal:signal.signal}
  let release=()=>{},stopGarden=()=>{}
  const backing=document.createElement('canvas'), ctx=backing.getContext('2d')!
  let draw:(...args:unknown[])=>void,output:{paint:(c:HTMLCanvasElement)=>void;close:()=>void}
  const renderer='/after/surface.js',art='/after/art.js'
  const bounds=new ResizeObserver(()=>{
   width=stage.clientWidth;height=stage.clientHeight
   if(!width||!height)return
   factor=Math.min(devicePixelRatio,1.7,1920/Math.max(width,height))
   stage.width=backing.width=Math.round(width*factor);stage.height=backing.height=Math.round(height*factor)
   wake()
  })
  const display=monitor.getContext('2d')!
  const visible=new Set<Element>()
  const visibility=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)visible.add(entry.target);else visible.delete(entry.target)}seen=visible.size>0;last=0;if(seen)wake()})
  function run(t:number){
   id=0
   if(!draw||!width||!height||dead||!seen||document.hidden)return
   const dt=last?Math.min(.1,(t-last)/1000):0;last=t
   if(active){position=(position+dt/s.seconds)%1;now=position}
   if(scrolling){
    position+=(now-position)*(1-Math.exp(-dt*5.8))
    if(Math.abs(position-now)<.0003||motion.matches||active){scrolling=false;position=now}
   }
   spin=position*s.seconds
   const sample=audio?.sample()
   ctx.setTransform(factor,0,0,factor,0,0)
   draw(ctx,{...s,word},width,height,spin,value/100,part,dx,dy,sample?.level||0)
   output.paint(backing)
   stage.dataset.shot=String(part)
   if(visible.has(monitor)){
    const mh=Math.round(720*height/width)
    if(monitor.height!==mh)monitor.height=mh
    display.drawImage(backing,0,0,720,mh)
    if(s.family===5&&garden){const d=Math.min(720*.78,mh*.62);display.drawImage(garden,(720-d)/2,mh*.44-d/2,d,d)}
   }
   if(active||scrolling||audio)wake()
  }
  wake=()=>{if(!id&&!dead&&!document.hidden)id=requestAnimationFrame(run)}
  groove={...groove,theme:s.g%4,variant:s.v,offset:s.v%8,pattern:groove.pattern.map((v,i,arr)=>arr[(i+s.v)%16]??v)}
  change(s.a);active=!motion.matches
  try{
   const prev=sessionStorage.getItem('folio:return')
   if(prev&&new URL(prev).origin===location.origin)returnUrl=prev
   const raw=localStorage.getItem('folio:'+s.id)
   if(raw){const d=JSON.parse(raw);change(d.value);word=d.word;sun=d.sun;seek(d.position);saved=true}
  }catch{}
  void glyph(mark,s.g).then(g=>{if(dead)g.destroy();else{icon=g;if(opened)g.set(true)}})
  async function flower(){
   if(!garden)return
   const {RuntimeLoader}=await import('@rive-app/canvas')
   RuntimeLoader.setWasmUrl('/rive.wasm')
   RuntimeLoader.setWasmFallbackUrl('/rive_fallback.wasm')
   const api=await RuntimeLoader.awaitInstance()
   const file=await api.load(new Uint8Array(await (await fetch('/instruments/'+(s.i%40)+'.riv')).arrayBuffer()),undefined,false)
   if(dead){file.unref();return}
   const board=file.defaultArtboard(),layer=api.makeRenderer(garden)
   const state=new api.StateMachineInstance(board.stateMachineByName('Garden'),board),light=state.input(0).asBool()
   let raf=0
   state.advanceAndApply(0)
   flash=(v:boolean)=>{
    cancelAnimationFrame(raf);light.value=v
    const start=performance.now();let previous=start
    const tick=(t:number)=>{
     state.advanceAndApply(Math.min(.08,(t-previous)/1000));previous=t
     layer.clear();layer.save();board.draw(layer);layer.restore();api.resolveAnimationFrame();wake()
     if(t-start<1150&&!motion.matches)raf=requestAnimationFrame(tick)
    }
    if(motion.matches)for(let i=0;i<75;i++)state.advanceAndApply(1/60)
    tick(start)
   }
   flash(sun);garden.dataset.garden='ready'
   stopGarden=()=>{cancelAnimationFrame(raf);state.delete();board.delete();file.unref();layer.delete()}
  }
  if(s.family===5)void flower()
  void Promise.all([import(/* @vite-ignore */ renderer),import(/* @vite-ignore */ art)]).then(([api,painter])=>{
   if(dead)return
   voice=api.instrument;output=api.screen(stage);draw=painter.draw;release=()=>output.close()
   bounds.observe(stage);visibility.observe(stage);visibility.observe(monitor);ready=true;wake()
  }).catch(()=>{notice='The drawing could not load.'})
  motion.addEventListener('change',()=>{if(motion.matches){active=false;wake()}},events)
  document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden&&sound)listen();wake()},events)
  stage.addEventListener('pointermove',e=>{
   const r=stage.getBoundingClientRect();dx=(e.clientX-r.left)/r.width;dy=(e.clientY-r.top)/r.height;wake()
  },events)
  const runway=stage.closest('.runway')!
  window.addEventListener('scroll',()=>{
    const span=runway.clientHeight-stage.clientHeight
    if(span>10&&scrollY<=span){now=Math.min(1,Math.max(0,scrollY/span));active=false;scrolling=true;wake()}
  },{passive:true,...events})
  window.addEventListener('keydown',e=>{
   if(opened||e.altKey||e.ctrlKey||e.metaKey||(e.target instanceof Element&&e.target.closest('input,button,a,select')))return
   if(e.code==='Space'){e.preventDefault();play()}
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();choose((part+(e.key==='ArrowRight'?1:2))%3)}
  },events)
  if(!reduced())stage.animate([{opacity:.3,transform:'scale(1.055)'},{opacity:1,transform:'scale(1)'}],{duration:1250,easing:'cubic-bezier(.18,.72,.19,1)'})
  return ()=>{dead=true;signal.abort();bounds.disconnect();visibility.disconnect();cancelAnimationFrame(id);audio?.stop();icon?.destroy();stopGarden();release()}
 })
</script>

<main class={'edition f'+s.family+' l'+s.v%5} style:--accent={level} style:--ink={s.colors[0]} style:--stock={s.colors[4]} style:--key={s.colors[2]}>
 <div class="runway">
  <section class="hero">
   <canvas class="art" bind:this={stage} aria-label={s.theme+' animated study'} style:background-image={'url('+s.img+')'}></canvas>
   {#if s.family===5}<canvas class="flower" bind:this={garden} width="620" height="620" aria-label="Flower responding to light"></canvas>{/if}
   <header><a class="logo" href={returnUrl}><i aria-hidden="true"></i>Folio</a><span class="mono">{s.area} &nbsp; / &nbsp; {s.id}</span>
   <button class="menu" aria-label="Open menu" aria-expanded={opened} onclick={toggle}><canvas width="64" height="64" bind:this={mark}></canvas>Menu</button></header>
   <div class="headline"><span class="mono">{s.theme} &nbsp; / &nbsp; {String(s.v+1).padStart(2,'0')}</span><h1 style:--letters={Math.max(4,s.name.length)}>{s.name}</h1></div>
   <div class="control">
    <div class="chapters">{#each s.chapters as name,i (name)}<button data-part={i} aria-pressed={i===part} onclick={()=>choose(i)}>{name}</button>{/each}</div>
    <div class="time"><button id="play" onclick={play} aria-label={active?'Pause':'Play'}>{active?'Ⅱ':'▶'}</button>
    <input id="seek" type="range" min="0" max="1" step=".001" value={position} aria-label="Playback position" oninput={e=>seek(e.currentTarget.valueAsNumber)}/>
    <a href="#studio">Studio ↓</a></div>
   </div>
  </section>
 </div>
 <dialog bind:this={menu} onclose={()=>{opened=false;icon?.set(false)}}>
 <button onclick={toggle}>Close ×</button><h2>{s.name}</h2>
 <a href={other}>Next site ↗</a><a href={'/?area='+encodeURIComponent(s.area)}>{s.area} ↗</a><a href="/">New 400 ↗</a><a href="/?view=All">All 4,000 ↗</a></dialog>
 <section class="studio" id="studio">
  <div class="edit"><small class="mono">{s.id} · {s.area}</small><h2>{s.theme}</h2><p>{s.description}</p>
   <div class="preview"><canvas bind:this={monitor} width="720" height="450" aria-label="Live preview"></canvas></div>
   <div class="settings">
   {#if s.family===4}<label>Set the word<input id="word" type="text" value={word} maxlength="15" placeholder={s.name} oninput={e=>{word=e.currentTarget.value;change(value)}}/></label>{/if}
   <label>{s.control}<output>{tone}</output>
   <input aria-label={s.control} id="tune" type="range" value={value} min="0" max="100" oninput={e=>change(e.currentTarget.valueAsNumber)}/></label>
   <div class="actions">
   {#if s.family===5}<button id="sun" onclick={toggleSun} aria-pressed={sun}>{sun?'Fold flower':'Bloom'}</button>{/if}
   {#if s.family===7}<button id="sound" onclick={listen} aria-pressed={sound} disabled={!ready}>{sound?'Mute':'Start sound'}</button>{/if}
   <button id="save" onclick={save}>{saved?'Saved ✓':'Save'}</button><button onclick={reset}>Reset</button><button id="export" onclick={download}>PNG ↓</button></div>
   <small role="status">{notice}</small></div>
  </div>
  <figure><img src={s.image} alt={s.alt} loading="lazy"/><figcaption><span>Photographic study</span><a href={s.source} target="_blank" rel="noreferrer">Source ↗</a></figcaption></figure>
 </section>
 <section class="film"><div><span class="mono">02 &nbsp; / &nbsp; Film archive</span><h2>Motion study</h2><p>Three photographs, twelve seconds. From the Arc collection.</p></div>
 <video aria-label={s.theme+' photographic reel'} controls loop preload="metadata" muted playsinline poster={s.image}>
  <source src={s.film.replace('.webm','-tall.webm')} type="video/webm" media="(orientation:portrait)"/>
  <source src={s.film} type="video/webm"/>
 </video></section>
 <footer><a href={returnUrl}>← Index</a><a href="#folio">Top ↑</a><a href={other}>Next site →</a></footer>
</main>
