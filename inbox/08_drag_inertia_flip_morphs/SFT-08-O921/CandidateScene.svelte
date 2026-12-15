<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const pair=(i:number)=>(i+1)%6;
  const toggle=(bits:boolean[],i:number)=>bits.map((v,j)=>i===j||pair(i)===j?!v:v);
  const seed=[0,2,3].reduce(toggle,Array<boolean>(6).fill(true));
  let lights=$state(seed.slice());
  let history=$state<number[]>([]);
  function push(i:number){history.push(i);lights=toggle(lights,i)}
  function undo(){const i=history.pop();if(i!==undefined)lights=toggle(lights,i)}
</script>

<main>
  <article>
    <header><span>Switchboard</span><h1>Glow Row</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Glow Row" fill="none" stroke-linecap="round" stroke-linejoin="round">
<defs><linearGradient id="glaze" x2="0" y2="1"><stop stop-color="white" stop-opacity=".55"/><stop offset=".42" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#370b10" stop-opacity=".48"/></linearGradient></defs><path d="M37 435H563" stroke="currentColor" stroke-width="8"/>{#each lights as lit,i(i)}<g transform="translate({65+i*94} {264+22*Math.cos(i)})"><path d="M-28 143V-78A28 28 0 0 1 28 -78V143Z" fill={lit?'var(--key)':'var(--wash)'}/><path d="M-13 95V-58" stroke="#fff7" stroke-width="7"/><circle cy="-57" r="19" fill="var(--paper)"/><text y="-48" font-size="27" fill="currentColor" text-anchor="middle">{i+1}</text></g>{/each}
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
  main{--paper:#061828;--ink:#dff4ff;--key:#6ee9ff;--on:#081e2b;--wash:#184d68;--alt:#ff9745;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:640 clamp(34px,4vw,57px)/.98 'Jetbrains Mono Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}div button{padding:0 .3em}svg :global(*){transition:fill .36s}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
