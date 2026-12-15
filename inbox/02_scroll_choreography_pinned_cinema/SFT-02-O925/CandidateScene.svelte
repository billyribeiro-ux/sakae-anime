<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const stops = ['First frost', 'Ice rink', 'North star'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(-72+170*t)+' '+(29*Math.sin(t*6.28))+') rotate('+(16*t)+')');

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
    <header><small>Fair parade　•　25</small><h1>Snow Globe</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A glass dome full of drifting stars" role="img">
      <g transform={'translate('+(-533*t)+' 0)'}>
        {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*271)+' '+(210+j%3*65)+')'}><circle cx="48" cy="12" r="58" fill="var(--shade)" stroke="none" stroke-width="0"/><rect x="-42" y="0" width="179" height="46" rx="23" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--light)"/>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <circle cx="0" cy="0" r="195" fill="var(--light)" stroke="var(--ink)" stroke-width="8"/><path d="M-159 104L-69 -77L-7 48L89 -94L160 108Z" fill="var(--shade)" stroke="none" stroke-width="0" /><g class="swing">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*51.429)+' 0 0)'}><path d="M35 -149 41 -120 71 -123 45 -108 57 -80 35 -100 13 -80 25 -108 -1 -123 29 -120Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g><rect x="-174" y="117" width="355" height="87" rx="29" fill="var(--ink)" stroke="none" stroke-width="0" /><rect x="-123" y="153" width="241" height="19" rx="10" fill="var(--spot)" stroke="none" stroke-width="0" />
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
  main { --light:oklch(99.3% 0.004 301.4); --paper: oklch(93.1% 0.035 289.2); --ink: oklch(28.1% 0.070 283.2); --spot: oklch(53.0% 0.144 286.1); --shade: oklch(75.3% 0.103 272.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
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
    .float {animation:bob 1.50s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 1.70s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:translateY(-28px)}}
    @keyframes turn {to {transform:rotate(101deg)}}
  }
  
  @media(min-width:980px){ .dolly{scale:0.85} h1{font-size:min(6vw,10dvh)} }
</style>
