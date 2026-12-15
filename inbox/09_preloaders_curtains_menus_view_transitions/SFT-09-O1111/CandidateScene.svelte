<script lang="ts">
  import '@fontsource-variable/rethink-sans';
  import {flushSync} from 'svelte';
  import {prefersReducedMotion} from 'svelte/motion';
  const labels=["Geo", "Sun", "Rain"];
  const colors=["#e09332", "#13808e", "#433c8a"];
  let open=$state(-1);
  let saved=$state<number[]>([]);
  function show(i:number){
    if(prefersReducedMotion.current||!document.startViewTransition){open=i;return}
    document.startViewTransition(()=>flushSync(()=>{open=i}));
  }
  function toggle(){saved=saved.includes(open)?saved.filter(k=>k!==open):[...saved,open]}
</script>

<main>
  <article>
    <header><span>Woven rugs</span><h1>Souk</h1></header>
    <figure>
<div class={{detail:open!==-1}}>
{#each colors as color,i(i)}
{#if open===-1||open===i}
<button style:view-transition-name={'product-'+i} onclick={()=>show(open===i?-1:i)}>
<svg viewBox="-125 -125 250 250" fill={color} aria-hidden="true"><rect x="-91" y="-109" width="182" height="218"/>{#each Array(8) as _,j(j)}<path transform="scale({1-.099*j})" d="M0 -93 77 0 0 93 -77 0Z" fill="none" stroke="#ffe394" stroke-width="8"/>{/each}</svg>
<strong>{labels[i]}</strong>
{#if open===i}<small>Close ×</small>{/if}</button>
{/if}{/each}</div>
    </figure>
    <aside>
{#if open===-1}
<output>Choose a piece</output>
{:else}
<output>{labels[open]} · €{198+open*14}</output>
<button class="go" aria-pressed={saved.includes(open)} onclick={toggle}>{saved.includes(open)?'Remove from list':'Save to list'}</button>
<button onclick={()=>show(-1)}>← Collection</button>
{/if}
<span>Saved　{saved.length} / 3</span>
    </aside>
  </article>
</main>

<style>
  main{--paper:#d0cfbe;--ink:#222720;--key:#47412a;--on:#fff6de;--wash:#b39a48;--alt:#545750;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Rethink Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  figure{animation:arrive 1.46s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.54em .59em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a f" "a h";grid-template-columns:minmax(307px,1fr) 1.55fr}}
  header{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;flex-wrap:wrap;border-block:1px solid;padding:14px 0}h1{font-style:italic}aside{background:var(--tint);padding:18px}button{border-radius:4px}
  div{display:grid;gap:12px;padding:5px}div button{padding:9px 4px;display:grid;justify-items:center;align-items:center;gap:9px}svg{width:100%;max-height:50dvh;display:block;filter:drop-shadow(0 8px 4px #210a1d28)}output{font:italic clamp(23px,2.3vw,43px) Georgia,serif}small{font:14px monospace}div.detail{grid-template-columns:1fr}div.detail button{background:var(--tint);border-radius:16px;font-size:1.3em}div{grid-template-columns:repeat(3,1fr)}div button{min-height:clamp(190px,32vw,408px);border-radius:80px 80px 5px 5px;background:var(--tint)}
  main{--paper:#8c3f25;--ink:#ffe1bd;--key:#fcb65e;--on:#33170d}div:not(.detail){grid-template-columns:1fr;padding:0 6px}div:not(.detail) button{grid-template-columns:1fr 1fr;border-radius:0;min-height:101px;border:4px double var(--key);background:#362328}div:not(.detail) svg{max-height:142px;transform:rotate(90deg)}div:not(.detail) button:nth-child(2){background:#1c4340}h1{text-transform:uppercase;font-size:clamp(53px,8vw,101px)}
  @media(min-width:900px){main{--paper:#ffe4aa;--ink:#492328;--key:#775084;--on:white}div:not(.detail){display:flex;align-items:flex-start;gap:7px}div:not(.detail) button{width:32%;color:#ffe4aa;grid-template-columns:1fr;min-height:352px;align-content:center;border-block:13px dotted var(--ink)}div:not(.detail) svg{transform:scaleY(1.75);margin-bottom:69px}div:not(.detail) button:nth-child(2){margin-top:95px}}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
