<script lang="ts">
 import type {Site} from './site'
 let {s}:{s:Site}=$props()
 let input=$state(''),tension=$state(36),reverse=$state(false)
 let word=$derived((input.trim()||s.name).toUpperCase())
 const segmenter=new Intl.Segmenter(undefined,{granularity:'grapheme'})
 let units=$derived(Array.from(segmenter.segment(word),p=>p.segment))
 let joined=$derived(/[\u0590-\u0dff\u0e00-\u0eff\ufb1d-\ufeff]/u.test(word))
 let size=$derived(Math.min(24,(s.style===1?70:86)/Math.max(1,units.length)))
 import {retain} from './retain'
 retain(()=>s.slug,()=>({input,tension,reverse}),v=>{({input,tension,reverse}=v)})
</script>
<section class="stage theater" class:reverse style:--amt={tension/100}>
 <canvas class="bg" data-gl aria-label={s.alt}></canvas>
 <header class="mast"><b>{s.direction}</b><span class="micro">Variable type / No. {s.number}</span></header>
 <div class="specimen">
 <div class="micro">Live proof &nbsp; / &nbsp; {Math.round(250+tension*6)} weight</div>
 <h1 dir="auto" class:joined aria-label={word} style:font-size={'min('+size+'vw,28dvh)'}>
 {#each (joined?[word]:units) as letter,j (j)}<span aria-hidden="true" style:--i={j}>{letter===' '?' ':letter}</span>{/each}
 </h1>
 </div>
 <div class="foot strip">
 <input dir="auto" class="word" aria-label="Set the word" maxlength="32" placeholder={s.name} bind:value={input}/>
 <label class="micro">Tension<input type="range" aria-label="Tension" bind:value={tension}/></label>
 <button class="solid" data-action onclick={()=>reverse=!reverse}>{reverse?'Light ground':'Dark ground'} ⇄</button>
 </div>
</section>
<style>
:global(.feature) .theater{display:grid;place-items:center;background:var(--accent);color:#141311;padding:88px 0 175px;transition:color .7s,background .7s}
.theater canvas{opacity:.26;mix-blend-mode:multiply;filter:grayscale(1)}
:global(.feature) .reverse{background:#121212;color:var(--accent)}
.reverse canvas{mix-blend-mode:screen}
.theater .specimen{text-align:center;width:100%}
.theater h1{display:flex;justify-content:center;font-family:Archivo;font-weight:calc(250 + var(--amt)*600);letter-spacing:calc((var(--amt) - 1)*.08em);margin:.25em 0 0}
:global(.style1) .theater h1{font-family:Unbounded}
:global(.style3) .theater h1,:global(.style5) .theater h1{font-family:Fraunces}
.theater h1.joined{letter-spacing:normal}
.theater span[aria-hidden]{display:block;animation:letter 3.8s cubic-bezier(.57,0,.38,1) calc(-.19s * var(--i)) infinite}
.reverse span[aria-hidden]{animation-direction:reverse}
@keyframes letter{0%,100%{transform:translateY(0) skew(0)}45%{transform:translateY(calc(-.21em * var(--amt))) skew(calc(-14deg * var(--amt)))}70%{transform:translateY(.03em)}}
.word{width:100%;padding:0 14px;background:transparent;border:1px solid currentColor;border-radius:3px}
.word::placeholder{color:inherit;opacity:.8}
label{display:grid;width:40%}
.theater input[type=range]{accent-color:currentColor}
.theater button.solid{background:var(--dark);color:var(--light)}
.reverse button.solid{background:var(--light);color:var(--dark)}
@media(min-width:768px){.word{width:32%}label{display:flex;gap:16px;align-items:center;width:32%}input[type=range]{flex:1}}
</style>
