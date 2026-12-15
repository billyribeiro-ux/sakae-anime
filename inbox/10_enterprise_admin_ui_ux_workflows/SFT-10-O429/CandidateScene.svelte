<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const names = ["Juniper Table", "Lark Caf\u00e9", "Lot 33", "Stone Mill", "Cape House", "Century"];
  const options = ["Hold", "Weekly", "Daily"];
  let assignment = $state([0,1,1,2,2,1]);
  let current = $state(3);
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
  <header><b>Akebi Farm</b><button class="action" onclick={open}>Find Customer　⌘K</button></header>
  <h1>Delivery</h1>
  <article>
    <nav aria-label="Customer">
      {#each names as name,k (name)}
        <button aria-pressed={current===k} style:animation-delay={k*65+'ms'} onclick={()=>current=k}>
          {name} <span>{options[assignment[k]]}</span>
        </button>
      {/each}
    </nav>
    <aside>
      <svg viewBox="0 0 350 240" aria-hidden="true">
        <ellipse cx="170" cy="210" rx="148" ry="16" fill="#50623f" opacity=".24"/>
        <path d="M95 117Q100 45 195 22Q241 38 259 106M171 156Q180 62 195 22" fill="none" stroke="#2d3923" stroke-width="6"/>
        <path d="M192 24Q87 -13 51 42Q115 74 192 24M213 38Q314 3 333 85Q261 102 213 38" fill="#174c3b"/>
        <path d="M185 25L68 39M223 43L314 74" stroke="#9caf68" stroke-width="2"/>
        <circle cx="94" cy="137" r="69" fill="#e55d20"/>
        <circle cx="256" cy="136" r="73" fill="#b12b16"/>
        <ellipse cx="172" cy="168" rx="63" ry="59" fill="#ffb12f"/>
        <path d="M59 100Q43 113 43 132M218 102Q230 84 253 83M133 148Q142 131 159 127" stroke="#ffe3a4" stroke-width="8" stroke-linecap="round" fill="none"/>
        <path d="M169 117Q170 95 180 82" stroke="#29472c" stroke-width="6" fill="none"/>
        <path d="M177 99Q217 62 238 111Q200 127 177 99" fill="#255937"/>
      </svg>
      <small>Customer　/　0{current+1}</small>
      <h2>{names[current]}</h2>
      <section>
        {#each options as option,j (option)}
          <button onclick={()=>assignment[current]=j} aria-pressed={assignment[current]===j}>{option}</button>
        {/each}
      </section>
      <p aria-live="polite">{assignment.filter(r=>r===assignment[current]).length} set to {options[assignment[current]]}</p>
    </aside>
  </article>
  <dialog {@attach node => { finder=node }} aria-label="Find Customer">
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
    --paper:#f1eee3; --ink:#25271f; --key:#972d24; --on:#fbeed4; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:400 clamp(2.45rem,7vw,7rem)/.98 'Instrument Serif',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
  h2 {font:400 clamp(2rem,4vw,5rem)/1 'Instrument Serif',serif;letter-spacing:-.045em}
  dialog {padding:1.2rem;width:min(90vw,460px);color:var(--ink);--key:#932e1e;--on:#fff8ce;--line:#8d6449;background:var(--paper);border:1px solid var(--line)}
  dialog::backdrop {background:#0009}
  dialog button,input {display:block;width:100%;margin-bottom:.35rem}
  input {font:inherit;min-height:48px;padding:0 .6em}
  @media(min-width:768px){article{grid-template-columns:1fr 1.33fr;gap:3vw}nav button {min-height:66px}}
  aside{background:var(--ink);color:var(--paper)}section button{border:1px solid currentColor}nav button{border-radius:1em}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
main{background:#f1ede1;gap:18px}
h1 {color:#8a2b17;font-size:clamp(4.8rem,10vw,8rem)}
nav{grid-template-columns:1fr 1fr}
nav button {display:grid;border-radius:0;justify-content:start;text-align:left;padding:.75em}
nav button span {font-style:italic}
aside{background:#dae09f;color:#343b1f;padding:1.7em}
aside button {border-color:currentColor}
@media(min-width:768px){article {grid-template-columns:1.25fr 1fr}nav button{min-height:126px}}
main{background:#932e1e;color:#fff8ce;--key:#edd59f;--on:#302113;--line:#e1b78c}
h1 {color:#fff8ce}aside{border-radius:6rem 0 0 0;padding-left:3.3rem}aside button[aria-pressed=true]{background:#932e1e;color:#fff8ce}
nav button span {font-size:1.2em}

  aside svg{display:none}
  @media(min-width:1140px){
    main{grid-template-columns:1fr 2fr;align-items:center;--line:#e59c5e}
    header{grid-column:1/-1}
    h1{font-size:7.5vw;writing-mode:vertical-rl;justify-self:center;transform:rotate(180deg)}
    article{grid-template-columns:1fr;gap:2rem}
    nav{grid-template-columns:repeat(3,1fr)}
    nav button{min-height:98px}
    aside{grid-template-columns:1fr 1fr;align-items:center;border-radius:0;padding:2.25rem;gap:1.5rem}
    aside svg{display:block;grid-row:1/5;grid-column:1;width:100%;max-height:34dvh;align-self:center}
    h2 {font-size:3vw}
  }
</style>
