<script lang="ts">
  import '@fontsource-variable/fraunces';
  const names=['Plinth', 'Tray', 'Head', 'Arm'];
  let gap=$state(90),chosen=$state(-1);
</script>

<main>
<article>
<header><span>◉　Flight–11</span><h1>Foundry</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Foundry">
<path d="M54 448V55Q54 38 92 38H508Q546 38 546 55V448" stroke-width="32" stroke="var(--wash)"/>
  <path d="M54 455V76M546 455V76" stroke-width="5" stroke-dasharray="13 8"/>
  <path d="M72 436L300 503L528 436" stroke-width="17"/>
  <path d="M300 13V507" stroke-width="2" stroke-dasharray="6 8"/>
{#each names as _,i (i)}
<g transform="translate(300 {260+(1.5-i)*(gap+17)})" opacity={chosen<0||chosen===i?1:.24} stroke-width="4">
{#if i===0}<path d="M-222 0L0 -71L222 0L0 71Z" fill="var(--wash)"/>{:else if i===1}<path d="M-149 0L0 -40L149 0L0 40Z" fill="var(--light)"/>{:else if i===2}<path d="M-49 -28H49V15L0 51L-49 15Z" fill="var(--key)"/>{:else}<path d="M-250 0H250" stroke-width="38"/>{/if}
</g>
{/each}
</svg>
</figure>
<aside><h2>Fab unit</h2>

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
    --paper:#102f29; --ink:#f4f0cb; --key:#c7e66d; --on:#203125; --wash:#317869; --light:#f9b281;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Fraunces Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  article{background:var(--soft);border-radius:42px;box-shadow:0 22px 44px #0002;gap:0;overflow:hidden}header,aside{padding:24px}figure{background:var(--paper);height:100%;border:2px solid var(--line);border-radius:42px}button{border-radius:22px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  nav{display:grid;grid-template-columns:1fr 1fr}g{transition:opacity .3s,transform .45s cubic-bezier(.2,.83,.17,1)}
  aside>button{background:var(--key);color:var(--on)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
