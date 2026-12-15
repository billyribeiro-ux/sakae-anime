<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let yaw=$state(14);
  let choice=$state(0);
  let locked=$state(false);
  const colors=['#342420','#3c4e9e','#9c542c'];
  let finish=$derived(colors[choice]);
  let turn=$derived(yaw*Math.PI/180);
</script>

<main>
  <article>
    <header><span>Desktop timepiece</span><h1>Meridian</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Meridian" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glass">
{#each [0.55,.25,.7,.08,.06,.2,.6,.11,.55] as a,i(i)}<stop offset={i/8} stop-color={i%3?'#fff9dd':'#270c10'} stop-opacity={a}/>{/each}</linearGradient>
<linearGradient id="foil"><stop stop-color="#975b24"/><stop offset=".27" stop-color="#fde2ac"/><stop offset=".68" stop-color="#ac6f3b"/><stop offset=".91" stop-color="#f7db9a"/><stop offset="1" stop-color="#80441b"/></linearGradient>
<radialGradient id="ground"><stop stop-color="#240b15" stop-opacity=".54"/><stop offset="1" stop-color="#180a15" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="460" rx="259" ry="39" fill="url(#ground)"/><g transform="translate(300 260) scale({Math.cos(turn)} 1) skewY({Math.sin(turn)*13}) translate(-300 -260)"><path d="M136 450 192 314H408L464 450Z" fill="url(#foil)"/>
 <g transform="translate(300 233)"><circle r="202" fill={finish} stroke="url(#foil)" stroke-width="21"/>
 {#each Array(60) as _,i(i)}<path transform="rotate({i*6})" d="M0 -179v{i%5?8:24}" stroke="#fff3d1" stroke-width={i%5?2:7}/>{/each}
 <path d="M-74 -65 0 0 107 -79" stroke="#ffe1a3" stroke-width="13"/><circle r="15" fill="#af672f"/></g></g>
      </svg>
    </figure>
    <aside>
<span>Dial　 /　€{980+choice*45}</span>
<label>Angle · {yaw}°<input type="range" min="-50" max="50" bind:value={yaw}/></label>
<nav>{#each ['Classic','Cobalt','Copper'] as label,i(i)}<button disabled={locked} aria-pressed={choice===i} onclick={()=>choice=i}>{label}</button>{/each}</nav>
<button class="go" onclick={()=>locked=!locked}>{locked?'Edit finish':'Reserve locally'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f2e6ce;--ink:#292725;--key:#7c471f;--on:#f6f1e0;--wash:#948c75;--alt:#b86f45;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.64fr 1fr}header{align-self:end}aside{align-self:start}}
  header{border-bottom:1px solid;padding-bottom:1em}h1{font-style:italic}aside{padding-top:8px}button{border-radius:4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}svg :global(*){transition:fill .31s}button[aria-pressed=true]{opacity:1}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
