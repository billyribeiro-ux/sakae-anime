<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let power=$state(60);
  let target=$state(473);
  let shot=$state(false);
  let distance=$derived(68+4.6*power);
  let miss=$derived(Math.round(distance-target));
  let total=$state(0);
  function play(){
    if(shot)target=340+(target+61)%162;
    else if(Math.abs(miss)<=18)total++;
    shot=!shot;
  }
</script>

<main>
  <article>
    <header><span>Bunny circus</span><h1>Bun Jump</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Bun Jump" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M57 380H544" stroke="var(--wash)" stroke-width="6"/><path d="M21 470 35 371H101L115 470Z" fill="#eb664a"/><circle cx="68" cy="414" r="19" fill="#f8c457"/><g transform="translate({target} 370)"><path d="M-70 -27H70L51 85H-51Z" fill="#2c2547"/><ellipse cy="-24" rx="100" ry="24" fill="#141423"/><path d="M-53 20H53" stroke="#f04c7c" stroke-width="24"/></g>
 {#each Array(7) as _,i(i)}<circle cx={68+i*(distance-68)/15} cy={335-8.2*power*i/15*(1-i/15)} r="4" fill="currentColor"/>{/each}
<g class={{shot}} style:--dx={distance-68+'px'} style:--up={-power*2.05+'px'}><g transform="translate(68 335)"><ellipse rx="42" ry="37" fill="white"/>{#each [-1,1] as s(s)}<ellipse cx={s*21} cy="-51" rx="13" ry="33" fill="#ffc2cc" stroke="white" stroke-width="7"/><circle cx={s*18} r="5" fill="#21162f"/>{/each}<circle cy="9" r="6" fill="#eb667f"/></g></g>
      </svg>
    </figure>
    <aside>
<span>{total} stars · Aim within 18</span>
<output>{shot?(Math.abs(miss)<=18?'Landed!':Math.abs(miss)+(miss>0?' past':' short')):'Mark at '+(target-68)}</output>
<label>Power · {power}<input type="range" min="32" max="100" disabled={shot} bind:value={power}/></label>
<button class="go" onclick={play}>{shot?'Next turn':' Jump '}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#ede6fc;--ink:#2a1449;--key:#531fad;--on:#f6f3ff;--wash:#bd80ef;--alt:#fd7137;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.3fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 100% 10%,var(--tint),transparent 70%),var(--paper)}header{text-align:right}aside{border-left:4px solid var(--key);padding-left:1em}figure{border:1px solid var(--line);border-radius:2px 36%}button{border-radius:1.8em 4px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}output{font-size:clamp(24px,3vw,50px)}.shot{transform:translateX(var(--dx));animation:arc .9s linear both}
  @keyframes arc{0%{transform:translate(0)}25%{transform:translate(calc(.25 * var(--dx)),calc(.75 * var(--up)))}50%{transform:translate(calc(.5 * var(--dx)),var(--up))}75%{transform:translate(calc(.75 * var(--dx)),calc(.75 * var(--up)))}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
