<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const names=['Body', 'Wing', 'Head'];
  let stack=$state([0,1,2]);
  let settings=$state([[255, 285, -9], [180, 229, 13], [364, 197, -5]]);
  let active=$state(1);
  function raise(){stack=[...stack.filter(i=>i!==active),active]}
</script>

<main>
<article>
<header><small>Paper bird</small><h1>Birdsong</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Birdsong">
{#each stack as i (i)}
 <g transform="translate({settings[i][0]} {settings[i][1]}) rotate({settings[i][2]})">
 {#if i===0}<path d="M-180 -30Q-6 239 180 -30Z" fill="var(--key)" stroke-width="4"/> {:else if i===1}<path d="M-90 -112L163 87L-100 50Z" fill="var(--light)" stroke-width="5"/> {:else}<path d="M0 -25L129 0L0 25" fill="currentColor"/><circle r="81" fill="var(--wash)" stroke-width="6"/><circle cx="30" cy="-18" r="12" fill="currentColor"/>{/if}
 </g>
{/each}
</svg>
</figure>
<footer>

<nav>{#each names as name,i (name)}
 <button aria-pressed={i===active} onclick={()=>active=i}>{name}</button>
{/each}</nav>
{#each ['Across','Down','Tilt'] as tag,i (tag)}
 <label>{tag} · {settings[active][i]}<input type="range" min={i===2?-180:80} max={i===2?180:460} bind:value={settings[active][i]}/></label>
{/each}
<button onclick={raise}>Bring forward ↑</button>
</footer>
</article>
</main>

<style>
  main {
    --paper:#091a19; --ink:#eff8e6; --key:#66e3ad; --on:#112924; --wash:#2a4c44; --light:#f69e53;
    --line:color-mix(in oklch,var(--ink) 23%,transparent);
    --soft:color-mix(in oklch,var(--paper) 92%,var(--ink));
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:640 clamp(2.45rem,7vw,7rem)/.98 'Jetbrains Mono Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
  button {font:inherit; color:inherit; background:transparent; cursor:pointer; min-width:46px; min-height:46px; padding:0 .9em; border:1px solid var(--line)}
  button:focus-visible {outline:3px solid var(--key);outline-offset:2px}
  @media (hover: hover) and (pointer: fine) {button:hover {box-shadow:inset 0 -3px currentColor}}
  main{display:grid;place-items:center;padding:clamp(20px,4vw,68px)}
   article{width:min(100%,1230px);min-width:0;display:grid;align-items:center;gap:clamp(19px,3.2vw,56px);grid-template-areas:"a" "h" "c"}
   header{grid-area:h;min-width:0}
   h1{font-size:clamp(39px,5.7vw,85px);margin-top:.13em}
   small{font:650 clamp(11px,1vw,15px)/1.35 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
   figure{margin:0;grid-area:a;min-width:0;overflow:hidden;animation:arrive 1.3s cubic-bezier(.21,.74,.18,1) both}
   @keyframes arrive{from{opacity:.15;transform:translateY(25px) scale(.91)}}
   svg{display:block;width:100%;max-height:78dvh}
   footer{grid-area:c;min-width:0;display:grid;gap:16px;font-size:clamp(14px,1.23vw,19px)}
   button{padding:.55em .65em;font-weight:650;transition:background .16s,transform .16s}
   button:active{transform:translateY(2px)}
   @media(min-width:1000px){article{grid-template-columns:minmax(230px,.65fr) minmax(330px,1.5fr) minmax(245px,.7fr);grid-template-areas:"h a c";gap:14px}}
   figure{background:radial-gradient(circle,var(--soft) 68%,transparent 68.1%)}header{border-left:8px solid var(--key);padding-left:15px}h1{font-size:clamp(30px,4vw,48px)}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}
  label{font:600 13px monospace}footer{gap:8px}footer>button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
