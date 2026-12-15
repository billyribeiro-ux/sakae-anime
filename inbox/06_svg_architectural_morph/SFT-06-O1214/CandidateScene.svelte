<script lang="ts">
  import '@fontsource-variable/fraunces';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　14</small><h1>Copper Dome</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="Venetian glass softens a line of arches.">
      <defs>
        <filter id="pool13" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency=".063 .018" type="fractalNoise" seed="24" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="B" yChannelSelector="G"/>
        </filter>
      </defs>
      <circle cx="71" cy="-84" r="131" fill="var(--ink)" stroke="none" stroke-width="0"/>
      <g filter="url(#pool13)">
        <g class="wash">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*129)+' '+(j*0)+')'}><path d="M-242 193V-51A67 67 0 0 1 -108 -52V193" fill="none" stroke="var(--spot)" stroke-width="29" /></g>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <aside>Venetian glass softens a line of arches.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(79.0% 0.093 314.6); --paper: oklch(89.7% 0.013 355.1); --ink: oklch(27.3% 0.041 303.6); --spot: oklch(44.4% 0.135 330.1); --shade: oklch(68.1% 0.079 357.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"top btn" "display display" "title title";grid-template-columns:1.35fr 1fr;grid-template-rows:auto 1fr auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"btn display" "top display" "title display";grid-template-columns:33fr 67fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    header{align-self:end}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 3.68s ease-in-out alternate infinite}
    @keyframes ink {to{transform:translate(-69px,-7px)}}
  }
  
</style>
