<script lang="ts">
  import '@fontsource-variable/unbounded';
  const stops = ['Post box', 'Sorting bay', 'Airstrip'];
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
    <header><small>Fair parade　•　04</small><h1>Rocket Mail</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="An envelope with striped rocket fins" role="img">
      <g transform={'translate('+(-386*t)+' 0)'}>
        {#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--shade)"/>
        {/each}{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*162)+' '+(j*0)+')'}><rect x="0" y="250" width="165" height="398" rx="78" fill="none" stroke="var(--shade)" stroke-width="9" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <g class="swing">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*-13)+' '+(j*55)+')'}><path d="M-262 -68H-75L-84 -38Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g><rect x="-159" y="-112" width="345" height="223" rx="8" fill="var(--spot)" stroke="var(--ink)" stroke-width="10" /><path d="M-159 -112L28 22L186 -112" fill="var(--paper)" stroke="var(--ink)" stroke-width="9" /><path d="M141 26 150 43 167 34 164 54 183 56 169 70 183 84 164 86 167 106 150 97 141 114 132 97 115 106 118 86 99 84 113 70 99 56 118 54 115 34 132 43Z" fill="var(--ink)" stroke="none" stroke-width="0" />
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*160)+' '+(j*0)+')'}><rect x="0" y="646" width="76" height="21" rx="3" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(84.8% 0.189 135.7); --paper: oklch(41.0% 0.218 280.7); --ink: oklch(97.7% 0.061 106.5); --spot: oklch(66.6% 0.221 30.3); --shade: oklch(66.2% 0.172 293.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
    .float {animation:bob 2.58s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.66s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:rotate(-12deg)}}
    @keyframes turn {to {transform:scaleX(.51)}}
  }
  
</style>
