<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {cubicInOut,bounceOut,backOut,linear} from 'svelte/easing';
  import {Tween,prefersReducedMotion} from 'svelte/motion';
  const playhead=new Tween(.43,{duration:1750,easing:linear});
  let style=$state(0);
  let t=$derived([cubicInOut,bounceOut,backOut][style](playhead.current));
  async function play(){
   await playhead.set(0,{duration:0});
   await playhead.set(1,{duration:prefersReducedMotion.current?0:1750});
  }
</script>

<main>
<article>
<header>
<b>35</b>
<h1>Loop knot</h1>
</header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Loop knot">
<path d="M43 275C43 89 200 86 270 270S497 454 497 270S343 87 270 270S43 459 43 275Z" stroke-width="42" stroke="var(--wash)"/><path d="M43 275C43 89 200 86 270 270S497 454 497 270S343 87 270 270S43 459 43 275Z" pathLength="1" stroke-dasharray="{t} 2" stroke-width="23" stroke-linecap="round" stroke="var(--key)"/>
</svg>
</figure>
<section><h2>Line reveal</h2>

<nav>{#each ['Ease','Bounce','Back'] as ease,i (i)}
<button aria-pressed={style===i} onclick={()=>style=i}>{ease}</button>
{/each}</nav>
<label>Time · {Math.round(playhead.current*100)}%<input type="range" value={playhead.current*100} oninput={e=>void playhead.set(+e.currentTarget.value/100,{duration:0})}/></label>
<button onclick={play}>▶　Play</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#fcf5eb; --ink:#2d2331; --key:#593367; --on:#fbf2dd; --wash:#e1bf9f; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  @media(min-width:850px){article{grid-template-areas:"f h" "f s";grid-template-columns:1.68fr minmax(298px,1fr) }}
  header{align-items:start;flex-direction:column}b{background:transparent;border:1px solid;color:var(--ink);border-radius:50%}figure{background:var(--soft);clip-path:polygon(7% 0,100% 0,100% 93%,93% 100%,0 100%,0 7%)}button{border-radius:16px}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{min-width:0;display:block;width:100%;height:46px;margin:0;accent-color:var(--key)}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  section>button{color:var(--paper);background:var(--ink);min-height:60px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
