<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let home=$state(1),tried=$state<number[]>([]);
  let found=$derived(tried.includes(home));
  function choose(i:number){if(!found&&!tried.includes(i))tried.push(i)}
  function reset(){home=(home+1+tried.length%3)%4;tried=[]}
</script>

<main>
<article>
<header><small>Sanctuary　/　21</small><h1>New life</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="New life">
{#each ['A','B','C','D'] as code,i (code)}
<g transform="translate({159+i%2*282} {130+Math.floor(i/2)*240})">
{#if tried.includes(i)}
 <circle r="91" fill="var(--soft)" stroke-dasharray="4 6" stroke-width="3"/>
 {#if i===home}
 <circle r="58" fill="var(--light)"/><path d="M-16 0H16L0 20Z" fill="var(--key)"/><circle cx="-20" cy="-15" r="6" fill="currentColor"/><circle cx="20" cy="-15" r="6" fill="currentColor"/>
 {:else}
 <path d="M-24 -24L24 24M24 -24L-24 24" stroke-width="9"/>
 {/if}
{:else}
 <g transform="rotate({i*13-18})" stroke-width="4">
 <path d="M0 -93C-69 -94 -124 84 0 84C124 84 69 -94 0 -93Z" fill="var(--soft)"/>{#each Array(8) as _,j (j)}
<circle cx={-43+j*31%88} cy={-56+j*15} r={6+j%4} fill="var(--wash)" stroke="none"/>
{/each}
 </g>
{/if}
<text x="-97" y="79" fill="currentColor">{code}</text>
</g>
{/each}
</svg>
<figcaption>Hatchling</figcaption>
</figure>
<section>

<p>{found?'Found in '+tried.length+'!':"Find the egg that is ready to hatch."}</p>
<nav>{#each ['A','B','C','D'] as code,i (code)}
<button aria-pressed={tried.includes(i)} onclick={()=>choose(i)} disabled={found||tried.includes(i)}>{code}</button>
{/each}</nav>
<button onclick={reset}>New search ↻</button>
</section>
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
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "c" "f";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
  article>*{min-width:0}
  header{grid-area:h}
  small{font:650 clamp(11px,1.1vw,16px)/1.4 monospace;letter-spacing:.11em;text-transform:uppercase}
  h1{font-size:clamp(38px,5vw,76px);margin-top:.18em}
  figure{grid-area:f;margin:0}
  figcaption{font:italic clamp(16px,1.6vw,26px)/1.3 Georgia;text-align:center;padding:10px}
  svg{display:block;width:100%;max-height:70dvh;animation:rise 1.35s cubic-bezier(.16,.7,.22,1) both}
  @keyframes rise{from{transform:translateY(21px) scale(.91);opacity:.1}}
  section{grid-area:c;display:grid;gap:14px}
  button{font-weight:600;transition:.2s;min-height:48px;padding:.5em .7em}
  button:active{transform:scale(.98)}
  @media(min-width:870px){article{grid-template-areas:"h c" "f f";grid-template-columns:1fr 1fr}}
  header{border-left:12px solid;padding-left:18px}article{gap:12px}svg{max-height:50dvh}figure{background:linear-gradient(90deg,var(--soft),var(--paper),var(--soft))}button{border-radius:8px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  p{font:500 clamp(22px,2vw,32px)/1.1 Georgia}nav button{min-height:54px}button:disabled{cursor:default}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
