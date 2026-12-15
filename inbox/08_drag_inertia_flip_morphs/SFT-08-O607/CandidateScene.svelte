<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {interpolateLab} from 'd3';
  let time=$state(13),haze=$state(false);
  let light=$derived(Math.max(0,Math.sin((time-5)*Math.PI/14)));
  const sky=interpolateLab('#080d39','#b8e8e1');
</script>

<main>
<article>
<header><small>Sanctuary　/　07</small><h1>Ice shelf</h1></header>
<figure>
<svg viewBox="0 0 600 500" fill="none" stroke="currentColor" role="img" aria-label="Ice shelf">
<rect width="600" height="500" fill={sky(light)} stroke="none"/>
{#each Array(55) as _,i (i)}
 <circle cx={i*193%600} cy={i*i*27%324} r={1+i%3} stroke="none" fill="white" opacity={1-light}/>
{/each}
<circle cx={time*25} cy={314-light*201} r="76" fill="#fff2b8" stroke="none"/>
<g stroke="none">
<path d="M0 159L58 91L126 178L236 205L467 157L545 172L600 111V500H0Z" fill="#719ec1"/><rect width="600" y="245" height="255" fill="#23527c"/>
<g opacity={haze?.45:1}><path d="M31 366L104 286L217 303L264 355L211 389L158 455L80 407Z M329 343L411 314L468 357L402 396Z" fill="#b4e5f4"/><path d="M31 366L104 286L159 363L217 303L264 355Z" fill="#fffdeb"/></g>
</g>
<g transform="translate(144 308)">
<ellipse rx="98" ry="43" fill="#435668"/>
<path d="M-63 8Q-157 -74 -128 -1Q-128 65 -70 17" fill="#435668"/>
<circle cx="72" cy="-57" r="53" fill="#62798b"/>
<circle cx="63" cy="-68" r="8" fill="#101e29"/>
<ellipse cx="108" cy="-40" rx="32" ry="19" fill="#dee7ea"/>
<ellipse cx="129" cy="-52" rx="13" ry="7" fill="#101e29"/>
</g>
</svg>
<figcaption>Arctic floes</figcaption>
</figure>
<section>

<output>{String(time).padStart(2,'0')}:00</output>
<label>Local time<input type="range" min="0" max="23" bind:value={time}/></label>
<nav><button onclick={()=>time=7}>Dawn</button><button onclick={()=>time=13}>Noon</button><button onclick={()=>time=22}>Night</button></nav>
<button aria-pressed={haze} onclick={()=>haze=!haze}>Mist layer</button>
</section>
</article>
</main>

<style>
  main {
    --paper:#061828; --ink:#dff4ff; --key:#6ee9ff; --on:#081e2b; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,56px)}
  article{display:grid;grid-template-areas:"h" "f" "c";width:min(100%,1250px);align-items:center;min-width:0;gap:clamp(16px,3vw,44px)}
  article>*{min-width:0}
  header{grid-area:h}
  small{font:650 clamp(11px,1.1vw,16px)/1.4 monospace;letter-spacing:.11em;text-transform:uppercase}
  h1{font-size:clamp(38px,5vw,76px);margin-top:.18em}
  figure{grid-area:f;margin:0}
  figcaption{font:italic clamp(16px,1.6vw,26px)/1.3 Georgia;text-align:center;padding:10px}
  svg{display:block;width:100%;max-height:70dvh;animation:rise 1.35s cubic-bezier(.16,.7,.22,1) both}
  @keyframes rise{from{transform:translateY(21px) scale(.91);opacity:.1}}
  section{grid-area:c;display:grid;gap:14px}
  button{font-weight:600;transition:.2s;min-height:48px;padding:.5em .7em}
  button:active{transform:scale(.98)}
  @media(min-width:870px){article{grid-template-areas:"h f" "c f";grid-template-columns:minmax(300px,1fr) 1.7fr}}
  article{border:1px solid;padding:clamp(14px,3vw,42px);outline:1px solid var(--line);outline-offset:6px}small{color:var(--key)}figure{border-radius:52% 52% 0 0;background:radial-gradient(ellipse at center,var(--soft),transparent 70%)}button{border-radius:50px}button[aria-pressed=true]{background:var(--key);color:var(--on)}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}input{display:block;min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}
  output{font:500 clamp(44px,6vw,92px)/1 Georgia}svg{border-radius:14px}
  svg{border-radius:45% 45% 10px 10px}
  output{font:600 28px monospace;justify-self:center}
  section{padding:16px;border:1px solid var(--line);border-radius:26px}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
