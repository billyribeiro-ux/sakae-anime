<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let yaw=$state(-12);
  let choice=$state(0);
  let locked=$state(false);
  const colors=['#1e5847','#3c4e9e','#9c542c'];
  let finish=$derived(colors[choice]);
  let turn=$derived(yaw*Math.PI/180);
</script>

<main>
  <article>
    <header><span>Studio headphones</span><h1>Koma</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Koma" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><g transform="translate(300 260) scale({Math.cos(turn)} 1) skewY({Math.sin(turn)*13}) translate(-300 -260)"><path d="M108 322V227A192 192 0 0 1 492 227V322" stroke="#292b2f" stroke-width="45"/><path d="M108 322V227A192 192 0 0 1 492 227V322" stroke="url(#glass)" stroke-width="28"/>
 {#each [1,-1] as s(s)}<g transform="translate(300 320) scale({s} 1) rotate(12)"><rect x="89" y="-118" width="87" height="229" rx="37" fill="#1e2123"/><rect x="150" y="-139" width="87" height="260" rx="44" fill={finish}/><rect x="150" y="-139" width="87" height="260" rx="44" fill="url(#glass)"/><path d="M200 -93V-57" stroke="white" stroke-width="6"/></g>{/each}</g>
      </svg>
    </figure>
    <aside>
<span>Ear cups　 /　€{540+choice*45}</span>
<label>Angle · {yaw}°<input type="range" min="-50" max="50" bind:value={yaw}/></label>
<nav>{#each ['Classic','Cobalt','Copper'] as label,i(i)}<button disabled={locked} aria-pressed={choice===i} onclick={()=>choice=i}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>locked=!locked}>{locked?'Edit finish':'Reserve locally'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d2d9d2;--ink:#131b1d;--key:#164351;--on:#f2f2e6;--wash:#c84e32;--alt:#f1eed1;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(34px,4vw,57px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg :global(*){transition:fill .31s}button[aria-pressed=true]{opacity:1}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
