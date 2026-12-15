<script lang="ts">
  import '@fontsource-variable/fraunces';
 let encore=$state(false);
</script>
<main class={{encore}}>
<header><small>Animal parade　§　01</small><span>Ball of yarn</span></header>
<figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="a black cat batting at a red ball" stroke-linecap="round"><path d="M300 500Q580 620 556 303Q551 263 520 292Q557 555 234 441" fill="#211a21"/><path d="M80 523Q48 228 287 267Q478 295 456 519L80 523" fill="#211a21"/><g class="tick"><path d="M224 401Q331 346 381 243Q440 215 436 277Q397 401 284 450" fill="#211a21"/>
    <circle cx="453" cy="134" r="66" fill="#f14e2a"/>
    <path fill="none" d="M396 105Q459 135 464 199" stroke="#fcf3d8" stroke-width="3"/></g><g class="wind"><path d="M49 293L72 73L171 154L276 80L314 299Q169 416 49 293" fill="#211a21"/>
    <circle cx="127" cy="231" r="37" fill="#fcf3d8"/>
    <circle cx="226" cy="211" r="37" fill="#fcf3d8"/>
    <ellipse cx="147" cy="219" rx="12" ry="21" fill="#211a21"/>
    <ellipse cx="246" cy="199" rx="12" ry="21" fill="#211a21"/>
    <path d="M172 268L199 261L190 283" fill="#f14e2a"/>
    <path fill="none" d="M42 242L104 255" stroke="#fcf3d8" stroke-width="4"/>
    <path fill="none" d="M25 283L103 275" stroke="#fcf3d8" stroke-width="4"/></g></svg>
</figure>
<footer><h1>Kumo</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></footer>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #f6be59 l c h);color:#211a21;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 header,footer {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 header {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 footer{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Fraunces Variable',serif;font-weight:570;font-size:clamp(3rem,27vw,13rem)}
 figure{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#211a21;color:#f6be59}}
 @media(min-width:760px) and (orientation:landscape){footer{flex-direction:row} svg{width:min(59vw,70dvh)} h1{font-size:15dvh}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 1.8s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
