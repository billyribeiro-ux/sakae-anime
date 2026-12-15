<script lang="ts">
  import '@fontsource-variable/fraunces';
  const inks=["#085540", "#1a3a74", "#701953"];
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
    a.download='Riverside.svg';
    a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
    saved=true;
  }
</script>

<main>
  <article>
    <header><span>Ferry · Pier 3</span><h1>Riverside</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Riverside" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M26 63Q300 20 574 63V456Q300 502 26 456Z" fill={ink} stroke="#e5a743" stroke-width="7"/>
 <path d="M26 63Q300 20 574 63V456Q300 502 26 456Z" transform="translate(17 16) scale(.943 .938)" stroke="#fff0c8" stroke-dasharray="1 9" stroke-width="3"/>
<g text-anchor="middle" fill="#fff4d6"><text x="300" y="124" font-family="Georgia,serif" font-size="51" font-weight="bold" letter-spacing="4">Riverside</text>
<text x="300" y="403" font-family="monospace" font-size="29">{name.trim()||'Guest'}</text>
<text x="300" y="435" font-family="monospace" font-size="17">ADMIT ONE　✦　Ferry · Pier 3</text></g>{#each Array(5) as _,i(i)}<path d="M50 {278+18*i}q42 -27 84 0t84 0t84 0t84 0t84 0t84 0" stroke="#83e8de" stroke-width="8"/>{/each}
<path d="M207 243H403L372 273H242ZM300 126V232H214Z" fill="#fff4de"/><path d="M314 120V232H391Z" fill="#ffc538"/>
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
  main{--paper:#f2e3ed;--ink:#4a2244;--key:#7f2a5e;--on:#fef2df;--wash:#c68e8c;--alt:#af9cb9;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:490 clamp(34px,4vw,57px)/.98 'Fraunces Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.3fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 100% 10%,var(--tint),transparent 70%),var(--paper)}header{text-align:right}aside{border-left:4px solid var(--key);padding-left:1em}figure{border:1px solid var(--line);border-radius:2px 36%}button{border-radius:1.8em 4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}label{display:grid;gap:7px}input{min-height:48px;color:inherit;background:transparent;border:1px solid var(--line);border-bottom:2px solid;padding:0 .7em;font:inherit;min-width:0}i{display:inline-block;width:20px;height:20px;border:1px solid white;vertical-align:middle;border-radius:50%}svg{filter:drop-shadow(1px 14px 8px #25112b33)}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
