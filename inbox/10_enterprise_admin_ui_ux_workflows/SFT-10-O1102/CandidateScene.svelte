<script lang="ts">
  import '@fontsource-variable/archivo';
  const labels=["Cans", "Wrap", "Seals", "Glass"];
  let active=$state(0);
  let values=$state([18, 22, 21, 57]);
  let v=$derived(values[active]);
  let sorted=$state(false);
  let rows=$derived(sorted?[0,1,2,3].sort((a,b)=>values[b]-values[a]):[0,1,2,3]);
</script>

<main>
  <article>
    <header><span>Packaging runs</span><h1>Launches</h1></header>
    <figure>
<svg viewBox="0 -180 600 480" fill="none" stroke-linecap="round" role="img" aria-label="Packaging runs preview"><path d="M145 -107H462M305 -86V-42" stroke="#ffedcc" stroke-width="31"/><path d="M-25 252H680" stroke="#03184b" stroke-width="73" stroke-dasharray="26 10"/>{#each Array(5) as _,i(i)}<g transform="translate({86+107*i} 212)"><rect x="-47" y={-122-i*11} width="94" height={122+i*11} fill={i===active?'#ffbf48':'#3431b3'}/><path d="M-47 -91H47" stroke="#fff" stroke-width="26"/><text x="0" y="-16" fill="white" font-size="39" text-anchor="middle">{i===4?v:i+1}</text></g>{/each}</svg>
<table><thead><tr><th>Line</th><th>lots</th><th>Share</th></tr></thead>
<tbody>{#each rows as i(i)}<tr>
<th><button aria-pressed={active===i} onclick={()=>active=i}>{labels[i]}</button></th>
<td>{values[i]}</td><td><i style:width={values[i]+'%'}></i></td></tr>{/each}</tbody>
<tfoot><tr><th>Total</th><td>{values.reduce((a,b)=>a+b)}</td><td></td></tr></tfoot></table>
    </figure>
    <aside>
<output>{labels[active]} · {v} lots</output><button class="go" aria-pressed={sorted} onclick={()=>sorted=!sorted}>{sorted?'Original order':'Sort high to low'}</button>
<button onclick={()=>{active=0;values=[18, 22, 21, 57];sorted=false}}>Reset sheet</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#2425ce;--ink:#fdf9dc;--key:#e4fb51;--on:#0f121a;--wash:#131583;--alt:#fe785b;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Archivo Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateX(45deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.4fr 1fr}header{align-self:end}aside{align-self:start}}
  header{display:flex;align-items:center;gap:17px}header span{writing-mode:vertical-rl;text-orientation:sideways}h1{text-transform:uppercase}button{border:2px solid;box-shadow:3px 3px 0 currentColor}aside{background:var(--tint);padding:18px}article{gap:16px}aside{box-shadow:4px 4px 0 var(--key);padding:12px;border:1px solid}
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin-top:15px}td,th{text-align:left;padding:3px 5px;border-bottom:1px solid var(--line)}td:last-child{width:42%}th button{width:100%;text-align:left}i{display:block;height:12px;background:var(--key);transition:width .36s}svg{display:block;width:100%;max-height:31dvh}output{font-size:clamp(21px,2.4vw,37px)}tbody tr:nth-child(even){background:var(--tint)}svg{border-bottom:2px solid}
  svg{max-height:44dvh}main{background:#0c0963}svg{background:#e74725;border-radius:90px 8px}aside{background:#08143f}table{border:7px double}td:last-child{width:20%}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
