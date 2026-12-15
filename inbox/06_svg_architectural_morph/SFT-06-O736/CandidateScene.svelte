<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Street theatre　/　11</small><h1>Kino</h1></section>
<figure>
 <svg role="img" aria-label="A rooftop projection room." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#f7eee4"/><path d="M19 136Q102 97 213 127" fill="#995574"/>
    <path d="M439 78Q246 63 268 101" fill="#995574"/></g><g class="place"><circle cx="306" cy="277" r="244" fill="#f7eee4"/>
    <circle cx="306" cy="277" r="225" fill="#3d2436"/>
    <path d="M156 348V183H321V349" fill="#ffc884"/><path d="M154 537V226H446V537" fill="#ffc884"/><path d="M169 256V56H525V256" fill="#ffc884"/>
    <path d="M177 234V73H514V234" fill="#3d2436"/>
    <circle cx="399" cy="137" r="48" fill="#f7eee4"/>
    <path d="M157 263L285 127L441 245" fill="#995574"/>{#each Array(4) as _, i (i)}<g transform={"translate("+(181+i*68)+" 245)"}><path d="M0 0h30v47H0Z" fill="#f7eee4" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(4) as _, i (i)}<g transform={"translate("+(181+i*68)+" 310)"}><path d="M0 0h30v47H0Z" fill="#f7eee4" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(4) as _, i (i)}<g transform={"translate("+(181+i*68)+" 375)"}><path d="M0 0h30v47H0Z" fill="#f7eee4" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#ffc884"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#995574"/>
    <circle cx="316" cy="459" r="6" fill="#3d2436"/><path d="M52 541H535V553H52" fill="#ffc884"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#ffc884"/>
    <circle cx="0" cy="0" r="12" fill="#f7eee4"/></g>{/each}</g>
 </svg>
</figure>
<footer><p>A rooftop projection room.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #3d2436 l c h);color:#ffc884;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ffc884;color:#3d2436;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,12vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-3deg) translateX(-46px)}to{transform:rotate(3deg) translateX(27px)}}
 }
 .open .light{fill:#995574;animation:none} .light{fill:#f7eee4} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
