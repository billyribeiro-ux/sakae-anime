<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const busy=[2,4,7,11];
  let selected=$state(5);
  let issued=$state(false);
</script>

<main>
  <article>
    <header><span>Locker counter</span><h1>Twin Key</h1></header>
    <figure>
      <svg viewBox="0 0 600 520" role="img" aria-label="Twin Key" fill="none" stroke-linecap="round" stroke-linejoin="round">
{#if !issued}{#each Array(12) as _,i(i)}
<g transform="translate({98+134*(i%4)} {102+151*Math.floor(i/4)})">
<rect x="-60" y="-70" width="120" height="140" rx="12" fill={selected===i?'var(--key)':'var(--wash)'}/>
<path d="M-25 -46H25M-25 -33H25" stroke="var(--paper)" stroke-width="7"/>
<text y="31" font-size="45" fill={i===selected?'var(--on)':'var(--ink)'} text-anchor="middle">{busy.includes(i)?'×':i+1}</text></g>{/each}
{:else}<g transform="rotate(-27 300 260)"><path d="M188 254H484V328M399 254V307" stroke="var(--key)" stroke-width="52"/><circle cx="164" cy="254" r="107" fill="var(--key)"/><text x="164" y="293" text-anchor="middle" fill="var(--on)" font-size="110">{selected+1}</text></g>{/if}
      </svg>
    </figure>
    <aside>
<span>{issued?'Claim check':'Choose a locker'} · {selected+1}</span>
{#if !issued}<div>{#each Array(12) as _,i(i)}<button disabled={busy.includes(i)} aria-pressed={selected===i} onclick={()=>selected=i}>{i+1}</button>{/each}</div>{/if}
<button class="go" onclick={()=>issued=!issued}>{issued?'Return key':'Issue key'}</button>
    </aside>
  </article>
</main>

<style>
  main{--paper:#1a121f;--ink:#fdeaff;--key:#fab5eb;--on:#301528;--wash:#4d344f;--alt:#8a9ef5;--line:color-mix(in oklch,var(--ink) 28%,transparent);--tint:color-mix(in oklch,var(--key) 12%,var(--paper));color:var(--ink);background:var(--paper);min-height:100dvh;padding:clamp(20px,4vw,58px);display:grid;place-items:center;font:500 clamp(15px,1.15vw,18px)/1.4 system-ui,sans-serif}
  article{width:min(100%,1240px);display:grid;align-items:center;gap:clamp(18px,2.5vw,38px);grid-template-areas:"h" "f" "a";min-width:0}
  article>*{min-width:0}
  header{grid-area:h}
  h1{font:740 clamp(34px,4vw,57px)/.98 'Plus Jakarta Sans Variable',serif;letter-spacing:-.04em;margin:.16em 0 0;overflow-wrap:anywhere}
  span{font:600 clamp(12px,1vw,16px) monospace;letter-spacing:.09em;text-transform:uppercase}
  figure{margin:0;grid-area:f;overflow:hidden}
  svg{display:block;width:100%;max-height:56dvh;animation:arrive 1.45s cubic-bezier(.19,.76,.22,1) both}
  @keyframes arrive{from{opacity:.18;transform:scaleY(.57)}}
  aside{grid-area:a;display:grid;gap:15px}
  button{font:inherit;line-height:1.16;cursor:pointer;border:1px solid var(--line);min-width:46px;min-height:46px;background:var(--paper);color:inherit;padding:.6em .72em;transition:transform .18s}
  button[aria-pressed=true],.go{color:var(--on);background:var(--key);border-color:var(--key)}
  button:disabled{opacity:.52;cursor:default}
  button:active{transform:scale(.96)}
  button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
  @media (hover: hover) and (pointer: fine){button:enabled:hover{transform:translateY(-3px)}}
  @media(min-width:900px){article{grid-template-areas:"a f" "a h";grid-template-columns:1fr 1.6fr}}
  header{text-align:center}aside{border:1px solid var(--line);border-radius:32px;padding:1em}figure{border-bottom:2px solid}button{border-radius:50px}
  div{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
  @media(prefers-reduced-motion:reduce){main :global(*){animation:none!important;transition:none!important}}
</style>
