<script lang="ts">
  import '@fontsource-variable/newsreader';
  const stops = ['Lagoon', 'Lily beds', 'Island'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(144-296*t)+' '+(-102*Math.sin(t*Math.PI))+') rotate('+(-24*t)+')');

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
    <header><small>Fair parade　•　03</small><h1>Swan Float</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A pearl swan with gilded wing feathers" role="img">
      <g transform={'translate('+(-379*t)+' 0)'}>
        {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*271)+' '+(210+j%3*65)+')'}><circle cx="48" cy="12" r="58" fill="var(--shade)" stroke="none" stroke-width="0"/><rect x="-42" y="0" width="179" height="46" rx="23" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*169)+' '+(j*0)+')'}><path d="M-16 663Q25 599 72 660T156 658V713H-16Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <path d="M-85 72Q-36 11 -108 -71Q-169 -179 -66 -157Q-8 -147 -28 -84" fill="none" stroke="var(--ink)" stroke-width="52" /><path d="M-27 -119L28 -82L-27 -80Z" fill="var(--spot)" stroke="none" stroke-width="0" /><circle cx="-52" cy="-141" r="7" fill="var(--light)" stroke="none" stroke-width="0"/><path d="M-172 6Q-156 195 124 108L243 -34L44 12Z" fill="var(--ink)" stroke="none" stroke-width="0" /><g class="swing">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*-24)+' '+(j*22)+')'}><ellipse cx="56" cy="34" rx="111" ry="31" fill="var(--light)" stroke="var(--shade)" stroke-width="7"/></g>
        {/each}</g>
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*185)+' '+(j*0)+')'}><ellipse cx="0" cy="603" rx="66" ry="8" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(86.9% 0.116 76.9); --paper: oklch(93.9% 0.039 82.3); --ink: oklch(34.7% 0.036 235.2); --spot: oklch(53.5% 0.164 36.8); --shade: oklch(77.7% 0.031 188.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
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
    .float {animation:bob 2.22s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.34s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:rotate(6deg) translateY(23px)}}
    @keyframes turn {to {transform:rotate(-28deg)}}
  }
  
  @media(max-width:520px){.dolly{scale:.465}}
</style>
