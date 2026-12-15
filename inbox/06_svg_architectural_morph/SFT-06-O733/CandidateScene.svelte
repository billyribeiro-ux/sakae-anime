<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Street theatre　/　08</small><h1>Cobalt</h1></section>
<article>
 <svg role="img" aria-label="A ceramicist at work." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#df572b"/><path d="M19 136Q102 97 213 127" fill="#768cdf"/>
    <path d="M439 78Q246 63 268 101" fill="#768cdf"/></g><g class="place"><path d="M93 537V272H507V537" fill="#f3efd0"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(104+i*135)+" 250)"}><path d="M0 0V-77Q63 -169 122 -77V0" fill="#f3efd0"/>
    <path d="M17 0V-64A41 41 0 1 1 105 -64V0" fill="#768cdf"/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(125+i*79)+" 286)"}><path d="M0 7h34v37H0Z" fill="#df572b" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(125+i*79)+" 351)"}><path d="M0 7h34v37H0Z" fill="#df572b" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M30 357H561V371H30" fill="#df572b"/>
    <path d="M105 432H507V441H105" fill="#df572b"/><path d="M260 535V412Q300 347 340 412V535" fill="#f3efd0"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#768cdf"/>
    <circle cx="316" cy="459" r="6" fill="#1237a1"/><path d="M52 541H535V553H52" fill="#f3efd0"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#f3efd0"/>
    <circle cx="0" cy="0" r="12" fill="#df572b"/></g>{/each}</g>
 </svg>
</article>
<aside><p>A ceramicist at work.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #1237a1 l c h);color:#f3efd0;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f3efd0;color:#1237a1;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:9.0vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.9699999999999998s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-9deg) translateX(-46px)}to{transform:rotate(9deg) translateX(27px)}}
 }
 .open .light{fill:#768cdf;animation:none} .light{fill:#df572b} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
