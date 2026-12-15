<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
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
    <header><span>Porcelain balance</span><h1>Mobile</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Mobile" fill="none" stroke-linecap="round" stroke-linejoin="round">
<circle cx="300" cy="260" r="232" fill="#c6a97f"/><g style:--speed={period+'s'} style:--play={held?'paused':'running'} style:--way={reverse?'alternate-reverse':'alternate'}>
{#each Array(11) as _,i(i)}<g transform="translate(300 260) rotate({360*i/11})"><g class="kin" style:animation-delay={-.2*i-phase+'s'}><ellipse cy="-133" rx="32" ry="104" fill={i%2?'#932d24':'#fffaec'} stroke="#241b0e" stroke-width="3"/><circle cy="-156" r="11" fill="currentColor"/></g></g>{/each}</g>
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
  main{--paper:#d2d9d2;--ink:#131b1d;--key:#164351;--on:#f2f2e6;--wash:#c84e32;--alt:#f1eed1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(41px,5.5vw,80px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.3fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 100% 10%,var(--tint),transparent 70%),var(--paper)}header{text-align:right}aside{border-left:4px solid var(--key);padding-left:1em}figure{border:1px solid var(--line);border-radius:2px 36%}button{border-radius:1.8em 4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}.kin{animation:sway var(--speed) ease-in-out infinite var(--way) var(--play)}
 @keyframes sway{from{transform:rotate(-32deg)}to{transform:rotate(32deg)}}
  @media(prefers-reduced-motion:reduce){main :global(*){transition:none!important}svg{animation:none}.kin{animation-play-state:paused!important}}
</style>
