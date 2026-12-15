<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let power=$state(60);
  let target=$state(448);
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
    <header><span>Comet return</span><h1>Orbit Run</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Orbit Run" fill="none" stroke-linecap="round" stroke-linejoin="round">
<circle cx="304" cy="203" r="134" fill="#b265cc"/><circle cx="338" cy="185" r="118" fill="#362247"/><ellipse cx="308" cy="208" rx="211" ry="35" stroke="#faba49" stroke-width="13" transform="rotate(29 308 208)"/><circle cx="68" cy="395" r="78" fill="var(--wash)"/><ellipse cx="68" cy="395" rx="127" ry="26" transform="rotate(-23 68 395)" stroke="var(--key)" stroke-width="9"/>
{#each Array(43) as _,i(i)}<circle cx={i*53%600} cy={i*79%509} r={1+i%3} fill="white"/>{/each}<g transform="translate({target} 370)"><circle r="76" fill="#fe825e"/><path d="M-65 -35Q20 13 67 -28M-64 31Q19 60 61 36" stroke="#ffae84" stroke-width="15"/></g>
 {#each Array(7) as _,i(i)}<circle cx={68+i*(distance-68)/15} cy={335-8.2*power*i/15*(1-i/15)} r="4" fill="currentColor"/>{/each}
<g class={{shot}} style:--dx={distance-68+'px'} style:--up={-power*2.05+'px'}><g transform="translate(68 335)"><path d="M0 22 -63 -65 21 0Z" fill="#4fb8f5"/><circle r="26" fill="white"/></g></g>
      </svg>
    </figure>
    <aside>
<span>{total} stars · Aim within 18</span>
<output>{shot?(Math.abs(miss)<=18?'Landed!':Math.abs(miss)+(miss>0?' past':' short')):'Mark at '+(target-68)}</output>
<label>Power · {power}<input type="range" min="32" max="100" disabled={shot} bind:value={power}/></label>
<button class="go" onclick={play}>{shot?'Next turn':' Fly '}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1a121f;--ink:#fdeaff;--key:#fab5eb;--on:#301528;--wash:#4d344f;--alt:#8a9ef5;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(45px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.6fr 1fr}header{align-self:end}aside{align-self:start}}
  header{padding:1.3em;background:var(--key);color:var(--on);border-radius:22px 22px 0 0}aside{padding-inline:12px}button{border-radius:8px}figure{background:radial-gradient(var(--line) 1px,transparent 1px) 0 0/15px 15px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}output{font-size:clamp(24px,3vw,50px)}.shot{transform:translateX(var(--dx));animation:arc .9s linear both}
  @keyframes arc{0%{transform:translate(0)}25%{transform:translate(calc(.25 * var(--dx)),calc(.75 * var(--up)))}50%{transform:translate(calc(.5 * var(--dx)),var(--up))}75%{transform:translate(calc(.75 * var(--dx)),calc(.75 * var(--up)))}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
