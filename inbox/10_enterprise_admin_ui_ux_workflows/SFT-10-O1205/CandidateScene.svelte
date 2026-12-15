<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const jobs=["Io", "Sol", "Nyx", "Eos"];
  let index=$state(0);
  const seed=[22, 11, 14, 23];
  let values=$state([...seed]);
  let draft=$state(1);
  let current=$derived(values[index]);
  function reset(){values=[...seed];index=0;draft=1}
</script>

<main>
  <article>
    <header><span>Relay chain</span><h1>Lunar Net</h1></header>
    <figure>
<output>{jobs[index]} · {current||"Done"} </output><section>{#each jobs as key,i(i)}<button aria-pressed={i===index} onclick={()=>index=i}>{key} <strong>{values[i]||"✓"}</strong></button>{/each}</section><svg viewBox="0 0 600 520" fill="none" stroke-linecap="round" role="img" aria-label="Relay chain"><rect width="600" height="520" fill="#0b2239"/><circle cx="90" cy="476" r="352" fill="#2567ac"/>{#each Array(6) as _,i(i)}<ellipse transform="rotate({-55+i*11} 90 476)" cx="90" cy="476" rx="683" ry="133" stroke="#70ebfc" stroke-width="3"/>{/each}<path d="M55 187Q179 77 521 154" stroke="#ff8452" stroke-width="17" stroke-dasharray="2 32"/><g transform="translate(302 265) rotate(-27)"><rect x="-225" y="-49" width="450" height="98" fill="#ecb76c"/><path d="M-208 0H209" stroke="#7b4436" stroke-width="86" stroke-dasharray="21 5" stroke-linecap="butt"/><rect x="-59" y="-83" width="118" height="166" rx="13" fill="#dedad2"/><circle cy="19" r="39" fill="#32334f" stroke="#696eaf" stroke-width="14"/></g><circle cx="448" cy="117" r="74" fill="#d4772b"/></svg>
    </figure>
    <aside>
<button class="go" disabled={current===0} onclick={()=>{values[index]=0}}>Link all</button><button onclick={reset}>Reset schedule</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#061828;--ink:#dff4ff;--key:#6ee9ff;--on:#081e2b;--wash:#184d68;--alt:#ff9745;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"f" "h" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scale(1.2)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.6fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 90% 0,var(--tint) 10%,transparent 70%),var(--paper)}header{padding:.75em;border-inline-start:7px solid var(--key)}button{border-radius:1em}header{text-align:center}article{padding-bottom:16px;border-bottom:10px solid var(--key)}
  section{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-block:11px}strong{padding-left:.4em}figure{border:1px solid;padding:11px}section button{border-radius:0}strong{font-family:monospace}output{display:block;font:550 clamp(24px,2.5vw,38px) Georgia,serif}svg{display:block;width:100%;max-height:49dvh}
  article{grid-template-areas:"f" "h" "a"}svg{border-radius:50%}section{grid-template-columns:repeat(4,1fr)}section button{display:grid;text-align:center}h1{font-size:clamp(53px,7vw,88px)}@media(min-width:900px){article{grid-template-areas:"h f" "a f"}}
  main{background:#d6e2ed;--paper:#c7d5e4;--ink:#21263d;--key:#0f354f;--on:white}article{border:0}figure{border:0;padding:0}svg{border-radius:2px}section{grid-template-columns:1fr 1fr}section button{display:flex}h1{font-size:clamp(45px,6vw,76px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
