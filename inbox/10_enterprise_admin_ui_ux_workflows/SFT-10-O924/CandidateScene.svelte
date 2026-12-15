<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const queue=['Aya','Rio','Milo','Sia','Kit','Arlo'];
  let log=$state<boolean[]>([]);
  let count=$derived(log.filter(Boolean).length);
</script>

<main>
  <article>
    <header><span>Entry desk</span><h1>Air Gate</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Air Gate" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#each queue as name,i(i)}
<g style:translate={(i<log.length?log[i]?440:154:300)+'px '+(59+i*80)+'px'}>
<rect x="-107" y="-31" width="214" height="62" rx="9" fill={i===log.length?'var(--key)':i<log.length?'var(--wash)':'var(--tint)'}/>
<text y="10" font-size="28" fill={i===log.length?'var(--on)':'var(--ink)'} text-anchor="middle">{i<log.length?log[i]?'✓':'–':'0'+(i+1)}　{name}</text>
</g>{/each}
      </svg>
    </figure>
    <aside>
<span>{count} in　·　{log.length-count} deferred</span>
<output>{queue[log.length]??'Line clear'}</output>
{#if log.length<6}<nav><button onclick={()=>log.push(false)}>Defer</button><button class="go" onclick={()=>log.push(true)}>Admit →</button></nav>
{:else}<button class="go" onclick={()=>log=[]}>New shift</button>{/if}
<button disabled={!log.length} onclick={()=>log.pop()}>Undo</button>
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
  svg{display:block;width:100%;max-height:76dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:rotateY(50deg)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  .go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"f h" "f a";grid-template-columns:1.3fr 1fr}header{align-self:end}aside{align-self:start}}
  main{background:radial-gradient(ellipse at 100% 10%,var(--tint),transparent 70%),var(--paper)}header{text-align:right}aside{border-left:4px solid var(--key);padding-left:1em}figure{border:1px solid var(--line);border-radius:2px 36%}button{border-radius:1.8em 4px}
  nav{display:flex;flex-wrap:wrap;gap:7px}nav button{flex:1}g{transition:translate .6s cubic-bezier(.2,.83,.15,1)}output{font-size:3em}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
