<script lang="ts">
  import '@fontsource-variable/newsreader';
  const names = ["Clay studies", "Motifs", "Blueprints", "Frescoes", "Metalwork", "Wax forms"];
  const options = ["Draft", "Review", "Public"];
  let assignment = $state([0,1,1,2,2,1]);
  let current = $state(2);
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
  <header><b>Vicenza Art</b><button class="action" onclick={open}>Find Collection　⌘K</button></header>
  <h1>Exhibits</h1>
  <article>
    <nav aria-label="Collection">
      {#each names as name,k (name)}
        <button aria-pressed={current===k} style:animation-delay={k*65+'ms'} onclick={()=>current=k}>
          {name} <span>{options[assignment[k]]}</span>
        </button>
      {/each}
    </nav>
    <aside>
      <small>Collection　/　0{current+1}</small>
      <h2>{names[current]}</h2>
      <section>
        {#each options as option,j (option)}
          <button onclick={()=>assignment[current]=j} aria-pressed={assignment[current]===j}>{option}</button>
        {/each}
      </section>
      <p aria-live="polite">{assignment.filter(r=>r===assignment[current]).length} set to {options[assignment[current]]}</p>
    </aside>
  </article>
  <dialog {@attach node => { finder=node }} aria-label="Find Collection">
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
    --paper:#eee7d9; --ink:#242f2f; --key:#185a5a; --on:#fff6d6; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:490 clamp(2.45rem,7vw,7rem)/.98 'Newsreader Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  h2 {font:490 clamp(2rem,4vw,5rem)/1 'Newsreader Variable',serif;letter-spacing:-.045em}
  dialog {padding:1.2rem;width:min(90vw,460px);color:inherit;background:var(--paper);border:1px solid var(--line)}
  dialog::backdrop {background:#0009}
  dialog button,input {display:block;width:100%;margin-bottom:.35rem}
  input {font:inherit;min-height:48px;padding:0 .6em}
  @media(min-width:768px){article{grid-template-columns:1fr 1.33fr;gap:3vw}nav button {min-height:66px}}
  aside{grid-row:1;grid-column:1}nav button {border:0;border-bottom:1px solid var(--line)}h2{font-style:italic}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#eeeadc}
aside{position:relative;isolation:isolate;background:#603137;color:#fff0cc;overflow:hidden;border-radius:8rem 8rem 0 0;padding-top:4.5em}
aside::before{content:"";position:absolute;inset:0;background:repeating-conic-gradient(from 35deg at 78% 51%,#733b38 0 5deg,#603137 5deg 10deg);z-index:-1}
aside button{border-color:#b9988a}
aside button[aria-pressed=true]{background:#f2cd88;color:#321c1e}
h1{font-size:clamp(4rem,10vw,10rem);text-align:center;font-style:italic}
nav button[aria-pressed=true],.action{background:#603137}
@media(min-width:768px){aside{min-height:450px}}
</style>
