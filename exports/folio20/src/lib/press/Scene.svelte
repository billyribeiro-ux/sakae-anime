<script lang="ts">
 import {plate} from './plate'
 import {gsap} from 'gsap'
 import {MotionPathPlugin} from 'gsap/MotionPathPlugin'
 import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin'
 import {MorphSVGPlugin} from 'gsap/MorphSVGPlugin'
 gsap.registerPlugin(MotionPathPlugin,DrawSVGPlugin,MorphSVGPlugin)
 let {score,progress,paused}:{score:any;progress:number;paused:boolean}=$props()
 const words=$derived(score.title.split(' '))
 const [ink,paper,mid,red]= $derived(score.pigment)
 let back=$state(false)
 const dark=$derived((score.mat===1||score.mat===3)!==back)
 const wash=$derived([5,6,8,19].includes(score.style))
 const path=$derived([
  'M-25 370Q160 '+score.phase*380+' 385 135T1000 235',
  'M-60 430C232 890 785 910 1030 345',
  'M260 -20C-480 690 1205 289 395 999',
  'M-30 499L320 291L627 460L994 221',
  'M-20 680 Q306 831 538 602T985 382'][Math.floor(score.subject/5)])
 function paint(node:HTMLCanvasElement){plate(node,score)}
 function choreograph(node:HTMLElement){
  const moving=node.querySelector('canvas')!
  const route=node.querySelector('.route')!,spark=node.querySelector('.spark')!
  const timeline=gsap.timeline({paused:true,defaults:{duration:1,ease:'none'}})
  timeline.fromTo(route,{drawSVG:'0% 5%'},{drawSVG:'5% 100%'},0)
    .to(spark,{motionPath:{path,autoRotate:true}},0)
    .to(spark,{morphSVG:'M-36 0 Q0 -48 36 0 Q0 48 -36 0 Z',duration:.25,repeat:3,yoyo:true},0)
  const start=score.phase,rate=score.speed,boost=score.zoom,angle=score.pitch
  let clock=0,last=0,tick=0
  function set(p:number){
    const u=Math.sin(clock*rate+start*6)
    const z=1.054+boost*p*.29+.026*u
    moving.style.transform='translate('+angle*p*37+'%,'+(-6*p+u)+'%) scale('+z+')'
    timeline.progress(.18+p*.64+.116*u)
  }
  $effect(()=>{
    set(progress)
  })
  $effect(()=>{
    if(paused)return
    function frame(time:number){
      if(last)clock+=Math.min(.06,(time-last)/1000)
      last=time
      set(progress)
      tick=requestAnimationFrame(frame)
    }
    tick=requestAnimationFrame(frame)
    return ()=>{cancelAnimationFrame(tick);last=0}
  })
  return ()=>{
    timeline.kill()
    if(!gsap.globalTimeline.getChildren(false,true,true).length)gsap.ticker.sleep()
  }
 }
 function grain(node:HTMLCanvasElement){
   node.width=node.height=256
   const ctx=node.getContext('2d')!
   const field=ctx.createImageData(256,256)
   let key=score.seed
   for(let i=0;i<field.data.length;i+=4){
     key=key*16807%2147483647
     field.data.fill(key%256,i,i+3)
     field.data[i+3]=255
   }
   ctx.putImageData(field,0,0)
   node.parentElement!.style.backgroundImage='url('+node.toDataURL()+')'
 }
</script>

