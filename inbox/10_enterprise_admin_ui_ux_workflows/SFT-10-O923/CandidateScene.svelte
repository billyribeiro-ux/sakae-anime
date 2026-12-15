<script lang="ts">
  import '@fontsource-variable/archivo';
  let size=$state(18);
  let hue=$state(63);
  let letters=$state('VIP');
  let locked=$state(false);
</script>

<main>
  <article>
    <header><span>Wristband shop</span><h1>Neon Band</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Neon Band" fill="none" stroke-linecap="round" stroke-linejoin="round">
<g transform="rotate(-22 300 260)">
<ellipse cx="300" cy="259" rx={size*10} ry="96" stroke="hsl({hue} 75% 29%)" stroke-width="81"/>
<path d="M{300-size*10} 260a{size*10} 96 0 1 0 {size*20} 0" stroke="hsl({hue} 89% 64%)" stroke-width="98"/>
<text x="300" y="375" text-anchor="middle" font-size="62" font-weight="900" fill="#181722">{letters.toUpperCase()}</text>
<rect x={273+size*10} y="187" width="56" height="107" rx="14" fill="#d6d8d1" stroke="#767478" stroke-width="4"/>
<circle cx={301+size*10} cy="237" r="15" fill={locked?'#169073':'#504b47'}/></g>
      </svg>
    </figure>
    <aside>
{#if !locked}<label>Initials<input type="text" maxlength="3" bind:value={letters}/></label>
<label>Size · {size} cm<input type="range" min="13" max="21" bind:value={size}/></label>
<label>Band color<input type="range" max="359" bind:value={hue}/></label>
{:else}<output>{letters.toUpperCase()} · {size} cm</output>{/if}
<button class="go" disabled={!letters.trim()} onclick={()=>locked=!locked}>{locked?'Release clasp':'Fasten band'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1a1919;--ink:#f6f4ec;--key:#eef654;--on:#1a1616;--wash:#5e51e1;--alt:#f35a33;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:4fr 7fr}header{align-self:end}aside{align-self:start}}
  figure{background:var(--tint);border-radius:48% 48% 2px 2px}header{border-top:1px solid;padding-top:14px}h1{font-style:italic}button{border-radius:32px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}input[type=text]{font:inherit;padding:0 9px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
