<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const fortunes=['Follow the brass band','Leave room for wonder','Look up at midnight','Keep a little starlight','Ask the moon to dance'];
  let index=$state(0);
  let open=$state(false);
</script>

<main>
  <article>
    <header><span>Paper oracle</span><h1>Fortune</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Fortune" fill="none" stroke-linecap="round" stroke-linejoin="round">
<ellipse cx="300" cy="421" rx="220" ry="49" fill="var(--tint)"/>
<g class={{open}}>
{#each [-1,1] as s(s)}<g transform="translate(300 0) scale({s} 1)"><g class="half">
<path d="M-3 71Q253 34 176 348Q148 465 109 363L-3 212Z" fill="#e98c39" stroke="#a44422" stroke-width="7"/>
<path d="M0 88Q245 38 146 336Q165 121 0 197Z" fill="#ffd27c"/><path d="M0 207Q189 62 128 345Z" fill="#ac511f"/></g></g>{/each}
{#if open}<rect x="60" y="225" width="480" height="81" fill="#fffefa" stroke="currentColor"/><text x="300" y="278" text-anchor="middle" font-size="33" fill="#40171d">{fortunes[index]}</text>{/if}</g>
      </svg>
    </figure>
    <aside>
<span>Envelope 0{index+1} / 05</span><output>{open?fortunes[index]:'A message inside'}</output>
<button class="go" onclick={()=>{if(open)index=(index+1)%fortunes.length;open=!open}}>{open?'New cookie':'Break it open'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#f1eee3;--ink:#25271f;--key:#972d24;--on:#fbeed4;--wash:#99aba4;--alt:#e86943;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:400 clamp(34px,4vw,57px)/.98 'Instrument Serif',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:translateY(-55px)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"h a" "f a";grid-template-columns:1.6fr 1fr}}
  header{display:grid;text-align:center}h1{font-style:italic}aside{background:var(--tint);border:1px solid;padding:1.1em;box-shadow:7px 7px var(--key)}button{border-radius:4px}
  .half{transition:transform .65s cubic-bezier(.2,.7,.2,1);transform-origin:0 220px}.open .half{transform:translateX(86px) rotate(21deg)}output{font:italic 30px serif}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
