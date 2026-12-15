<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  const inks=['#e7b870','#46433b','#e2dcd0','#eadfcd','#252320','#ef4b39'];
  let layer=$state(0);
  let pick=$state([0,1,2]);
  let colors=$derived(pick.map(i=>inks[i]));
</script>

<main>
<article>
<header>
<b>04</b>
<h1>Marina</h1>
</header>
<section><h2>Deck chair</h2>

<nav>{#each ['Base','Trim','Mark'] as name,i (name)}
 <button aria-pressed={layer===i} onclick={()=>layer=i}>{name}</button>
{/each}</nav>
<div>
{#each inks as ink,i (ink)}
 <button style:background={ink} aria-pressed={pick[layer]===i} aria-label={'Ink '+(i+1)} onclick={()=>pick[layer]=i}></button>
{/each}
</div>
<nav><button onclick={()=>pick=[pick[2],pick[0],pick[1]]}>Rotate</button><button onclick={()=>pick=[0,1,2]}>Reset</button></nav>
</section>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Marina">
<path d="M78 485L417 211M457 485L90 214M159 70L208 407M455 70L404 407" stroke="currentColor" stroke-width="37"/><path d="M78 485L417 211M457 485L90 214M159 70L208 407M455 70L404 407" stroke={colors[1]} stroke-width="27"/><path d="M150 82H464L411 364H82Z" fill={colors[0]} stroke-width="4"/>{#each Array(6) as _,i (i)}
<path d="M{176+50*i} 83L{108+53*i} 362" stroke={colors[2]} stroke-width="23"/>
{/each}
</svg>
</figure>
</article>
</main>

<style>
  main {
    --paper:#252320; --ink:#eadfcd; --key:#e7b870; --on:#28221b; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  article{grid-template-areas:"h" "s" "f"}
  @media(min-width:850px){article{grid-template-areas:"h s" "f f";grid-template-columns:1fr 1fr }}
  article{gap:12px}header{flex-direction:column;align-items:start}figure{background:repeating-linear-gradient(90deg,var(--soft) 0 8%,var(--paper) 8% 16%);border-radius:24px}section{border:1px solid;padding:14px}button{border-radius:4px}svg{display:block;width:100%;max-height:48dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  div{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:9px}div button{height:62px;border-radius:50%}div button[aria-pressed=true]{outline:3px solid var(--ink);outline-offset:4px}
  svg :global(*){transition:fill .29s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
