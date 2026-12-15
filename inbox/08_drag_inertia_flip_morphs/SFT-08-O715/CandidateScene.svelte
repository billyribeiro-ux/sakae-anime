<script lang="ts">
  import '@fontsource-variable/fraunces';
  let arms=$state(48),stride=$state(18);
  function pose(i:number){arms=[17,91,143][i];stride=[6,22,54][i]}
</script>

<main>
<article>
<header>
<b>15</b>
<h1>Circus joy</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Circus joy">
<circle cx="270" cy="270" r="235" fill="var(--wash)" stroke-dasharray="9 11" stroke-width="11"/>
{#each [-1,1] as sign (sign)}
<g transform="translate(270 193) scale({sign} 1)">
 <g class="limb" transform="translate(35 0) rotate({-arms})">
 <path d="M0 0V131" stroke-width="24" stroke-linecap="round"/>
 <circle cy="131" r="32" fill="var(--light)" stroke-width="4"/>
 </g>
 <g class="limb" transform="translate(20 104) rotate({-stride})">
 <path d="M0 0V151H22" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"/>
 </g>
</g>
{/each}
<rect x="222" y="166" width="96" height="145" rx="39" fill="var(--key)" stroke-width="5"/>
<circle cx="270" cy="121" r="49" fill="var(--paper)" stroke-width="6"/>
<path d="M252 113v13M288 113v13M258 138q12 11 24 0" stroke-width="6"/>
<path d="M229 81L270 15L311 81Z" fill="var(--light)" stroke-width="5"/><circle cx="270" cy="128" r="12" fill="var(--light)"/>{#each Array(3) as _,i (i)}
<circle cx="270" cy={205+i*33} r="11" fill="var(--on)"/>
{/each}
</svg>
</figure>
<section><h2>Ring act</h2>

<nav>{#each ['Stand','Reach','Leap'] as label,i (label)}
<button onclick={()=>pose(i)}>{label}</button>
{/each}</nav>
<label>Arms　{arms}°<input type="range" min="0" max="160" bind:value={arms}/></label>
<label>Legs　{stride}°<input type="range" min="0" max="80" bind:value={stride}/></label>
</section>
</article>
</main>

<style>
  main {
    --paper:#f2e3ed; --ink:#4a2244; --key:#7f2a5e; --on:#fef2df; --wash:#c68e8c; --light:#af9cb9;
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
  @media(min-width:850px){article{grid-template-areas:"h h" "s f";grid-template-columns:minmax(290px,1fr) 2fr }}
  article{gap:18px}header{border-block:1px solid;justify-content:center;padding:15px 0}b{order:2;border-radius:40px}figure{background:var(--soft);border:1px solid var(--line)}section{padding:10px}button{border-radius:45px}svg{display:block;width:100%;max-height:60dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  .limb{transition:transform .52s cubic-bezier(.25,.9,.22,1.24)}nav button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
