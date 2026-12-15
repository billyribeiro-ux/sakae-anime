<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {prefersReducedMotion} from 'svelte/motion';
  let position=$state(30);
  let goal=$state(4);
  let held=$state(false);
  let manual=$derived(prefersReducedMotion.current);
  let wins=$state(0);
  let tries=$state(0);
  let hit=$derived(Math.abs(position-(goal*20+10))<7);
  function runner(){
    if(held||manual)return;
    let frame=0;
    function tick(t:number){
      position=50+46*Math.sin(t*.0021);
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  }
  function play(){
    if(held){goal=(goal+3)%5}
    else{tries++;if(hit)wins++}
    held=!held;
  }
</script>

<main>
  <article>
    <header><span>Orbital lock</span><h1>Moon Dock</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Moon Dock" fill="none" stroke-linecap="round" stroke-linejoin="round">
<circle cx="551" cy="275" r="228" fill="var(--wash)"/><circle cx="551" cy="275" r="255" stroke="var(--alt)" stroke-width="3"/>
{#each Array(5) as _,j(j)}<g transform="translate(435 {100+j*80})">
<rect width="140" height="61" y="-31" rx="12" fill={j===goal?'var(--alt)':'var(--paper)'}/><path d="M12 -15V15 M27 -15V15" stroke="var(--wash)" stroke-width="5"/><path d="M-400 0H0" stroke="var(--line)" stroke-dasharray="4 7" stroke-width="3"/></g>{/each}<g {@attach runner} transform="translate(0 {position*4+60})"><g transform="translate({held&&hit?380:157} 0)"><path d="M-99 -38H23L74 0 23 38H-99L-62 0Z" fill="var(--key)"/><circle r="24" fill="var(--paper)" stroke="white" stroke-width="5"/><path d="M-108 -14H-153M-108 14H-178" stroke="#ff8051" stroke-width="10"/></g></g>
      </svg>
    </figure>
    <aside>
<span>Score {wins} / {tries}</span>
<output>{held?(hit?'Perfect!':'Just missed'):' Find the orange port. '}</output>
<button class="go" onclick={play}>{held?'Play again':' Dock '}</button>
<nav><button aria-pressed={manual} onclick={()=>manual=!manual}>Manual</button>
{#if manual}<button disabled={held} onclick={()=>position=(position+95)%100}>−5</button><button disabled={held} onclick={()=>position=(position+5)%100}>+5</button>{/if}</nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#061828;--ink:#dff4ff;--key:#6ee9ff;--on:#081e2b;--wash:#184d68;--alt:#ff9745;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.45fr}header{align-self:end}aside{align-self:start}}
  main{background:linear-gradient(90deg,var(--tint) 50%,var(--paper) 50%)}header{display:flex;gap:12px}header span{writing-mode:vertical-rl;text-orientation:sideways}button{border:2px solid}figure{background:var(--paper);border-radius:22px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font-size:clamp(19px,2vw,32px)}.go{font-size:1.35em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
