<script lang="ts">
  import '@fontsource-variable/syne';
  const names=["Violet", "Ceres", "Io", "Ariel"];
  const refs=["A96", "M52", "C08", "J68"];
  const data=[12, 38, 32, 44];
  let active=$state(0);
  let sent=$state<number[]>([]);
  let pending=$state(false);
  function submit(){
    if(pending)sent.push(active);
    pending=!pending;
  }
</script>

<main>
  <article>
    <header><small>◩　ASTRONOMY</small><span>Observatory</span><h1>Transit</h1></header>
    <figure>
<div><b>{names[active]} · {data[active]} min</b><small>{sent.length} / 4 done</small></div>
<svg viewBox="0 0 630 422" role="img" aria-label="Transit live tracks" fill="none">
<circle cx="466" cy="241" r="136" fill="#962792"/><circle cx="427" cy="219" r="132" fill="#482174"/><path d="M44 379 567 32" stroke="#fb9b3a" stroke-width="5"/>{#each Array(53) as _,j(j)}<circle r={j%3+1} cx={43+j*65%545} cy={13+j*41%389} fill="#fff9"/>{/each}{#each data as value,i(i)}
{const color=$derived(sent.includes(i)?'var(--line)':active===i?'var(--key)':'var(--ink)')}
<g transform="translate(0 {61+100*i})"><text x="7" y="9" font-size="25" fill="currentColor">{refs[i]}</text>
<ellipse cx="327" rx={value*5} ry="41" stroke={color} stroke-width="2"/><circle style:translate={(sent.includes(i)?327+value*5:327-value*5)+'px 0'} r={19+value/3} fill={color}/><circle cx="327" r="9" fill="var(--ink)"/></g>{/each}</svg>    </figure>
    <aside>
<span>{pending?'Confirm · '+refs[active]:'Choose batch'}</span>
<section>{#each names as name,i(i)}<button disabled={pending} aria-pressed={active===i} onclick={()=>active=i}>{name}{sent.includes(i)?' ✓':''}</button>{/each}</section>
<button class="go" disabled={sent.includes(active)} onclick={submit}>{pending?'Confirm':' Record '+refs[active]}</button>
<button disabled={!pending&&!sent.length} onclick={()=>{if(pending)pending=false;else active=sent.pop()??0}}>{pending?'Cancel':'Undo last'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#210f36;--ink:#fceeff;--key:#fdaaee;--on:#2c103a;--wash:#6730b3;--alt:#73ffdf;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Syne Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;}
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
  section{display:grid;grid-template-columns:1fr 1fr;gap:6px}div{display:flex;justify-content:space-between;align-items:center;gap:12px}b{font-size:clamp(18px,2vw,34px)}svg :global(*){transition:translate .9s cubic-bezier(.38,0,.24,1),fill .35s}
  figure{border-radius:8px;padding:20px;background:#1b1141}main{--paper:#481878}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
