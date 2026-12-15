<script lang="ts">
  import '@fontsource-variable/fraunces';
  let count=$state(93);
  let tilt=$state(26);
  let mirrored=$state(false);
  function reset(){count=93;tilt=26;mirrored=false}
</script>

<main>
  <article>
    <header><span>Botanical code</span><h1>Rain Tree</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Rain Tree" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="translate(300 260)"><g class={{mirrored}}>
{#each Array(count) as _,i(i)}<g transform="rotate({i*(137.5+(tilt-26)*.15)}) translate(0 {-21*Math.sqrt(i)})"><ellipse ry="32" rx={10+i%7} fill={i%3?'#beec69':'#fda987'} stroke="#0e4c21" stroke-width="2"/><path d="M0 -24V24" stroke="#1b6c3088" stroke-width="2"/></g>{/each}</g></g>
      </svg>
    </figure>
    <aside>
<label>Seeds · {count}<input type="range" min="31" max="100" bind:value={count}/></label>
<label>Distortion · {tilt}%<input type="range" bind:value={tilt}/></label>
<nav><button aria-pressed={mirrored} onclick={()=>mirrored=!mirrored}>Invert</button><button class="go" onclick={reset}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#102f29;--ink:#f4f0cb;--key:#c7e66d;--on:#203125;--wash:#317869;--alt:#f9b281;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:4fr 7fr}header{align-self:end}aside{align-self:start}}
  figure{background:var(--tint);border-radius:48% 48% 2px 2px}header{border-top:1px solid;padding-top:14px}h1{font-style:italic}button{border-radius:32px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}g{transition:transform .91s cubic-bezier(.25,.63,.32,1)}.mirrored{transform:scaleX(-1) rotate(45deg)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
