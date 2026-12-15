<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
</script>
<main class={{open}}>
<div><small>Street theatre　/　24</small><h1>Teatro</h1></div>
<article>
 <svg role="img" aria-label="Velvet curtains on the boulevard." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#251a2f"/><path d="M19 136Q102 97 213 127" fill="#9b4354"/>
    <path d="M439 78Q246 63 268 101" fill="#9b4354"/></g><g class="place"><path d="M175 537V311H425V537" fill="#ffeeae"/><path d="M174 330V194Q286 2 435 194V330" fill="#ffeeae"/>
    <path d="M220 287V211Q306 90 409 211V287" fill="#9b4354"/>
    <circle cx="307" cy="227" r="47" fill="#690e32"/><path d="M133 465Q322 296 277 241H116" fill="#251a2f"/>
    <path d="M382 482Q305 304 328 237H479" fill="#251a2f"/>
    <path d="M189 335H409V427H189" fill="#ffeeae"/><path d="M260 535V412Q300 347 340 412V535" fill="#ffeeae"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#9b4354"/>
    <circle cx="316" cy="459" r="6" fill="#690e32"/><path d="M52 541H535V553H52" fill="#ffeeae"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#ffeeae"/>
    <circle cx="0" cy="0" r="12" fill="#251a2f"/></g>{/each}<path d="M30 585Q266 560 569 582" stroke="#ffeeae" fill="none" stroke-width="3"/><circle class="light" r="21" cx="302" cy="139" fill="#251a2f"/></g>
 </svg>
</article>
<aside><p>Velvet curtains on the boulevard.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #690e32 l c h);color:#ffeeae;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:570 clamp(3rem,17.33vw,12rem)/1 'Newsreader Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ffeeae;color:#690e32;border:none;padding:0 1.4em;border-radius:88px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{justify-items:start}article{position:absolute;right:5%;top:9dvh}svg{width:min(53vw,82dvh)}aside{display:grid;gap:2em;justify-items:start}h1{font-size:9.0vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.55s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-7deg) translateX(-46px)}to{transform:rotate(7deg) translateX(27px)}}
 }
 .open .light{fill:#9b4354;animation:none} .light{fill:#251a2f} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
