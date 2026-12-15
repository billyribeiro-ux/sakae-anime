<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Half', 'Four', 'Rush'];
  const readings = ['Slow pulse', 'Steady pace', 'Double time'];
  let pos = $state(0);
</script>

<main>
  <header><small>Drum sequencer</small><h1>Impact Desk</h1></header>
  <section aria-label="Drum sequencer">
    {#key pos}
      <div in:fly={{y:-175, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          {#each Array.from({length:24},(_,index)=>index) as j (j)}
          <g transform={'translate('+(37+j*23)+' 294) skewY(-19)'}>
              <rect width="19" y={-54-156*Math.abs(Math.sin(j*(.37+.12*pos)))} height={108+310*Math.abs(Math.sin(j*(.37+.12*pos)))} fill={j%(4-pos)===0?'var(--spot)':j%2?'var(--shade)':'var(--ink)'}/>
              <circle cx="9" cy="274" r="9" fill={j%(4-pos)?'var(--ink)':'var(--shade)'}/>
            </g>
        {/each}
        </svg>
      </div>
    {/key}
  </section>
  <article aria-live="polite">
    <span>{controls[pos]}</span>
    {#key pos}
      <h2>{readings[pos]}</h2>
    {/key}
  </article>
  <nav aria-label="Display setting">
    {#each controls as label, j (label)}
      <button aria-pressed={j===pos} onclick={()=>pos=j}>
        <small>0{j+1}</small> {label}
      </button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(14.9% 0.032 281.8); --ink: oklch(96.1% 0.029 109.0); --spot: oklch(70.1% 0.258 320.0); --shade: oklch(90.5% 0.249 131.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; overflow:clip; height:100dvh; display:grid; gap:3dvh; padding:5dvh 6vw; grid-template-areas:"title" "readout" "screen" "keys"; grid-template-rows:auto auto 1fr auto }
  header { grid-area:title; text-align:right }
  small,span { font:600 clamp(.77rem,1.05vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.13em }
  h1,h2 { font-weight:inherit; line-height:1.02; margin:.18em 0 0 }
  h1 { font-size:clamp(1.8rem,7.5vw,5.5rem) }
  h2 { font-size:clamp(1.4rem,3.6vw,4.9rem) }
  section { min-height:0; grid-area:screen; position:relative; overflow:hidden; background:linear-gradient(36deg,var(--shade),transparent 36% 70%,var(--shade));clip-path:polygon(0 0,91% 0,100% 13%,100% 100%,8% 100%,0 88%) }
  div { position:absolute; inset:0; display:grid; place-items:center; perspective:900px }
  svg { position:absolute; inset:0; width:100%; height:100% }
  article { grid-area:readout; align-self:center; padding:.8em 0; border-top:1px solid; text-align:right }
  nav { display:flex; grid-area:keys; align-self:center }
  button { font-size:clamp(.95rem,1.4vw,1.7rem); padding:.15em }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav {flex-direction:column; align-items:end; gap:6px} button { display:flex; align-items:center; justify-content:space-between; width:72%; min-height:6dvh; padding:0 1em; font-size:clamp(1.1rem,2vw,2.5rem) } button[aria-pressed=true]{width:100%;background:var(--ink);color:var(--paper)}
  @media (min-width:960px) {
    main { grid-template-areas:"title screen" "readout screen" "keys screen"; grid-template-columns:45fr 55fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(4.5vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 2.9s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { translate:0 19px } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
section { background:repeating-linear-gradient(0deg,transparent 0 17px,oklch(90% .2 100/.25) 17px 18px);clip-path:none;rotate:-8deg}
    main {background:linear-gradient(-17deg,var(--paper) 0 70%, color-mix(in oklch,var(--spot) 28%,var(--paper)) 70%)}
    h1 {font-style:italic}
    article {text-align:left;color:var(--shade)}
</style>
