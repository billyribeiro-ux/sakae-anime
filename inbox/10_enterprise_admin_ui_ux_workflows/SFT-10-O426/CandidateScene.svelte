<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const names = ["Rue de la Paix", "Langstrasse", "Flinders Lane", "Rue Oberkampf", "Warren Street", "Waterloo"];
  const options = ["Guest", "Member", "Owner"];
  let assignment = $state([0,1,1,2,2,1]);
  let current = $state(0);
  let term = $state('');
  let finder:HTMLDialogElement | undefined;
  const hits = $derived(names.filter(n=>n.toLowerCase().includes(term.toLowerCase())));
  function open() {
    term='';
    finder?.showModal();
  }
  function shortcut(event:KeyboardEvent) {
    if ((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k') {
      event.preventDefault();
      open();
    }
  }
</script>

<svelte:window onkeydown={shortcut}/>
<main>
  <header><b>Cobalt Hub</b><button class="action" onclick={open}>Find Site　⌘K</button></header>
  <h1>Location access</h1>
  <article>
    <nav aria-label="Site">
      {#each names as name,k (name)}
        <button aria-pressed={current===k} style:animation-delay={k*65+'ms'} onclick={()=>current=k}>
          {name} <span>{options[assignment[k]]}</span>
        </button>
      {/each}
    </nav>
    <aside>
      <small>Site　/　0{current+1}</small>
      <h2>{names[current]}</h2>
      <section>
        {#each options as option,j (option)}
          <button onclick={()=>assignment[current]=j} aria-pressed={assignment[current]===j}>{option}</button>
        {/each}
      </section>
      <p aria-live="polite">{assignment.filter(r=>r===assignment[current]).length} set to {options[assignment[current]]}</p>
    </aside>
  </article>
  <dialog {@attach node => { finder=node }} aria-label="Find Site">
    <input type="search" placeholder="Search names" aria-label="Search names" bind:value={term}/>
    {#each hits as result (result)}
      <button onclick={()=>{current=names.indexOf(result);finder?.close()}}>{result}</button>
    {:else}
      <p>No matches</p>
    {/each}
    <button class="action" onclick={()=>finder?.close()}>Close</button>
  </dialog>
</main>

<style>
  main {
    --paper:#0c1624; --ink:#e4eeff; --key:#9cd8ff; --on:#17172a; --wash:#34539f; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Plus Jakarta Sans Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main {padding:clamp(18px,4vw,68px);display:grid;align-content:center;gap:clamp(20px,4vh,42px)}
  header {display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:1.2rem}
  header b {font:700 1.1rem system-ui;letter-spacing:-.045em}
  small {font:600 .72rem/1.3 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
  button[aria-pressed=true],.action {color:var(--on);background:var(--key);border-color:transparent}
  h2,p {margin:0}

  @keyframes arrive {from {transform:translateY(16px);opacity:.45}}
  @media (min-width:768px){main {padding-inline:6vw}}

  article {display:grid;gap:16px}
  nav,aside {display:grid;gap:.40rem}
  nav button {display:flex;justify-content:space-between;align-items:center;animation:arrive .95s ease backwards}
  aside {background:var(--soft);padding:clamp(22px,4vw,72px);align-content:center;gap:1.15rem}
  section {display:flex;gap:.3rem;flex-wrap:wrap}
  section button {padding:0 .6em}
  h2 {font:740 clamp(2rem,4vw,5rem)/1 'Plus Jakarta Sans Variable',serif;letter-spacing:-.045em}
  dialog {padding:1.2rem;width:min(90vw,460px);color:inherit;background:var(--paper);border:1px solid var(--line)}
  dialog::backdrop {background:#0009}
  dialog button,input {display:block;width:100%;margin-bottom:.35rem}
  input {font:inherit;min-height:48px;padding:0 .6em}
  @media(min-width:768px){article{grid-template-columns:1fr 1.33fr;gap:3vw}nav button {min-height:66px}}
  button{border-radius:40px}aside{border-radius:2.5rem 2.5rem 0 0;background:linear-gradient(140deg,var(--soft),var(--paper) 52%,var(--wash))}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:radial-gradient(circle at 30% 28%,#1b324b,#050910);gap:1em}
nav{grid-template-columns:1fr 1fr}nav button {flex-direction:column;gap:.5em;padding:.7em;font-weight:700}
nav button span{font-size:.8em;font-weight:400}
aside{grid-row:1;border-radius:0;background:#ace3f5;--key:#102739;--on:#d7f3ff;color:#122735}
aside button {border-color:#738896}
aside::after{content:"";height:53px;background:repeating-linear-gradient(-28deg,transparent 0 8px,#122735 8px 12px);clip-path:polygon(0 88%,25% 53%,30% 65%,63% 0,71% 39%,91% 32%,100% 100%,0% 100%)}
@media(min-width:768px){nav button{min-height:124px;justify-content:center}}
</style>
