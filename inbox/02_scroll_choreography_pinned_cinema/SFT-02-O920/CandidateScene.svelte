<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const stops = ['Launch', 'Skyline', 'Firefall'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(144-296*t)+' '+(-24*Math.sin(t*Math.PI))+') rotate('+(-14*t)+')');

  function onward() {
    window.scrollTo({top:((stop+1)%3)*h,behavior: quiet?'instant':'smooth'});
  }
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={h}/>
<main {@attach ()=>{
  const pref=matchMedia('(prefers-reduced-motion:reduce)');
  const read=()=>{quiet=pref.matches;};
  read();
  pref.addEventListener('change',read);
  return ()=>pref.removeEventListener('change',read);
}}>
  <section>
    <header><small>Fair parade　•　20</small><h1>Color Comet</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A paper comet with streaming coloured tails" role="img">
      <g transform={'translate('+(-498*t)+' 0)'}>
        {#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--spot)"/>
        {/each}<circle cx="613" cy="435" r="211" fill="var(--shade)" stroke="none" stroke-width="0"/>
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <g class="swing">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*52)+')'}><path d="M-272 -128Q-153 -43 -78 -100T119 -98" fill="none" stroke="var(--spot)" stroke-width="26" /></g>
        {/each}</g><path d="M102 -171 134 -67 236 -107 174 -16 269 38 160 46 176 154 102 74 28 154 44 46 -65 38 30 -16 -32 -107 70 -67Z" fill="var(--light)" stroke="var(--ink)" stroke-width="11" /><circle cx="102" cy="0" r="44" fill="var(--ink)" stroke="none" stroke-width="0"/>
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*140)+' '+(j*0)+')'}><path d="M0 604 6 627 29 633 6 639 0 662 -6 639 -29 633 -6 627Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(91.0% 0.186 105.2); --paper: oklch(26.2% 0.087 331.6); --ink: oklch(98.4% 0.032 132.3); --spot: oklch(73.1% 0.208 339.2); --shade: oklch(43.6% 0.144 342.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { min-height:300dvh }
  section { height:100dvh;box-sizing:border-box;position:sticky;top:0;overflow:clip;display:flex;flex-direction:column;justify-content:space-between;padding:5dvh 5vw;isolation:isolate;text-align:right }
  small,output {font:600 clamp(.84rem,1.3vw,1.3rem)/1.4 system-ui;letter-spacing:.1em;text-transform:uppercase}
  h1 {font-size:clamp(2.5rem,11vw,6.6rem);line-height:1.04;margin:.12em 0 0;letter-spacing:-.03em}
  svg {position:absolute;inset:0;width:100%;height:100%;z-index:-1}
  .dolly {scale:.53}
  footer {display:flex;align-items:center;justify-content:space-between;text-align:left}
  strong {display:block;font:600 clamp(1.1rem,3vw,3rem)/1.1 system-ui;text-transform:none;letter-spacing:0;margin-top:.16em}
  button {font-size:clamp(.95rem,1.4vw,1.6rem);min-height:7dvh;padding-inline:1em}
  @media(min-width:650px) {.dolly{scale:.84}}
  @media(min-width:1100px) {.dolly{scale:1.05} h1{font-size:min(7.3vw,12dvh)}}
  @media(prefers-reduced-motion:no-preference) {
    .float {animation:bob 2.58s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.02s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:rotate(13deg) translateY(-44px)}}
    @keyframes turn {to {transform:scaleY(.61) translateX(38px)}}
  }
  section{background:radial-gradient(ellipse at 50% 100%,var(--shade),transparent 75%)}
  @media(max-width:520px){.dolly{scale:.44}}
  @media(min-width:980px){ .dolly{scale:0.85} h1{font-size:min(6vw,10dvh)} }
</style>
