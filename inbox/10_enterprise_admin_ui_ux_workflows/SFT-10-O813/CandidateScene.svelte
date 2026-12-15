<script lang="ts">
  import '@fontsource-variable/inter';
  const names=['Tile', 'Neon', 'Screen', 'Edge'];
  let gap=$state(66),chosen=$state(-1);
</script>

<main>
<article>
<header><span>◉　Flight–13</span><h1>Glyph</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Glyph">
<rect width="600" height="520" rx="41" fill="#242136"/>
  <path d="M47 466V54H553V466Z" stroke="#e272ab" stroke-width="5"/>
  {#each Array(9) as _,k (k)}
   <circle cx="49" cy={66+k*48} r="9" fill="#f7c97a"/>
   <circle cx="553" cy={66+k*48} r="9" fill="#f7c97a"/>
  {/each}
{#each names as _,i (i)}
<g transform="translate(300 {260+(1.5-i)*(gap+17)})" opacity={chosen<0||chosen===i?1:.24} stroke-width="4">
{#if i===0}<rect x="-151" y="-40" width="302" height="80" fill="var(--wash)"/>{:else if i===1}<path d="M-120 18L-60 -26L0 18L60 -26L120 18" stroke="#fca1cb" stroke-width="16"/>{:else if i===2}<rect x="-171" y="-26" width="342" height="52" fill="var(--light)" opacity=".65"/>{:else}<path stroke="#ffd87d" d="M-180 27V-27H180V27" stroke-width="13"/>{/if}
</g>
{/each}
</svg>
</figure>
<aside><h2>Sign tile</h2>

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
    --paper:#f6f3ea; --ink:#171a21; --key:#c6361c; --on:#fff6e6; --wash:#f9cc4c; --light:#224fa6;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Inter Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,54px)}
  article{display:grid;align-items:center;width:min(100%,1230px);min-width:0;gap:clamp(19px,3vw,48px);grid-template-areas:"m" "y" "x"}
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
  @media(min-width:870px){article{grid-template-areas:"y x" "m x";grid-template-columns:minmax(310px,1fr) 1.6fr}}
  main{background:linear-gradient(150deg,var(--paper) 60%,var(--soft) 60%)}figure{border:3px solid;box-shadow:7px 7px var(--ink);background:var(--paper)}span{display:block;padding-bottom:6px;border-bottom:1px solid}button{border-width:2px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  nav{display:grid;grid-template-columns:1fr 1fr}g{transition:opacity .3s,transform .45s cubic-bezier(.2,.83,.17,1)}
  aside>button{background:var(--key);color:var(--on)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
