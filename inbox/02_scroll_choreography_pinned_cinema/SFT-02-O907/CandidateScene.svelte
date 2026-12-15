<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const stops = ['West pond', 'Reeds', 'Headwaters'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(30-115*t)+' '+(-68*t)+') rotate('+(-4*Math.sin(t*9))+')');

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
    <header><small>Fair parade　•　07</small><h1>Cloud Carp</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A kite shaped like a carp trailing rippling fins" role="img">
      <g transform={'translate('+(-407*t)+' 0)'}>
        {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*271)+' '+(210+j%3*65)+')'}><circle cx="48" cy="12" r="58" fill="var(--shade)" stroke="none" stroke-width="0"/><rect x="-42" y="0" width="179" height="46" rx="23" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="740" cy="378" r="139" fill="var(--spot)" stroke="none" stroke-width="0"/>
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <g class="swing"><path d="M-92 -28L-258 -123Q-190 0 -253 100L-85 27Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g><ellipse cx="33" cy="0" rx="187" ry="103" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="151" cy="-11" r="31" fill="var(--paper)" stroke="none" stroke-width="0"/><circle cx="161" cy="-17" r="18" fill="var(--ink)" stroke="none" stroke-width="0"/>{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*44)+' '+(j*0)+')'}><path d="M-59 -81Q-129 0 -59 81" fill="none" stroke="var(--paper)" stroke-width="6" /></g>
        {/each}
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*169)+' '+(j*0)+')'}><path d="M-16 663Q25 599 72 660T156 658V713H-16Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(77.1% 0.154 67.6); --paper: oklch(93.0% 0.018 81.3); --ink: oklch(30.3% 0.045 206.6); --spot: oklch(56.7% 0.189 30.5); --shade: oklch(83.0% 0.040 74.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { min-height:300dvh }
  section { height:100dvh;box-sizing:border-box;position:sticky;top:0;overflow:clip;display:flex;flex-direction:column;justify-content:space-between;padding:5dvh 5vw;isolation:isolate;text-align:left;header{border-left:.6em solid var(--spot);padding-left:2vw} }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 1.70s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:translateY(-46px) rotate(-14deg)}}
    @keyframes turn {to {transform:skewY(30deg)}}
  }
  
</style>
