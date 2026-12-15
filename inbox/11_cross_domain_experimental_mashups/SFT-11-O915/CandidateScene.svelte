<script lang="ts">
  import '@fontsource-variable/newsreader';
  let eyes=$state(2);
  let mood=$state(1);
  let crown=$state(true);
  function remix(){eyes=eyes%3+1;mood=(mood+2)%3;crown=!crown}
</script>

<main>
  <article>
    <header><span>China cat</span><h1>Biscuit</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Biscuit" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M93 229 108 45 231 129H369L492 45 507 229Q523 435 300 435T93 229" fill="#fffefa" stroke="#bc7e59" stroke-width="9"/>
<path d="M132 87 124 171 193 130M468 87 476 171 407 130" fill="#ffaf98"/>
{#each [-1,1] as s(s)}<g transform="translate(300 301) scale({s} 1)"><path d="M131 0 272 -21M131 18 272 29" stroke="#623d32" stroke-width="7"/></g>{/each}{#if crown}<path d="M276 139H324M300 113V165" stroke="#e34228" stroke-width="18"/>{/if}
{#each Array(eyes) as _,j(j)}<g transform="translate({300+(j-(eyes-1)/2)*112} 234)">
<circle r="50" fill="#fff" stroke="#452116" stroke-width="7"/>
<circle r="25" cx={mood*9-9} fill="#452116"/><circle r="9" cy="-10" fill="white"/></g>{/each}
<path d="M236 336Q300 {336+[0,59,-53][mood]} 364 336" stroke="#452116" stroke-width="17"/>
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
  main{--paper:#f3ead9;--ink:#342d28;--key:#82371b;--on:#fff8e5;--wash:#a3ad8f;--alt:#c18961;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Newsreader Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.6fr 1fr}}
  header{display:grid;text-align:center}h1{font-style:italic}aside{background:var(--tint);border:1px solid;padding:1.1em;box-shadow:7px 7px var(--key)}button{border-radius:4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}circle{transition:cx .45s}path{transition:d .53s ease-in-out}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
