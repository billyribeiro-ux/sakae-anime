<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const stops = ['Studio', 'South tower', 'Beacon'];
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
    <header><small>Fair parade　•　19</small><h1>Signal Van</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A transit van fitted with a satellite dish" role="img">
      <g transform={'translate('+(-491*t)+' 0)'}>
        {#each Array.from({length:18},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*111)+' '+(j*0)+')'}><rect x="0" y="244" width="12" height="445" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /><path d="M9 244L122 278L9 323Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:34},(_,index)=>index) as j (j)}
          <circle cx={j*177%1890} cy={207+j*223%459} r={4+j%6} fill="var(--shade)"/>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <path d="M-212 -51H105L214 37V106H-212Z" fill="var(--ink)" stroke="none" stroke-width="0" /><path d="M57 -24H103L175 27H57Z" fill="var(--shade)" stroke="none" stroke-width="0" /><rect x="-183" y="-10" width="189" height="71" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /><circle cx="-107" cy="99" r="63" fill="var(--paper)" stroke="var(--ink)" stroke-width="12"/><g class="axle">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' -107 99)'}><path d="M-107 38V99" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}</g><circle cx="-107" cy="99" r="18" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="133" cy="99" r="63" fill="var(--paper)" stroke="var(--ink)" stroke-width="12"/><g class="axle">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 133 99)'}><path d="M133 38V99" fill="none" stroke="var(--ink)" stroke-width="8" /></g>
        {/each}</g><circle cx="133" cy="99" r="18" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="swing"><path d="M-191 -204L58 -108Q-93 18 -191 -204" fill="var(--spot)" stroke="var(--ink)" stroke-width="9" /><path d="M-79 -145L-50 -224" fill="none" stroke="var(--ink)" stroke-width="7" /><circle cx="-50" cy="-224" r="17" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:19},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*113)+' '+(j*0)+')'}><path d="M0 612L68 637L0 664Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(64.2% 0.252 4.3); --paper: oklch(20.2% 0.045 291.8); --ink: oklch(94.1% 0.006 239.8); --spot: oklch(94.5% 0.188 112.7); --shade: oklch(43.1% 0.104 281.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
    .float {animation:bob 2.22s ease-in-out infinite alternate}
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 1.70s cubic-bezier(.36,0,.45,1) infinite alternate}
    @keyframes bob {to {transform:rotate(-3deg)}}
    @keyframes turn {to {transform:rotate(17deg)}}
  }
  
  @media(prefers-reduced-motion:no-preference) {
    .axle{transform-box:fill-box;transform-origin:center;animation:roll 4s linear infinite}
    @keyframes roll{to{transform:rotate(360deg)}}
  }
  @media(min-width:980px){.dolly{scale:.89}}
  @media(min-width:980px){ .dolly{scale:0.78} h1{font-size:min(6vw,10dvh)} }
</style>
