<script lang="ts">
 import {untrack} from 'svelte'
 import {type Score,D,sin,cos,noise} from './draw'
 import {fashion} from './atelier'
 import {travel,illusion,morph} from './worlds'
 import {sequence,type as letters} from './letter'
 let {score,progress,paused,time}:{score:Score;progress:number;paused:boolean;time:number}=$props()
 const s=untrack(()=>score),cat=s.category
 const draw={fashion,scroll:travel,story:travel,titles:sequence,type:letters,surreal:illusion,morph}[cat]!
 const actions:Record<string,string>={fashion:'Colourway',type:'Switch script',titles:'Credits',surreal:'Invert',scroll:'Reverse',story:'Change route',morph:'Retarget'}
 let alt=$state(false),x=$state(0),y=$state(0),clean=$state(false)
 const t=$derived(time*D/s.duration+progress*1.7)
 const latin=$derived((s.layout%2===0)!==alt)
 const night=$derived(cat==='fashion'?((s.layout===0||s.layout===2)!==alt):cat==='type'||cat==='surreal'?latin:cat==='morph'?s.layout%2===0:true)
 const chapter=$derived(progress<.34?0:progress<.68?1:2)
 const lang=$derived((s.layout+(alt?1:0))%4+1)
 const book=[
 ['A signal crosses the water','Follow the pulse','The radio goes quiet','A tower answers'],
 ['A map washes ashore','Set sail','The old harbor returns','A new shore rises'],
 ['The station is empty','Take the late line','One light stays on','We wake in the city'],
 ['The archive unlocks','Open the vault','The lens remembers','The skyline changes'],
 ['A seed in the dust','Follow the roots','The orchard survives','A different season begins'],
 ['A distant flash','Turn toward land','A lantern guides us','The crossing begins'],
 ['The towers fall silent','Take the ferry','A village appears','We find an island'],
 ['Out of the clouds','Climb to the ridge','The grove opens','The beacon awakens'],
 ['A whistle in the dark','Follow the rails','We reach the relay','A sail on the horizon'],
 ['A letter arrives','Trace the ink','The boat comes home','The city is waiting']
 ]
 const line=$derived(book[s.mode][chapter===2&&alt?3:chapter])
 const heading=$derived(cat==='story'?line:cat==='titles'&&alt?s.title.split(' ')[0]+' pictures':s.subject)
 function aim(e:PointerEvent){
  const a=(e.currentTarget as HTMLElement).getBoundingClientRect()
  x=2*(e.clientX-a.left)/a.width-1;y=2*(e.clientY-a.top)/a.height-1
 }
 function steer(e:KeyboardEvent){
  if(e.altKey)return
  if(e.key==='ArrowUp')y-=.15
  else if(e.key==='ArrowDown')y+=.15
  else if(e.key==='ArrowLeft')x-=.15
  else if(e.key==='ArrowRight')x+=.15
  else if(e.key==='Home')x=y=0
  else return
  x=Math.max(-1,Math.min(1,x));y=Math.max(-1,Math.min(1,y));e.preventDefault()
 }
 function mount(el:HTMLCanvasElement){
   const c=el.getContext('2d',{alpha:false})!
   let w=0,h=0,px=0,py=0
   function paint(){
     if(!w||!h)return
     px+=(x-px)*(paused?1:.15);py+=(y-py)*(paused?1:.15)
     c.save()
     draw({c,s,w,h,r:Math.min(w,h),t,p:progress,x:px,y:py,alt})
     c.restore()
     el.dataset.ready='yes'
   }
   function size(){
     w=el.clientWidth;h=el.clientHeight
     const d=Math.min(2,devicePixelRatio,1700/Math.max(1,w,h))
     el.width=Math.round(w*d);el.height=Math.round(h*d);c.setTransform(d,0,0,d,0,0)
     paint()
   }
   const ro=new ResizeObserver(size)
   untrack(size);ro.observe(el)
   $effect(()=>{void t;void progress;void x;void y;void alt;void paused;untrack(paint)})
   return ()=>ro.disconnect()
 }
