<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Street theatre　/　10</small><h1>Casa</h1></header>
<article>
 <svg role="img" aria-label="A family inn in the hills." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#f8dbbf"/><path d="M19 136Q102 97 213 127" fill="#da4021"/>
    <path d="M439 78Q246 63 268 101" fill="#da4021"/></g><path d="M4 325Q235 1 596 271V522H9Z" fill="#aa5331"/>
 <path d="M3 305Q282 111 588 448V510H7Z" fill="#d27336"/>
 <path d="M0 512Q298 409 600 500Q434 683 0 512Z" fill="#6e5931"/>
 <g fill="#273d32">
 {#each [43,97,453,530] as x,i (x)}
 <ellipse cx={x} cy={346+28*i} rx="29" ry={168-15*i}/>
 {/each}
 </g>
 <g transform="translate(82 100) scale(.72)"><g class="place"><path d="M48 537V344H553V537" fill="#f8dbbf"/>
    <path d="M107 524V264H492V524" fill="#71262a"/><path d="M134 537V311H466V537" fill="#71262a"/><path d="M204 212L458 130L542 269H455V317" fill="#71262a"/>
    <path d="M336 279L459 209L521 287" fill="#f8dbbf"/>
    <path d="M124 351V179H169V351" fill="#71262a"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(179+i*104)+" 325)"}><path d="M0 0h15v49H0ZM19 0h12v49H19Z" fill="#f8dbbf" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(3) as _, i (i)}<g transform={"translate("+(179+i*104)+" 390)"}><path d="M0 0h15v49H0ZM19 0h12v49H19Z" fill="#f8dbbf" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#71262a"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#da4021"/>
    <circle cx="316" cy="459" r="6" fill="#f49c80"/><path d="M52 541H535V553H52" fill="#71262a"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#71262a"/>
    <circle cx="0" cy="0" r="12" fill="#f8dbbf"/></g>{/each}</g>
 </g></svg>
</article>
<aside><p>A family inn in the hills.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #f49c80 l c h);color:#71262a;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#71262a;color:#f49c80;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 header,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-2deg) translateX(-46px)}to{transform:rotate(2deg) translateX(27px)}}
 }
 .open .light{fill:#da4021;animation:none} .light{fill:#f8dbbf} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
