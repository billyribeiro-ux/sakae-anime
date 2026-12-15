<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Street theatre　/　06</small><h1>Rouge</h1></div>
<article>
 <svg role="img" aria-label="A lantern shop after dark." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#261525"/><path d="M19 136Q102 97 213 127" fill="#e84122"/>
    <path d="M439 78Q246 63 268 101" fill="#e84122"/></g><g class="place"><path d="M48 537V344H553V537" fill="#261525"/>
    <path d="M107 524V264H492V524" fill="#f5dfaa"/><path d="M175 537V199H425V537" fill="#f5dfaa"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(130+i*75)+" 147)"}><path d="M11 0H29V76H11" fill="#f5dfaa"/>
    <ellipse cx="20" cy="28" rx="32" ry="41" fill="#e84122"/>
    <ellipse cx="20" cy="35" rx="15" ry="27" fill="#261525"/></g>{/each}{#each Array(3) as _, i (i)}<g transform={"translate("+(206+i*77)+" 245)"}><path d="M0 0h30v47H0Z" fill="#261525" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(3) as _, i (i)}<g transform={"translate("+(206+i*77)+" 310)"}><path d="M0 0h30v47H0Z" fill="#261525" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(3) as _, i (i)}<g transform={"translate("+(206+i*77)+" 375)"}><path d="M0 0h30v47H0Z" fill="#261525" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#f5dfaa"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#e84122"/>
    <circle cx="316" cy="459" r="6" fill="#691721"/><path d="M52 541H535V553H52" fill="#f5dfaa"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#f5dfaa"/>
    <circle cx="0" cy="0" r="12" fill="#261525"/></g>{/each}</g>
 </svg>
</article>
<aside><p>A lantern shop after dark.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #691721 l c h);color:#f5dfaa;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f5dfaa;color:#691721;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{gap:2em;align-content:center;justify-items:end;text-align:right}article{position:absolute;left:1%;top:7dvh}svg{width:min(55vw,86dvh)}h1{font-size:10.8vw}aside{display:grid;justify-items:end;gap:2em}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) translateX(-46px)}to{transform:rotate(7deg) translateX(27px)}}
 }
 .open .light{fill:#e84122;animation:none} .light{fill:#261525} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
