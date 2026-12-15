<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  let guests=$state(['Emi','','Jae','Ren','','','Luz','Nia','','','','Kim']);
  let room=$state(1);
  let name=$state('');
  let vacant=$state(false);
</script>

<main>
  <article>
    <header><small>◩　RESIDENCY</small><span>Room board</span><h1>Warden</h1></header>
    <figure><svg viewBox="0 0 660 184" role="img" aria-label="Residency"><rect width="660" height="184" fill="#e7bb93"/><circle cx="240" cy="95" r="75" fill="#fff09c"/>{#each guests as g,i(i)}<rect x={55*i} y={145-(i*37%101)} width="53" height="170" fill={i%2?'#782f1c':'#c54a28'}/><rect x={55*i+17} y={156-(i*37%101)} width="19" height="32" fill={g?'#ffcd72':'#4b2215'}/>{/each}</svg>
<div>{#each guests as g,i(i)}{#if !vacant||!g}
<button aria-pressed={room===i} onclick={()=>{room=i;name=''}}><small>{101+i}</small>{g||'Free'}</button>
{/if}{/each}</div><output>{guests.filter(g=>!g).length} free rooms</output>    </figure>
    <aside>
<button aria-pressed={vacant} onclick={()=>vacant=!vacant}>Vacancies only</button>
<span>Room {room+101}</span>
{#if guests[room]}<b>{guests[room]}</b><button class="go" onclick={()=>guests[room]=''}>Check out</button>
{:else}<label>Guest<input maxlength="8" bind:value={name}/></label>
<button class="go" disabled={!name.trim()} onclick={()=>{guests[room]=name.trim();name='';vacant=false}}>Check in</button>{/if}
    </aside>
  </article>
</main>

<style>
  main{--paper:#252320;--ink:#eadfcd;--key:#e7b870;--on:#28221b;--wash:#46433b;--alt:#e2dcd0;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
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
  @media(min-width:900px){article{grid-template-areas:"h h" "f a";grid-template-columns:minmax(0,1.9fr) minmax(332px,1fr)}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}article{border-top:5px solid var(--key);padding-top:18px}button{border-radius:8px}
  div{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:15px}div button{height:clamp(74px,8vw,112px);padding:5px;overflow-wrap:anywhere;border-top:4px solid var(--key)}div small{display:block;margin-bottom:9px;color:inherit}input{display:block;width:100%;min-height:46px;font:inherit;margin-top:8px}
  main{--paper:#f4dcc4;--ink:#552517;--key:#752513;--on:#ffecd2}figure svg{width:100%;margin-bottom:6px}div button{height:clamp(60px,6vw,78px)}@media(max-width:899px){article{grid-template-areas:"a" "h" "f"}aside{grid-template-columns:1fr 1fr;align-items:center}input{min-width:0}}
  @media(max-width:899px){article{grid-template-areas:"h" "f" "a";gap:12px}main{--paper:#092f42;--ink:#ffefe0;--key:#ffb449;--on:#211814}header{border:none}figure svg{border-radius:18px}div{grid-template-columns:repeat(4,1fr)}div button{border-radius:36px 36px 0 0;background:var(--tint)}div button[aria-pressed=true]{background:#ffd06a}aside{background:#812b25;border-radius:18px}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
