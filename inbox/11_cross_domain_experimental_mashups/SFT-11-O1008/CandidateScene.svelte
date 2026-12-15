<script lang="ts">
  import '@fontsource-variable/archivo';
  let first=$state(42);
  let second=$state(67);
  let u=$derived(first/100);
  let v=$derived(second/100);
  let mirrored=$state(false);

</script>

<main>
  <article>
    <header><span>Architectural equalizer</span><h1>Fader</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Fader" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform={mirrored?'translate(600 0) scale(-1 1)':'translate(0 0)'}>
{#each Array(84) as _,i(i)}<g transform="translate({72+i%12*42} {409-Math.floor(i/12)*54})"><path d="M0 0 30 -14 30 {-25-54*u} 0 {-11-54*u}Z" fill="#351cad"/><path d="M0 {-11-54*u} 30 {-25-54*u} 11 {-30-54*u-v*23} -20 {-16-54*u-v*23}Z" fill="#fff39d"/><path d="M-20 {-16-54*u-v*23} 0 {-11-54*u}V0L-20 -13Z" fill="#fc3931"/></g>{/each}</g>
      </svg>
    </figure>
    <aside>
<label>Pitch · {first}<input type="range" bind:value={first}/></label>
<label>Depth · {second}<input type="range" bind:value={second}/></label>
<nav><button aria-pressed={mirrored} onclick={()=>mirrored=!mirrored}>Reflect</button><button class="go" onclick={()=>{first=42;second=67;mirrored=false}}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#fb5a23;--ink:#1b1312;--key:#1d1917;--on:#fff3bc;--wash:#ff9a22;--alt:#411ec1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:repeating-linear-gradient(120deg,var(--paper) 0 24px,var(--tint) 24px 25px)}article{background:var(--paper);border:1px solid;padding:clamp(9px,2vw,25px)}button{box-shadow:2px 2px var(--ink)}h1{text-transform:uppercase}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure g{transition:transform .67s cubic-bezier(.14,.8,.23,1)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
