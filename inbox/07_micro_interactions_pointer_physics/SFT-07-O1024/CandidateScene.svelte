<script lang="ts">
  import '@fontsource-variable/archivo';
  let width=$state(60);
  let size=$derived(width/60);
  let dark=$state(true);
  let finish=$derived(dark?'#453c45':'#ac643e');
  let review=$state(false);
</script>

<main>
  <article>
    <header><span>Tube chair</span><h1>Rib</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Rib" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><g transform="translate(300 0) scale({size*.89} 1)"><path d="M-120 193V395Q-120 450 -55 450H55Q120 450 120 395V193" stroke="#30231e" stroke-width="27"/>
{#each Array(6) as _,i(i)}<rect x={-141+i*47} y="63" width="46" height="229" rx="23" fill={finish}/>{/each}<rect x="-185" y="253" width="370" height="94" rx="42" fill={finish}/><path d="M-138 266H138" stroke="#fff6" stroke-width="9"/></g>
 <path d="M{300-size*198} 482v17h{size*396}v-17" stroke="currentColor" stroke-width="2"/>
<rect x="240" y="475" width="120" height="42" fill="var(--paper)"/><text x="300" y="508" font-size="28" text-anchor="middle" fill="currentColor">{width} cm</text>
      </svg>
    </figure>
    <aside>
<output>€{width*11+(dark?0:120)}</output>
{#if review}<strong>{dark?'Graphite':'Amber'} / {width} cm</strong>
{:else}<label>Width · {width} cm<input type="range" min="48" max="72" bind:value={width}/></label>
<nav><button aria-pressed={dark} onclick={()=>dark=true}>Graphite</button><button aria-pressed={!dark} onclick={()=>dark=false}>Amber +120</button></nav>{/if}
<button class="go" onclick={()=>review=!review}>{review?'Edit dimensions':'Review quote'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#fb5a23;--ink:#1b1312;--key:#1d1917;--on:#fff3bc;--wash:#ff9a22;--alt:#411ec1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:repeating-linear-gradient(120deg,var(--paper) 0 24px,var(--tint) 24px 25px)}article{background:var(--paper);border:1px solid;padding:clamp(9px,2vw,25px)}button{box-shadow:2px 2px var(--ink)}h1{text-transform:uppercase}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}output{font:italic 40px Georgia,serif}svg :global(*){transition:fill .35s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
