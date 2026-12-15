<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let encore=$state(false);
</script>
<main class={{encore}}>
<aside><small>Animal parade　§　06</small><span>Rain chorus</span></aside>
<figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="a green tree frog on a lilypad" stroke-linecap="round"><ellipse cx="313" cy="467" rx="269" ry="81" fill="#162c2e"/>
    <path d="M320 430L119 569L4 465" fill="#f2b7cd"/><g class="wind"><ellipse cx="300" cy="349" rx="204" ry="140" fill="#608a3e"/>
    <ellipse cx="300" cy="372" rx="154" ry="76" fill="#feffbc"/><circle cx="177" cy="215" r="101" fill="#608a3e"/>
    <circle cx="177" cy="214" r="75" fill="#feffbc"/>
    <circle cx="177" cy="214" r="45" fill="#162c2e"/>
    <circle cx="199" cy="197" r="10" fill="#feffbc"/>
    <ellipse cx="130" cy="446" rx="67" ry="31" fill="#608a3e"/><g transform="translate(600 0) scale(-1 1)"><circle cx="177" cy="215" r="101" fill="#608a3e"/>
    <circle cx="177" cy="214" r="75" fill="#feffbc"/>
    <circle cx="177" cy="214" r="45" fill="#162c2e"/>
    <circle cx="199" cy="197" r="10" fill="#feffbc"/>
    <ellipse cx="130" cy="446" rx="67" ry="31" fill="#608a3e"/></g></g><g class="tick"><path fill="none" d="M226 342Q300 390 389 317" stroke="#162c2e" stroke-width="9"/>
    <path d="M323 364Q401 292 433 348L371 374" fill="#eb482c"/>
    <circle cx="532" cy="102" r="24" fill="#eb482c"/></g></svg>
</figure>
<section><h1>Pogo</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></section>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #f2b7cd l c h);color:#162c2e;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 aside,section {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 aside {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 section{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Rethink Sans Variable',serif;font-weight:730;font-size:clamp(3rem,27vw,13rem)}
 figure{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#162c2e;color:#f2b7cd}}
 @media(min-width:760px) and (orientation:landscape){section{flex-direction:row} svg{width:min(59vw,70dvh)} h1{font-size:15dvh}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 2.4s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
