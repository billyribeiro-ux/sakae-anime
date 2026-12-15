<script lang="ts">
 import type {Site} from '../site'
 import {reduced} from '../motion'
 let {s}:{s:Site}=$props()
 let stage:HTMLElement, progress=$state(0)
 let act=$derived(progress<.3?0:progress<.74?1:2)
 let chapter=$derived([s.name,['The narrows','Carved in light','Tree line','Last light','The fissure','Undertow','Northbound','Mirage','Overpass','Free fall'][s.style],['Open water','The rim','Clearing','After dark','Embers','Breakwater','Arrival','Horizon','Daybreak','New moon'][s.style]])
 function seek(){window.scrollTo({top:stage.offsetTop+(stage.offsetHeight-innerHeight)*[.5,.95,0][act],behavior:reduced()?'instant':'smooth'})}
 function fly(node:HTMLCanvasElement){
 let live=true,raf=0
 let paint:((x:number)=>void)|undefined
 let dispose:(()=>void)|undefined
 let target=0,quiet=reduced()
 function update(){
 raf=0
 progress=quiet?target:progress+(target-progress)*.135
 if(Math.abs(progress-target)<.0007)progress=target
 paint?.(progress)
 if(progress!==target)raf=requestAnimationFrame(update)
 }
 function read(){if(!stage)return;target=Math.min(1,Math.max(0,-stage.getBoundingClientRect().top/(stage.offsetHeight-innerHeight)));if(!raf)raf=requestAnimationFrame(update)}
 window.addEventListener('scroll',read,{passive:true})
 window.addEventListener('resize',read)
 read()
 void import('three').then(T=>{
 if(!live)return
 const gl=node.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true})
 if(!gl)return
 const renderer=new T.WebGLRenderer({canvas:node,context:gl,alpha:true,antialias:true})
 const world=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.1,110)
 const shape=new T.PlaneGeometry(180,280,112,200)
 shape.rotateX(-Math.PI/2)
 const pos=shape.attributes.position
 for(let i=0;i<pos.count;i++){
 const x=pos.getX(i),z=pos.getZ(i),r=x-5*Math.sin(.068*z+s.variant)
 const height=Math.min(1,Math.abs(r)*.066)
 const ridge=(7+Math.cos(x*.5+z*.21)*1.7+Math.sin(x*.24+z*.24+s.seed)*2+Math.sin(z*.09)*2.1)
 pos.setY(i,height*height*ridge+.55*Math.sin(x*.28+z*.46))
 }
 shape.computeVertexNormals()
 const material=new T.MeshStandardMaterial({color:s.dark,flatShading:true,roughness:.79,metalness:.12})
 const mesh=new T.Mesh(shape,material)
 const lines=new T.MeshBasicMaterial({wireframe:true,color:s.accent,transparent:true,opacity:.24})
 const wire=new T.Mesh(shape,lines);wire.position.y=.04
 world.add(mesh,wire,new T.HemisphereLight(0xc7ddff,0x404150,1.25))
 const key=new T.DirectionalLight(s.accent,3.8)
 key.position.set(-25,16,-10);world.add(key)
 world.fog=new T.FogExp2(s.dark,.023)
 paint=(p)=>{
 const z=92-p*166
 const path=(v:number)=>5*Math.sin(v*.068+s.variant)
 camera.position.set(path(z),4.7+Math.sin(p*Math.PI*2+s.style)*1.3,z)
 camera.lookAt(path(z-15),5.4,z-15)
 camera.rotateZ(Math.sin(z*.068+s.variant)*.058)
 renderer.render(world,camera)
 node.dataset.ready='fly'
 }
 const size=new ResizeObserver(()=>{
 camera.aspect=node.clientWidth/Math.max(node.clientHeight,1)
 camera.updateProjectionMatrix();renderer.setSize(node.clientWidth,node.clientHeight,false);paint?.(progress)
 })
 size.observe(node)
 dispose=()=>{size.disconnect();shape.dispose();material.dispose();lines.dispose();renderer.dispose();renderer.forceContextLoss()}
 }).catch(()=>{node.hidden=true})
 return ()=>{live=false;cancelAnimationFrame(raf);window.removeEventListener('scroll',read);window.removeEventListener('resize',read);dispose?.()}
 }
</script>
<section class="journey" bind:this={stage} data-step={act}>
 <div class="screen">
 <canvas data-gl class="bg" aria-label={s.alt} style:scale={1+progress*.2}></canvas>
 <canvas class="flight" data-fly aria-hidden="true" {@attach fly}></canvas>
 <header class="micro">◉ &nbsp; {s.direction} &nbsp; / &nbsp; {s.number}</header>
 <div class="copy">
 <div class="micro">Chapter &nbsp; 0{act+1} / 03</div>
 {#key act}<h1 style:--k={Math.min(1,5/chapter[act].length)}>{chapter[act]}</h1>{/key}
 </div>
 <footer class="strip">
 <button data-action class="outline" onclick={seek}>{act===2?'Start again ↑':'Next chapter ↓'}</button>
 <span class="micro">Flight &nbsp; {Math.round(progress*100)}%</span>
 </footer>
 </div>
</section>
<style>
.journey{height:350dvh;background:var(--dark);color:white}
.screen{height:100dvh;position:sticky;top:0;isolation:isolate;overflow:clip;padding:26px var(--gap);display:flex;justify-content:space-between;flex-direction:column}
.screen:before{content:'';position:absolute;inset:0;background:linear-gradient(#02051395,#04061140 55%,#000b);z-index:-1}
.flight{position:absolute;inset:0;display:block;width:100%;height:100%;mask-image:linear-gradient(transparent 39%,black 70%);z-index:-2}
.copy{text-align:center;transform:translateY(-6dvh);text-shadow:0 2px 16px #0006}
.copy h1{font:400 calc(var(--k)*min(24vw,23dvh))/.95 Instrument;letter-spacing:-.045em;animation:take 1.1s var(--ease)}
footer{border-top:1px solid #fff7;padding-top:14px}
@keyframes take{from{filter:blur(12px);opacity:0;transform:scale(.86)}}
</style>
