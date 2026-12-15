<script lang="ts">
  import '@fontsource-variable/fraunces';
  const shows=["Palm", "Dahlia", "Lily", "Iris", "Lotus"];
  let slots=$state([0,3,-1]);
  let locked=$state(false);
  const time=(i:number)=>String(i+7).padStart(2,'0')+'h';
  function pick(j:number){
    const i=Math.floor(j/2);
    slots[i]=slots[i]===j?-1:j;
  }
</script>

<main>
  <article>
    <header><span>Garden walks</span><h1>Bloom Tour</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Bloom Tour" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each Array(3) as _,i(i)}<g transform="translate({138+i*162} {i===1?155:329})"><path d="M0 0Q-53 13 0 288" stroke="#b9f394" stroke-width="8"/>{#each Array(10) as _,j(j)}<ellipse cy="-70" rx="28" ry="59" transform="rotate({j*36})" fill={i%2?'#f48760':'#f9c444'}/>{/each}</g>{/each}{#each slots as k,i(i)}
<g transform="translate({138+i*162} {i===1?155:329})">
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
  main{--paper:#102f29;--ink:#f4f0cb;--key:#c7e66d;--on:#203125;--wash:#317869;--alt:#f9b281;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.5fr 1fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid;padding-block:16px}h1{letter-spacing:-.065em}figure{border:2px dashed var(--line);border-radius:36px}button{border-radius:2em}
  div{display:grid;grid-template-columns:1fr 1fr;gap:7px}div button{font-size:14px;padding:.5em .15em}div button:last-child{grid-column:1/-1}text{animation:appear .38s}@keyframes appear{from{opacity:0;translate:0 8px}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
