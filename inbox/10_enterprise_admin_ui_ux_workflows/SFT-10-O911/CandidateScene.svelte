<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const shows=["Jet\u00e9", "Shuffle", "Swing", "Waltz", "Bolero"];
  let slots=$state([0,3,-1]);
  let locked=$state(false);
  const time=(i:number)=>String(i+18).padStart(2,'0')+'h';
  function pick(j:number){
    const i=Math.floor(j/2);
    slots[i]=slots[i]===j?-1:j;
  }
</script>

<main>
  <article>
    <header><span>Dance card</span><h1>Tap Room</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Tap Room" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M0 21H600L482 65H118Z" fill="#f4a260"/><rect x="118" y="28" width="364" height="464" fill="#732343"/><path d="M171 38V481M429 38V481" stroke="#ffbd6e" stroke-width="8" stroke-dasharray="3 15"/>
 {#each Array(6) as _,j(j)}<ellipse cx={j%2?408:192} cy={74+j*71} rx="15" ry="31" transform="rotate({j%2?18:-18} {j%2?408:192} {74+j*71})" fill="#ffdfaa"/>{/each}{#each slots as k,i(i)}
<g transform="translate(300 {116+136*i})">
<rect x="-89" y="-56" width="178" height="112" rx="15" fill={k===-1?'var(--paper)':'var(--key)'} stroke="var(--ink)" stroke-width="3"/>
{#key k}<g fill={k===-1?'var(--ink)':'var(--on)'} text-anchor="middle"><text font-size="22" y="-16">{time(i)}</text><text y="28" font-size="34" font-weight="650">{shows[k]??'Open'}</text></g>{/key}</g>{/each}
      </svg>
    </figure>
    <aside>
<output>{locked?'Itinerary saved on this page':'Choose one per hour'}</output>
{#if !locked}
<div>{#each shows as show,j(j)}<button aria-pressed={slots.includes(j)} onclick={()=>pick(j)}>{time(Math.floor(j/2))} · {show}</button>{/each}</div>
{/if}
<button class="go" disabled={slots.includes(-1)} onclick={()=>locked=!locked}>{locked?'Edit':'Lock itinerary'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#211624;--ink:#f8e4da;--key:#fdbc63;--on:#2c111a;--wash:#623d75;--alt:#f46e62;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:4fr 7fr}header{align-self:end}aside{align-self:start}}
  figure{background:var(--tint);border-radius:48% 48% 2px 2px}header{border-top:1px solid;padding-top:14px}h1{font-style:italic}button{border-radius:32px}
  div{display:grid;grid-template-columns:1fr 1fr;gap:7px}div button{font-size:14px;padding:.5em .15em}div button:last-child{grid-column:1/-1}text{animation:appear .38s}@keyframes appear{from{opacity:0;translate:0 8px}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:1fr 1fr;border-inline:3px solid var(--key);padding-inline:38px}header{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid var(--key);padding-bottom:24px}h1{margin:0}aside{align-self:center}aside div{grid-template-columns:1fr}figure{border-radius:0;background:repeating-linear-gradient(90deg,#923348 0 24px,#872339 24px 56px)}svg{max-height:59dvh}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
