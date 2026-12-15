<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const names=["Ice", "Coral", "Sage"];
  const colors=["#4bb1da", "#f78278", "#3da49c"];
  let pick=$state(0);
  let tone=$derived(colors[pick]);
  let initials=$state("A.R.");
  let bag=$state(false);
</script>

<main>
  <article>
    <header><span>Mineral serum · 30 ml</span><h1>Aqua Form</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Aqua Form" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><g class={{bag}} text-anchor="middle" fill="#240f15" font-family="Georgia,serif"><path d="M260 155V83A40 40 0 1 1 340 83V155Z" fill="#fdfcfa"/>
 <rect x="223" y="122" width="154" height="90" rx="17" fill="url(#glass)" stroke="#686870"/>
 <path d="M208 201H392Q465 222 459 321Q442 465 300 465T141 321Q135 222 208 201" fill={tone}/>
 <path d="M300 197V412" stroke="#fff5" stroke-width="21"/>
 <ellipse cx="300" cy="330" rx="158" ry="132" fill="url(#glass)"/>
 <path d="M168 319Q176 239 233 235" stroke="white" stroke-width="10"/>
 <text x="300" y="330" font-size="37">AQUA</text>
 <text x="300" y="402" font-size="24" letter-spacing="3">{initials}</text></g>
      </svg>
    </figure>
    <aside>
<output>{names[pick]}　/　€132</output>
{#if bag}<strong>In your bag　·　{initials||'Plain'}</strong>
{:else}<nav>{#each names as name,i(i)}
<button aria-pressed={pick===i} onclick={()=>pick=i}><i style:background={colors[i]}></i>{name}</button>{/each}</nav>
<label>Personal mark<input maxlength="6" bind:value={initials}/></label>{/if}
<button class="go" onclick={()=>bag=!bag}>{bag?'Edit selection':'Add to bag'}</button>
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
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font:italic clamp(23px,2.4vw,38px) Georgia,serif}i{display:block;width:23px;height:23px;border-radius:50%;margin:0 auto 6px;box-shadow:inset 1px 3px #fff4}label{display:grid;gap:6px}input{background:none;color:inherit;font:inherit;letter-spacing:.22em;min-height:48px;min-width:0;border:none;border-bottom:1px solid}g{transition:translate .64s cubic-bezier(.24,.91,.32,1.12)}.bag{translate:0 -14px}svg :global(*){transition:fill .59s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
