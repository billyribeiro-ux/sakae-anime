<script lang="ts">
  import '@fontsource-variable/fraunces';
  const stops = ['Hedge', 'Rose beds', 'Vine tunnel'];
  let y = $state(0);
  let h = $state(1);
  const distance = $derived(Math.max(0,Math.min(1,y/(2*Math.max(h,1)))));
  const stop = $derived(Math.round(distance*2));
  let quiet = $state(false);
  const t = $derived(quiet ? stop/2 : distance);
  const crossing = $derived('translate('+(-72+170*t)+' '+(66*Math.sin(t*6.28))+') rotate('+(16*t)+')');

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
    <header><small>Fair parade　•　08</small><h1>Rose Beetle</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A winged beetle in scarlet and jet" role="img">
      <g transform={'translate('+(-414*t)+' 0)'}>
        {#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*206)+' '+(j*0)+')'}><rect x="0" y="509" width="14" height="157" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /><ellipse cx="7" cy="428" rx="72" ry="127" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <circle cx="0" cy="-121" r="82" fill="var(--ink)" stroke="none" stroke-width="0"/><ellipse cx="0" cy="28" rx="140" ry="186" fill="var(--ink)" stroke="none" stroke-width="0"/><g class="swing">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*182)+' '+(j*0)+')'}><ellipse cx="-91" cy="21" rx="88" ry="161" fill="var(--spot)" stroke="var(--ink)" stroke-width="9"/><circle cx="-84" cy="-24" r="25" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="-117" cy="56" r="27" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}</g>{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*62)+' '+(j*0)+')'}><circle cx="-31" cy="-158" r="15" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}<path d="M-54 -169L-133 -234M54 -169L133 -234" fill="none" stroke="var(--ink)" stroke-width="8" />
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*151)+' '+(j*0)+')'}><path d="M0 590 14 616 44 616 29 641 44 666 14 666 0 692 -14 666 -44 666 -29 641 -44 616 -15 616Z" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(81.1% 0.150 76.9); --paper: oklch(91.1% 0.074 114.5); --ink: oklch(26.8% 0.024 107.9); --spot: oklch(64.6% 0.205 31.0); --shade: oklch(76.1% 0.125 129.4);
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
    .float {animation:bob 2.58s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.02s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:rotate(-17deg)}}
    @keyframes turn {to {transform:scaleX(1.32)}}
  }
  
  @media(min-width:980px){.dolly{scale:.82}header{text-align:left}}
</style>
