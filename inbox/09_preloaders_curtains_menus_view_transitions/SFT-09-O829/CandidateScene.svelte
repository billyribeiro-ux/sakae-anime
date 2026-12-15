<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  const controls = ['Fold', 'Half', 'Full'];
  const readings = ['Travel profile', 'One wing', 'Twin wings'];
  let pos = $state(0);
</script>

<main>
  <header><small>Satellite menu</small><h1>Solar Mast</h1></header>
  <section aria-label="Satellite menu">
    {#key pos}
      <div in:fly={{y:-175, duration:prefersReducedMotion.current ? 0 : 540}}>
        <svg viewBox="-43 -43 686 686" aria-hidden="true">
          <circle cx="300" cy="300" r="263" fill="none" stroke="var(--spot)" stroke-width="3" stroke-dasharray="33 24"/>
          <g transform="rotate(-31 300 300)">
            <rect x="225" y="129" width="150" height="327" rx="39" fill="var(--spot)"/>
            <path d="M301 146V11M242 318H357M241 357H354M241 394H356" stroke="var(--ink)" stroke-width="13"/>
            <circle cx="302" cy="226" r="41" fill="var(--paper)"/>
            <path d="M236 498H369L406 554H211Z" fill="var(--shade)"/>
            {#each [0,1] as side (side)}
              <g transform={'translate('+(side?384:216)+' 177) scale('+(side?1:-1)+' 1)'}>
                <g transform={'rotate('+(pos>side?0:-7)+') scale('+(pos>side?1:.24)+' 1)'}>
                  <path d="M0 0H199V141H0Z" fill="var(--shade)" stroke="var(--ink)" stroke-width="4"/>
                  <path d="M49 0V141M99 0V141M149 0V141M0 47H199M0 94H199" stroke="var(--ink)" stroke-width="4"/>
                </g>
              </g>
            {/each}
          </g>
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
  main { --paper: oklch(20.2% 0.026 204.0); --ink: oklch(92.4% 0.063 168.1); --spot: oklch(88.2% 0.225 130.6); --shade: oklch(56.1% 0.065 203.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { box-sizing:border-box; overflow:clip; height:100dvh; display:grid; gap:3dvh; padding:5dvh 6vw; grid-template-areas:"title" "readout" "screen" "keys"; grid-template-rows:auto auto 1fr auto }
  header { grid-area:title; text-align:right }
  small,span { font:600 clamp(.77rem,1.05vw,1.3rem) system-ui; text-transform:uppercase; letter-spacing:.13em }
  h1,h2 { font-weight:inherit; line-height:1.02; margin:.18em 0 0 }
  h1 { font-size:clamp(1.8rem,9vw,5.5rem) }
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
    main { grid-template-areas:"screen title" "screen readout" "screen keys"; grid-template-columns:55fr 45fr; grid-template-rows:auto 1fr auto; column-gap:5vw; padding:7dvh 5vw }
    h1 { font-size:min(5.2vw,11dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:idle 4.1s ease-in-out alternate infinite }
    button { transition:background .28s, color .28s, width .32s, translate .23s }
    h2 { animation:snap .55s ease-out }
    @keyframes idle { from { translate:0 19px } }
    @keyframes snap { from { transform:perspective(700px) rotateX(66deg); opacity:.44 } }
  }
section {clip-path:ellipse(48% 50%);background:repeating-linear-gradient(0deg,transparent 0 12px,var(--shade) 12px 13px)}
article {color:var(--spot);text-align:left}
button {border-radius:0;min-height:54px}
</style>
