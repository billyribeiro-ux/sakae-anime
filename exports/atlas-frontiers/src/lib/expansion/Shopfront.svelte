<script lang="ts">
 import {onMount} from 'svelte'
 import type {Site} from '../catalog'
 import {photo} from '../site'
 let {s}:{s:Site}=$props()

 const series=[
 {unit:'night',price:285,extra:95,names:['Garden room','Terrace suite'],copy:'Breakfast on the terrace and the morning paper at your door.'},
 {unit:'night',price:179,extra:70,names:['Forest cabin','Lake cabin'],copy:'A wood stove, fresh linen and a basket of split logs.'},
 {unit:'guest',price:88,extra:42,names:['Four courses','Seven courses'],copy:'Seasonal plates served around an open kitchen.'},
 {unit:'guest',price:120,extra:50,names:['60 minutes','90 minutes'],copy:'A private treatment followed by tea in the courtyard.'},
 {unit:'guest',price:155,extra:80,names:['Half day','Full day'],copy:'A day under sail with a skipper, a picnic and time to swim.'},
 {unit:'bicycle',price:670,extra:196,names:['City frame','Touring frame'],copy:'Hand-finished steel with a leather saddle and brass bell.'},
 {unit:'pot',price:69,extra:24,names:['450 ml','900 ml'],copy:'Thrown by hand and finished with a satin glaze.'},
 {unit:'loaf',price:9,extra:4,names:['Country rye','Fig & walnut'],copy:'Cold fermented overnight and baked on stone at first light.'},
 {unit:'chair',price:425,extra:160,names:['Oak','Walnut'],copy:'Steam-bent timber, a woven seat and a hand-rubbed finish.'},
 {unit:'record',price:32,extra:16,names:['Black pressing','Marbled vinyl'],copy:'A 12-inch pressing with a gatefold sleeve and studio notes.'}
 ]
 let item=$derived(series[s.style])
 let booking=$derived(s.style<5)
 let step=$state(0), tier=$state(0), quantity=$state(1),slot=$state(0), day=$state(0),saved=$state(false),local=$state(true)
 let dates=$state<string[]>([])
 let choices=$derived(booking?dates:['Collect','Delivery'])
 let amount=$derived(item.price+Math.round(item.price*.019*s.variant)+tier*item.extra)
 let total=$derived(amount*quantity+(!booking&&slot===1?Math.min(24,Math.ceil(amount/9)):0))
 let mode=$derived((s.style+s.variant)%4)
 let key=$derived('atlas-plan:'+s.slug)
 let reference=$derived(String(s.seed+1001)+'-'+(tier+1)+(slot+1)+quantity)
 let label=$derived(booking?'itinerary':'selection')
 let time=$derived(s.style===2?['18:30','20:45']:s.style===3?['09:00','15:30']:[])
 let delivery=$derived((choices[slot]??'')+(time.length?' · '+time[day]:''))
 function money(n:number){return '$'+n.toLocaleString('en-US')}
 onMount(()=>{
  dates=[1,2,3].map(n=>{
   const dt=new Date()
   dt.setDate(dt.getDate()+n)
   return dt.toLocaleDateString('en-US',{month:'short',day:'numeric'})
  })
  try{
   const raw=localStorage.getItem(key)
   if(!raw)return
   const data=JSON.parse(raw)
   if(![0,1].includes(data.tier)||![1,2,3,4].includes(data.quantity)||![0,1].includes(data.day)||!choices.includes(data.date))return
   tier=data.tier;quantity=data.quantity;day=data.day;slot=choices.indexOf(data.date);saved=true
  }catch{local=false}
 })
 function finish(){
  try{
   localStorage.setItem(key,JSON.stringify({tier,quantity,day,date:choices[slot]}))
  }catch{local=false}
  saved=true;step=3
 }
 function reset(){
  try{localStorage.removeItem(key)}catch{local=false}
  saved=false;tier=0;quantity=1;slot=0;day=0;step=0
 }
 function proceed(){
  if(step===3){step=0;return}
  if(step===2){finish();return}
  step+=1
 }
