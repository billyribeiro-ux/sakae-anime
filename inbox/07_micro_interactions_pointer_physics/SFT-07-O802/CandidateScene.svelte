<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const blocks=[7, 5, 3, 2, 5, 3, 2, 1, 5, 2, 1, 1, 2, 1, 0, 0];
  let heights=$state([...blocks]),parcel=$state(5),finish=$state(true);
  let floors=$derived(heights.reduce((sum,h)=>sum+h,0));
</script>

<main>
<article>
<header><span>◉　Metro–02</span><h1>Pyramid</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Pyramid">
<rect width="600" height="520" fill="#f5d699" stroke="none"/>
<circle cx="473" cy="114" r="93" fill="#ff714a" stroke="none"/>
<path d="M0 215L119 95L264 239L389 139L600 290V520H0Z" fill="#b7856e" stroke="none"/>
<path d="M0 315Q180 259 362 355T600 392V520H0Z" fill="#276463" stroke="none"/>
{#each [56,542] as x,j (j)}
 <g transform="translate({x} {163+j*82})">
 <path d="M0 0L{j?31:-31} 198" stroke-width="11" stroke="#35241f"/>
 {#each Array(7) as _,k (k)}
 <path transform="rotate({k*31-91})" d="M0 0Q-55 -59 4 -107Q16 -71 0 0Z" fill="#1c493b" stroke="#1c493b"/>
 {/each}
 </g>
{/each}
{#each heights as h,i (i)}
<g transform="translate({300+65*(i%4-Math.floor(i/4))} {251+33*(i%4+Math.floor(i/4))})" stroke-width="2">
 <path d="M-57 -28L0 1V{-19*h+1}L-57 {-19*h-28}Z" fill="var(--wash)"/>
 <path d="M0 1L57 -28V{-19*h-28}L0 {-19*h+1}Z" fill="#ef994f"/>
 {#if finish}
 {#each Array(h) as _,j (j)}
 <g transform="translate(0 {-19*j})">
<path d="M-61 -33L0 -3L61 -33" stroke-width="7" stroke="#604341"/>
 </g>
 {/each}
 {/if}
 <g transform="translate(0 {-19*h})">
 <path d="M-57 -28L0 -57L57 -28L0 1Z" fill={parcel===i?'var(--key)':'var(--paper)'} stroke-width={parcel===i?5:2}/>
 <text y="-21" style:fill={parcel===i?'var(--on)':'var(--ink)'}>{i+1}</text>
 </g>
</g>
{/each}
</svg>
</figure>
<aside><h2>Terraced hill</h2>

<output>{floors} floors · 16 sites</output>
<label>Site {parcel+1}<input type="range" min="0" max="15" bind:value={parcel}/></label>
<label>Height {heights[parcel]}<input type="range" min="0" max="8" bind:value={heights[parcel]}/></label>
<nav><button aria-pressed={finish} onclick={()=>finish=!finish}>Facade</button><button onclick={()=>heights=[...blocks]}>Restore</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#061a21; --ink:#f8eed2; --key:#f48a52; --on:#190e0e; --wash:#233e4b; --light:#7ee7c7;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Space Grotesk Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"x" "m" "y"}
  article>*{min-width:0}
  header{grid-area:m}
  h1{font-size:clamp(35px,4.8vw,68px);margin-top:.2em}
  span,h2{font:650 clamp(12px,1.12vw,17px)/1.3 monospace;letter-spacing:.085em;text-transform:uppercase;margin:0}
  figure{grid-area:x;margin:0;display:grid;place-items:center;overflow:hidden}
  svg{display:block;width:100%;max-height:75dvh;animation:boot 1.4s cubic-bezier(.24,.7,.22,1) both}
  @keyframes boot{from{opacity:.19;transform:scale(.83) translateY(-26px)}}
  aside{grid-area:y;display:grid;gap:15px}
  button{background:var(--paper);font-weight:600;transition:.21s;padding:.45em .6em}
  button:active{translate:0 2px}
  @media(min-width:870px){article{grid-template-areas:"m x" "y x";grid-template-columns:minmax(320px,1fr) 1.5fr}}
  main{background:var(--soft)}figure{background:var(--paper);border-radius:8px;box-shadow:0 16px 34px #0002}header{border-left:10px solid var(--key);padding-left:16px}button{border-radius:7px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}text{fill:currentColor;stroke:none;text-anchor:middle;font:600 21px monospace}
  output{font:600 17px monospace}text{font-size:17px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
