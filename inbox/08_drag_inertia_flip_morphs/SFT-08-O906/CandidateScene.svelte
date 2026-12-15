<script lang="ts">
  import '@fontsource-variable/fraunces';
  let power=$state(60);
  let target=$state(398);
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
    <header><span>Frog pond</span><h1>Lily Hop</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Lily Hop" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M0 384Q200 350 600 380V520H0Z" fill="#5fafbc"/><ellipse cx="68" cy="389" rx="65" ry="25" fill="#346924"/>
{#each Array(20) as _,i(i)}<ellipse cx={49+i*73%509} cy={403+i*11%107} rx={10+i%14} ry="3" fill="#fff8"/>{/each}<g transform="translate({target} 370)"><path d="M0 18 73 0A84 31 0 1 0 74 31Z" fill="#458032"/><path d="M-29 8Q-38 -48 -11 -15Q8 -52 18 8Z" fill="#ff96a3"/></g>
 {#each Array(7) as _,i(i)}<circle cx={68+i*(distance-68)/15} cy={335-8.2*power*i/15*(1-i/15)} r="4" fill="currentColor"/>{/each}
<g class={{shot}} style:--dx={distance-68+'px'} style:--up={-power*2.05+'px'}><g transform="translate(68 335)"><ellipse rx="45" ry="34" fill="#749923"/>{#each [-1,1] as s(s)}<circle cx={s*24} cy="-27" r="17" fill="#fff" stroke="#749923" stroke-width="8"/><circle cx={s*24+5} cy="-29" r="8" fill="#101811"/>{/each}<path d="M-16 7Q0 19 16 7" stroke="#0c2820" stroke-width="6"/></g></g>
      </svg>
    </figure>
    <aside>
<span>{total} stars · Aim within 18</span>
<output>{shot?(Math.abs(miss)<=18?'Landed!':Math.abs(miss)+(miss>0?' past':' short')):'Mark at '+(target-68)}</output>
<label>Power · {power}<input type="range" min="32" max="100" disabled={shot} bind:value={power}/></label>
<button class="go" onclick={play}>{shot?'Next turn':' Leap '}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#e3e4c7;--ink:#233327;--key:#235542;--on:#f8f8e1;--wash:#d5923d;--alt:#7e995d;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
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
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.5fr 1fr}header{align-self:end}aside{align-self:start}}
  aside{border-block:1px solid;padding-block:16px}h1{letter-spacing:-.065em}figure{border:2px dashed var(--line);border-radius:36px}button{border-radius:2em}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}output{font-size:clamp(24px,3vw,50px)}.shot{transform:translateX(var(--dx));animation:arc .9s linear both}
  @keyframes arc{0%{transform:translate(0)}25%{transform:translate(calc(.25 * var(--dx)),calc(.75 * var(--up)))}50%{transform:translate(calc(.5 * var(--dx)),var(--up))}75%{transform:translate(calc(.75 * var(--dx)),calc(.75 * var(--up)))}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
