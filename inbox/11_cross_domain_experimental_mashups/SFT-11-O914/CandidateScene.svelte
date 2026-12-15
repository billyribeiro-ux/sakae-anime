<script lang="ts">
  import '@fontsource-variable/fraunces';
  let eyes=$state(2);
  let mood=$state(1);
  let crown=$state(true);
  function remix(){eyes=eyes%3+1;mood=(mood+2)%3;crown=!crown}
</script>

<main>
  <article>
    <header><span>Moss spirit</span><h1>Mori</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Mori" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each Array(10) as _,i(i)}<ellipse cx={57+i*55} cy={459+19*Math.sin(i)} rx="39" ry="127" transform="rotate({i%2?26:-26} {57+i*55} 470)" fill={i%2?'#437442':'#79b649'}/>{/each}
<path d="M85 293Q93 26 292 73Q481 61 515 274Q516 466 300 432Q77 482 85 293" fill="#54964d"/>
{#each Array(34) as _,i(i)}<ellipse cx="300" cy="79" rx="21" ry="30" fill={i%3?'#6ea232':'#a0b93d'} transform="rotate({360*i/34} 300 260)"/>{/each}{#if crown}<path d="M300 146Q178 139 190 41Q290 26 300 146Q316 18 422 35Q405 151 300 146" fill="#24451d"/>{/if}
{#each Array(eyes) as _,j(j)}<g transform="translate({300+(j-(eyes-1)/2)*112} 234)">
<circle r="50" fill="#fff" stroke="#173116" stroke-width="7"/>
<circle r="25" cx={mood*9-9} fill="#173116"/><circle r="9" cy="-10" fill="white"/></g>{/each}
<path d="M236 336Q300 {336+[0,59,-53][mood]} 364 336" stroke="#173116" stroke-width="17"/>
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
  main{--paper:#e3e4c7;--ink:#233327;--key:#235542;--on:#f8f8e1;--wash:#d5923d;--alt:#7e995d;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(41px,5.5vw,80px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(50px) rotate(7deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:4fr 7fr}header{align-self:end}aside{align-self:start}}
  figure{background:var(--tint);border-radius:48% 48% 2px 2px}header{border-top:1px solid;padding-top:14px}h1{font-style:italic}button{border-radius:32px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}circle{transition:cx .45s}path{transition:d .53s ease-in-out}
  @media(max-width:899px){main{--paper:#161837;--ink:#f7f6b3;--key:#e6abfa;--on:#141126}article{grid-template-areas:"h" "a" "f"}aside{grid-template-columns:1fr 1fr}nav,aside span{grid-column:1/-1}figure{background:repeating-radial-gradient(ellipse at bottom,#525999 0 29px,#454778 30px 57px)}h1{font-size:64px}header{display:flex;justify-content:space-between;align-items:center}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