</script>
<section class={'counter design'+mode} data-step={step}>
 <header><span aria-hidden="true">✶</span>{s.direction}<small>{booking?'Reservations':'The collection'} &nbsp; / &nbsp; {s.number}</small></header>
 <div class="scene">
 <canvas class="bg" data-gl aria-label={s.alt}></canvas>
 {#if tier}<img src={photo(s,1)} alt=""/>{/if}
 <span>{s.number} &nbsp; / &nbsp; {tier===0?'I':'II'}</span>
 </div>
 <div class="paper">
 <div class="rail"><span class="micro">{['Overview','Options','Review',local?'Saved locally':'Saved this session'][step]}</span><span class="micro">0{step+1} / 04</span></div>
 <h1 style:--length={Math.max(4,s.name.length)} class:compact={step!==0}>{s.name}</h1>
 <div class="body" aria-live="polite">
 {#key step}
 <div class="stagebody">
 {#if step===0}
 <p>{item.copy}</p>
 <div class="line"><strong>{money(amount)}</strong> per {item.unit}</div>
 {:else if step===1}
 <div class="choice">
 {#each item.names as name,i (name)}
 <button aria-pressed={tier===i} onclick={()=>tier=i}>{name}</button>
 {/each}
 </div>
 <div class="choice">
 {#each choices as option,i (option)}
 <button aria-pressed={slot===i} onclick={()=>slot=i}>{option}</button>
 {/each}
 </div>
 {#if time.length}
 <div class="choice">
 {#each time as t,i (t)}<button aria-pressed={day===i} onclick={()=>day=i}>{t}</button>{/each}
 </div>
 {/if}
 <div class="rail quantity">
 <button aria-label="Decrease quantity" disabled={quantity===1} onclick={()=>quantity--}>−</button>
 <span>{quantity} {item.unit}{quantity>1?'s':''}</span>
 <button aria-label="Increase quantity" disabled={quantity===4} onclick={()=>quantity++}>+</button>
 </div>
 {:else}
 <div class="rail"><span>{item.names[tier]}</span><span>{quantity} × {money(amount)}</span></div>
 <div class="rail"><span>{delivery}</span>{#if !booking&&slot===1}<span>+ {money(total-amount*quantity)}</span>{/if}</div>
 {#if step===3}<p class="saved">✓ {local?'Saved on this device':'Saved until this page closes'} · {reference}</p>{/if}
 {/if}
 {#if step>0}<div class="rail sum"><span>Demo total</span><strong>{money(total)}</strong></div>{/if}
 </div>
 {/key}
 </div>
 <div class="actions">
 {#if step>0&&step<3}<button class="secondary" onclick={()=>step--}>Back</button>{/if}
 {#if step===3||step===0&&saved}<button class="secondary" onclick={reset}>Clear</button>{/if}
 <button class="forward" data-action onclick={proceed}>
 {step===0?(saved?'Edit '+label:booking?'Plan a visit':'Choose options'):step===1?'Review':step===2?'Save '+label:'Done'} <span>→</span>
 </button>
 </div>
 <span class="note">{booking?'Demo only · No reservation will be made':'Demo only · No payment or order'}</span>
 </div>
</section>
<style>
.counter{--paper:#f7f4ea;--ink:#332d21;display:grid;position:relative;isolation:isolate;background:var(--paper);color:var(--ink);grid-template-rows:auto minmax(34dvh,220px) 1fr;min-height:100dvh;padding:0 var(--gap) 22px;overflow:clip}
header,.rail,.line,.actions,.choice{display:flex;align-items:center;gap:10px}
header{font:560 clamp(15px,1.5vw,22px) Archivo;letter-spacing:-.03em;padding-right:60px;height:74px}
header span{font-size:24px}
small{display:none;margin-left:auto;font:12px Mono;letter-spacing:.04em;text-transform:uppercase}
.scene{position:relative;isolation:isolate;overflow:hidden;background:#272117}
.scene img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:reveal 1.15s var(--ease) both}
@keyframes reveal{from{clip-path:inset(0 100% 0 0);transform:scale(1.15)}to{clip-path:inset(0)}}
.scene>span{position:absolute;bottom:18px;left:20px;color:white;font:12px Mono;letter-spacing:.09em;text-shadow:0 1px 7px #000}
.paper{width:100%;align-self:center;padding:26px 0 0}
.rail{justify-content:space-between}
.paper h1{font:400 min(calc(120vw / var(--length)),22vw,12dvh)/.98 Instrument;letter-spacing:-.047em;margin:.17em 0 .23em}
.paper h1.compact{font-size:min(calc(110vw / var(--length)),15vw,9dvh)}
p{font:450 clamp(17px,1.5vw,25px)/1.32 Archivo;letter-spacing:-.025em;max-width:30ch}
.line{margin:24px 0 12px;align-items:baseline}
strong{font:525 clamp(25px,2.8vw,45px) Bricolage;letter-spacing:-.05em}
.stagebody{animation:sheet .7s var(--ease) both}
@keyframes sheet{from{opacity:0;transform:translateY(14px)}}
.choice{margin-top:10px;gap:7px}
.counter .choice button,.counter .secondary,.counter .quantity button{border:1px solid color-mix(in srgb,currentColor 40%,transparent);font-size:clamp(13px,1.15vw,19px);padding:4px 9px}
.choice button{flex:1}
.counter .choice button[aria-pressed=true]{border-color:currentColor;background:color-mix(in srgb,currentColor 10%,transparent)}
.body .rail{margin:14px 0;font-size:clamp(15px,1.4vw,24px)}
.counter .quantity button{border-radius:50%;font-size:24px}
.quantity button:disabled{opacity:.4}
.sum{border-top:1px solid currentColor;padding-top:10px}
.actions{gap:8px;margin-top:18px}
.counter .forward{background:var(--ink);color:var(--paper);justify-content:space-between;padding:0 20px;flex:1;font:570 clamp(15px,1.3vw,23px) Archivo}
.counter .actions button{min-height:56px}
.forward span{font-size:24px}
.note{display:block;font-size:13px;margin-top:10px}
.saved{font-size:16px}
.design1{--ink:#f4f1df;--paper:#152922}
.design1 .scene{border-radius:50% 50% 0 0 / 37% 37% 0 0}
.design1 .paper h1{font-style:italic}
.design2{--ink:#141410;--paper:#e9e5d8}
.design2 h1{font-family:Bricolage;letter-spacing:-.081em;font-size:min(calc(107vw / var(--length)),19vw,12dvh);font-weight:670}
.design3{--ink:#351a16;--paper:#fff2ee}
.design3 .paper h1{font-family:Fraunces;letter-spacing:-.065em}
@media(min-width:768px){
 small{display:block}
 .paper{max-width:570px;justify-self:center}
 .paper h1{font-size:min(calc(88vw / var(--length)),13vw)}
 .paper h1.compact{font-size:min(calc(80vw / var(--length)),10vw)}
}
@media(min-width:960px) and (min-aspect-ratio:1/1){
 .counter{grid-template-columns:minmax(0,1.16fr) minmax(0,1fr);gap:0 6vw;grid-template-rows:auto 1fr;padding-bottom:var(--gap)}
 header{grid-column:1/-1}
 .scene{min-height:74dvh}
 .paper{padding:0;max-width:560px}
 .counter .paper h1{font-size:min(calc(50vw / var(--length)),12vw,16dvh)}
 .counter .paper h1.compact{font-size:min(calc(48vw / var(--length)),8vw,10dvh)}
 .design1,.design3{grid-template-columns:minmax(0,1fr) minmax(0,1.16fr)}
 .design1 .scene,.design3 .scene{order:1}
 .design2{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:0 4vw}
 .design3 .scene{margin-right:calc(var(--gap)*-1);margin-bottom:calc(var(--gap)*-1)}
}
@media(hover:hover) and (pointer:fine){
 .counter .forward:hover{background:var(--accent);color:#191819}
 .counter .choice button:hover,.counter .secondary:hover{border-color:currentColor}
}
</style>
