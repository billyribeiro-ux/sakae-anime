<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const names = ["Leo Park", "Maya Yu", "Emi Dai", "Ash Stein", "Ali Su", "Bill Jeong"];
  const options = ["Standby", "Active", "Rest"];
  let assignment = $state([0,1,1,2,2,1]);
  let current = $state(4);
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
  <header><b>Stratus Jet</b><button class="action" onclick={open}>Find Pilot　⌘K</button></header>
  <h1>Flight roster</h1>
  <article>
    <nav aria-label="Pilot">
      {#each names as name,k (name)}
        <button aria-pressed={current===k} style:animation-delay={k*65+'ms'} onclick={()=>current=k}>
          {name} <span>{options[assignment[k]]}</span>
        </button>
      {/each}
    </nav>
    <aside>
      <svg viewBox="0 0 200 112" aria-hidden="true">
        {#each [15,32,49] as r (r)}
          <circle cx="100" cy="56" {r} stroke="currentColor" stroke-width=".65" fill="none"/>
        {/each}
        <path d="M7 56H193M100 0V112" stroke="currentColor" opacity=".45" />
        <g transform={'rotate('+(current*54)+' 100 56)'}>
          <path d="M100 9L118 90L100 71L82 90Z" fill="currentColor"/>
          <circle cx="135" cy="50" r="5" fill="#d93f25"/>
        </g>
      </svg>
      <small>Pilot　/　0{current+1}</small>
      <h2>{names[current]}</h2>
      <section>
        {#each options as option,j (option)}
          <button onclick={()=>assignment[current]=j} aria-pressed={assignment[current]===j}>{option}</button>
        {/each}
      </section>
      <p aria-live="polite">{assignment.filter(r=>r===assignment[current]).length} set to {options[assignment[current]]}</p>
    </aside>
  </article>
  <dialog {@attach node => { finder=node }} aria-label="Find Pilot">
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
    --paper:#091a19; --ink:#eff8e6; --key:#66e3ad; --on:#112924; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  h2 {font:640 clamp(2rem,4vw,5rem)/1 'Jetbrains Mono Variable',serif;letter-spacing:-.045em}
  dialog {padding:1.2rem;width:min(90vw,460px);color:inherit;background:var(--paper);border:1px solid var(--line)}
  dialog::backdrop {background:#0009}
  dialog button,input {display:block;width:100%;margin-bottom:.35rem}
  input {font:inherit;min-height:48px;padding:0 .6em}
  @media(min-width:768px){article{grid-template-columns:1fr 1.33fr;gap:3vw}nav button {min-height:66px}}
  aside{background:repeating-linear-gradient(0deg,var(--soft) 0 2px,var(--paper) 2px 6px);border:2px dashed var(--key)}nav span {font-family:monospace}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{--key:#adfb50}
header {border-bottom:3px solid var(--key)}
aside{color:var(--key)}
h1{font-size:clamp(2.8rem,6vw,7rem)}
section{display:grid;grid-template-columns:repeat(3,1fr)}
main{background:#172241;--line:#68748a}
aside{background:#f3e8cd;color:#14203a;--key:#11386c;--on:#f7f3dd;--line:#5d658a}
h1 {font-size:clamp(2.2rem,5vw,6rem)}
@media(max-width:767px){aside{grid-row:1}nav button{background:#172241}}

  aside{justify-items:center;background:#c9f15b;color:#132244;--key:#182438;--on:#c9f15b}
  aside svg{width:100%;max-height:17dvh}
  nav button[aria-pressed=true],.action{background:#c9f15b}
  @media(min-width:768px){nav button {min-height:75px}}
</style>
