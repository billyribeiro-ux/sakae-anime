<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let level=$state(82);
  let warm=$state(true);
  let on=$state(true);
  let tint=$derived(!on||!level?'#817b73':warm?'#ffd494':'#c4ecff');
</script>

<main>
  <article>
    <header><span>Glass pendant</span><h1>Vela</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Vela" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><defs><radialGradient id="aura"><stop stop-color={tint}/><stop offset="1" stop-color={tint} stop-opacity="0"/></radialGradient></defs>
 <circle cx="300" cy="245" r="268" fill="url(#aura)" opacity={on?level/100:0}/><g opacity={on?.41+level/170:.38}><path d="M300 0V108" stroke="#f3dfab" stroke-width="9"/><path d="M231 125H369L514 356Q300 466 86 356Z" fill="url(#glass)"/><circle cx="300" cy="311" r="78" fill={tint}/><path d="M247 122H353" stroke="#dfac97" stroke-width="39"/></g>
      </svg>
    </figure>
    <aside>
<output>{on?(9*level/100).toFixed(1):0} W</output>
<label>Intensity　{level}%<input type="range" bind:value={level}/></label>
<nav><button aria-pressed={warm} onclick={()=>warm=true}>2700 K</button>
<button aria-pressed={!warm} onclick={()=>warm=false}>6200 K</button></nav>
<button class="go" onclick={()=>on=!on}>Switch {on?'off':'on'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#210f36;--ink:#fceeff;--key:#fdaaee;--on:#2c103a;--wash:#6730b3;--alt:#73ffdf;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.5fr 1fr}header{align-self:end}aside{align-self:start}}
  header{padding-inline-start:1em;border-left:5px solid var(--key)}article{gap:18px}main{background:radial-gradient(ellipse at 0 100%,var(--tint),transparent 72%),var(--paper)}button{border-radius:30px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}output{font-size:2.6em}svg :global(*){transition:fill .35s,opacity .35s,stroke .35s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
