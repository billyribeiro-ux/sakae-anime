<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let left=$state(6);
  let right=$state(4);
  let mass=$state(3);
  let torque=$derived(2*right-left*mass);
</script>

<main>
  <article>
    <header><span>Balance beam</span><h1>Sway</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Sway" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M300 274 192 449H408Z" fill="var(--wash)" stroke="currentColor" stroke-width="6"/>
<path d="M39 274H561" stroke="currentColor" stroke-width="3" stroke-dasharray="4 9"/>
<g style:rotate={Math.max(-19,Math.min(19,torque*2))+'deg'}>
<rect x="31" y="260" width="538" height="32" rx="9" fill="var(--key)"/>
{#each Array(17) as _,i(i)}<path d="M{60+i*30} 261v12" stroke="var(--on)" stroke-width="4"/>{/each}
{#each Array(mass) as _,i(i)}<rect x={273-left*30} y={223-i*36} width="54" height="34" rx="6" fill="#f85831"/>{/each}
<circle cx={300+right*30} cy="222" r="38" fill="var(--alt)"/></g>
<circle cx="300" cy="274" r="17" fill="var(--on)" stroke="currentColor" stroke-width="5"/>
      </svg>
    </figure>
    <aside>
<output>{torque===0?'Balanced':torque<0?'Left heavy':'Right heavy'}</output>
<label>Blocks · {mass} × {left}<input type="range" min="1" max="8" bind:value={left}/></label>
<label>Ball · 2 × {right}<input type="range" min="1" max="8" bind:value={right}/></label>
<button class="go" onclick={()=>mass=mass%5+1}>Change blocks</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#dee3eb;--ink:#19223a;--key:#35386e;--on:#f3f7ff;--wash:#8f94aa;--alt:#514eef;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.45fr 1fr}header{align-self:end}aside{align-self:start}}
  header{border-bottom:8px solid;padding-bottom:12px}h1{text-transform:uppercase}main{background:linear-gradient(170deg,var(--tint) 32%,var(--paper) 32%)}button{box-shadow:3px 3px var(--ink)}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}g{transform-origin:300px 274px;transition:rotate .52s cubic-bezier(.19,1.5,.37,1)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
