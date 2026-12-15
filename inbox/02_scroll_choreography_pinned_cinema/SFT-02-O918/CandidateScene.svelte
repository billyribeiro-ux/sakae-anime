<script lang="ts">
  import '@fontsource-variable/fraunces';
  const stops = ['Seeds', 'Garden', 'Flower arch'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(-120+245*t)+' '+(40*Math.sin(t*6.28))+') rotate('+(10*Math.sin(t*6.28))+')');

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
    <header><small>Fair parade　•　18</small><h1>Clover Cart</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A garland of fresh clover on a farm cart" role="img">
      <g transform={'translate('+(-484*t)+' 0)'}>
        {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*271)+' '+(210+j%3*65)+')'}><circle cx="48" cy="12" r="58" fill="var(--shade)" stroke="none" stroke-width="0"/><rect x="-42" y="0" width="179" height="46" rx="23" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*206)+' '+(j*0)+')'}><rect x="0" y="509" width="14" height="157" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /><ellipse cx="7" cy="428" rx="72" ry="127" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <g class="swing">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*90.0)+' 0 0)'}><circle cx="0" cy="-103" r="91" fill="var(--spot)" stroke="var(--paper)" stroke-width="5"/></g>
        {/each}</g><circle cx="0" cy="0" r="32" fill="var(--light)" stroke="none" stroke-width="0"/><path d="M-225 58H225L167 151H-139Z" fill="var(--ink)" stroke="none" stroke-width="0" /><circle cx="-108" cy="157" r="63" fill="var(--paper)" stroke="var(--ink)" stroke-width="12"/><g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' -108 157)'}><path d="M-108 96V157" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}</g><circle cx="-108" cy="157" r="18" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="114" cy="157" r="63" fill="var(--paper)" stroke="var(--ink)" stroke-width="12"/><g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 114 157)'}><path d="M114 96V157" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}</g><circle cx="114" cy="157" r="18" fill="var(--spot)" stroke="none" stroke-width="0"/>
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*242)+' '+(j*0)+')'}><path d="M0 610 14 632 40 633 28 656 40 679 14 680 0 702 -14 680 -40 679 -28 656 -40 633 -14 632Z" fill="var(--light)" stroke="none" stroke-width="0" /><circle cx="0" cy="656" r="14" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(93.4% 0.138 101.1); --paper: oklch(95.9% 0.042 113.0); --ink: oklch(36.0% 0.061 133.5); --spot: oklch(66.3% 0.157 134.3); --shade: oklch(84.2% 0.104 124.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { min-height:300dvh }
  section { height:100dvh;box-sizing:border-box;position:sticky;top:0;overflow:clip;display:flex;flex-direction:column;justify-content:space-between;padding:5dvh 5vw;isolation:isolate;text-align:left }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 3.30s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:translateY(-25px)}}
    @keyframes turn {to {transform:rotate(77deg)}}
  }
  
</style>
