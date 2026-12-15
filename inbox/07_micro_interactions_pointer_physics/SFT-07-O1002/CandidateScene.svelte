<script lang="ts">
  import '@fontsource-variable/fraunces';
  const names=["Rose", "Oat", "Moss"];
  const colors=["#e5949b", "#d4b277", "#789275"];
  let pick=$state(0);
  let tone=$derived(colors[pick]);
  let initials=$state("A.R.");
  let bag=$state(false);
</script>

<main>
  <article>
    <header><span>Botanical balm · 60 g</span><h1>Peau Nue</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Peau Nue" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><g class={{bag}} text-anchor="middle" fill="#240f15" font-family="Georgia,serif"><rect x="99" y="234" width="402" height="213" rx="54" fill={tone}/><ellipse cx="300" cy="416" rx="200" ry="47" fill={tone}/>
 <rect x="99" y="235" width="402" height="214" rx="43" fill="url(#glass)"/>
 <ellipse cx="300" cy="241" rx="201" ry="64" fill="#ffeccd" stroke="url(#foil)" stroke-width="15"/>
 <path d="M169 243Q296 242 370 173Q449 277 169 243" fill="#fffced"/>
 <g class="cap"><rect x="99" y="58" width="402" height="93" rx="26" fill="url(#foil)"/><ellipse cx="300" cy="61" rx="201" ry="40" fill="#e8c69b"/></g>
 <text x="300" y="350" font-size="43">PEAU NUE</text>
 <text x="300" y="396" font-size="24" letter-spacing="3">{initials}</text></g>
      </svg>
    </figure>
    <aside>
<output>{names[pick]}　/　€84</output>
{#if bag}<strong>In your bag　·　{initials||'Plain'}</strong>
{:else}<nav>{#each names as name,i(i)}
<button aria-pressed={pick===i} onclick={()=>pick=i}><i style:background={colors[i]}></i>{name}</button>{/each}</nav>
<label>Personal mark<input maxlength="6" bind:value={initials}/></label>{/if}
<button class="go" onclick={()=>bag=!bag}>{bag?'Edit selection':'Add to bag'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e3ed;--ink:#4a2244;--key:#7f2a5e;--on:#fef2df;--wash:#c68e8c;--alt:#af9cb9;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(.62) rotate(-12deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.55fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;flex-direction:column-reverse;gap:1em}figure{border-radius:46% 46% 14px 14px;background:linear-gradient(25deg,var(--tint),transparent)}button{border-radius:2px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font:italic clamp(23px,2.4vw,38px) Georgia,serif}i{display:block;width:23px;height:23px;border-radius:50%;margin:0 auto 6px;box-shadow:inset 1px 3px #fff4}label{display:grid;gap:6px}input{background:none;color:inherit;font:inherit;letter-spacing:.22em;min-height:48px;min-width:0;border:none;border-bottom:1px solid}g{transition:translate .64s cubic-bezier(.24,.91,.32,1.12)}.bag{translate:0 -14px}svg :global(*){transition:fill .59s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
