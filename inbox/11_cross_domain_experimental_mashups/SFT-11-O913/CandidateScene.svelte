<script lang="ts">
  import '@fontsource-variable/archivo';
  let eyes=$state(2);
  let mood=$state(1);
  let crown=$state(true);
  function remix(){eyes=eyes%3+1;mood=(mood+2)%3;crown=!crown}
</script>

<main>
  <article>
    <header><span>Festival monster</span><h1>Raspberry Rex</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Raspberry Rex" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each Array(22) as _,i(i)}<ellipse cx="300" cy="104" rx="48" ry="77" transform="rotate({i*360/22} 300 260)" fill={i%2?'#f72474':'#ff749a'}/>{/each}<circle cx="300" cy="260" r="168" fill="#ff517f"/>{#if crown}<path d="M229 147 211 53 278 101 315 29 359 100 415 46 389 147Z" fill="#ffcb27"/>{/if}
{#each Array(eyes) as _,j(j)}<g transform="translate({300+(j-(eyes-1)/2)*112} 234)">
<circle r="50" fill="#fff" stroke="#451339" stroke-width="7"/>
<circle r="25" cx={mood*9-9} fill="#451339"/><circle r="9" cy="-10" fill="white"/></g>{/each}
<path d="M236 336Q300 {336+[0,59,-53][mood]} 364 336" stroke="#451339" stroke-width="17"/>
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
  main{--paper:#1a1919;--ink:#f6f4ec;--key:#eef654;--on:#1a1616;--wash:#5e51e1;--alt:#f35a33;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:2fr 3fr}header{align-self:end}aside{align-self:start}}
  article{border-top:10px double;border-bottom:10px double;padding-block:1.5em}header{text-align:center}button{border:2px solid;border-radius:10px}figure{background:repeating-linear-gradient(90deg,transparent 0 24px,var(--tint) 24px 48px);border-radius:50%}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}circle{transition:cx .45s}path{transition:d .53s ease-in-out}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
