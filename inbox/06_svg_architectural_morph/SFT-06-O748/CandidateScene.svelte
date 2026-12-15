<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Street theatre　/　23</small><h1>Hearth</h1></section>
<figure>
 <svg role="img" aria-label="A pottery kiln." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#faa328"/><path d="M19 136Q102 97 213 127" fill="#a23224"/>
    <path d="M439 78Q246 63 268 101" fill="#a23224"/></g><g class="place"><path d="M154 537V300H446V537" fill="#eac381"/><path d="M154 321Q194 201 223 75H362Q402 291 459 321" fill="#eac381"/>
    <path d="M199 306Q300 176 380 306" fill="#faa328"/><path d="M170 302H435V440H170" fill="#eac381"/>{#each Array(4) as _, i (i)}<g transform={"translate("+(181+i*68)+" 314)"}><path d="M0 7h34v37H0Z" fill="#faa328" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}{#each Array(4) as _, i (i)}<g transform={"translate("+(181+i*68)+" 379)"}><path d="M0 7h34v37H0Z" fill="#faa328" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#eac381"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#a23224"/>
    <circle cx="316" cy="459" r="6" fill="#332117"/><path d="M52 541H535V553H52" fill="#eac381"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#eac381"/>
    <circle cx="0" cy="0" r="12" fill="#faa328"/></g>{/each}</g>
 </svg>
</figure>
<footer><p>A pottery kiln.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #332117 l c h);color:#eac381;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Fraunces Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#eac381;color:#332117;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}section{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:9.0vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.34s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-6deg) translateX(-46px)}to{transform:rotate(6deg) translateX(27px)}}
 }
 .open .light{fill:#a23224;animation:none} .light{fill:#faa328} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
