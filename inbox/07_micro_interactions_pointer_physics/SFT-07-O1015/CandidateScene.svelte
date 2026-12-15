<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let adjust=$state(55);
  let mark=$state('LS');
  let gold=$state(true);
</script>

<main>
  <article>
    <header><span>Pleated tote</span><h1>Plié</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Plié" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><path d="M217 171V106Q300 -31 383 106V171" stroke="#352438" stroke-width="22"/>
 <rect x="107" y="155" width="386" height="296" fill="#59395c"/>
 {#each Array(13) as _,i(i)}<path d="M{107+i*29.7} 155l15 {-adjust*.37} 15 {adjust*.37}V451h-30Z" fill="url(#glass)"/>{/each}
 <rect x="216" y="260" width="168" height="126" fill="#412841"/><text x="300" y="337" text-anchor="middle" font-family="Georgia" font-size="53" fill={gold?'#fadb95':'#ffffff'}>{mark.toUpperCase()}</text>
      </svg>
    </figure>
    <aside>
<label>Pleat depth · {adjust}<input type="range" bind:value={adjust}/></label>
<label>Monogram · +€24<input type="text" maxlength="3" bind:value={mark}/></label>
<nav><button aria-pressed={gold} onclick={()=>gold=true}>Gold</button><button aria-pressed={!gold} onclick={()=>gold=false}>Silver</button></nav>
<output>€{370+(mark.trim()?24:0)}</output><button class="go" disabled={!mark} onclick={()=>mark=''}>Remove mark</button>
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
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  aside{border-top:1px solid;padding-top:1.15em}figure{background:radial-gradient(ellipse closest-side,var(--tint) 70%,transparent)}button{border-radius:14px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}input[type=text]{padding:0 12px;color:inherit;font:inherit;background:transparent;border:1px solid var(--line)}output{font-size:1.7em}text{transition:fill .42s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
