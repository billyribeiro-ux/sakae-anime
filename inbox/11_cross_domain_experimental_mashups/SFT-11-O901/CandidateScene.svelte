<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let count=$state(91);
  let tilt=$state(46);
  let mirrored=$state(false);
  function reset(){count=91;tilt=46;mirrored=false}
</script>

<main>
  <article>
    <header><span>Thread optics</span><h1>Phantom Loom</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Phantom Loom" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="translate(300 260)"><g class={{mirrored}}>
{#each Array(count) as _,i(i)}<path d="M{5*i-250} -219Q{tilt*8-340} 0 {237-4*i} 219" stroke-width="2.2" stroke={i%2?'#ff7979':'#76fbee'}/><path d="M-259 {5*i-220}Q0 {tilt*7-367} 261 {211-4*i}" stroke="var(--key)" stroke-width="1.5"/>{/each}</g></g>
      </svg>
    </figure>
    <aside>
<label>Shuttles · {count}<input type="range" min="30" max="98" bind:value={count}/></label>
<label>Distortion · {tilt}%<input type="range" bind:value={tilt}/></label>
<nav><button aria-pressed={mirrored} onclick={()=>mirrored=!mirrored}>Invert</button><button class="go" onclick={reset}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#061a21;--ink:#f8eed2;--key:#f48a52;--on:#190e0e;--wash:#233e4b;--alt:#7ee7c7;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.5fr 1fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid;padding-block:16px}h1{letter-spacing:-.065em}figure{border:2px dashed var(--line);border-radius:36px}button{border-radius:2em}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}g{transition:transform .91s cubic-bezier(.25,.63,.32,1)}.mirrored{transform:scaleX(-1) rotate(45deg)}@media(min-width:900px){article{grid-template-areas:"h" "f" "a";grid-template-columns:1fr}header{display:flex;align-items:center;gap:24px;justify-content:space-between}aside{grid-template-columns:1fr 1fr 1fr;align-items:center}svg{max-height:54dvh}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
