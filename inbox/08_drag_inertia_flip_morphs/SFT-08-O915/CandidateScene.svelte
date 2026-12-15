<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let angle=$state(51);
  let length=$state(358);
  let level=$state(0);
  const goals=[[411,240],[273,97],[349,206],[203,274]];
  let goal=$derived(goals[level]);
  let x=$derived(79+length*Math.cos(angle*Math.PI/180));
  let y=$derived(460-length*Math.sin(angle*Math.PI/180));
  let caught=$derived(Math.hypot(goal[0]-x,goal[1]-y)<26);
</script>

<main>
  <article>
    <header><span>Kite chase</span><h1>Paper Wind</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Paper Wind" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M0 520V460Q106 369 283 452T600 401V520" fill="var(--wash)"/>
<circle cx={goal[0]} cy={goal[1]} r="53" stroke="var(--key)" stroke-width="8" stroke-dasharray="3 10"/>
<path d="M79 460Q{x} 398 {x} {y}" stroke="currentColor" stroke-width="3"/>
<g transform="translate({x} {y}) rotate(25)"><path d="M0 60Q-72 108 16 166" stroke="var(--alt)" stroke-dasharray="8 12" stroke-width="9"/>
<path d="M0 -65 64 0 0 87 -64 0Z" fill="#ef3527"/><path d="M0 -65V87L-64 0H64Z" fill="#fcbd4c"/></g>
      </svg>
    </figure>
    <aside>
<span>Hoop {level+1} / 4</span>
<label>Wind angle · {angle}°<input type="range" min="20" max="74" bind:value={angle}/></label>
<label>Line · {length}<input type="range" min="180" max="405" bind:value={length}/></label>
<button class="go" disabled={!caught} onclick={()=>level=(level+1)%4}>{caught?'Next hoop':'Center the kite'}</button>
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
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(350px,5fr) 7fr}header{align-self:end}aside{align-self:start}}
  h1{font-weight:400}aside{background:var(--tint);padding:1.1em;border-radius:1em}button{border-radius:8px}figure{background:radial-gradient(ellipse closest-side,var(--tint) 99%,transparent)}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
