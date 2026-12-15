<script lang="ts">
  import '@fontsource-variable/inter';
  const inks=["#c22629", "#223a97", "#145349"];
  let ink=$state(inks[0]);
  let name=$state('Mika Moon');
  let saved=$state(false);
  function printTicket(button:HTMLButtonElement){
    const svg=button.closest('article')?.querySelector('svg');
    if(!svg||!name.trim())return;
    const copy=svg.cloneNode(true) as SVGSVGElement;
    copy.setAttribute('width','1200');copy.setAttribute('height','1040');
    const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml'}));
    const a=document.createElement('a');
    a.href=url;
    a.download='Big Top.svg';
    a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
    saved=true;
  }
</script>

<main>
  <article>
    <header><span>Acrobats · East</span><h1>Big Top</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Big Top" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M39 39H561V482H39Z" fill={ink} stroke="#e5a743" stroke-width="7"/>
 <path d="M39 39H561V482H39Z" transform="translate(17 16) scale(.943 .938)" stroke="#fff0c8" stroke-dasharray="1 9" stroke-width="3"/>
<g text-anchor="middle" fill="#fff4d6"><text x="300" y="124" font-family="Georgia,serif" font-size="51" font-weight="bold" letter-spacing="4">Big Top</text>
<text x="300" y="403" font-family="monospace" font-size="29">{name.trim()||'Guest'}</text>
<text x="300" y="435" font-family="monospace" font-size="17">ADMIT ONE　✦　Acrobats · East</text></g><path d="M109 240H490V347H109Z" fill="#ffd458"/>
{#each Array(7) as _,i(i)}<path d="M{110+i*54} 248 300 133 {164+i*54} 248V348H{110+i*54}Z" fill={i%2?'#e85133':'#fff6d4'}/>{/each}
<path d="M300 141V115L356 123 300 131M241 348 300 243 359 348Z" fill="#182a56"/>
      </svg>
    </figure>
    <aside>
<label>Pass holder<input maxlength="18" bind:value={name} oninput={()=>saved=false}/></label>
<span>Press ink</span>
<nav>{#each inks as color,i(i)}<button aria-pressed={ink===color} onclick={()=>{ink=color;saved=false}}><i style:background={color}></i> 0{i+1}</button>{/each}</nav>
<button class="go" disabled={!name.trim()} onclick={e=>printTicket(e.currentTarget)}>{saved?'Save again':'Save pass'} · SVG ↓</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f9cf32;--ink:#152126;--key:#172323;--on:#f9df52;--wash:#fa852a;--alt:#1160c4;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(41px,5.5vw,80px)/.98 'Inter Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateX(-32px) scale(.85)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.45fr 1fr}header{align-self:end}aside{align-self:start}}
  header{border-bottom:8px solid;padding-bottom:12px}h1{text-transform:uppercase}main{background:linear-gradient(170deg,var(--tint) 32%,var(--paper) 32%)}button{box-shadow:3px 3px var(--ink)}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:7px}input{min-height:48px;color:inherit;background:transparent;border:1px solid var(--line);border-bottom:2px solid;padding:0 .7em;font:inherit;min-width:0}i{display:inline-block;width:20px;height:20px;border:1px solid white;vertical-align:middle;border-radius:50%}svg{filter:drop-shadow(1px 14px 8px #25112b33)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
