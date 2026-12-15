<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let arms=$state(64),stride=$state(27);
  function pose(i:number){arms=[17,91,143][i];stride=[6,22,54][i]}
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Ribbon">
<path d="M0 480Q270 338 540 480V540H0Z" fill="var(--wash)"/>
{#each [-1,1] as sign (sign)}
<g transform="translate(270 193) scale({sign} 1)">
 <g class="limb" transform="translate(35 0) rotate({-arms})">
 <path d="M0 0V131" stroke-width="24" stroke-linecap="round"/>
 <path d="M0 131q62 -39 36 21t51 9" stroke="var(--key)" stroke-width="13"/>
 </g>
 <g class="limb" transform="translate(20 104) rotate({-stride})">
 <path d="M0 0V151H22" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"/>
 </g>
</g>
{/each}
<rect x="222" y="166" width="96" height="145" rx="39" fill="var(--key)" stroke-width="5"/>
<circle cx="270" cy="121" r="49" fill="var(--paper)" stroke-width="6"/>
<path d="M252 113v13M288 113v13M258 138q12 11 24 0" stroke-width="6"/>
<path d="M229 239L151 333H389L311 239Z" fill="var(--light)" stroke-width="4"/>
</svg>
</figure>
<header>
<b>16</b>
<h1>Ribbon</h1>
</header>
<section><h2>Rhythmic dance</h2>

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
    --paper:#1a121f; --ink:#fdeaff; --key:#fab5eb; --on:#301528; --wash:#4d344f; --light:#8a9ef5;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:850px){article{grid-template-areas:"f s" "f h";grid-template-columns:1.6fr minmax(302px,1fr) }}
  main{background:linear-gradient(120deg,var(--soft) 33%,transparent 33%),var(--paper)}figure{border:3px solid;box-shadow:7px 7px var(--ink);background:var(--paper)}section{background:var(--paper);padding:15px}button{box-shadow:0 3px var(--line)}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}
  .limb{transition:transform .52s cubic-bezier(.25,.9,.22,1.24)}nav button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
