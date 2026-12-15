<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const names=['Stand', 'Glow', 'Shade', 'Cap'];
  let gap=$state(54),chosen=$state(-1);
</script>

<main>
<article>
<header><span>◉　Flight–08</span><h1>Photon</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Photon">
<path d="M300 13V507" stroke-width="2" stroke-dasharray="6 8"/>
{#each names as _,i (i)}
<g transform="translate(300 {260+(1.5-i)*(gap+17)})" opacity={chosen<0||chosen===i?1:.24} stroke-width="4">
{#if i===0}<ellipse rx="167" ry="43" fill="var(--ink)"/>{:else if i===1}<ellipse rx="109" ry="62" fill="var(--light)"/>{:else if i===2}<path d="M-204 22L-119 -62H119L204 22Z" fill="var(--key)"/>{:else}<rect x="-63" y="-19" width="126" height="38" rx="19" fill="var(--wash)"/>{/if}
</g>
{/each}
</svg>
</figure>
<aside><h2>Signal lamp</h2>

<label>Separation　{gap}<input type="range" min="0" max="100" bind:value={gap}/></label>
<nav>{#each names as name,i (name)}
<button aria-pressed={chosen===i} onclick={()=>chosen=chosen===i?-1:i}>{name}</button>
{/each}</nav>
<button onclick={()=>{chosen=-1;gap=0}}>Assemble</button>
</aside>
</article>
</main>

<style>
  main {
    --paper:#d2d9d2; --ink:#131b1d; --key:#164351; --on:#f2f2e6; --wash:#c84e32; --light:#f1eed1;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"m" "x" "y"}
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
  @media(min-width:870px){article{grid-template-areas:"x y" "x m";grid-template-columns:1.7fr minmax(300px,1fr)}}
  header{text-align:right}figure{background:radial-gradient(circle,var(--soft) 62%,transparent 62.2%)}aside{border-block:1px solid;padding:15px 0}button{box-shadow:0 3px var(--line)}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  nav{display:grid;grid-template-columns:1fr 1fr}g{transition:opacity .3s,transform .45s cubic-bezier(.2,.83,.17,1)}
  aside>button{background:var(--key);color:var(--on)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
