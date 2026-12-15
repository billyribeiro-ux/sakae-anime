<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {Tween,prefersReducedMotion} from 'svelte/motion';
  import {cubicInOut} from 'svelte/easing';
  const phase=new Tween(0.62,{duration:860,easing:cubicInOut});
  let t=$derived(phase.current);
  function go(v:number,manual=false){
   void phase.set(v,manual||prefersReducedMotion.current?{duration:0}:{});
  }
</script>

<main>
<article>
<header><small>Sanctuary　/　25</small><h1>Hill frost</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Hill frost">
<path d="M0 479L295 340L600 410V500H0Z" fill="var(--wash)"/>{#each Array(29) as _,i (i)}
<path transform="translate({17+i*20} {452-i*19%68}) rotate({i*71%28-14})" d="M-13 0L0 {-29-(102+i*37%215)*t}L13 0Z" fill={i%2?"var(--key)":"var(--light)"} stroke-width="2"/>
{/each}
</svg>
<figcaption>Ice needles</figcaption>
</figure>
<section>

<label>Growth　{Math.round(t*100)}%<input type="range" min="0" max="100" value={t*100} oninput={e=>go(+e.currentTarget.value/100,true)}/></label>
<nav>{#each ['Early','Middle','Late'] as label,i (label)}
<button aria-pressed={phase.target===i/2} onclick={()=>go(i/2)}>{label}</button>
{/each}</nav>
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
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "f" "c";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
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
  @media(min-width:870px){article{grid-template-areas:"h f" "c f";grid-template-columns:minmax(320px,1fr) 1.7fr}}
  small{display:block;border-bottom:1px solid;padding:8px 0}section{border-top:1px solid;padding-top:12px}figure{padding:6px;background:radial-gradient(ellipse at bottom,var(--soft),transparent)}button{border-radius:36px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  nav button{min-height:62px}label{font:500 clamp(22px,2vw,34px) Georgia}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
