from pathlib import Path
import json
root=Path('glide/app/src/lib')
old=Path('show/app/src/lib')
teams=sorted(set(r['team'] for r in json.load(open('manifest.json'))[:5200]))
for t in teams:
    folder=root/t
    def edit(f, *pairs, helper=True):
        s=(old/t/f).read_text()
        for a,b in pairs:
            assert s.count(a)==1,(t,f,a)
            s=s.replace(a,b)
        if helper:s="import { scrollResponse } from '../scrollResponse'\n"+s
        (folder/f).write_text(s)
    if t.startswith("studio"):
       edit('render.ts',
          (' function paint(){\n   const v=w.scroll?', ''' const follow=scrollResponse()
 function paint(){
   const target=w.scroll?'''),
          ("   section.style.setProperty('--fill',String(v))", """   const v=follow(target,paused||reduced.matches)
   if(w.scroll&&section.style.getPropertyValue('--fill')!==String(v))section.style.setProperty('--fill',String(v))"""),
          (" window.addEventListener('scroll',paint,opts)", """ // The running animation already paints once per frame.
 if(w.scroll)window.addEventListener('scroll',()=>{if(paused)paint()},{...opts,passive:true})"""),
          ("function flip(){paused=!paused;play()}","function flip(){paused=!paused;play();if(paused)paint()}"))
    elif t.startswith("type"):
       edit("run.ts",(" function render(){"," const follow=scrollResponse()\n let target=0,scrolled=false\n function render(){\n   scrolled=false"),
         ("frame.p=e.scroll?clamp(-s.top/Math.max(1,s.height-stage.clientHeight)):0","target=e.scroll?clamp(-s.top/Math.max(1,s.height-stage.clientHeight)):0\n   frame.p=follow(target,!playing||motion.matches)"),
         ("if(!last||now-last>=1000/60-1)", "if(!last||scrolled||target!==frame.p||now-last>=1000/60-1)"),
         ("function scroll(){if(!playing)render()}","function scroll(){if(!playing)render();else scrolled=true}"),
         ("if(playing)raf=requestAnimationFrame(animate)","if(playing)raf=requestAnimationFrame(animate)\n   else render()"))
    elif t.startswith('spatial'):
       edit('player.ts',(' const update=()=>{',' const follow=scrollResponse()\n let target=0\n const update=()=>{'),
         ("   f.scroll=work.scroll?", "   target=work.scroll?"),
         ("   host.style.setProperty('--progress',String(f.scroll))\n",""),
         ("   const stopped=paused()", """   const stopped=paused()
   const progress=follow(target,stopped||media.matches,now)
   if(progress!==f.scroll||!host.style.getPropertyValue('--progress')){
      f.scroll=progress
      host.style.setProperty('--progress',String(progress))
   }"""))
    else:
       edit('Scene.svelte',("  import records from", """  import { onMount } from 'svelte'
  import { followScroll } from '../scrollResponse'
  import records from"""),
         ("""  let y=$state(0),height=$state(900)
  const progress=$derived(work.scroll?Math.min(1,Math.max(0,y/(height*1.5))):0)""", """  let progress=$state(0)
  onMount(()=>{
    if(work.scroll)return followScroll(v=>progress=v,()=>!motion)
  })"""),
         ('<svelte:window bind:scrollY={y} bind:innerHeight={height}/>\n',''),helper=False)
       edit('Art.svelte',
         ('let frame=0, last=0, stopped=false','let frame=0, last=0, lastProgress=-1, stopped=false'),
         ('if(!motion||now-last>=1000/(compact?18:35)||last===0){','''if(!motion||(!compact&&progress!==lastProgress)||now-last>=1000/(compact?18:35)||last===0){
        lastProgress=progress'''),helper=False)
       edit('Index.svelte',("  import { untrack }", "  import { fade } from 'svelte/transition'\n  import { untrack }"),
          ('<div class="plate" {@attach appear}>','<div class="plate" out:fade={{duration:motion&&work.scroll?280:0}} {@attach appear}>'),
          ("{duration:compact?380:660,easing:'cubic-bezier(.19,.78,.22,1)'}","{duration:compact?380:work.scroll?530:660,easing:'cubic-bezier(.19,.78,.22,1)'}"),helper=False)

