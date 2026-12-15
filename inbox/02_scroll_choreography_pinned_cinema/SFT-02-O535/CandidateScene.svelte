<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import type { Attachment } from 'svelte/attachments';

  const acts = ['Shower','Hail','Aurora'];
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
  <section aria-label="Purple Rain">
    <header><output>0{act+1} / 03　{acts[act]}</output><button onclick={advance}>{act===2 ? 'Back ↑' : 'Next ↓'}</button></header>
    <div aria-hidden="true">
      <svg viewBox="-400 -400 800 800">
        {#each Array.from({length:21},(_,k)=>20-k) as j (j)}
          <g class="layer" transform={'rotate('+(j*0+p*0)+') translate('+((1-2*j/20)*292)+' 0) scale('+(1.24/Math.max(.16,1+j*0.142-p*1.988))+')'} opacity={Math.max(0,Math.min(1,(.81+j*0.142-p*1.988)*2))}>
            <g transform={'translate(0 '+(138*Math.sin(4*j))+') rotate(33)'}><rect x="-40" y="-452" rx="39" width="80" height={217+j*18} fill={j%2?'var(--spot)':'var(--shade)'}/><path d="M-7 129V353" stroke="var(--ink)" stroke-width="3"/></g>
          </g>
        {/each}
      </svg>
    </div>
    <h1>Purple<br />Rain</h1>
    <footer>Scroll to explore <span></span> {Math.round(p*100)}%</footer>
  </section>
</main>

<style>
  main { --paper: oklch(22.7% 0.067 288.9); --ink: oklch(97.2% 0.019 196.8); --spot: oklch(92.4% 0.106 197.7); --shade: oklch(70.4% 0.167 314.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
  h1 { position:absolute; text-align:start; inset:67% 5% auto; margin:0; font-size:clamp(2.5rem,min(14vw,9dvh),6rem); line-height:.92; font-weight:inherit; paint-order:stroke fill; -webkit-text-stroke:.075em var(--paper) }
  div { position:absolute; width:100%; height:57%; top:12%; overflow:clip }
  svg { width:100%; height:100%; overflow:visible }
  @media (min-width:950px) {
    div { width:70%; right:4%; top:11%; height:80% }
    h1 { inset:auto; left:6%;bottom:16%; font-size:min(7.8vw,17dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    svg { animation:drift 10s infinite alternate ease-in-out }
    @keyframes drift { from { transform:scale(.88) rotate(0deg) } to { transform:scale(1.06) rotate(0deg) } }
  }
</style>
