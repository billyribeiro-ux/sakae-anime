<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Street theatre　/　21</small><h1>Studio</h1></div>
<figure>
 <svg role="img" aria-label="A rooftop painter." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#c6542a"/><path d="M19 136Q102 97 213 127" fill="#f6e7d1"/>
    <path d="M439 78Q246 63 268 101" fill="#f6e7d1"/></g><g class="place"><path d="M48 537V344H553V537" fill="#c6542a"/>
    <path d="M107 524V264H492V524" fill="#192639"/><path d="M113 537V161H487V537" fill="#192639"/><path d="M150 202L318 61L500 184L457 195L343 123L218 239" fill="#192639"/>
    <path d="M166 278L225 196L325 273" fill="#c6542a"/>{#each Array(2) as _, i (i)}<g transform={"translate("+(194+i*177)+" 245)"}><path d="M0 0h30v47H0Z" fill="#c6542a" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(2) as _, i (i)}<g transform={"translate("+(194+i*177)+" 310)"}><path d="M0 0h30v47H0Z" fill="#c6542a" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(2) as _, i (i)}<g transform={"translate("+(194+i*177)+" 375)"}><path d="M0 0h30v47H0Z" fill="#c6542a" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#192639"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#f6e7d1"/>
    <circle cx="316" cy="459" r="6" fill="#7dacc4"/><path d="M52 541H535V553H52" fill="#192639"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#192639"/>
    <circle cx="0" cy="0" r="12" fill="#c6542a"/></g>{/each}</g>
 </svg>
</figure>
<footer><p>A rooftop painter.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #7dacc4 l c h);color:#192639;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,17.33vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#192639;color:#7dacc4;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 div{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,9.0vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 2.92s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-4deg) translateX(-46px)}to{transform:rotate(4deg) translateX(27px)}}
 }
 .open .light{fill:#f6e7d1;animation:none} .light{fill:#c6542a} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
