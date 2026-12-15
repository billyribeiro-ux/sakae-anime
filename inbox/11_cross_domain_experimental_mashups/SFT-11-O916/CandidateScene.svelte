<script lang="ts">
  import '@fontsource-variable/space-grotesk';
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
    <header><span>Pendulum theatre</span><h1>Curtain Call</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Curtain Call" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M49 44H551" stroke="#b6793c" stroke-width="13"/><g style:--speed={period+'s'} style:--play={held?'paused':'running'} style:--way={reverse?'alternate-reverse':'alternate'}>
{#each Array(11) as _,i(i)}<g transform="translate({123+i*35} 49)"><g class="kin" style:animation-delay={-i*.18-phase+'s'}><path d="M0 0V{289+13*i}" stroke="#ffc06f" stroke-width="3"/><circle cy={289+13*i} r="27" fill={i%2?'#f94931':'#ffd64f'}/></g></g>{/each}</g>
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
  main{--paper:#160f12;--ink:#fff1c8;--key:#ff6944;--on:#180d0b;--wash:#562632;--alt:#f4c366;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.45fr 1fr}header{align-self:end}aside{align-self:start}}
  header{border-bottom:8px solid;padding-bottom:12px}h1{text-transform:uppercase}main{background:linear-gradient(170deg,var(--tint) 32%,var(--paper) 32%)}button{box-shadow:3px 3px var(--ink)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}.kin{animation:sway var(--speed) ease-in-out infinite var(--way) var(--play)}
 @keyframes sway{from{transform:rotate(-13deg)}to{transform:rotate(13deg)}}
  @media(prefers-reduced-motion:reduce){main :global(*){transition:none!important}svg{animation:none}.kin{animation-play-state:paused!important}}
</style>
