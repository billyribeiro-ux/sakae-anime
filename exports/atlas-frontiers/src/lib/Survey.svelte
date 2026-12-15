<script lang="ts">
 import {type Site,url} from './site'
 import {chart} from './chart'
 let {s}:{s:Site}=$props()
 let plate=$derived(chart(s))
 let step=$state(2)
 let stop=$derived(plate.stops[step])
</script>
<section class="stage survey" class:round={s.style===2||s.style===5}>
 <canvas class="bg" data-gl aria-label={s.alt}></canvas>
 <header class="mast"><b>{s.direction}</b><span class="micro">Field journal &nbsp; / &nbsp; No. {s.number}</span></header>
 <div class="title">
 <div class="micro"><i></i> Plate {s.number} &nbsp; / &nbsp; {plate.unit}</div>
 <h1>{s.name}</h1>
 <a href={url(s,true)}>Field notes ↗</a>
 </div>
 <div class="atlas">
 <svg viewBox="0 0 600 360" aria-label={s.direction+' diagram'} role="img" fill="none" stroke="currentColor">
 <path d={plate.lines} stroke-width="1.1" opacity=".55"/>
 <path d={plate.ticks} stroke-width="1.8"/>
 <path class="route" d={plate.line} stroke-dasharray="6 6" stroke-width="2"/>
 <path d={stop.segment} stroke-width="3" stroke="var(--accent)"/>
 {#each plate.stops as pt (pt.name)}
 <circle cx={pt.x} cy={pt.y} r="4" fill="currentColor"/>
 {/each}
 <g class="pin" style:transform={'translate('+stop.x+'px,'+stop.y+'px)'}>
 <circle r="21" fill="var(--accent)" stroke="none" opacity=".25"/>
 <circle r="11" stroke-width="3" fill="var(--accent)" stroke="var(--dark)"/>
 <circle r="3" fill="var(--dark)" stroke="none"/>
 </g>
 </svg>
 <div class="reading" aria-live="polite"><span>{stop.name}</span><output>{stop.value}</output></div>
 <div class="pager">
 <button aria-label="Previous reading" onclick={()=>step=(step+4)%5}>←</button>
 <input aria-label="Reading" type="range" min="0" max="4" step="1" bind:value={step}/>
 <button data-action aria-label="Next reading" onclick={()=>step=(step+1)%5}>→</button>
 </div>
 <div class="strip micro"><span>Illustrative data</span><span>0{step+1} &nbsp; / &nbsp; 05</span></div>
 </div>
</section>
<style>
:global(.feature) .survey{display:flex;flex-direction:column;align-items:stretch;justify-content:space-around;gap:22px;min-height:max(100dvh,740px);color:#fffbed}
.survey:before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(#090d10a8,#0917144f 37%,#0c151bf5)}
.title{filter:drop-shadow(0 4px 12px #071727aa)}
.title .micro{display:flex;align-items:center;gap:10px}
i{height:9px;width:9px;border-radius:50%;background:var(--accent)}
h1{font:400 calc(var(--cap)*min(24vw,14dvh))/.99 Instrument;letter-spacing:-.046em;margin:.08em 0}
.title a{border-bottom:1px solid #fffc}
.atlas{width:100%;max-width:560px;margin-inline:auto}
svg{display:block;width:100%;max-height:38dvh;overflow:visible;filter:drop-shadow(0 1px 4px #101510)}
.route{animation:travel 2.6s linear infinite}
@keyframes travel{to{stroke-dashoffset:-36}}
.pin{transition:transform .85s var(--ease)}
.reading,.pager{display:flex;align-items:center;justify-content:space-between;gap:18px;margin:10px 0}
.reading{font:500 clamp(22px,3.2vw,44px)/1.1 Bricolage;letter-spacing:-.04em}
output{font-variant-numeric:tabular-nums;color:var(--accent)}
.pager input{flex:1;width:50%}
.pager button{border:1px solid #fffa;border-radius:50%;font-size:21px}
@media(min-width:768px){
:global(.feature) .survey{display:grid;grid-template-columns:minmax(0,1fr) 46%;align-items:center;gap:2vw}
.survey:before{background:linear-gradient(#08141599,transparent 30%,#0814157a),linear-gradient(100deg,#08141582,transparent 40%,#05131bca)}
.survey .title h1{font-size:calc(var(--cap)*min(11.5vw,18dvh))}
.round .title{order:1}
.round:before{background:linear-gradient(#09141588,transparent 50%,#08141577),linear-gradient(80deg,#001212c9,#0a162254)}
.atlas{align-self:end;margin-bottom:7dvh}
.round .atlas{align-self:center;margin-bottom:0}
.round svg{max-height:52dvh;width:125%;margin-left:-12%}
}
</style>
