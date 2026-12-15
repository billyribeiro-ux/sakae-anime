<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let eyes=$state(2);
  let mood=$state(1);
  let crown=$state(true);
  function remix(){eyes=eyes%3+1;mood=(mood+2)%3;crown=!crown}
</script>

<main>
  <article>
    <header><span>Midnight bat</span><h1>Bubble Bat</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Bubble Bat" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M300 232Q154 91 31 137Q92 209 23 297Q157 244 158 405L300 319 442 405Q443 244 577 297Q508 209 569 137Q446 91 300 232" fill="#442276"/>
<path d="M129 35 249 140H351L471 35 457 278Q444 427 300 427T143 278Z" fill="#9d71e7"/>{#if crown}<path d="M269 151 300 65 331 151Z" fill="#ffd140"/>{/if}
{#each Array(eyes) as _,j(j)}<g transform="translate({300+(j-(eyes-1)/2)*112} 234)">
<circle r="50" fill="#fff" stroke="#1e1031" stroke-width="7"/>
<circle r="25" cx={mood*9-9} fill="#1e1031"/><circle r="9" cy="-10" fill="white"/></g>{/each}
<path d="M236 336Q300 {336+[0,59,-53][mood]} 364 336" stroke="#1e1031" stroke-width="17"/>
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
  main{--paper:#ede6fc;--ink:#2a1449;--key:#531fad;--on:#f6f3ff;--wash:#bd80ef;--alt:#fd7137;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Bricolage Grotesque Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.45fr 1fr}header{align-self:end}aside{align-self:start}}
  header{border-bottom:8px solid;padding-bottom:12px}h1{text-transform:uppercase}main{background:linear-gradient(170deg,var(--tint) 32%,var(--paper) 32%)}button{box-shadow:3px 3px var(--ink)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}circle{transition:cx .45s}path{transition:d .53s ease-in-out}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
