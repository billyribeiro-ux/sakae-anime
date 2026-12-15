<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const stops = ['Beach', 'Sea wall', 'Lighthouse'];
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
    <header><small>Fair parade　•　05</small><h1>Sea Glass</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A silver seahorse with an iridescent crest" role="img">
      <g transform={'translate('+(-393*t)+' 0)'}>
        {#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*169)+' '+(j*0)+')'}><path d="M-16 663Q25 599 72 660T156 658V713H-16Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--shade)"/>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <g class="swing">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*-5)+' '+(j*58)+')'}><path d="M-69 -146L-173 -162L-114 -88Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g><path d="M57 145C42 213 -117 192 -71 100S-98 17 -89 -93C-86 -238 102 -209 95 -103L195 -81V-32L53 -42Q133 43 -28 110Q-39 155 57 145Z" fill="var(--ink)" stroke="var(--spot)" stroke-width="8" /><circle cx="31" cy="-124" r="23" fill="var(--paper)" stroke="none" stroke-width="0"/>{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*4)+' '+(j*26)+')'}><rect x="-82" y="-43" width="94" height="10" rx="4" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:22},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*107)+' '+(j*0)+')'}><circle cx="0" cy="590" r="23" fill="none" stroke="var(--spot)" stroke-width="5"/></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(86.9% 0.096 67.0); --paper: oklch(30.4% 0.053 247.2); --ink: oklch(96.7% 0.025 209.3); --spot: oklch(90.2% 0.148 169.2); --shade: oklch(58.7% 0.069 241.0);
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
    .float {animation:bob 1.50s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.98s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:translateY(51px)}}
    @keyframes turn {to {transform:rotate(22deg)}}
  }
  
  @media(min-width:980px){ .dolly{scale:0.85} h1{font-size:min(6vw,10dvh)} }
</style>
