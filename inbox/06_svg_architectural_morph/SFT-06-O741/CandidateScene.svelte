<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Street theatre　/　16</small><h1>Brick</h1></header>
<article>
 <svg role="img" aria-label="A print workshop." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#e6e4d6"/><path d="M19 136Q102 97 213 127" fill="#f2b978"/>
    <path d="M439 78Q246 63 268 101" fill="#f2b978"/></g><g class="place"><path d="M134 537V221H466V537" fill="#2b1421"/>{#each Array(6) as _, i (i)}<g transform={"translate("+(92+i*68)+" 221)"}><path d="M0 0L62 -123V0" fill="#2b1421"/>
    <path d="M22 -23L51 -91V-23" fill="#e6e4d6"/></g>{/each}<path d="M240 214H277V347H240" fill="#2b1421"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(158+i*62)+" 245)"}><path d="M0 0h30v47H0Z" fill="#e6e4d6" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(158+i*62)+" 310)"}><path d="M0 0h30v47H0Z" fill="#e6e4d6" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(158+i*62)+" 375)"}><path d="M0 0h30v47H0Z" fill="#e6e4d6" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(8) as _, i (i)}<g transform={"translate("+(99+i*51)+" 389)"}><path d="M0 0L14 -61H49L51 0" fill="#f2b978"/>
    <ellipse cx="25" cy="2" rx="25" ry="19" fill="#f2b978"/>
    <path d="M10 0L24 -61H43L31 0" fill="#e6e4d6"/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#2b1421"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#f2b978"/>
    <circle cx="316" cy="459" r="6" fill="#c25232"/><path d="M52 541H535V553H52" fill="#2b1421"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#2b1421"/>
    <circle cx="0" cy="0" r="12" fill="#e6e4d6"/></g>{/each}</g>
 </svg>
</article>
<aside><p>A print workshop.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #c25232 l c h);color:#2b1421;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:400 clamp(3rem,20vw,12rem)/1 'Instrument Serif',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#2b1421;color:#c25232;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-8deg) translateX(-46px)}to{transform:rotate(8deg) translateX(27px)}}
 }
 .open .light{fill:#f2b978;animation:none} .light{fill:#e6e4d6} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
