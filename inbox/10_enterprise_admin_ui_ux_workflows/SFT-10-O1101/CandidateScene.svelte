<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const labels=["Roxy", "Nina", "Vale", "Oz"];
  let active=$state(0);
  let values=$state([28, 83, 19, 43]);
  let v=$derived(values[active]);
  let sorted=$state(false);
  let rows=$derived(sorted?[0,1,2,3].sort((a,b)=>values[b]-values[a]):[0,1,2,3]);
</script>

<main>
  <article>
    <header><span>Tape library</span><h1>Rewind</h1></header>
    <figure>
<svg viewBox="0 -180 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Tape library preview"><path d="M180 42C-224 -210 500 -262 470 -47S51 -24 279 -81S623 -82 465 54" stroke="#1d1525" stroke-width="13"/><rect x="82" y="8" width="432" height="230" rx="26" fill="#272334"/><rect x="117" y="33" width="360" height="154" rx="17" fill="#ca734e"/>{#each [217,381] as x,j(j)}<circle cx={x} cy="105" r={j?42+v/4:67-v/4} fill="#35191a"/><circle cx={x} cy="105" r="21" fill="#fff0cc" stroke="#64412a" stroke-width="9"/>{/each}<path d="M163 238 198 189H409L443 238" fill="#564651"/><path d="M213 220H395" stroke="#080719" stroke-width="17" stroke-dasharray="7 36"/></svg>
<table><thead><tr><th>Line</th><th>min</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>
    </figure>
    <aside>
<output>{labels[active]} · {v} min</output><button class="go" aria-pressed={sorted} onclick={()=>sorted=!sorted}>{sorted?'Original order':'Sort high to low'}</button>
<button onclick={()=>{active=0;values=[28, 83, 19, 43];sorted=false}}>Reset sheet</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#160f12;--ink:#fff1c8;--key:#ff6944;--on:#180d0b;--wash:#562632;--alt:#f4c366;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Space Grotesk Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.47fr 1fr}header{align-self:end}aside{align-self:start}}
  header{text-align:right;border-block-end:1px solid;padding-block-end:12px}aside{padding-inline:10px}button{border-radius:39px}main{background:linear-gradient(147deg,var(--tint) 39%,var(--paper) 39%)}header{text-align:center}article{padding-bottom:16px;border-bottom:10px solid var(--key)}
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}table{background:var(--paper)}thead{background:var(--ink);color:var(--paper)}
  svg{max-height:44dvh}main{--paper:#601723}figure{border-radius:22px}svg{background:#ff6742}table{margin:0;border:13px solid #451523}h1{font-size:clamp(68px,8vw,108px)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
