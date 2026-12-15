<script lang="ts">
  import '@fontsource-variable/archivo';
  const foods=['Chip', 'Jam', 'Star'];
  let box=$state([0,1,2,0]),slot=$state(0);
</script>

<main>
<article>
<header>
<b>30</b>
<h1>Biscuits</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Biscuits">
<rect x="18" y="18" width="504" height="504" rx="36" fill="var(--wash)" stroke-width="6"/>
{#each box as item,i (i)}
<g transform="translate({151+i%2*238} {151+Math.floor(i/2)*238})">
 <rect x="-111" y="-111" width="222" height="222" rx="20" fill="var(--paper)" stroke={slot===i?'var(--key)':'currentColor'} stroke-width={slot===i?11:2}/>
{#if item===0}<circle r="80" fill="#da9441"/>{#each Array(6) as _,i (i)}
<g transform="rotate({i*60.0} 0 0)"><circle cy="-53" r="13" fill="#683b2d"/></g>
{/each} {:else if item===1}<circle r="74" fill="#f4c67c"/><circle r="39" fill="#ad2638"/> {:else}<path d="M0 -82L81 53L-81 53Z M0 82L-81 -53H81Z" fill="#e1a05e"/>{/if}
</g>
{/each}
</svg>
</figure>
<section><h2>Cookie tin</h2>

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
    --paper:#2425ce; --ink:#fdf9dc; --key:#e4fb51; --on:#0f121a; --wash:#131583; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  article{grid-template-areas:"h" "f" "s"}
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(305px,1fr) 1.7fr }}
  header{border-block:3px double;padding:12px 0}section{border-bottom:2px solid;padding-bottom:16px}figure{background:radial-gradient(circle,var(--soft) 57%,transparent 57.1%)}b,button{border-radius:48px}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  section{gap:6px}nav{margin-bottom:14px}section>button:last-child{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
