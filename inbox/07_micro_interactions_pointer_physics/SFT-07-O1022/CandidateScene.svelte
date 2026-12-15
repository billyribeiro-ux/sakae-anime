<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let width=$state(150);
  let size=$derived(width/150);
  let dark=$state(true);
  let finish=$derived(dark?'#453c45':'#ac643e');
  let review=$state(false);
</script>

<main>
  <article>
    <header><span>Stone bench</span><h1>Basalt</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Basalt" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><g transform="translate(300 0) scale({size*.89} 1)"><rect x="-152" y="235" width="68" height="206" rx="9" fill={finish}/><rect x="75" y="229" width="102" height="212" rx="28" fill={finish}/>
<rect x="-221" y="152" width="442" height="111" rx="45" fill={finish}/><rect x="-221" y="152" width="442" height="111" rx="45" fill="url(#glass)"/></g>
 <path d="M{300-size*198} 482v17h{size*396}v-17" stroke="currentColor" stroke-width="2"/>
<rect x="240" y="475" width="120" height="42" fill="var(--paper)"/><text x="300" y="508" font-size="28" text-anchor="middle" fill="currentColor">{width} cm</text>
      </svg>
    </figure>
    <aside>
<output>€{width*16+(dark?0:120)}</output>
{#if review}<strong>{dark?'Graphite':'Amber'} / {width} cm</strong>
{:else}<label>Width · {width} cm<input type="range" min="110" max="190" bind:value={width}/></label>
<nav><button aria-pressed={dark} onclick={()=>dark=true}>Graphite</button><button aria-pressed={!dark} onclick={()=>dark=false}>Amber +120</button></nav>{/if}
<button class="go" onclick={()=>review=!review}>{review?'Edit dimensions':'Review quote'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#160f12;--ink:#fff1c8;--key:#ff6944;--on:#180d0b;--wash:#562632;--alt:#f4c366;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.45fr 1fr}header{align-self:end}aside{align-self:start}}
  aside{border:1px solid var(--line);background:var(--tint);padding:1em;border-radius:20px}header{text-align:center}button{border-radius:15px}figure{background:radial-gradient(var(--line) .6px,transparent 1px) 0 0/23px 23px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}output{font:italic 40px Georgia,serif}svg :global(*){transition:fill .35s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
