<script lang="ts">
  import '@fontsource-variable/inter';
  const names=["Volt", "Berry", "Dusk"];
  const colors=["#e77029", "#c3215d", "#4157d8"];
  let pick=$state(0);
  let tone=$derived(colors[pick]);
  let initials=$state("A.R.");
  let bag=$state(false);
</script>

<main>
  <article>
    <header><span>Ceramic lacquer · 14 ml</span><h1>Polish Lab</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Polish Lab" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><g class={{bag}} text-anchor="middle" fill="#240f15" font-family="Georgia,serif"><g class="cap"><rect x="217" y="28" width="166" height="205" rx="11" fill="#191d26"/><rect x="217" y="28" width="166" height="205" rx="11" fill="url(#glass)" opacity=".58"/></g>
 <path d="M139 218H461L427 461H173Z" stroke="#282737" stroke-width="4" fill={tone}/>
 <path d="M139 218H461L427 461H173Z" fill="url(#glass)"/>
 <rect x="201" y="276" width="198" height="122" fill="#fbf8f0"/><text x="300" y="335" font-size="44">P–0{pick+1}</text>
 <text x="300" y="376" font-size="24" letter-spacing="3">{initials}</text></g>
      </svg>
    </figure>
    <aside>
<output>{names[pick]}　/　€41</output>
{#if bag}<strong>In your bag　·　{initials||'Plain'}</strong>
{:else}<nav>{#each names as name,i(i)}
<button aria-pressed={pick===i} onclick={()=>pick=i}><i style:background={colors[i]}></i>{name}</button>{/each}</nav>
<label>Personal mark<input maxlength="6" bind:value={initials}/></label>{/if}
<button class="go" onclick={()=>bag=!bag}>{bag?'Edit selection':'Add to bag'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f8f8f4;--ink:#07172b;--key:#1943b6;--on:#fff9e5;--wash:#f45725;--alt:#c7daed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}output{font:italic clamp(23px,2.4vw,38px) Georgia,serif}i{display:block;width:23px;height:23px;border-radius:50%;margin:0 auto 6px;box-shadow:inset 1px 3px #fff4}label{display:grid;gap:6px}input{background:none;color:inherit;font:inherit;letter-spacing:.22em;min-height:48px;min-width:0;border:none;border-bottom:1px solid}g{transition:translate .64s cubic-bezier(.24,.91,.32,1.12)}.bag{translate:0 -14px}svg :global(*){transition:fill .59s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
