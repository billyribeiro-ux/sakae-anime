<script lang="ts">
  import '@fontsource-variable/archivo';
  let adjust=$state(55);
  let mark=$state('LS');
  let gold=$state(true);
</script>

<main>
  <article>
    <header><span>Canvas weekender</span><h1>Trace</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Trace" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><path d="M133 259Q139 45 301 45T467 259" stroke="#171c32" stroke-width="31"/>
 <rect x="57" y="176" width="486" height="269" rx="60" fill="#f99643"/>
 <path d="M80 213H520" stroke="#ffdb92" stroke-width="6" stroke-dasharray="8 5"/><path d="M162 172V449M438 172V449" stroke="#171c32" stroke-width={22+adjust*.55}/>
 <rect x="220" y="241" width="160" height="151" rx="28" fill="#ec6029"/><text x="300" y="331" text-anchor="middle" font-family="Georgia" font-size="53" fill={gold?'#fadb95':'#ffffff'}>{mark.toUpperCase()}</text>
      </svg>
    </figure>
    <aside>
<label>Webbing width · {adjust}<input type="range" bind:value={adjust}/></label>
<label>Monogram · +€24<input type="text" maxlength="3" bind:value={mark}/></label>
<nav><button aria-pressed={gold} onclick={()=>gold=true}>Gold</button><button aria-pressed={!gold} onclick={()=>gold=false}>Silver</button></nav>
<output>€{320+(mark.trim()?24:0)}</output><button class="go" disabled={!mark} onclick={()=>mark=''}>Remove mark</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#2425ce;--ink:#fdf9dc;--key:#e4fb51;--on:#0f121a;--wash:#131583;--alt:#fe785b;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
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
  @media(min-width:900px){article{grid-template-areas:"f a" "h a";grid-template-columns:1.6fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px}h1{font-style:italic}aside{border-inline-start:1px solid;padding:1em}button{border-radius:22px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}input[type=text]{padding:0 12px;color:inherit;font:inherit;background:transparent;border:1px solid var(--line)}output{font-size:1.7em}text{transition:fill .42s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
