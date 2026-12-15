<script lang="ts">
  import '@fontsource-variable/newsreader';
  let width=$state(135);
  let size=$derived(width/135);
  let dark=$state(true);
  let finish=$derived(dark?'#453c45':'#ac643e');
  let review=$state(false);
</script>

<main>
  <article>
    <header><span>Oak shelf</span><h1>Loft</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Loft" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><g transform="translate(300 0) scale({size*.89} 1)"><path d="M-165 459V72M165 459V72" stroke="#614932" stroke-width="23"/>{#each Array(4) as _,i(i)}<rect x="-199" y={85+i*105} width="398" height="21" fill="#bb7a4d"/>{/each}
<ellipse cx="-80" cy="256" rx="42" ry="39" fill={finish}/><rect x="45" y="122" width="94" height="68" rx="13" fill={finish}/></g>
 <path d="M{300-size*198} 482v17h{size*396}v-17" stroke="currentColor" stroke-width="2"/>
<rect x="240" y="475" width="120" height="42" fill="var(--paper)"/><text x="300" y="508" font-size="28" text-anchor="middle" fill="currentColor">{width} cm</text>
      </svg>
    </figure>
    <aside>
<output>€{width*7+(dark?0:120)}</output>
{#if review}<strong>{dark?'Graphite':'Amber'} / {width} cm</strong>
{:else}<label>Width · {width} cm<input type="range" min="90" max="180" bind:value={width}/></label>
<nav><button aria-pressed={dark} onclick={()=>dark=true}>Graphite</button><button aria-pressed={!dark} onclick={()=>dark=false}>Amber +120</button></nav>{/if}
<button class="go" onclick={()=>review=!review}>{review?'Edit dimensions':'Review quote'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#eee7d9;--ink:#242f2f;--key:#185a5a;--on:#fff6d6;--wash:#cf9966;--alt:#887663;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}output{font:italic 40px Georgia,serif}svg :global(*){transition:fill .35s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
