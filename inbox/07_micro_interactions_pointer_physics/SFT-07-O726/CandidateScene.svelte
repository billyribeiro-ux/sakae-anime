<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const foods=['Rice', 'Egg', 'Beans'];
  let box=$state([0,1,2,0]),slot=$state(0);
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Bento">
<rect x="18" y="18" width="504" height="504" rx="36" fill="var(--wash)" stroke-width="6"/>
{#each box as item,i (i)}
<g transform="translate({151+i%2*238} {151+Math.floor(i/2)*238})">
 <rect x="-111" y="-111" width="222" height="222" rx="20" fill="var(--paper)" stroke={slot===i?'var(--key)':'currentColor'} stroke-width={slot===i?11:2}/>
{#if item===0}<path d="M0 -79L79 54H-79Z" fill="#fff5df" stroke-width="6"/><path d="M-24 53V11H24V53Z" fill="#232e27"/> {:else if item===1}<ellipse rx="63" ry="87" fill="#fffefa" stroke-width="5"/><circle r="38" fill="#feb129"/> {:else}{#each Array(4) as _,j (j)}
<ellipse cx={j*43-64} rx="17" ry="63" fill="#7aa32e" stroke-width="4"/>
{/each}{/if}
</g>
{/each}
</svg>
</figure>
<header>
<b>26</b>
<h1>Bento</h1>
</header>
<section><h2>Lunch box</h2>

<nav>{#each box as _,i (i)}
<button aria-pressed={slot===i} onclick={()=>slot=i}>{i+1}</button>
{/each}</nav>
{#each foods as food,i (food)}
<button aria-pressed={box[slot]===i} onclick={()=>box[slot]=i}>{food}</button>
{/each}
<button onclick={()=>box=[box[3],...box.slice(0,3)]}>Shift →</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#d0cfbe; --ink:#222720; --key:#47412a; --on:#fff6de; --wash:#b39a48; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Rethink Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,55px)}
  article{display:grid;align-items:center;width:min(100%,1210px);min-width:0;gap:clamp(18px,3vw,40px)}
  article>*{min-width:0}
  header{grid-area:h;display:flex;align-items:center;gap:16px}
  h1{font-size:clamp(32px,4.4vw,66px)}
  b{display:grid;place-items:center;flex-shrink:0;width:46px;height:46px;font:700 16px monospace;background:var(--key);color:var(--on)}
  section{grid-area:s;display:grid;gap:13px}
  h2{margin:0;font:650 clamp(12px,1.1vw,18px)/1.3 monospace;letter-spacing:.12em;text-transform:uppercase}
  figure{grid-area:f;margin:0;display:grid;place-items:center;overflow:hidden;animation:up 1.28s cubic-bezier(.21,.71,.15,1) both}
  @keyframes up{from{opacity:.16;transform:translateY(24px) scale(.93)}}
  button{font-weight:600;padding:.5em .55em;background:var(--paper);transition:.18s}
  button:active{transform:translateY(2px)}
  article{grid-template-areas:"f" "h" "s"}
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(320px,1fr) 1.6fr }}
  article{background:var(--paper);padding:clamp(18px,3vw,42px);box-shadow:0 32px 65px #0003;border-radius:6px}main{background:linear-gradient(-36deg,var(--wash),var(--soft))}h1{font-style:italic}figure{border:1px solid var(--line)}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  section{gap:6px}nav{margin-bottom:14px}section>button:last-child{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
