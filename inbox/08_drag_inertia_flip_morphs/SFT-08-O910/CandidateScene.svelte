<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let power=$state(60);
  let target=$state(498);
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
    <header><span>Air post</span><h1>Sky Mail</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Sky Mail" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M0 520V395L91 314 185 405V520M179 520V431L302 333 425 461V520" fill="var(--wash)"/><path d="M61 455H128" stroke="#ffdb8b" stroke-width="48" stroke-dasharray="23 14"/><g transform="translate({target} 370)"><path d="M0 120V0" stroke="#ecb452" stroke-width="16"/><rect x="-73" y="-32" width="146" height="114" rx="22" fill="#ff4939"/><path d="M-46 4H46" stroke="#511c1d" stroke-width="16"/></g>
 {#each Array(7) as _,i(i)}<circle cx={68+i*(distance-68)/15} cy={335-8.2*power*i/15*(1-i/15)} r="4" fill="currentColor"/>{/each}
<g class={{shot}} style:--dx={distance-68+'px'} style:--up={-power*2.05+'px'}><g transform="translate(68 335)"><rect x="-50" y="-36" width="100" height="72" rx="6" fill="#fff1d5"/><path d="M-47 -28 0 6 47 -28" stroke="#e28745" stroke-width="6"/></g></g>
      </svg>
    </figure>
    <aside>
<span>{total} stars · Aim within 18</span>
<output>{shot?(Math.abs(miss)<=18?'Landed!':Math.abs(miss)+(miss>0?' past':' short')):'Mark at '+(target-68)}</output>
<label>Power · {power}<input type="range" min="32" max="100" disabled={shot} bind:value={power}/></label>
<button class="go" onclick={play}>{shot?'Next turn':' Send '}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#160f12;--ink:#fff1c8;--key:#ff6944;--on:#180d0b;--wash:#562632;--alt:#f4c366;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.6fr 1fr}}
  header{display:grid;text-align:center}h1{font-style:italic}aside{background:var(--tint);border:1px solid;padding:1.1em;box-shadow:7px 7px var(--key)}button{border-radius:4px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}output{font-size:clamp(24px,3vw,50px)}.shot{transform:translateX(var(--dx));animation:arc .9s linear both}
  @keyframes arc{0%{transform:translate(0)}25%{transform:translate(calc(.25 * var(--dx)),calc(.75 * var(--up)))}50%{transform:translate(calc(.5 * var(--dx)),var(--up))}75%{transform:translate(calc(.75 * var(--dx)),calc(.75 * var(--up)))}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
