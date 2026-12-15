<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const stories=['Orbital café','Sky bridges','The long night','Glass schools','Field tape','Salt city'];
  const states=['Draft','Review','Ready'];
  let status=$state([1,2,0,1,0,2]);
  let selected=$state(2);
  let before=$state<number[]>([]);
  function move(i:number){before=status.slice();status[selected]=i}
</script>

<main>
  <article>
    <header><small>◩　EDITORIAL</small><span>Release queue</span><h1>Night Desk</h1></header>
    <figure><svg class="newspaper" viewBox="0 0 600 333" role="img" aria-label="Moonrise over the newsroom">
<rect width="600" height="333" fill="#162451"/><circle cx="435" cy="144" r="111" fill="#ffca73"/><circle cx="389" cy="108" r="95" fill="#162451"/>
{#each Array(27) as _,j(j)}<circle cx={27+j*71%533} cy={21+j*11%176} r={j%3+1} fill="#faf6cb"/>{/each}
{#each Array(13) as _,i(i)}
<rect x={i*49} y={278-i*82%145} width="47" height="214" fill={i%2?'#267d84':'#2c5266'}/>
<path d="M{i*49+11} {295-i*82%145}v122" stroke="#f7c560" stroke-dasharray="5 14" stroke-width="6"/>{/each}
<g transform="rotate(-14 225 217)"><rect x="61" y="91" width="288" height="197" rx="7" fill="#ffefc9"/><text x="83" y="151" font-family="Georgia" font-size="43" font-weight="900" fill="#141b34">NIGHTLY</text><rect x="80" y="169" width="95" height="98" fill="#db5337"/><path d="M195 171H329M195 194H329M195 216H329M195 240H329M195 262H282" stroke="#172044" stroke-width="9"/></g></svg>
<div>{#each states as state,i(i)}<section><svg viewBox="0 0 300 94" role="img" aria-label={state}><rect width="300" height="94" fill={['#9b4432','#31377c','#0c5744'][i]}/>{#each Array(8) as _,k(k)}<ellipse cx={26+k*36} cy="47" rx={11+i*6} ry={38-i*7} transform="rotate({k*20} {26+k*36} 47)" fill="none" stroke="white" stroke-width="4"/>{/each}</svg><b>{state} · {status.filter(s=>s===i).length}</b>
{#each stories as title,j(j)}{#if status[j]===i}
<button aria-pressed={selected===j} onclick={()=>selected=j}><small>ED – 0{j+1}</small>{title}</button>
{/if}{/each}</section>{/each}</div>    </figure>
    <aside>
<strong>{stories[selected]}</strong>
<nav>{#each states as label,i(i)}<button disabled={status[selected]===i} onclick={()=>move(i)}>{label}</button>{/each}</nav>
<button class="go" disabled={!before.length} onclick={()=>{status=before;before=[]}}>Undo move</button>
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

  @keyframes arrive{from{opacity:.18;transform:translateY(30px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h h" "f f" "a a";grid-template-columns:1fr 1fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}@media(min-width:900px){aside{grid-auto-flow:column;align-items:center;justify-content:space-between}}header{border-left:8px solid var(--key);padding-left:18px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}div{display:grid;gap:13px}section{display:grid;align-content:start;padding:10px;gap:8px;background:var(--tint);grid-template-columns:1fr 1fr}b{grid-column:1/-1}section button{text-align:left;font-size:14px;padding:.7em;min-height:70px;animation:enter .38s ease-out}section small{display:block;margin-bottom:.5em;color:inherit}@keyframes enter{from{transform:scale(.8)}}@media(min-width:760px){div{grid-template-columns:repeat(3,1fr)}section{grid-template-columns:1fr}}
  main{--paper:#221722;--ink:#fce4ca;--key:#ff975c}section svg{grid-column:1/-1;width:100%;max-height:133px}section{border-top:2px solid var(--key)}@media(max-width:759px){section svg{max-height:55px}article{gap:10px}section{gap:4px}section button{min-height:52px;padding:3px}section small{display:inline}}
  @media(max-width:759px){article{grid-template-areas:"h" "a" "f"}main{--paper:#f3e7d2;--ink:#141c24;--key:#882510;--on:#fff2df}aside{display:grid;grid-template-columns:1fr 1fr;padding:11px;gap:7px;align-items:center}nav{grid-column:1/-1;grid-row:2}section{padding:6px;grid-template-columns:1fr 1fr 1fr}section b{grid-column:2/-1;align-self:center}section svg{grid-column:1/2;grid-row:1}section button{font-size:13px;grid-column:auto;overflow-wrap:anywhere}section small{display:none}}
  @media(max-width:759px){main{--paper:#b94297;--ink:#fffede;--key:#fbe273;--on:#341657}aside{background:#50208a}section{background:#310f55;border:none;border-radius:12px}section button{font-weight:600;background:#2b1846}section button[aria-pressed=true]{background:#ffe282}header h1{font-style:italic;font-size:49px}article{grid-template-areas:"h" "f" "a"}figure{gap:9px}section svg{max-height:77px}section{padding:14px}b{font-size:21px}}
  .newspaper{display:none}@media(max-width:759px){main{--paper:#fae5b2;--ink:#142452;--key:#b93829;--on:#fff4da}article{gap:12px}.newspaper{display:block;width:100%;border-radius:32px 32px 0 0}section svg{display:none}figure div{grid-template-columns:repeat(3,1fr);gap:3px}figure section{display:flex;flex-direction:column;background:#fffbde;padding:5px;gap:4px}figure section b{font-size:12px;margin:7px 0}figure section button{background:#2c5266;color:white;min-height:46px;padding:5px;font-size:12px}figure section button[aria-pressed=true]{background:var(--key);color:white}aside{background:#f6c367}aside button{color:var(--ink)}aside .go{color:var(--on)}header h1{font-size:36px}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
