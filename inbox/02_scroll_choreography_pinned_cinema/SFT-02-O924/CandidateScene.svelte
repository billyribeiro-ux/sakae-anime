<script lang="ts">
  import '@fontsource-variable/unbounded';
  const stops = ['Closed', 'Surprise', 'Curtain'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(30-115*t)+' '+(-12*t)+') rotate('+(-4*Math.sin(t*9))+')');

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
    <header><small>Fair parade　•　24</small><h1>Jack Box</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A toy jack with an accordion spring" role="img">
      <g transform={'translate('+(-526*t)+' 0)'}>
        {#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--ink)"/>
        {/each}{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*259)+' '+(j*0)+')'}><path d="M0 621L148 377L252 621Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <rect x="-164" y="0" width="329" height="193" rx="5" fill="var(--shade)" stroke="var(--ink)" stroke-width="9" /><g class="swing"><path d="M-69 21L97 -44L-89 -75L76 -139" fill="none" stroke="var(--ink)" stroke-width="22" /><circle cx="0" cy="-169" r="96" fill="var(--light)" stroke="var(--ink)" stroke-width="8"/>{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*81)+' '+(j*0)+')'}><circle cx="-41" cy="-184" r="11" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}<circle cx="0" cy="-150" r="28" fill="var(--spot)" stroke="none" stroke-width="0"/></g><path d="M0 11 16 64 68 44 37 90 85 117 30 122 38 176 0 136 -38 176 -30 122 -85 117 -37 90 -68 44 -16 64Z" fill="var(--paper)" stroke="none" stroke-width="0" />
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*219)+' '+(j*0)+')'}><path d="M0 628L106 675L215 628Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(97.6% 0.034 92.3); --paper: oklch(90.1% 0.185 105.2); --ink: oklch(22.5% 0.049 304.9); --spot: oklch(60.7% 0.210 28.1); --shade: oklch(53.9% 0.221 292.5);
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 3.30s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:skewX(-7deg)}}
    @keyframes turn {to {transform:translateY(74px) scaleY(.8)}}
  }
  
  @media(min-width:980px){ .dolly{scale:0.78} h1{font-size:min(6vw,10dvh)} }
</style>
