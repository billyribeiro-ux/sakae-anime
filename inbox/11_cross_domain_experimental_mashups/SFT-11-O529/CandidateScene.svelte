<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let encore=$state(false);
</script>
<main class={{encore}}>
<aside><small>Animal parade　§　04</small><span>Sea spray</span></aside>
<article>
 <svg viewBox="0 0 600 600" role="img" aria-label="a breaching blue whale" stroke-linecap="round"><circle cx="412" cy="215" r="162" fill="#e94d36"/><g class="wind"><path d="M576 346Q478 586 147 446Q-24 382 77 286Q172 199 364 322Q485 372 479 211Q349 184 372 88Q443 90 494 167Q530 82 595 108Q601 206 516 219Q532 325 576 346" fill="#133778"/>
    <path d="M51 386Q191 465 360 407Q180 512 51 386" fill="#feffff"/>
    <circle cx="136" cy="344" r="14" fill="#feffff"/>
    <circle cx="132" cy="340" r="7" fill="#133778"/></g><g class="tick"><path d="M221 381Q320 369 402 537Q297 532 221 381" fill="#4b93cf"/>
    <path fill="none" d="M185 212Q147 109 58 180" stroke="#4b93cf" stroke-width="9"/>
    <path fill="none" d="M190 200Q192 62 289 126" stroke="#4b93cf" stroke-width="9"/>
    <circle cx="145" cy="73" r="16" fill="#feffff"/>
    <circle cx="218" cy="51" r="8" fill="#4b93cf"/></g></svg>
</article>
<footer><h1>Sumi</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></footer>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #d4e5ed l c h);color:#133778;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 aside,footer {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 aside {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 footer{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Instrument Serif',serif;font-weight:400;font-size:clamp(3rem,27vw,13rem)}
 article{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#133778;color:#d4e5ed}}
 @media(min-width:760px) and (orientation:landscape){footer{flex-direction:row} svg{width:min(52vw,71dvh)} h1{font-size:14dvh}footer{flex-direction:row-reverse}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 2.16s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
