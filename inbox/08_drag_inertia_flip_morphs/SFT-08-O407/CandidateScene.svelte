<script lang="ts">
  import '@fontsource-variable/newsreader';
  const names = ["Jug", "Bowl", "Cup", "Decanter"];
  import {goto} from '$app/navigation';
  import {page} from '$app/state';
  import {tick} from 'svelte';
  const url = $derived(page.shallow?.url ?? page.url);
  const query = $derived(url.searchParams.get('shape'));
  const active = $derived(Math.max(0,names.findIndex(name=>name===query)));
  function change(index:number) {
    const next = new URL(url.href);
    next.searchParams.set('shape',names[index]);
    const update = async ()=>{
      await goto(next,{shallow:true});
      await tick();
    };
    if (!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches) void update();
    else document.startViewTransition(update);
  }
</script>

<main>
  <header><small>Estela House</small><h1>Vessels</h1></header>
  <section>
    <article>
      {#each names as name,k (name)}
        {#if k===active}
          <div style:view-transition-name={'shape-'+k}>
            <svg viewBox="0 0 240 200" aria-hidden="true">
        <path d={'M102 14h36v39c0 17 '+(27+k*14)+' 19 '+(27+k*14)+' 69Q190 186 130 190h-20Q50 186 '+(75-k*14)+' 122c0 -50 '+(27+k*14)+' -52 '+(27+k*14)+' -69Z'} fill="currentColor"/>
        {#each Array(4+k) as _,j (j)}
          <path d={'M80 '+(91+j*9)+'q40 14 80 0'} fill="none" stroke="var(--paper)" stroke-width="2"/>
        {/each}
      </svg>
          </div>
          <h2 aria-live="polite">{name}</h2>
        {/if}
      {/each}
    </article>
    <nav aria-label="Choose a view">
      {#each names as name,k (name)}
        <button onclick={()=>change(k)} aria-pressed={active===k}>
          {#if k!==active}
            <div style:view-transition-name={'shape-'+k}>
              <svg viewBox="0 0 240 200" aria-hidden="true">
        <path d={'M102 14h36v39c0 17 '+(27+k*14)+' 19 '+(27+k*14)+' 69Q190 186 130 190h-20Q50 186 '+(75-k*14)+' 122c0 -50 '+(27+k*14)+' -52 '+(27+k*14)+' -69Z'} fill="currentColor"/>
        {#each Array(4+k) as _,j (j)}
          <path d={'M80 '+(91+j*9)+'q40 14 80 0'} fill="none" stroke="var(--paper)" stroke-width="2"/>
        {/each}
      </svg>
            </div>
          {/if}
          <span>{name}</span>
        </button>
      {/each}
    </nav>
  </section>
</main>

<style>
  main {
    --paper:#f3ead9; --ink:#342d28; --key:#82371b; --on:#fff8e5; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main {padding:clamp(18px,4.5vw,78px);display:grid;gap:clamp(22px,3vw,52px);align-content:center;grid-template-columns:minmax(0,1fr)}
  header {display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap}
  small{font:600 clamp(11px,1vw,15px)/1.3 monospace;letter-spacing:.1em;text-transform:uppercase}
  svg{display:block;width:100%}
  @media(min-width:768px){main{padding-inline:6vw}}
  section{display:grid;align-items:center;gap:1.4rem}
  nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem}
  button {display:grid;gap:.35em;align-content:center;padding:.8em}
  button[aria-pressed=true]{background:var(--key);color:var(--on)}
  button svg{height:10dvh}
  article svg{height:39dvh}
  h2{font-size:clamp(1.8rem,5vw,5rem);letter-spacing:-.04em;margin:0}
  article {text-align:center;background:var(--soft);padding:1rem}
  @media(min-width:900px){section {grid-template-columns:1.5fr 1fr}button svg{height:18dvh}article svg{height:48dvh}}

  article {border-radius:44% 44% 0 0;color:var(--key)}h1{font-style:italic}button{border-radius:1.7rem}@media(min-width:900px){article{grid-column:2;grid-row:1}section{grid-template-columns:1fr 1.6fr}}
  svg{animation:open 1.2s cubic-bezier(.17,.66,.2,1) both}
  @keyframes open {from{opacity:.5;transform:rotate(-28deg)}}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
