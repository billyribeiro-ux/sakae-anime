<script lang="ts">
  import '@fontsource-variable/inter';
  const pair=(i:number)=>(i+3)%6;
  const toggle=(bits:boolean[],i:number)=>bits.map((v,j)=>i===j||pair(i)===j?!v:v);
  const seed=[0,2,3].reduce(toggle,Array<boolean>(6).fill(true));
  let lights=$state(seed.slice());
  let history=$state<number[]>([]);
  function push(i:number){history.push(i);lights=toggle(lights,i)}
  function undo(){const i=history.pop();if(i!==undefined)lights=toggle(lights,i)}
</script>

<main>
  <article>
    <header><span>Theatre lamps</span><h1>Light Loft</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Light Loft" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><path d="M44 30H556M44 266H556" stroke="currentColor" stroke-width="7"/>{#each lights as lit,i(i)}<g transform="translate({119+i%3*180} {149+Math.floor(i/3)*236})"><path d="M0 -119V-34" stroke="currentColor" stroke-width="4"/><circle r="72" fill={lit?'#fdb335':'var(--tint)'} stroke="var(--key)" stroke-width="6"/><path d="M-35 -12 0 33 35 -12" stroke="currentColor" stroke-width="8"/><circle cy="-57" r="19" fill="var(--paper)"/><text y="-48" font-size="27" fill="currentColor" text-anchor="middle">{i+1}</text></g>{/each}
      </svg>
    </figure>
    <aside>
<span>{lights.filter(Boolean).length} / 6 bright　·　{history.length} turns</span>
<output>{lights.every(Boolean)?'All lit!':'Light all six. Toggle a pair.'}</output>
<div>{#each lights as lit,i(i)}<button aria-pressed={lit} onclick={()=>push(i)}>{i+1} + {pair(i)+1}</button>{/each}</div>
<nav><button disabled={!history.length} onclick={undo}>Undo</button><button class="go" onclick={()=>{history=[];lights=seed.slice()}}>Restart</button></nav>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f8f8f4;--ink:#07172b;--key:#1943b6;--on:#fff9e5;--wash:#f45725;--alt:#c7daed;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}div button{padding:0 .3em}svg :global(*){transition:fill .36s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
