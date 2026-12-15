<script lang="ts">
  import '@fontsource-variable/archivo';
  let count=$state(28);
  let tilt=$state(51);
  let mirrored=$state(false);
  function reset(){count=28;tilt=51;mirrored=false}
</script>

<main>
  <article>
    <header><span>Letter press</span><h1>Riot Type</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Riot Type" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="translate(300 260)"><g class={{mirrored}}>
{#each Array(count) as _,i(i)}<text y={i*9-76} x={48*Math.sin(i*.11+tilt*.03)} font-size="263" font-family="sans-serif" font-weight="900" text-anchor="middle" stroke="var(--paper)" stroke-width="3" fill={i%2?'#101035':'#fdf490'}>R!</text>{/each}</g></g>
      </svg>
    </figure>
    <aside>
<label>Impressions · {count}<input type="range" min="9" max="34" bind:value={count}/></label>
<label>Distortion · {tilt}%<input type="range" bind:value={tilt}/></label>
<nav><button aria-pressed={mirrored} onclick={()=>mirrored=!mirrored}>Invert</button><button class="go" onclick={reset}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#fb5a23;--ink:#1b1312;--key:#1d1917;--on:#fff3bc;--wash:#ff9a22;--alt:#411ec1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.6fr 1fr}}
  header{display:grid;text-align:center}h1{font-style:italic}aside{background:var(--tint);border:1px solid;padding:1.1em;box-shadow:7px 7px var(--key)}button{border-radius:4px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}g{transition:transform .91s cubic-bezier(.25,.63,.32,1)}.mirrored{transform:scaleX(-1) rotate(45deg)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
