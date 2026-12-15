<script lang="ts">
  import '@fontsource-variable/fraunces';
  import type { Attachment } from 'svelte/attachments';

  const acts = ['Bud scales','Green shoots','Leaf canopy'];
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
  <section aria-label="Inside Spring">
    <header><output>0{act+1} / 03　{acts[act]}</output><button onclick={advance}>{act===2 ? 'Back ↑' : 'Next ↓'}</button></header>
    <div aria-hidden="true">
      <svg viewBox="-400 -400 800 800">
        {#each Array.from({length:17},(_,k)=>16-k) as j (j)}
          <g class="layer" transform={'rotate('+(j*138+p*-53)+') translate('+((1-2*j/16)*0)+' 0) scale('+(1.24/Math.max(.16,1+j*0.142-p*1.590))+')'} opacity={Math.max(0,Math.min(1,(.81+j*0.142-p*1.590)*2))}>
            <path d="M-26 0Q-231 -262 0 -324Q164 -72 -26 0" stroke="var(--paper)" stroke-width="5" fill={j%2?'var(--spot)':'var(--shade)'}/><path d="M-26 0L-3 -283" stroke="var(--ink)" stroke-width="3"/>
          </g>
        {/each}
      </svg>
    </div>
    <h1>Inside<br />Spring</h1>
    <footer>Scroll to explore <span></span> {Math.round(p*100)}%</footer>
  </section>
</main>

<style>
  main { --paper: oklch(88.0% 0.054 117.8); --ink: oklch(32.3% 0.055 144.2); --spot: oklch(53.5% 0.157 34.7); --shade: oklch(60.9% 0.113 132.1);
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
  h1 { position:absolute; text-align:center; inset:14% 5% auto; margin:0; font-size:clamp(2.5rem,min(14vw,9dvh),6rem); line-height:.92; font-weight:inherit; paint-order:stroke fill; -webkit-text-stroke:.075em var(--paper) }
  div { position:absolute; width:100%; height:57%; top:33%; overflow:clip }
  svg { width:100%; height:100%; overflow:visible }
  @media (min-width:950px) {
    div { width:70%; left:15%; top:11%; height:80% }
    h1 { inset:auto; left:5%;top:9%; font-size:min(7.8vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:drift 6s infinite alternate ease-in-out }
    @keyframes drift { from { transform:scale(.88) rotate(-4deg) } to { transform:scale(1.06) rotate(4deg) } }
  }
</style>
