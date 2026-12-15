<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let encore=$state(false);
</script>
<main class={{encore}}>
<header><small>Animal parade　§　05</small><span>Milkweed</span></header>
<figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="a moth carrying a painted garden" stroke-linecap="round"><g class="wind"><path d="M300 293Q27 -99 52 165Q62 345 233 329Q6 416 173 534Q273 582 300 293" fill="#f9dfa7"/>
    <path d="M43 93Q197 132 300 292Q126 317 43 93" fill="#80b69a"/>
    <circle cx="166" cy="214" r="50" fill="#fe6240"/>
    <circle cx="170" cy="216" r="24" fill="#1a2221"/>
    <circle cx="196" cy="426" r="69" fill="#80b69a"/>
    <circle cx="191" cy="436" r="42" fill="#1a2221"/>
    <circle cx="183" cy="449" r="22" fill="#fe6240"/>
    <path fill="none" d="M285 247Q302 84 215 104" stroke="#f9dfa7" stroke-width="4"/></g><g transform="translate(600 0) scale(-1 1)"><g class="wind"><path d="M300 293Q27 -99 52 165Q62 345 233 329Q6 416 173 534Q273 582 300 293" fill="#f9dfa7"/>
    <path d="M43 93Q197 132 300 292Q126 317 43 93" fill="#80b69a"/>
    <circle cx="166" cy="214" r="50" fill="#fe6240"/>
    <circle cx="170" cy="216" r="24" fill="#1a2221"/>
    <circle cx="196" cy="426" r="69" fill="#80b69a"/>
    <circle cx="191" cy="436" r="42" fill="#1a2221"/>
    <circle cx="183" cy="449" r="22" fill="#fe6240"/>
    <path fill="none" d="M285 247Q302 84 215 104" stroke="#f9dfa7" stroke-width="4"/></g></g><g class="tick"><ellipse cx="300" cy="354" rx="28" ry="138" fill="#fe6240"/>
    <circle cx="300" cy="227" r="24" fill="#f9dfa7"/></g></svg>
</figure>
<div><h1>Lumi</h1>
<button aria-pressed={encore} onclick={()=>encore=!encore}>{encore?'Day colours':'Night colours'}　◐</button></div>
</main>
<style>
 main {position:relative;isolation:isolate;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;overflow:clip;background:oklch(from #1a2221 l c h);color:#f9dfa7;font:500 15px system-ui}
 main.encore{filter:hue-rotate(160deg) invert(100%)}
 header,div {display:flex;justify-content:space-between;align-items:center;gap:1rem}
 header {font:600 clamp(.64rem,1.15vw,1rem)/1.3 system-ui;text-transform:uppercase;letter-spacing:.07em;border-top:2px solid;padding-top:1em} small{font:inherit}
 div{flex-direction:column} h1{margin:0;letter-spacing:-.055em;line-height:.95;font-family:'Bricolage Grotesque Variable',serif;font-weight:730;font-size:clamp(3rem,27vw,13rem)}
 figure{margin:0;display:grid;place-items:center}
 svg{display:block;width:min(100%,62dvh);overflow:visible}
 button {min-height:48px;border:1.5px solid currentColor;color:inherit;font:inherit;padding:0 1.3em;cursor:pointer;background:none;border-radius:100px}
 @media(hover: hover) and (pointer: fine){button:hover{background:#f9dfa7;color:#1a2221}}
 @media(min-width:760px) and (orientation:landscape){div{flex-direction:row} figure{position:absolute;bottom:1vw;left:2vw}svg{width:min(52vw,80dvh)}main{grid-template-rows:auto 1fr}div{justify-content:center;align-items:end;flex-direction:column}h1{font-size:10vw}}
 @media(prefers-reduced-motion:no-preference){
 main{transition:filter .85s}
 .wind,.tick{transform-box:fill-box;transform-origin:50% 65%;animation:rock 2.2800000000000002s ease-in-out infinite alternate}
 .tick{animation:step 1.6s ease-in-out infinite alternate}
 .encore .wind{animation-duration:.69s}
 @keyframes rock{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
 @keyframes step{to{transform:translateY(-22px) rotate(6deg)}}
 }
</style>
