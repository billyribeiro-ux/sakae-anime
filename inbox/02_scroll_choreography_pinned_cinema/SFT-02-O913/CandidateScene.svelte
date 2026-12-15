<script lang="ts">
  import '@fontsource-variable/newsreader';
  const stops = ['Library', 'Stone steps', 'Dock'];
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
    <header><small>Fair parade　•　13</small><h1>Book Barque</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A paper boat carrying an open storybook" role="img">
      <g transform={'translate('+(-449*t)+' 0)'}>
        {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*292)+' '+(j*0)+')'}><path d="M-182 655Q-11 59 172 655Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*169)+' '+(j*0)+')'}><path d="M-16 663Q25 599 72 660T156 658V713H-16Z" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <g class="swing"><path d="M0 -151Q103 -227 207 -152V7Q45 -27 0 16Q-71 -22 -183 0V-167Q-70 -198 0 -151" fill="var(--light)" stroke="var(--ink)" stroke-width="7" /><path d="M0 -146V-6" fill="none" stroke="var(--ink)" stroke-width="5" />{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*-30)+')'}><path d="M25 -12Q110 -45 172 -21M-39 -19Q-113 -46 -157 -18" fill="none" stroke="var(--spot)" stroke-width="5" /></g>
        {/each}</g><path d="M-248 -11H246L107 123H-112Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="8" /><path d="M-247 -12L108 122H-111" fill="var(--shade)" stroke="var(--ink)" stroke-width="7" />
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*211)+' '+(j*0)+')'}><ellipse cx="0" cy="620" rx="96" ry="14" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(98.5% 0.018 89.4); --paper: oklch(92.1% 0.030 85.6); --ink: oklch(30.1% 0.024 94.0); --spot: oklch(58.5% 0.127 60.5); --shade: oklch(76.5% 0.067 91.8);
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
    .float {animation:bob 1.50s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 1.70s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:translateY(22px) rotate(-8deg)}}
    @keyframes turn {to {transform:scaleX(.69)}}
  }
  
</style>
