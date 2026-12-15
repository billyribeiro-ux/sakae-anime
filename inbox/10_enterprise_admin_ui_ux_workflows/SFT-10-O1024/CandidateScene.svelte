<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const tasks=['Inspect power','Read signal log','Check uplink','Sign field notes'];
  let done=$state(1);
  let shift=$state(1);
</script>

<main>
  <article>
    <header><small>◩　SATELLITE</small><span>Shift handover</span><h1>Runbook</h1></header>
    <figure>
<div><i style:width={done*25+'%'}></i></div>
{#each tasks as task,i(i)}
<button disabled={i>done} aria-pressed={i<done} onclick={()=>done=i===done?done+1:i}>0{i+1}　{task}<b>{i<done?'✓':i===done?'→':'—'}</b></button>
{/each}    </figure>
    <aside><svg viewBox="0 0 300 120" role="img" aria-label="Shift orbit"><circle cx="156" cy="60" r="52" fill="#4b689f"/>{#each Array(5) as _,i(i)}<ellipse transform="rotate({18*i-30} 156 60)" cx="156" cy="60" rx="117" ry="22" fill="none" stroke={i<=done?'#ffec74':'#fff4'} stroke-width="2"/>{/each}<circle cx={64+43*done} cy="53" r="13" fill="#ffae38"/></svg>
<span>Shift 0{shift}</span><output>{25*done}%</output>
<strong>{done===4?'Ready to hand over':tasks[done]}</strong>
<button class="go" disabled={done!==4} onclick={()=>{shift++;done=0}}>Start next shift</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#091a19;--ink:#eff8e6;--key:#66e3ad;--on:#112924;--wash:#2a4c44;--alt:#f69e53;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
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
  @media(min-width:900px){article{grid-template-areas:"h f" "a f";grid-template-columns:minmax(307px,1fr) 1.7fr}}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}h1{font-size:clamp(37px,4.3vw,64px);margin:0}small{font:650 13px monospace;color:var(--key);letter-spacing:.09em}aside{padding:clamp(14px,1.4vw,27px);background:var(--tint)}figure{animation:arrive 1.3s cubic-bezier(.19,.76,.22,1) both}header{display:grid;gap:12px}aside{align-self:start}header{align-self:end}aside{border-top:2px solid var(--key)}
  figure{display:grid;gap:8px}figure button{text-align:left;min-height:71px}b{float:right}div{height:9px;background:var(--tint);margin-bottom:15px}i{display:block;height:100%;background:var(--key);transition:width .43s}output{font-size:clamp(52px,6vw,88px)}
  aside svg{width:100%;max-height:145px}@media(max-width:899px){article{grid-template-areas:"h" "a" "f"}aside{display:grid;grid-template-columns:1fr 1fr;background:#342b6f}aside svg{grid-row:span 2}aside .go{grid-column:1/-1}figure button{min-height:52px}}
  @media(min-width:900px){main{--paper:#eeeeff;--ink:#2b1949;--key:#592b91;--on:#f5f0ff}article{grid-template-areas:"h h" "f a";grid-template-columns:1.35fr 1fr}header{display:flex;align-items:center}h1{text-transform:uppercase;font-size:clamp(50px,6vw,92px)}aside{background:#271769;color:#fffbdb;padding:29px;border-radius:16px}aside .go{background:#fcaf30;color:#231133;opacity:1}aside svg{max-height:178px}figure button{border-radius:8px;min-height:91px;font-size:21px}figure button:disabled{opacity:.75}i{background:#de853a}}
  @media(min-width:900px){main{--paper:#e56c32;--ink:#251428;--key:#fff3c9;--on:#310f29;background:linear-gradient(160deg,#ffac41 0 45%,#e56c32 45%)}article{grid-template-areas:"a h" "a f";grid-template-columns:1.14fr 1fr;align-items:center}header{display:grid;gap:15px;border-bottom:8px solid;padding-bottom:15px}header small{color:var(--ink)}aside{display:grid;align-self:center;justify-items:center;border-radius:47% 47% 12px 12px;background:#24122b;padding:72px 28px 28px}aside svg{max-height:276px;transform:rotate(-24deg)}aside output{font-size:clamp(94px,9vw,128px);line-height:1}aside button{width:100%}figure{grid-template-columns:1fr 1fr}figure div{grid-column:1/-1}figure button{display:grid;gap:12px;padding:22px 14px;min-height:133px;font-size:18px;background:#ffc65c}figure button[aria-pressed=true]{background:#fff7db}figure button b{font-size:32px}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
