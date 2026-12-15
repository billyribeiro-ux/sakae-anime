<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Street theatre　/　04</small><h1>Ottone</h1></header>
<article>
 <svg role="img" aria-label="The brass foundry." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#f9e6aa"/><path d="M19 136Q102 97 213 127" fill="#823628"/>
    <path d="M439 78Q246 63 268 101" fill="#823628"/></g><g class="place"><path d="M134 537V226H466V537" fill="#e4ac51"/><path d="M153 309V76H219V309" fill="#e4ac51"/>
    <path d="M160 221L400 170V309" fill="#e4ac51"/>
    <path d="M210 135L445 79V149L211 177" fill="#823628"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(158+i*62)+" 245)"}><path d="M0 15L20 0L40 15V42H0Z" fill="#f9e6aa" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(158+i*62)+" 310)"}><path d="M0 15L20 0L40 15V42H0Z" fill="#f9e6aa" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(158+i*62)+" 375)"}><path d="M0 15L20 0L40 15V42H0Z" fill="#f9e6aa" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M30 357H561V371H30" fill="#f9e6aa"/>
    <path d="M105 432H507V441H105" fill="#f9e6aa"/><path d="M260 535V412Q300 347 340 412V535" fill="#e4ac51"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#823628"/>
    <circle cx="316" cy="459" r="6" fill="#0e3231"/><path d="M52 541H535V553H52" fill="#e4ac51"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#e4ac51"/>
    <circle cx="0" cy="0" r="12" fill="#f9e6aa"/></g>{/each}</g>
 </svg>
</article>
<aside><p>The brass foundry.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #0e3231 l c h);color:#e4ac51;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#e4ac51;color:#0e3231;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:center}h1{font-style:italic;font-size:12dvh}header{text-align:center}aside{width:100%}svg{width:68dvh}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-5deg) translateX(-46px)}to{transform:rotate(5deg) translateX(27px)}}
 }
 .open .light{fill:#823628;animation:none} .light{fill:#f9e6aa} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
