<script lang="ts">
 import {onMount} from 'svelte'
 import {type Site,url} from './site'
 let {s}:{s:Site}=$props()
 const colors=['#e5decd','#9b5843','#2e453f','#29282b']
 const labels=['Linen','Sienna','Fir','Graphite']
 let finish=$state(0),large=$state(false),saved=$state(''),notice=$state('')
 let choice=$derived(labels[finish]+' · '+(large?'Collector':'Classic'))
 let price=$derived([1260,145,480,118,1850,790][s.style]+s.variant*35+finish*10+(large?80:0))
 function key(){return 'frontiers:'+s.slug}
 onMount(()=>{try{const prior=localStorage.getItem(key());if(prior){const data=JSON.parse(prior);finish=data.finish;large=data.large;saved=data.choice}}catch{notice='Storage is unavailable.'}})
 function save(){
 try{
 if(saved===choice){localStorage.removeItem(key());saved='';notice='Removed from your list.'}
 else{localStorage.setItem(key(),JSON.stringify({finish,large,choice}));saved=choice;notice=choice+' saved on this device.'}
 }catch{notice='Your browser could not save this selection.'}
 }
</script>
<section class="stage boutique">
 <header class="mast"><b>{s.direction}</b><span class="micro">Object {s.number} / Presentation series</span></header>
 <div class="box" style:background={colors[finish]} class:large>
 <canvas data-gl aria-label={s.alt}></canvas>
 <div class="stamp" style:color={finish?'#fff':'#222'}>{s.name}</div>
 </div>
 <div class="order">
 <div class="micro">Edition {s.number} &nbsp; / &nbsp; Concept store</div>
 <h1>{s.name}</h1>
 <div class="strip"><span>Case finish</span><span>{labels[finish]}</span></div>
 <div class="row">
 {#each labels as label,k (label)}
 <button data-action={k===1?'finish':undefined} aria-label={label} aria-pressed={finish===k} onclick={()=>{finish=k;notice=''}}><i style:background={colors[k]}></i></button>
 {/each}
 </div>
 <div class="strip"><button class="outline" aria-pressed={large} onclick={()=>{large=!large;notice=''}}>{large?'Collector case':'Classic case'} ⇄</button><strong>${price.toLocaleString('en-US')}</strong></div>
 <button class="buy" onclick={save}>{saved===choice?'Remove saved set':'Save configuration'} &nbsp; {saved===choice?'✓':'+'}</button>
 <div class="result" aria-live="polite">{notice}</div>
 <a href={url(s,true)}>Design notes ↗</a>
 </div>
</section>
<style>
:global(.feature) .boutique{background:var(--light);color:var(--dark);display:grid;gap:26px;align-items:center}
.box{position:relative;display:grid;place-items:center;height:36dvh;min-height:245px;transition:background .7s}
.box canvas{width:83%;height:75%;position:absolute;top:7%;left:8.5%;box-shadow:0 16px 20px #20180b29;transition:transform .65s var(--ease)}
.large canvas{transform:scale(.86)}
.stamp{position:absolute;bottom:4%;font:italic 400 clamp(22px,4dvh,45px)/1 Instrument}
.order h1{font:400 calc(var(--cap)*min(20vw,13dvh))/1 Instrument;letter-spacing:-.043em;margin:.16em 0 .28em}
.order .strip,.order .row{margin:15px 0}
.order .row button{padding:4px;border-radius:50%}
.order button[aria-pressed=true]{outline:1px solid currentColor}
i{display:block;border-radius:50%;width:35px;height:35px}
button.buy{background:var(--dark);color:var(--light);width:100%;min-height:54px}
strong{font-size:clamp(21px,2vw,40px);font-weight:450}
.result{min-height:20px;font-size:14px;margin-top:8px}
@media(min-width:768px){:global(.feature) .boutique{grid-template-columns:1.3fr 1fr;gap:7vw}.box{height:78dvh}.order h1{font-size:calc(var(--cap)*10vw)}}
</style>
