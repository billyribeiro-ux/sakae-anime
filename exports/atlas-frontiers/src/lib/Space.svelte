<script lang="ts">
 import {type Site,url} from './site'
 let {s}:{s:Site}=$props()
 let power=$state(16)
</script>
<section class="stage lab">
 <canvas class="bg" data-gl data-burst={power/100} aria-label={s.alt}></canvas>
 <header class="mast"><b>{s.direction}</b><span class="micro">Field &nbsp; {s.number} &nbsp; / &nbsp; Three dimensions</span></header>
 <div class="index">
 <div class="micro">Fig. {s.number} &nbsp; / &nbsp; {['Torus','Column','Knot','Helix','Sphere','Prism'][s.style]}</div>
 <h1>{s.name}</h1>
 <a href={url(s,true)}>Field notes ↗</a>
 </div>
 <div class="foot strip">
 <label class="micro">Spread &nbsp; {power}%<input type="range" min="0" max="100" bind:value={power} aria-label="Spread"/></label>
 <button data-action class="solid" onclick={()=>power=power>50?16:92}>{power>50?'Collapse −':'Expand +'}</button>
 </div>
</section>
<style>
.lab .index{position:absolute;left:var(--gap);bottom:19%;filter:drop-shadow(0 2px 6px #080b20)}
.index h1{font:500 calc(var(--cap)*min(19vw,14dvh))/.96 Bricolage;letter-spacing:-.07em;margin:.14em 0}
label{display:flex;flex-direction:column;width:min(46vw,410px)}
.lab .micro{color:var(--accent)}
@media(min-width:768px){.index h1{font-size:calc(var(--cap)*11vw)}.lab .index{bottom:16%}.lab .foot{align-items:center}label{flex-direction:row;align-items:center;gap:22px}input{flex:1}}
</style>
