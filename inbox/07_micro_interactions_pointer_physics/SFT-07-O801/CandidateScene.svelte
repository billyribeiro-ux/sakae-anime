<script lang="ts">
  import '@fontsource-variable/archivo';
  const blocks=[8, 3, 1, 2, 2, 6, 3, 4, 8, 1, 7, 1, 2, 3, 1, 1];
  let heights=$state([...blocks]),parcel=$state(5),finish=$state(true);
  let floors=$derived(heights.reduce((sum,h)=>sum+h,0));
</script>

<main>
<article>
<header><span>◉　Metro–01</span><h1>Sector 16</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Sector 16">
<path d="M300 111L594 260L300 420L6 260Z" fill="var(--soft)" stroke-width="4"/>
{#each heights as h,i (i)}
<g transform="translate({300+65*(i%4-Math.floor(i/4))} {221+33*(i%4+Math.floor(i/4))})" stroke-width="2">
 <path d="M-57 -28L0 1V{-19*h+1}L-57 {-19*h-28}Z" fill="var(--wash)"/>
 <path d="M0 1L57 -28V{-19*h-28}L0 {-19*h+1}Z" fill="var(--light)"/>
 {#if finish}
 {#each Array(h) as _,j (j)}
 <g transform="translate(0 {-19*j})">
<path d="M-43 -32L-11 -16M11 -15L45 -32" stroke-width="8"/>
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
<aside><h2>Arcology</h2>

<output>{floors} floors · 16 sites</output>
<label>Site {parcel+1}<input type="range" min="0" max="15" bind:value={parcel}/></label>
<label>Height {heights[parcel]}<input type="range" min="0" max="8" bind:value={heights[parcel]}/></label>
<nav><button aria-pressed={finish} onclick={()=>finish=!finish}>Facade</button><button onclick={()=>heights=[...blocks]}>Restore</button></nav>
</aside>
</article>
</main>

<style>
  main {
    --paper:#1a1919; --ink:#f6f4ec; --key:#eef654; --on:#1a1616; --wash:#5e51e1; --light:#f35a33;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"m x" "y x";grid-template-columns:minmax(284px,1fr) 1.7fr}}
  article{background:var(--soft);border-radius:42px;box-shadow:0 22px 44px #0002;gap:0;overflow:hidden}header,aside{padding:24px}figure{background:var(--paper);height:100%;border:2px solid var(--line);border-radius:42px}button{border-radius:22px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}text{fill:currentColor;stroke:none;text-anchor:middle;font:600 21px monospace}
  output{font:600 17px monospace}text{font-size:17px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
