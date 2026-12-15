<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let encore=$state(false);
</script>
<main class={{encore}}>
<aside><small>Animal parade　§　08</small><span>Sargassum</span></aside>
<figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="a seahorse with curling tail" stroke-linecap="round">{#each Array(9) as _, i (i)}<circle cy={75+i*55} cx={300+235*Math.cos(i*3)} r={7+i*2} stroke="#3ac3ac" fill="none" stroke-width="4"/>{/each}<g class="tick"><path d="M144 417Q50 292 201 225L257 329" fill="#3ac3ac"/></g><g class="wind"><path d="M193 140L245 39L265 88Q432 75 434 198L541 231L518 281L377 241Q341 255 388 316Q497 481 320 543Q157 590 138 456Q126 384 206 393Q263 406 219 465Q207 423 185 449Q182 520 281 471Q326 430 222 343Q123 259 193 140" fill="#ff7050"/>
    <circle cx="365" cy="163" r="32" fill="#ffdda1"/>
    <circle cx="371" cy="165" r="14" fill="#102c43"/>
    <path d="M315 241Q266 296 355 383Q400 446 338 487Q353 422 281 372Q192 280 315 241" fill="#ffdda1"/></g></svg>
</figure>
<div><h1>Reef</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></div>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #102c43 l c h);color:#ffdda1;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 aside,div {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 aside {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 div{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Instrument Serif',serif;font-weight:400;font-size:clamp(3rem,27vw,13rem)}
 figure{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#ffdda1;color:#102c43}}
 @media(min-width:760px) and (orientation:landscape){div{flex-direction:row} figure{position:absolute;left:3vw;bottom:4dvh}svg{width:min(54vw,80dvh)}div{flex-direction:column;align-items:end}h1{writing-mode:vertical-lr;font-size:13dvh}main{gap:2em}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 2.64s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