</script>
<section class={'slab '+cat+' l'+s.layout} class:night class:clean style:--ink={night?s.inks[1]:s.inks[0]} style:--ground={night?s.inks[0]:s.inks[1]} style:--a={s.inks[2]} aria-label={s.title}>
 <canvas {@attach mount} onpointermove={aim} onkeydown={steer} tabindex="0" aria-label={s.description+' Use arrows to steer, Home to recenter.'}></canvas>
 <div class="grain" {@attach noise}></div>
 {#if cat==='type'}
  <div class="glyphs" style:font-weight={Math.round(470+326*sin(t*3+x))} style:transform={'rotate('+(cos(t*2)*7+x*6)+'deg)'}>
    <h1 lang={['en','ja','ar','ko','hi'][latin?0:lang]} dir="auto">{s.words[latin?0:lang]}</h1>
    <i dir="auto" lang={['en','ja','ar','ko','hi'][latin?lang:0]}>{s.words[latin?lang:0]}</i>
  </div>
 {:else if !clean}
  <div class="caption" class:long={heading.length>12}>
   {#if cat==='story'}<small>{s.subject}　/　{alt?'B':'A'} · 0{chapter+1}</small>{/if}
   <h1 style:letter-spacing={cat==='titles'?(-.04+.032*sin(t*2))+'em':undefined}>{heading}</h1>
   {#if cat==='fashion'}<span>{s.title.split(' ')[0]}　{alt?'II':'I'}</span>{/if}
   {#if cat==='titles'}<small>{alt?'An original production':'A motion picture'}</small>{/if}
  </div>
 {/if}
 {#if !clean}
 <header><small>{s.collection}</small></header>
 <footer>
 <button data-action aria-pressed={alt} onclick={()=>alt=!alt}>{actions[cat]} {alt?'Ⅱ':'Ⅰ'}</button>
 <small>{['01','02','03'][chapter]}　/　03</small>
 </footer>
 {/if}
 <button class="collapse" aria-label={clean?'Show titles':'Hide titles'} onclick={()=>clean=!clean}>{clean?'+':'−'}</button>
</section>
<style>
.slab,canvas,.grain{position:absolute;inset:0;width:100%;height:100%}
.slab{isolation:isolate;container-type:size;background:var(--ground);color:var(--ink);--pad:clamp(18px,4vw,72px)}
canvas{touch-action:pan-y;cursor:crosshair}
.grain{opacity:.19;mix-blend-mode:overlay;pointer-events:none}
header,footer,.collapse,.caption,.glyphs{position:absolute;left:var(--pad);right:var(--pad);pointer-events:none}
header{top:var(--pad);right:calc(var(--pad) + 54px);padding-top:12px}
small{font:500 clamp(10px,1.1vw,14px)/1.4 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.095em}
footer{display:flex;justify-content:space-between;align-items:center;bottom:var(--pad)}
button{min-width:44px;min-height:44px;border:1px solid currentColor;pointer-events:auto;cursor:pointer;background:color-mix(in oklch,var(--ground) 78%,transparent);color:inherit;font:14px Beyond,sans-serif;padding:0 17px;border-radius:28px}
.collapse{left:auto;top:var(--pad);font-size:22px;padding:0}
button[aria-pressed=true]{color:var(--ground);background:var(--ink)}
.caption{top:15%;text-align:center}
h1{font:400 clamp(34px,min(10.8cqw,13cqh),175px)/.98 Fair,serif;letter-spacing:-.047em;margin:0;text-wrap:balance;overflow-wrap:normal}
.long h1{font-size:clamp(31px,min(8cqw,10.5cqh),115px)}
.l1 h1,.l3 h1{font-family:Archivo,sans-serif;font-weight:650;letter-spacing:-.062em}
.l2 h1,.l4 h1{font-style:italic}
.l3 .caption h1{text-transform:uppercase;font-size:clamp(26px,min(7.4cqw,11cqh),120px)}
.fashion .caption{top:13%;text-align:left}
.fashion span{display:block;margin-top:11px}
.story .caption,.scroll.l1 .caption,.scroll.l4 .caption{top:auto;bottom:19%;text-align:left}
.story .caption h1{max-width:15ch;margin-top:10px;font-size:clamp(30px,min(10.5cqw,10cqh),97px)}
.scroll,.titles,.story{color:#fff9e9;text-shadow:0 1px 9px #0b090a65}
:is(.scroll,.story):not(.clean)::after{position:absolute;content:'';inset:0;background:linear-gradient(#1008139c,transparent 42%,transparent 62%,#1008138a);pointer-events:none}
header,footer,.caption,.collapse{z-index:2}
.titles .caption{top:50%;transform:translateY(-50%);text-align:center}
.titles small{display:block;margin-top:12px}
.titles header small{margin:0}
.glyphs{text-align:center;top:25%;height:50%;display:flex;flex-direction:column;align-items:center;justify-content:center}
.surreal .caption h1{color:#fff9eb;text-shadow:0 2px 10px #111a}.surreal:not(.clean)::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,#10101699,transparent 36%)}.surreal header{color:white}.glyphs h1,.glyphs i{font:inherit;letter-spacing:-.054em;font-family:Archivo,sans-serif;font-size:min(19cqw,29cqh);line-height:1.17;overflow-wrap:normal}
.glyphs i{font-size:min(11cqw,14cqh);font-family:Fraunces,serif;letter-spacing:-.035em}
@container(min-aspect-ratio:6/5){
 .surreal:not(.clean)::after{background:linear-gradient(90deg,#08071291,transparent 47%)}
 .fashion .caption{top:34%;right:54%;text-align:left}
 .fashion .caption h1{font-size:min(6.4cqw,13cqh)}
 .surreal .caption,.morph .caption{text-align:left;right:63%;top:auto;bottom:21%}
 :is(.surreal,.morph) .caption h1{font-size:min(5cqw,11cqh)}
 .scroll.l0 .caption{text-align:left}
}
@media(hover:hover) and (pointer:fine){button:hover{color:var(--ground);background:var(--ink)}}
</style>
