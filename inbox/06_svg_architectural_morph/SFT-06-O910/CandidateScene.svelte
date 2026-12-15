<script lang="ts">
  import '@fontsource-variable/fraunces';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　10</span><h1>Cedar</h1></div>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="A bear takes a turn on the unicycle.">
 {#each Array(24) as _, i (i)}<g transform={"rotate(" + i * 15.0 + " 300 300)"}><path d="M300 20L319 276H284Z" fill="#38647c"/></g>{/each}
 <g class="star">
 <g class="spin" style="transform-origin:300px 482px">{#each Array(9) as _, i (i)}<g transform={"rotate(" + i * 40.0 + " 300 482)"}><path d="M295 482H303V588H295Z" fill="#e4fcde"/></g>{/each}</g><path fill="none" d="M300 594A112 112 0 1 1 301 594" stroke="#e4fcde" stroke-width="9"/>
    <path d="M297 504V329H311V504Z" fill="#e89741"/>
    <circle cx="304" cy="487" r="25" fill="#f9686b"/>
    <ellipse cx="300" cy="291" rx="88" ry="100" fill="#e4fcde"/>
    <path d="M261 356L356 397L322 459H297L303 418L225 399Z" fill="#e4fcde"/><g class="sway" style="transform-origin:298px 245px"><circle cx="298" cy="166" r="92" fill="#e4fcde"/>
    <circle cx="215" cy="102" r="37" fill="#e4fcde"/>
    <circle cx="379" cy="102" r="37" fill="#e4fcde"/>
    <circle cx="264" cy="145" r="8" fill="#162740"/>
    <circle cx="339" cy="145" r="8" fill="#162740"/>
    <ellipse cx="304" cy="199" rx="52" ry="38" fill="#e89741"/>
    <ellipse cx="304" cy="190" rx="24" ry="16" fill="#162740"/>
    <path d="M260 81L293 15L343 82Z" fill="#f9686b"/></g><g class="arm" style="transform-origin:300px 272px"><path d="M40 266H560V280H40Z" fill="#f9686b"/>
    <circle cx="37" cy="275" r="23" fill="#e89741"/>
    <circle cx="557" cy="275" r="23" fill="#e89741"/>
    <circle cx="183" cy="272" r="32" fill="#e4fcde"/>
    <circle cx="411" cy="272" r="32" fill="#e4fcde"/></g>
 </g>
 
 </svg>
 </figure>
 <aside><p>A bear takes a turn on the unicycle.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Balance'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #162740 l c h);color:#e4fcde;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:570 clamp(2.8rem,divINGvw,12rem)/.93 'Fraunces Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#e4fcde;color:#162740;min-height:48px;padding:0 1.6rem;border:0;border-radius:0px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:translateY(-25px) scale(1.14)}
 .active .arm{transform:rotate(62deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .spin{animation:roll 12s linear infinite}
 .sway,.arm{animation:dance 1.79s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 .active .spin{animation-direction:reverse}
 @keyframes dance{from{rotate:-12deg}to{rotate:12deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(9.4vw,15dvh)}
 main{display:flex;align-items:center;justify-content:space-between;padding-inline:4vw}div{writing-mode:vertical-rl}svg{width:min(57vw,90dvh)}h1{font-size:min(13dvh,22.0dvh)}aside{max-width:19vw}
 }
 
</style>
