<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const stops = ['Bell lane', 'Plaza', 'North face'];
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
    <header><small>Fair parade　•　16</small><h1>City Clock</h1></header>
    <svg viewBox="0 0 1200 860" preserveAspectRatio="xMidYMid slice" aria-label="A clock tower with turning gold hands" role="img">
      <g transform={'translate('+(-470*t)+' 0)'}>
        {#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*147)+' '+(j*0)+')'}><rect x="0" y="310" width="93" height="340" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" />{#each Array.from({length:2},(_,index)=>index) as q (q)}
          <g transform={'translate('+(q*42)+' '+(q*0)+')'}><rect x="13" y="334" width="24" height="193" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        {/each}
      </g>
      <g transform="translate(600 452)">
        <g class="dolly">
          <g transform={crossing}>
            <g class="float">
              <rect x="-133" y="-126" width="266" height="302" rx="20" fill="var(--ink)" stroke="var(--paper)" stroke-width="11" /><path d="M-165 -121H165L0 -247Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="9" /><circle cx="0" cy="0" r="109" fill="var(--paper)" stroke="none" stroke-width="0"/>{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*30.0)+' 0 0)'}><rect x="-4" y="-104" width="9" height="18" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="swing"><path d="M-72 0H0V-71" fill="none" stroke="var(--spot)" stroke-width="18" /><circle cx="0" cy="0" r="18" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
            </g>
          </g>
        </g>
      </g>
      <g transform={'translate('+(-840*t)+' 0)'}>{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*181)+' '+(j*0)+')'}><rect x="0" y="619" width="144" height="12" rx="1" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
    <footer>
      <output>0{stop+1} / 03<br/><strong>{stops[stop]}</strong></output>
      <button onclick={onward}>{stop===2?'Replay ↺':'Next stop ↓'}</button>
    </footer>
  </section>
</main>

<style>
  main { --light:oklch(96.7% 0.007 97.4); --paper: oklch(24.6% 0.007 67.5); --ink: oklch(90.0% 0.075 85.2); --spot: oklch(73.1% 0.158 51.3); --shade: oklch(44.5% 0.036 73.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
    @keyframes bob {to {transform:translateY(-19px)}}
    @keyframes turn {to {transform:rotate(145deg)}}
  }
  
  @media(min-width:980px){ .dolly{scale:0.85} h1{font-size:min(6vw,10dvh)} }
</style>
