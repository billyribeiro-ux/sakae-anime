<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Street theatre　/　13</small><h1>Vinyl</h1></header>
<figure>
 <svg role="img" aria-label="A tiny record store." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#ff6d30"/><path d="M19 136Q102 97 213 127" fill="#8ba6a6"/>
    <path d="M439 78Q246 63 268 101" fill="#8ba6a6"/></g><g class="place"><path d="M72 537V199H528V537" fill="#fad749"/><circle cx="300" cy="187" r="147" fill="#fad749"/>
    <circle cx="300" cy="187" r="124" fill="#35342e"/>
    <circle cx="300" cy="187" r="73" fill="#8ba6a6"/>
    <circle cx="300" cy="187" r="41" fill="#ff6d30"/>
    <circle cx="300" cy="187" r="12" fill="#35342e"/>{#each Array(2) as _, i (i)}<g transform={"translate("+(174+i*218)+" 245)"}><path d="M0 7h34v37H0Z" fill="#ff6d30" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(2) as _, i (i)}<g transform={"translate("+(174+i*218)+" 310)"}><path d="M0 7h34v37H0Z" fill="#ff6d30" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(2) as _, i (i)}<g transform={"translate("+(174+i*218)+" 375)"}><path d="M0 7h34v37H0Z" fill="#ff6d30" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#fad749"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#8ba6a6"/>
    <circle cx="316" cy="459" r="6" fill="#35342e"/><path d="M52 541H535V553H52" fill="#fad749"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#fad749"/>
    <circle cx="0" cy="0" r="12" fill="#ff6d30"/></g>{/each}</g>
 </svg>
</figure>
<footer><p>A tiny record store.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #35342e l c h);color:#fad749;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,20vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#fad749;color:#35342e;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 header{writing-mode:vertical-rl}main{grid-template-columns:auto 1fr 1fr;align-content:center;align-items:center;gap:2em}svg{width:min(49vw,80dvh)}h1{font-size:min(13dvh,10.8vw)}footer{display:grid;gap:1em}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.13s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-5deg) translateX(-46px)}to{transform:rotate(5deg) translateX(27px)}}
 }
 .open .light{fill:#8ba6a6;animation:none} .light{fill:#ff6d30} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
