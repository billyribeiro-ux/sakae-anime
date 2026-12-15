<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const inks=['#99c2ff','#5031c2','#fc74ac','#f2f2ff','#101335','#ef4b39'];
  let layer=$state(0);
  let pick=$state([0,1,2]);
  let colors=$derived(pick.map(i=>inks[i]));
</script>

<main>
<article>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Roller">
<path d="M79 95H244L302 228Q485 218 488 368H79Z" fill={colors[0]} stroke-width="6"/><rect x="77" y="362" width="404" height="26" fill={colors[1]}/>{#each Array(4) as _,i (i)}
<circle cx={116+i*103} cy="433" r="46" fill={colors[2]} stroke-width="5"/><circle cx={116+i*103} cy="433" r="13" fill={colors[1]}/>
{/each}<path d="M197 150H259M215 183H278M232 216H291" stroke={colors[1]} stroke-width="12"/>
</svg>
</figure>
<header>
<b>06</b>
<h1>Roller</h1>
</header>
<section><h2>Skate boot</h2>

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
</article>
</main>

<style>
  main {
    --paper:#101335; --ink:#f2f2ff; --key:#99c2ff; --on:#091223; --line:color-mix(in oklch,var(--ink) 23%,transparent);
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
  @media(min-width:850px){article{grid-template-areas:"h f" "s f";grid-template-columns:minmax(315px,1fr) 1.7fr }}
  article{background:var(--soft);padding:clamp(16px,3vw,42px);border-radius:32px}figure{background:var(--paper);border-radius:19px}section{border-top:1px dashed;padding-top:15px}b{transform:rotate(-9deg)}svg{display:block;width:100%;max-height:77dvh}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}button[aria-pressed=true]{color:var(--on);background:var(--key)}
  div{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:9px}div button{height:62px;border-radius:50%}div button[aria-pressed=true]{outline:3px solid var(--ink);outline-offset:4px}
  svg :global(*){transition:fill .29s}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
