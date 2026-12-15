<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const names=['Tank', 'Pods', 'Leaves', 'Lamp'];
  let gap=$state(78),chosen=$state(-1);
</script>

<main>
<article>
<header><span>◉　Flight–14</span><h1>Garden</h1></header>
<figure>
<svg viewBox="0 0 600 520" fill="none" stroke="currentColor" role="img" aria-label="Garden">
<path d="M300 13V507" stroke-width="2" stroke-dasharray="6 8"/>
{#each names as _,i (i)}
<g transform="translate(300 {260+(1.5-i)*(gap+17)})" opacity={chosen<0||chosen===i?1:.24} stroke-width="4">
{#if i===0}<path d="M-132 -35H132L94 42H-94Z" fill="var(--wash)"/>{:else if i===1}{#each Array(5) as _,j (j)}
<circle cx={j*63-126} r="31" fill="var(--light)"/>
{/each}{:else if i===2}{#each Array(4) as _,j (j)}
<path d="M{j*79-118} 41q-66 -69 0 -90q66 21 0 90Z" fill="var(--key)"/>
{/each}{:else}<path d="M-187 0H187" stroke-width="16" stroke-linecap="round"/>{/if}
</g>
{/each}
</svg>
</figure>
<aside><h2>Water farm</h2>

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
    --paper:#061828; --ink:#dff4ff; --key:#6ee9ff; --on:#081e2b; --wash:#184d68; --light:#ff9745;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"x m" "x y";grid-template-columns:1.65fr minmax(316px,1fr)}}
  article{border-bottom:8px solid var(--key);padding-bottom:18px}figure{border:1px solid var(--line);border-radius:8px}aside{background:var(--soft);padding:20px}h1{font-style:italic}button{border-radius:32px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  nav{display:grid;grid-template-columns:1fr 1fr}g{transition:opacity .3s,transform .45s cubic-bezier(.2,.83,.17,1)}
  aside>button{background:var(--key);color:var(--on)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
