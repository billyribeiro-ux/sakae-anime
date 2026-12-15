<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const stops = ['Reef', 'Grotto', 'Glow bay'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(61-170*t)+' '+(-22*Math.sin(t*Math.PI))+') rotate('+(8*Math.sin(t*11))+')');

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
    <header><small>Fair parade　•　10</small><h1>Star Jelly</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A translucent jellyfish with dancing ribbons" role="img">
      <g transform={'translate('+(-428*t)+' 0)'}>
        {#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--light)"/>
        {/each}{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*169)+' '+(j*0)+')'}><path d="M-16 663Q25 599 72 660T156 658V713H-16Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*54)+' '+(j*0)+')'}><path d="M-136 -9Q-198 37 -136 91T-120 206" fill="none" stroke="var(--spot)" stroke-width="21" /></g>
        {/each}</g><path d="M-216 0C-216 -276 217 -276 217 0Z" fill="var(--shade)" stroke="var(--ink)" stroke-width="8" />{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*65)+' '+(j*0)+')'}><path d="M-130 -79 -124 -56 -101 -50 -124 -44 -130 -21 -136 -44 -159 -50 -136 -56Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:22},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*111)+' '+(j*0)+')'}><circle cx="0" cy="621" r="16" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(80.5% 0.122 190.4); --paper: oklch(21.3% 0.076 288.4); --ink: oklch(97.3% 0.007 304.2); --spot: oklch(81.6% 0.143 331.7); --shade: oklch(62.0% 0.175 276.4);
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
  section { height:100dvh;box-sizing:border-box;position:sticky;top:0;overflow:clip;display:flex;flex-direction:column;justify-content:space-between;padding:5dvh 5vw;isolation:isolate;text-align:center;header{align-self:center;background:var(--paper);padding:.6rem 3rem;border-radius:50%} }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.66s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:translateY(-23px) scale(.92)}}
    @keyframes turn {to {transform:skewX(-18deg)}}
  }
  
  @media(min-width:980px){ .dolly{scale:0.85} h1{font-size:min(6vw,10dvh)} }
</style>
