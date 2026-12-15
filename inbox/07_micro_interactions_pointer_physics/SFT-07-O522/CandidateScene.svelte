<script lang="ts">
  import '@fontsource-variable/inter';
  const names=['Word', 'Bar', 'Ring'];
  let stack=$state([0,1,2]);
  let settings=$state([[270, 191, 0], [273, 263, -12], [270, 337, 0]]);
  let active=$state(1);
  function raise(){stack=[...stack.filter(i=>i!==active),active]}
</script>

<main>
<article>
<header><small>Poster type</small><h1>Masthead</h1></header>
<figure>
<svg viewBox="0 0 540 540" fill="none" stroke="currentColor" role="img" aria-label="Masthead">
{#each stack as i (i)}
 <g transform="translate({settings[i][0]} {settings[i][1]}) rotate({settings[i][2]})">
 {#if i===0}<text fill="currentColor" style="font:bold 108px Arial" y="40">VOID</text> {:else if i===1}<rect x="-213" y="-30" width="426" height="60" fill="var(--key)" stroke="none"/> {:else}<circle r="110" stroke="var(--wash)" stroke-width="55"/>{/if}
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
    --paper:#f8f8f4; --ink:#07172b; --key:#1943b6; --on:#fff9e5; --wash:#f45725; --line:color-mix(in oklch,var(--ink) 23%,transparent);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(15px,1.15vw,19px)/1.4 system-ui,sans-serif;
    font-variant-numeric:tabular-nums;
  }
  h1 {font:740 clamp(2.45rem,7vw,7rem)/.98 'Inter Variable',serif; letter-spacing:-.055em; margin:0; overflow-wrap:anywhere}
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
   @media(min-width:830px){article{grid-template-columns:minmax(250px,.62fr) 1fr;grid-template-areas:"h h" "c a"}}
   article{gap:10px}header{display:flex;justify-content:space-between;gap:16px;align-items:center;border-block:1px solid;padding:15px 0}figure{border-radius:0 26px 26px 0}footer{padding:16px 0}button[aria-pressed=true]{background:var(--key);color:var(--on);border-color:var(--key)}input{min-width:0;width:100%;height:46px;accent-color:var(--key);margin:0}nav{display:flex;flex-wrap:wrap;gap:6px}nav button{flex:1}text{font:600 21px monospace;stroke:none;text-anchor:middle}
  label{font:600 13px monospace}footer{gap:8px}footer>button{background:var(--ink);color:var(--paper)}
  @media (prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
