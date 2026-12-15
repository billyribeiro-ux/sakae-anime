<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let open=$state(true),copies=$state(2),swap=$state(false);
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Handsome">
<g class={{open,swap}}>
{#each Array(copies) as _,i (i)}
 <g transform="translate({270+(i-(copies-1)/2)*101} 227) scale({copies===1?1.38:.82})">
<path d="M-41 148V-9H41V148" fill="var(--wash)" stroke-width="5"/><circle r="56" fill="var(--paint)"/><path d="M-42 -36L0 -135L42 -36Z" fill="var(--light)"/><path d="M-18 -14v12M18 -14v12M-15 20H15" stroke-width="7" stroke="var(--detail)"/>
 </g>
{/each}
</g>
<path d="M0 421L540 304V540H0Z" fill="var(--wash)"/>
</svg>
</figure>
<header>
<b>31</b>
<h1>Handsome</h1>
</header>
<section><h2>Glove puppet</h2>

<button aria-pressed={open} onclick={()=>open=!open}>{open?'Vanish':'Reveal'} ✧</button>
<nav>{#each [1,2,3] as k (k)}<button aria-pressed={copies===k} onclick={()=>copies=k}>× {k}</button>{/each}</nav>
<button aria-pressed={swap} onclick={()=>swap=!swap}>Swap colors</button>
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
  svg>g:first-child{transform-origin:270px 333px;scale:0;transition:scale .61s cubic-bezier(.22,.75,.25,1.36);--paint:var(--key);--detail:var(--on)}
  svg>g.open{scale:1}svg>g.swap{--paint:var(--ink);--detail:var(--paper)}
  section>button:first-of-type{min-height:70px;font-size:24px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
