<script lang="ts">
  import '@fontsource-variable/newsreader';
  const stops = ['Strings', 'Duet', 'Coda'];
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
    <header><small>Fair parade　•　23</small><h1>Silver Harp</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A harp with finely plucked strings" role="img">
      <g transform={'translate('+(-519*t)+' 0)'}>
        {#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*177)+' '+(j*0)+')'}><path d="M41 663Q-46 295 151 241Q235 326 149 660" fill="none" stroke="var(--shade)" stroke-width="15" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <g class="swing">{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*30)+' '+(j*0)+')'}><path d="M-112 -119V146" fill="none" stroke="var(--spot)" stroke-width="6" /></g>
        {/each}</g><path d="M-173 -175L-151 172H155Q-21 74 151 -175Q4 -80 -173 -175Z" fill="none" stroke="var(--ink)" stroke-width="23" /><rect x="-187" y="151" width="395" height="44" rx="9" fill="var(--spot)" stroke="none" stroke-width="0" />
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*219)+' '+(j*0)+')'}><ellipse cx="0" cy="656" rx="90" ry="13" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(94.8% 0.083 95.0); --paper: oklch(89.6% 0.026 76.8); --ink: oklch(33.4% 0.031 312.7); --spot: oklch(53.4% 0.098 54.5); --shade: oklch(79.5% 0.048 78.7);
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.98s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:rotate(7deg)}}
    @keyframes turn {to {transform:skewX(-8deg)}}
  }
  
  @media(min-width:980px){ .dolly{scale:0.85} h1{font-size:min(6vw,10dvh)} }
</style>
