<script lang="ts">
  import '@fontsource-variable/fraunces';
  const plants=['Fern','Sage','Iris','Moss'];
  const colors=['#409d76','#9cba6a','#977ac6','#d5b36e'];
  let bed=$state(Array.from({length:30},(_,i)=>Math.floor(i/4)%4));
  let brush=$state(2);
  let undo=$state<[number,number][]>([]);
  function paint(i:number){undo.push([i,bed[i]]);bed[i]=brush}
</script>

<main>
  <article>
    <header><small>◩　HABITAT</small><span>Plot design</span><h1>Patchwork</h1></header>
    <figure>
<div>{#each bed as k,i(i)}<button aria-label={'Plot '+(i+1)+' '+plants[k]} onclick={()=>paint(i)} style:background={colors[k]}>
<i style:rotate={i*37+'deg'}></i></button>{/each}</div>    </figure>
    <aside>
<span>Planting palette</span>
{#each plants as p,i(i)}<button aria-pressed={brush===i} onclick={()=>brush=i}>{p}　·　{bed.filter(k=>k===i).length} m²</button>{/each}
<button class="go" disabled={!undo.length} onclick={()=>{const a=undo.pop();if(a)bed[a[0]]=a[1]}}>Undo stroke</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#102f29;--ink:#f4f0cb;--key:#c7e66d;--on:#203125;--wash:#317869;--alt:#f9b281;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}

  @keyframes arrive{from{opacity:.18;transform:translateY(30px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.65fr minmax(330px,1fr)}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}header{display:grid;gap:10px}figure{border-block:1px solid var(--line);padding-block:18px}header{align-self:end}aside{align-self:start}button{border-radius:5px}
  div{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}div button{display:grid;place-items:center;aspect-ratio:1;padding:0;transition:background .3s}i{width:58%;height:58%;border-radius:100% 0;background:#072e2160;box-shadow:inset 4px 0 #fffa}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
