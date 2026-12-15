<script lang="ts">
  import '@fontsource-variable/archivo';
  const stops = ['Depot', 'East mall', 'Red arch'];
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
    <header><small>Fair parade　•　02</small><h1>Bike Ballet</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A circus bicycle carrying a bouquet of flags" role="img">
      <g transform={'translate('+(-372*t)+' 0)'}>
        {#each Array.from({length:18},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*111)+' '+(j*0)+')'}><rect x="0" y="244" width="12" height="445" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /><path d="M9 244L122 278L9 323Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <path d="M-131 85L-45 -68L57 84L144 -23L-21 -47L-146 85L57 84M131 -72L197 91M99 -77H167M-95 -83H-5" fill="none" stroke="var(--ink)" stroke-width="15" /><circle cx="-131" cy="85" r="63" fill="var(--paper)" stroke="var(--ink)" stroke-width="12"/><g class="axle">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' -131 85)'}><path d="M-131 24V85" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}</g><circle cx="-131" cy="85" r="18" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="197" cy="91" r="63" fill="var(--paper)" stroke="var(--ink)" stroke-width="12"/><g class="axle">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 197 91)'}><path d="M197 30V91" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}</g><circle cx="197" cy="91" r="18" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="swing"><path d="M-49 -48V-208L110 -161L-49 -113Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="6" /></g>
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*161)+' '+(j*0)+')'}><rect x="0" y="658" width="105" height="13" rx="2" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(48.6% 0.152 263.5); --paper: oklch(94.6% 0.055 84.0); --ink: oklch(24.9% 0.048 261.2); --spot: oklch(58.9% 0.212 29.8); --shade: oklch(81.5% 0.144 72.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
    .swing {transform-box:fill-box;transform-origin:bottom left;animation:turn 2.02s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:translateY(-16px)}}
    @keyframes turn {to {transform:skewX(8deg)}}
  }
  
  @media(prefers-reduced-motion:no-preference) {
    .axle{transform-box:fill-box;transform-origin:center;animation:roll 4s linear infinite}
    @keyframes roll{to{transform:rotate(360deg)}}
  }
  @media(min-width:980px){.dolly{scale:.89}}
</style>
