<script lang="ts">
  import '@fontsource-variable/archivo';
  const stops = ['Pit lane', 'Chicane', 'Finish line'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(-72+170*t)+' '+(66*Math.sin(t*6.28))+') rotate('+(16*t)+')');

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
    <header><small>Fair parade　•　22</small><h1>Red Race</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A long red roadster under a chequered flag" role="img">
      <g transform={'translate('+(-512*t)+' 0)'}>
        {#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*160)+' '+(j*0)+')'}><rect x="0" y="244" width="80" height="81" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /><rect x="80" y="325" width="80" height="81" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <path d="M-259 71V-26H-87L-12 -99H70L138 -15L237 9V78Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="7" /><circle cx="-141" cy="69" r="63" fill="var(--paper)" stroke="var(--ink)" stroke-width="12"/><g class="axle">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' -141 69)'}><path d="M-141 8V69" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}</g><circle cx="-141" cy="69" r="18" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="136" cy="69" r="63" fill="var(--paper)" stroke="var(--ink)" stroke-width="12"/><g class="axle">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 136 69)'}><path d="M136 8V69" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}</g><circle cx="136" cy="69" r="18" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="swing"><path d="M-199 -17V-213L-66 -158L-196 -106Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g><circle cx="0" cy="9" r="46" fill="var(--paper)" stroke="none" stroke-width="0"/>
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*157)+' '+(j*0)+')'}><rect x="0" y="652" width="96" height="17" rx="1" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(58.8% 0.167 269.1); --paper: oklch(94.4% 0.040 89.7); --ink: oklch(25.6% 0.012 178.5); --spot: oklch(57.3% 0.204 30.9); --shade: oklch(78.8% 0.070 88.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { min-height:300dvh }
  section { height:100dvh;box-sizing:border-box;position:sticky;top:0;overflow:clip;display:flex;flex-direction:column;justify-content:space-between;padding:5dvh 5vw;isolation:isolate;text-align:center }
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
    .float {animation:bob 1.86s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:bottom left;animation:turn 2.66s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:translateY(-18px)}}
    @keyframes turn {to {transform:skewX(-14deg)}}
  }
  
  @media(prefers-reduced-motion:no-preference) {
    .axle{transform-box:fill-box;transform-origin:center;animation:roll 4s linear infinite}
    @keyframes roll{to{transform:rotate(360deg)}}
  }
  @media(min-width:980px){.dolly{scale:.89}}
</style>
