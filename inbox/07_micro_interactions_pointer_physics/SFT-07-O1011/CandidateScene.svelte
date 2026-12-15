<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let adjust=$state(55);
  let mark=$state('LS');
  let gold=$state(true);
</script>

<main>
  <article>
    <header><span>Vegetable leather</span><h1>Saddle</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Saddle" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><path d="M157 210Q300 {-126+130*(1-adjust/100)} 443 210" stroke="#aa663e" stroke-width="26"/>
 <path d="M88 201H512L552 419Q300 488 48 419Z" fill="#99522e" stroke="#e59f63" stroke-width="6"/>
 <path d="M88 201H512L487 309Q300 366 113 309Z" fill="#bd7145" stroke="#ffcca3" stroke-dasharray="4 7" stroke-width="4"/>
 <rect x="262" y="283" width="76" height="72" rx="19" fill="url(#foil)"/><text x="300" y="398" text-anchor="middle" font-family="Georgia" font-size="53" fill={gold?'#fadb95':'#ffffff'}>{mark.toUpperCase()}</text>
      </svg>
    </figure>
    <aside>
<label>Strap length · {adjust}<input type="range" bind:value={adjust}/></label>
<label>Monogram · +€24<input type="text" maxlength="3" bind:value={mark}/></label>
<nav><button aria-pressed={gold} onclick={()=>gold=true}>Gold</button><button aria-pressed={!gold} onclick={()=>gold=false}>Silver</button></nav>
<output>€{520+(mark.trim()?24:0)}</output><button class="go" disabled={!mark} onclick={()=>mark=''}>Remove mark</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#061a21;--ink:#f8eed2;--key:#f48a52;--on:#190e0e;--wash:#233e4b;--alt:#7ee7c7;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1.5fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;flex-direction:row-reverse;border-block:2px solid;padding-block:.55em}aside{align-self:center}button{border-radius:2em}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}input[type=text]{padding:0 12px;color:inherit;font:inherit;background:transparent;border:1px solid var(--line)}output{font-size:1.7em}text{transition:fill .42s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
