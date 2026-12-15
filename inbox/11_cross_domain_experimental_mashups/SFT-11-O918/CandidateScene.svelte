<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {prefersReducedMotion} from 'svelte/motion';
  let phase=$state(0);
  function advance(){
    if(prefersReducedMotion.current)phase+=period/6;
    else held=!held;
  }
  let period=$state(3);
  let held=$state(false);
  let reverse=$state(false);
</script>

<main>
  <article>
    <header><span>Synthetic ocean</span><h1>Tide Chart</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Tide Chart" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g style:--speed={period+'s'} style:--play={held?'paused':'running'} style:--way={reverse?'alternate-reverse':'alternate'}>
{#each Array(11) as _,i(i)}<g transform="translate(300 {79+36*i})"><g class="kin" style:animation-delay={-.17*i-phase+'s'}><path d="M-340 0Q-255 -96 -170 0T0 0T170 0T340 0" stroke={i%2?'var(--key)':'var(--alt)'} stroke-width="12" stroke-dasharray={i%2?'1 22':'none'}/></g></g>{/each}</g>
      </svg>
    </figure>
    <aside>
<label>Cycle · {period} s<input type="range" min="1" max="7" step=".25" bind:value={period}/></label>
<nav><button aria-pressed={reverse} onclick={()=>reverse=!reverse}>Reverse</button>
<button class="go" onclick={advance}>{prefersReducedMotion.current?'Step':held?'Resume':'Pause'}</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#091a19;--ink:#eff8e6;--key:#66e3ad;--on:#112924;--wash:#2a4c44;--alt:#f69e53;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(350px,5fr) 7fr}header{align-self:end}aside{align-self:start}}
  h1{font-weight:400}aside{background:var(--tint);padding:1.1em;border-radius:1em}button{border-radius:8px}figure{background:radial-gradient(ellipse closest-side,var(--tint) 99%,transparent)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}.kin{animation:sway var(--speed) ease-in-out infinite var(--way) var(--play)}
 @keyframes sway{from{transform:translateX(-48px)}to{transform:translateX(48px)}}
  @media(prefers-reduced-motion:reduce){main :global(*){transition:none!important}svg{animation:none}.kin{animation-play-state:paused!important}}
</style>
