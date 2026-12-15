<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let count=$state(85);
  let tilt=$state(38);
  let mirrored=$state(false);
  function reset(){count=85;tilt=38;mirrored=false}
</script>

<main>
  <article>
    <header><span>River ripples</span><h1>Koi Silk</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Koi Silk" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="translate(300 260)"><g class={{mirrored}}>
{#each Array(count) as _,i(i)}<ellipse cx={132*Math.sin(i*.09)} cy={i*4.7-211} rx={28+tilt*.59} ry="34" fill={i%2?'#ff5f33':'#ffcf70'} stroke="#222237" stroke-width="3" transform="rotate({15*Math.sin(i*.4)})"/>{/each}</g></g>
      </svg>
    </figure>
    <aside>
<label>Scales · {count}<input type="range" min="28" max="90" bind:value={count}/></label>
<label>Distortion · {tilt}%<input type="range" bind:value={tilt}/></label>
<nav><button aria-pressed={mirrored} onclick={()=>mirrored=!mirrored}>Invert</button><button class="go" onclick={reset}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1b2223;--ink:#f1ead1;--key:#ff6b50;--on:#190f0a;--wash:#4d5e64;--alt:#e9c889;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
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
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(350px,5fr) 7fr}header{align-self:end}aside{align-self:start}}
  h1{font-weight:400}aside{background:var(--tint);padding:1.1em;border-radius:1em}button{border-radius:8px}figure{background:radial-gradient(ellipse closest-side,var(--tint) 99%,transparent)}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}g{transition:transform .91s cubic-bezier(.25,.63,.32,1)}.mirrored{transform:scaleX(-1) rotate(45deg)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