<div class={'print cut'+score.mat} class:reverse={back} style:--bg={dark?ink:paper} style:--fg={dark?paper:ink} style:--t={red} style:--m={mid} >
 <header>
   <span>{score.collection}</span>
   <div class="swatches" aria-hidden="true">{#each score.pigment as color (color)}<i style:background={color}></i>{/each}</div>
 </header>
 <div class="page">
   <h1><em>{words[0]} {words[1]}</em> {words[2]}</h1>
   <figure {@attach choreograph}>
    <canvas class:pixel={score.style===17} aria-label={score.title + ', a ' + score.collection + ' illustration'} {@attach paint}></canvas>
    {#if wash}<div class="wash" style:background-image={'url(/press/'+score.paper+'.webp)'}></div>{/if}
    <svg viewBox="0 0 960 960" aria-hidden="true">
     <path class="route" d={path} stroke={paper} opacity=".83" fill="none" stroke-width="2.4"/>
     <path class="spark" d="M-30 0 L-5 -5 L0 -30 L5 -5 L30 0 L5 5 L0 30 L-5 5 Z" fill={paper} stroke-width="2" stroke={ink}/>
    </svg>
    {#if score.mat===4}
     <div class="fold" aria-hidden="true"></div>
    {/if}
   </figure>
 </div>
 <footer>
   <span>↓ Scroll to explore</span>
   <button type="button" aria-pressed={back} onclick={()=>back=!back}><b aria-hidden="true">◐</b> Reverse ink</button>
 </footer>
 <div class="grain" aria-hidden="true"><canvas hidden {@attach grain}></canvas></div>
</div>
<style>
 .print{display:grid;grid-template-rows:auto 1fr auto;position:relative;width:100%;height:100%;max-height:100dvh;overflow:clip;color:var(--fg);background:var(--bg);padding:clamp(12px,3vw,44px) 5vw max(12px,env(safe-area-inset-bottom));font-family:Beyond,system-ui,sans-serif;container-type:size}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px}
 header{border-bottom:1px solid currentColor;padding-bottom:6px}
 header span,footer span{font:600 clamp(10px,1.2vw,15px)/1.2 monospace;letter-spacing:.1em;text-transform:uppercase}
 .swatches{display:flex;margin-right:5px}
 i{display:block;width:clamp(21px,2.2vw,32px);aspect-ratio:1;border-radius:50%;margin-right:-5px;border:1px solid var(--fg)}
 button{background:transparent;color:inherit;padding:0 14px;min-height:44px;border:1px solid currentColor;border-radius:24px;font:inherit;font-size:14px;cursor:pointer;display:flex;align-items:center;gap:8px}
 b{font-size:21px}
 @media(hover:hover) and (pointer:fine){button:hover{background:var(--fg);color:var(--bg)}}
 .page{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3cqh;min-height:0}
 h1{font-weight:600;font-size:clamp(24px,min(17cqw,10cqh),120px);letter-spacing:-.055em;line-height:.95;margin:0;text-align:center}
 em{display:block;font:italic .72em/.99 Fair,Georgia,serif;letter-spacing:-.04em}
 figure{flex:none;position:relative;overflow:hidden;width:min(100cqw,54cqh);aspect-ratio:1;margin:0}
 figure canvas,svg,.fold,.wash,.grain{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
 .pixel{image-rendering:pixelated}
 .wash{background-size:cover;mix-blend-mode:multiply;opacity:.72}
 .grain{mix-blend-mode:overlay;opacity:.23}
 .reverse figure{filter:invert(1)}
 .cut1 h1,.cut3 h1{font-family:Fair,Georgia,serif;font-weight:400}
 .cut1 em,.cut3 em{font:500 .33em/1.5 Beyond,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.15em}
 .cut1 figure{outline:1px solid var(--fg);outline-offset:6px;border-radius:50% 50% 0 0;width:min(92cqw,53cqh)}
 .cut2 figure{border-radius:50%;outline:1px solid var(--fg);outline-offset:7px;width:min(93cqw,52cqh)}
 .cut3 figure{border:.8cqh solid var(--fg);transform:rotate(-4deg);box-shadow:1cqh 1cqh var(--t),2cqh 2cqh var(--m);width:min(90cqw,51cqh)}
 .cut4 h1{text-transform:uppercase;font-size:min(14cqw,9cqh)}
 .fold{border-inline:1cqw solid var(--bg);left:32%;width:36%}
 @media(min-width:768px){.print{padding-inline:4vw;padding-bottom:3dvh}.page{gap:4cqh}}
 @container (aspect-ratio > 1.04){
   .page{flex-direction:row;gap:3cqw}
   h1,.cut4 h1{font-size:min(8.25cqw,18cqh);text-align:left;width:42cqw;overflow-wrap:anywhere}
   figure,.cut1 figure,.cut2 figure,.cut3 figure{width:min(52cqw,73cqh)}
   .cut3 figure{width:min(49cqw,65cqh)}
   .cut1 .page,.cut3 .page{flex-direction:row-reverse}
   .cut4 .page{gap:0}
   .cut4 figure{width:min(55cqw,72cqh)}
 }
 @container (height < 520px){header{display:none}.print .page{grid-row:2}.print footer{grid-row:3}}
 @media(min-width:1200px){.print{padding-inline:5vw}}
</style>
