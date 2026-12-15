<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let eyes=$state(2);
  let mood=$state(1);
  let crown=$state(true);
  function remix(){eyes=eyes%3+1;mood=(mood+2)%3;crown=!crown}
</script>

<main>
  <article>
    <header><span>Brass automaton</span><h1>Atlas</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Atlas" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each [77,506,161,512] as x,j(j)}
<g transform="translate({x} {[344,132,108,415][j]})"><circle r="81" stroke="#9a5033" stroke-width="27" stroke-dasharray="19 11"/><circle r="58" stroke="#6e381f" stroke-width="26"/><circle r="27" fill="#a34525"/></g>
{/each}
<path d="M182 454 202 360H398L418 454Z" fill="#ae632d"/><rect x="116" y="113" width="368" height="279" rx="47" fill="#efab51" stroke="#8e4b1d" stroke-width="13"/>
{#each [91,509] as x(x)}<rect {x} y="184" width="24" height="129" fill="#c16e35"/>{/each}<path d="M355 147H441" stroke="#67321a" stroke-width="9" stroke-dasharray="3 12"/>{#if crown}<path d="M300 112V46" stroke="#f49a38" stroke-width="14"/><circle cx="300" cy="46" r="21" fill="#f75242"/>{/if}
{#each Array(eyes) as _,j(j)}<g transform="translate({300+(j-(eyes-1)/2)*112} 234)">
<circle r="50" fill="#fff" stroke="#27201b" stroke-width="7"/>
<circle r="25" cx={mood*9-9} fill="#27201b"/><circle r="9" cy="-10" fill="white"/></g>{/each}
<path d="M236 336Q300 {336+[0,59,-53][mood]} 364 336" stroke="#27201b" stroke-width="17"/>
      </svg>
    </figure>
    <aside>
<span>Portrait booth · {eyes} / 3</span>
<nav><button onclick={()=>eyes=eyes%3+1}>{eyes} {eyes===1?'eye':'eyes'}</button>
<button onclick={()=>mood=(mood+1)%3}>{['Calm','Happy','Grumpy'][mood]}</button></nav>
<button aria-pressed={crown} onclick={()=>crown=!crown}>Headpiece</button>
<button class="go" onclick={remix}>Remix face</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f4dfa4;--ink:#44251b;--key:#833811;--on:#fff0d8;--wash:#46433b;--alt:#e2dcd0;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a f" "a h";grid-template-columns:1fr 1.6fr}}
  header{text-align:center}aside{border:1px solid var(--line);border-radius:32px;padding:1em}figure{border-bottom:2px solid}button{border-radius:50px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}circle{transition:cx .45s}path{transition:d .53s ease-in-out}
  figure{background:#96c8b7;border-radius:26px;border:5px solid var(--ink)}aside{background:var(--tint)}
  @media(max-width:899px){article{grid-template-areas:"f" "h" "a"}header{display:flex;align-items:center;justify-content:space-between}h1{margin:0}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
