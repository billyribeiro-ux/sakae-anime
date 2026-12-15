<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let yaw=$state(-8);
  let choice=$state(0);
  let locked=$state(false);
  const colors=['#3c4756','#3c4e9e','#9c542c'];
  let finish=$derived(colors[choice]);
  let turn=$derived(yaw*Math.PI/180);
</script>

<main>
  <article>
    <header><span>Rangefinder</span><h1>Scout</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Scout" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><g transform="translate(300 260) scale({Math.cos(turn)} 1) skewY({Math.sin(turn)*13}) translate(-300 -260)"><rect x="44" y="117" width="512" height="303" rx="44" fill={finish}/><rect x="44" y="117" width="512" height="303" rx="44" fill="url(#glass)"/>
 <rect x="51" y="129" width="498" height="75" rx="13" fill="#c9c8c9"/><rect x="449" y="142" width="71" height="48" rx="9" fill="#132a30"/><rect x="97" y="94" width="76" height="31" fill="url(#glass)"/>
 <g transform="translate(292 288)">{#each [145,126,99,81,67,52] as r,i(i)}<circle {r} fill={i%2?'#201e2c':'#11181a'} stroke={i%2?'#38535c':'#758288'} stroke-width="5"/>{/each}<circle r="36" fill="#344879"/><circle cx="-22" cy="-17" r="19" fill="#bbede899"/></g></g>
      </svg>
    </figure>
    <aside>
<span>Housing　 /　€{2300+choice*45}</span>
<label>Angle · {yaw}°<input type="range" min="-50" max="50" bind:value={yaw}/></label>
<nav>{#each ['Classic','Cobalt','Copper'] as label,i(i)}<button disabled={locked} aria-pressed={choice===i} onclick={()=>choice=i}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>locked=!locked}>{locked?'Edit finish':'Reserve locally'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#061828;--ink:#dff4ff;--key:#6ee9ff;--on:#081e2b;--wash:#184d68;--alt:#ff9745;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a h" "a f";grid-template-columns:1fr 1.6fr}}
  header{display:flex;justify-content:space-between;align-items:center;gap:15px;flex-direction:row-reverse}aside{border-block:1px solid;padding-block:1em}button{border-radius:4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg :global(*){transition:fill .31s}button[aria-pressed=true]{opacity:1}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
