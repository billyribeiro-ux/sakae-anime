<script lang="ts">
  import '@fontsource-variable/inter';
  let slot=$state(3);
  let won=$state<number[]>([]);
  let trail=$state('');
  let end=$state(-1);
  function drop(){
    let x=78+74*slot;
    trail='M'+x+' 41';
    for(let j=0;j<10;j++){
      x+=x<=78?37:x>=522?-37:Math.random()<.5?37:-37;
      trail+='L'+x+' '+(80+j*37);
    }
    end=(x-78)/74;
    if(!won.includes(end))won.push(end);
  }
</script>

<main>
  <article>
    <header><span>Peg board</span><h1>Pin Parade</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Pin Parade" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect x="26" y="19" width="548" height="482" rx="30" fill="var(--alt)"/>
{#each Array(10) as _,row(row)}
 {#each Array(row%2?6:7) as _,k(k)}<circle cx={78+74*k+(row%2)*37} cy={80+row*37} r="10" fill="white"/>{/each}
{/each}
{#if trail}{#key trail}<path d={trail} stroke="#ffcd42" stroke-width="9" pathLength="1"/>{/key}{/if}
<circle cx={78+slot*74} cy="42" r="19" fill="#ffc322"/>
{#each Array(7) as _,i(i)}<circle cx={78+i*74} cy="460" r="26" fill={won.includes(i)?'#ffca29':'#fff7'}/><text x={78+i*74} y="471" fill="#192449" text-anchor="middle" font-size="32">{i+1}</text>{/each}
      </svg>
    </figure>
    <aside>
<output>{end<0?'Collect all seven':'Bin '+(end+1)} · {won.length}/7</output>
<label>Entry lane　{slot+1}<input type="range" max="6" bind:value={slot}/></label>
<button class="go" onclick={drop}>Drop a ball</button>
<button onclick={()=>{won=[];end=-1;trail=''}}>Clear board</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f6f3ea;--ink:#171a21;--key:#c6361c;--on:#fff6e6;--wash:#f9cc4c;--alt:#224fa6;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotate(-18deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:1fr 1.45fr}header{align-self:end}aside{align-self:start}}
  main{background:linear-gradient(90deg,var(--tint) 50%,var(--paper) 50%)}header{display:flex;gap:12px}header span{writing-mode:vertical-rl;text-orientation:sideways}button{border:2px solid}figure{background:var(--paper);border-radius:22px}
  label{display:grid;gap:2px}input{width:100%;min-height:46px;margin:0;accent-color:var(--key);cursor:pointer}path{stroke-dasharray:1;animation:fall .8s ease-in}@keyframes fall{from{stroke-dashoffset:1}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
