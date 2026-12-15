<script lang="ts">
  import '@fontsource-variable/inter';
  let first=$state(40);
  let second=$state(69);
  let u=$derived(first/100);
  let v=$derived(second/100);
  let mirrored=$state(false);

</script>

<main>
  <article>
    <header><span>Typographic waterfall</span><h1>Letterfall</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Letterfall" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform={mirrored?'translate(600 0) scale(-1 1)':'translate(0 0)'}>
{#each Array(84) as _,i(i)}<text x={29+i%12*46+u*12*Math.sin(i*3)} y={61+Math.floor(i/12)*72+v*19*Math.cos(i)} fill={i%3?'var(--key)':'var(--alt)'} font-size={39+u*22} font-weight="800">{'FALL'[i%4]}</text>{/each}</g>
      </svg>
    </figure>
    <aside>
<label>Drop · {first}<input type="range" bind:value={first}/></label>
<label>Swing · {second}<input type="range" bind:value={second}/></label>
<nav><button aria-pressed={mirrored} onclick={()=>mirrored=!mirrored}>Reflect</button><button class="go" onclick={()=>{first=40;second=69;mirrored=false}}>Reset</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f6f3ea;--ink:#171a21;--key:#c6361c;--on:#fff6e6;--wash:#f9cc4c;--alt:#224fa6;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.35fr}header{align-self:end}aside{align-self:start}}
  main{background:linear-gradient(140deg,var(--paper) 56%,var(--tint) 56%)}h1{line-height:.94;text-transform:uppercase}button{border-radius:5px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}figure g{transition:transform .67s cubic-bezier(.14,.8,.23,1)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
