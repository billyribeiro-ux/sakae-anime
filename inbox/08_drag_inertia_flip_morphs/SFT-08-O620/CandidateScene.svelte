<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let home=$state(0),tried=$state<number[]>([]);
  let found=$derived(tried.includes(home));
  function choose(i:number){if(!found&&!tried.includes(i))tried.push(i)}
  function reset(){home=(home+1+tried.length%3)%4;tried=[]}
</script>

<main>
<article>
<header><small>Sanctuary　/　20</small><h1>Ground crew</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Ground crew">
{#each ['A','B','C','D'] as code,i (code)}
<g transform="translate({159+i%2*282} {130+Math.floor(i/2)*240})">
{#if tried.includes(i)}
 <circle r="91" fill="var(--soft)" stroke-dasharray="4 6" stroke-width="3"/>
 {#if i===home}
 <ellipse rx="66" ry="39" fill="var(--wash)"/><circle cx="25" cy="-33" r="26" fill="var(--light)"/><circle cx="49" cy="-9" r="7" fill="currentColor"/><path d="M-40 17Q-104 56 -56 68" stroke-width="5"/>
 {:else}
 <path d="M-24 -24L24 24M24 -24L-24 24" stroke-width="9"/>
 {/if}
{:else}
 <g transform="rotate({i*13-18})" stroke-width="4">
 {#each Array(10) as _,j (j)}
<path d="M{j*16-67} 70q-26 -79 {31-j*7} {-104-j*13%57}" stroke={j%2?"var(--wash)":"var(--key)"} stroke-width="13"/>
{/each}
 </g>
{/if}
<text x="-97" y="79" fill="currentColor">{code}</text>
</g>
{/each}
</svg>
<figcaption>Field mouse</figcaption>
</figure>
<section>

<p>{found?'Found in '+tried.length+'!':"Search the tall grass for a mouse."}</p>
<nav>{#each ['A','B','C','D'] as code,i (code)}
<button aria-pressed={tried.includes(i)} onclick={()=>choose(i)} disabled={found||tried.includes(i)}>{code}</button>
{/each}</nav>
<button onclick={reset}>New search ↻</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#101335; --ink:#f2f2ff; --key:#99c2ff; --on:#091223; --wash:#5031c2; --light:#fc74ac;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Bricolage Grotesque Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:870px){article{grid-template-areas:"f c" "f h";grid-template-columns:2fr minmax(300px,1fr)}}
  small{background:var(--key);color:var(--on);padding:6px}header{border-bottom:8px solid;padding-bottom:14px}figure{background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:12px 12px}button{border-width:2px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}p{margin:0}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  p{font:500 clamp(22px,2vw,32px)/1.1 Georgia}nav button{min-height:54px}button:disabled{cursor:default}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
