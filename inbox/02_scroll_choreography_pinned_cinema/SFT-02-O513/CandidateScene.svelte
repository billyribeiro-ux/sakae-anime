<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type { Attachment } from 'svelte/attachments';

  const acts = ['Tree line','Forest floor','Wild roots'];
  let p = $state(0);
  const act = $derived(Math.min(2, Math.floor(p*3)));
  const anchor: Attachment<HTMLElement> = node => {
    function sync() {
      const distance = Math.max(1, node.clientHeight - innerHeight);
      p = Math.max(0, Math.min(1,-node.getBoundingClientRect().top / distance));
    }
    sync();
    window.addEventListener('scroll',sync,{ passive:true });
    window.addEventListener('resize',sync);
    return () => {
      window.removeEventListener('scroll',sync);
      window.removeEventListener('resize',sync);
    };
  };
  function advance(event: MouseEvent) {
    const frame = (event.currentTarget as Element).closest('main');
    if (!frame) return;
    const fraction = act === 2 ? 0 : act === 1 ? 1 : .5;
    const top = scrollY + frame.getBoundingClientRect().top + fraction * (frame.clientHeight - innerHeight);
    window.scrollTo({top, behavior:matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'});
  }
</script>

<main {@attach anchor} style:--p={p}>
  <section aria-label="Pine Drop">
    <header><output>0{act+1} / 03　{acts[act]}</output><button onclick={advance}>{act===2 ? 'Back ↑' : 'Next ↓'}</button></header>
    <div aria-hidden="true">
      <svg viewBox="-400 -400 800 800">
        {#each Array.from({length:16},(_,k)=>15-k) as j (j)}
          <g class="layer" transform={'rotate('+(j*119+p*-53)+') translate('+((1-2*j/15)*0)+' 0) scale('+(1.24/Math.max(.16,1+j*0.142-p*1.491))+')'} opacity={Math.max(0,Math.min(1,(.81+j*0.142-p*1.491)*2))}>
            <path d="M-311 390L-140 -36L31 390ZM-292 230L-140 -104L12 230ZM-243 48L-140 -211L-37 48Z" fill={j%3?'var(--shade)':'var(--spot)'} stroke="var(--paper)" stroke-width="4"/><path d="M-140 -165V357" stroke="var(--ink)" stroke-width="4"/>
          </g>
        {/each}
      </svg>
    </div>
    <h1>Pine<br />Drop</h1>
    <footer>Scroll to explore <span></span> {Math.round(p*100)}%</footer>
  </section>
</main>

<style>
  main { --paper: oklch(19.8% 0.055 295.8); --ink: oklch(92.5% 0.020 40.5); --spot: oklch(74.8% 0.120 359.4); --shade: oklch(67.0% 0.119 285.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:340dvh }
  section { position:sticky; top:0; height:100dvh; overflow:clip }
  header,footer { display:flex; gap:1em; justify-content:space-between; align-items:center; position:absolute; z-index:1; left:5%;right:5%; font:500 clamp(.85rem,1.2vw,1.15rem) system-ui }
  header { top:2dvh }
  footer { bottom:3dvh }
  span { flex:1; height:3px; background:linear-gradient(90deg,var(--spot) calc(var(--p)*100%),color-mix(in oklch,var(--ink) 18%,transparent) 0) }
  h1 { position:absolute; text-align:start; inset:16% 5% auto; margin:0; font-size:clamp(2.5rem,min(14vw,9dvh),6rem); line-height:.92; font-weight:inherit; paint-order:stroke fill; -webkit-text-stroke:.075em var(--paper) }
  div { position:absolute; width:100%; height:57%; top:33%; overflow:clip }
  svg { width:100%; height:100%; overflow:visible }
  @media (min-width:950px) {
    div { width:70%; right:0; top:11%; height:80% }
    h1 { inset:auto; left:4%;top:16%; font-size:min(11.8vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:drift 9s infinite alternate ease-in-out }
    @keyframes drift { from { transform:scale(.88) rotate(-4deg) } to { transform:scale(1.06) rotate(4deg) } }
  }
</style>
