<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let position=$state(1);
  let bag=$state<number[]>([]);
  let lifted=$state(-1);
  function move(step:number){lifted=-1;position=(position+step+4)%4}
  function grab(){lifted=position;bag.push(position)}
</script>

<main>
  <article>
    <header><span>Plush machine</span><h1>Claw Club</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Claw Club" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect x="26" y="24" width="548" height="472" rx="54" fill="var(--wash)" stroke="var(--key)" stroke-width="6"/>
{#each Array(12) as _,i(i)}<path d="M{42+43*i} 29h43v31q-21 36 -43 0Z" fill={i%2?'#fd6191':'#fff3c9'}/>{/each}
<path d="M54 87H546M50 453H550" stroke="var(--paper)" stroke-width="12"/>
<g style:translate={120*position+120+'px 0'}><path d="M0 74V145L-60 222 -35 246M0 145 60 222 35 246" stroke="#bcceff" stroke-width="15"/><circle cy="145" r="29" fill="var(--alt)"/></g>
{#each ['#fa809e','#ffd44b','#61ebb7','#bca4ff'] as color,i(i)}
<g transform="translate({120+i*120} 385)"><g class={{lifted:i===lifted,gone:bag.includes(i)&&i!==lifted}}>
<path d="M-48 0V-66L-14 -39H14L48 -66V0Q48 53 0 53T-48 0" fill={color}/>
<path d="M-21 -7V-1M21 -7V-1M-9 16Q0 29 9 16" stroke="#232046" stroke-width="8"/></g></g>{/each}
      {#each Array(20) as _,i(i)}<circle cx={63+i*25} cy="474" r="7" fill={i%2?'#ff7263':'#fff2b4'}/>{/each}</svg>
    </figure>
    <aside>
<span>{bag.length} of 4 cats</span>
<nav><button onclick={()=>move(-1)}>← Left</button><button onclick={()=>move(1)}>Right →</button></nav>
<button class="go" disabled={bag.includes(position)} onclick={grab}>{bag.includes(position)?'Empty':'Take cat '+(position+1)}</button>
<button onclick={()=>{bag=[];lifted=-1}}>Restock</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#ffd669;--ink:#281831;--key:#572367;--on:#f6c9f3;--wash:#531e58;--alt:#ff818a;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  figure{background:var(--tint);border-radius:72px}header{border-top:1px solid;padding-top:14px}h1{font-style:italic}button{border-radius:32px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}g{transition:translate .58s cubic-bezier(.2,.88,.29,1.08),opacity .4s}.lifted{translate:0 -175px}.gone{opacity:0}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
