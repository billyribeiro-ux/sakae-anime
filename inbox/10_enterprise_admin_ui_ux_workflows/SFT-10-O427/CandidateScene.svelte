<script lang="ts">
  import '@fontsource-variable/archivo';
  const names = ["Slow Wave", "Open Air", "Fortress", "Streetcar", "Southbound", "Snowbird"];
  const options = ["Dry", "Room", "Plate"];
  let assignment = $state([0,1,1,2,2,1]);
  let current = $state(1);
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
  <header><b>Basalt Sound</b><button class="action" onclick={open}>Find Project　⌘K</button></header>
  <h1>Mix presets</h1>
  <article>
    <nav aria-label="Project">
      {#each names as name,k (name)}
        <button aria-pressed={current===k} style:animation-delay={k*65+'ms'} onclick={()=>current=k}>
          {name} <span>{options[assignment[k]]}</span>
        </button>
      {/each}
    </nav>
    <aside>
      <small>Project　/　0{current+1}</small>
      <h2>{names[current]}</h2>
      <section>
        {#each options as option,j (option)}
          <button onclick={()=>assignment[current]=j} aria-pressed={assignment[current]===j}>{option}</button>
        {/each}
      </section>
      <p aria-live="polite">{assignment.filter(r=>r===assignment[current]).length} set to {options[assignment[current]]}</p>
    </aside>
  </article>
  <dialog {@attach node => { finder=node }} aria-label="Find Project">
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
    --paper:#fb5a23; --ink:#1b1312; --key:#1d1917; --on:#fff3bc; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Archivo Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  h2 {font:740 clamp(2rem,4vw,5rem)/1 'Archivo Variable',serif;letter-spacing:-.045em}
  dialog {padding:1.2rem;width:min(90vw,460px);color:inherit;background:var(--paper);border:1px solid var(--line)}
  dialog::backdrop {background:#0009}
  dialog button,input {display:block;width:100%;margin-bottom:.35rem}
  input {font:inherit;min-height:48px;padding:0 .6em}
  @media(min-width:768px){article{grid-template-columns:1fr 1.33fr;gap:3vw}nav button {min-height:66px}}
  nav button{border:2px solid var(--ink)} aside{border:3px solid var(--ink);background:none}h1{text-transform:uppercase}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
aside{background:#151412;color:#fff2da;border-radius:50%;aspect-ratio:1;justify-items:center;text-align:center;
background-image:repeating-radial-gradient(circle,#222 0 1px,transparent 1px 5px);--key:#fc5127}
section button {color:#fff2da;border-color:#888}
aside button[aria-pressed=true]{--on:#100f0e}
h1 {font-size:clamp(2.8rem,5vw,8rem)}
nav button {font-weight:800;text-transform:uppercase}
@media(min-width:768px){aside{padding:1.3rem;max-width:50dvh;width:100%;justify-self:center}article{grid-template-columns:1fr 1fr}}
main{grid-template-columns:minmax(0,1fr);gap:1.2rem}
aside{min-width:0;padding:2.1rem 1.2rem;gap:.7rem;width:100%}
section{justify-content:center}
@media(max-width:767px){nav{grid-template-columns:repeat(2,minmax(0,1fr))}nav button{font-size:.84em;padding:.35em;display:grid;text-align:left}}

</style>
