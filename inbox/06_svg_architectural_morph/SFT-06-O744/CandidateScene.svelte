<script lang="ts">
  import '@fontsource-variable/archivo';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Street theatre　/　19</small><h1>Alto</h1></header>
<figure>
 <svg role="img" aria-label="A narrow atelier." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#ee7a58"/><path d="M19 136Q102 97 213 127" fill="#604c76"/>
    <path d="M439 78Q246 63 268 101" fill="#604c76"/></g><g class="place"><path d="M72 537V249H528V537" fill="#f9c35a"/><path d="M197 261L353 55L390 261" fill="#f9c35a"/>
    <path d="M208 230L343 101L353 211" fill="#604c76"/>{#each Array(4) as _, i (i)}<g transform={"translate("+(119+i*109)+" 263)"}><path d="M0 15L20 0L40 15V42H0Z" fill="#ee7a58" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(4) as _, i (i)}<g transform={"translate("+(119+i*109)+" 328)"}><path d="M0 15L20 0L40 15V42H0Z" fill="#ee7a58" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(4) as _, i (i)}<g transform={"translate("+(119+i*109)+" 393)"}><path d="M0 15L20 0L40 15V42H0Z" fill="#ee7a58" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M30 357H561V371H30" fill="#ee7a58"/>
    <path d="M105 432H507V441H105" fill="#ee7a58"/><path d="M260 535V412Q300 347 340 412V535" fill="#f9c35a"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#604c76"/>
    <circle cx="316" cy="459" r="6" fill="#33253b"/><path d="M52 541H535V553H52" fill="#f9c35a"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#f9c35a"/>
    <circle cx="0" cy="0" r="12" fill="#ee7a58"/></g>{/each}</g>
 </svg>
</figure>
<footer><p>A narrow atelier.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #33253b l c h);color:#f9c35a;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Archivo Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#f9c35a;color:#33253b;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:end;text-align:right}figure{position:absolute;left:0;bottom:4dvh}svg{width:min(58vw,92dvh)}h1{font-size:min(14dvh,12vw)}footer{flex-direction:column;align-items:end}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 2.5s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-2deg) translateX(-46px)}to{transform:rotate(2deg) translateX(27px)}}
 }
 .open .light{fill:#604c76;animation:none} .light{fill:#ee7a58} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
