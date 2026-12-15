<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let open=$state(false);
</script>
<main class={{open}}>
<header><small>Street theatre　/　07</small><h1>Orfeo</h1></header>
<figure>
 <svg role="img" aria-label="Opera behind limestone columns." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#e1d6c4"/><path d="M19 136Q102 97 213 127" fill="#e9bd60"/>
    <path d="M439 78Q246 63 268 101" fill="#e9bd60"/></g><g class="place"><path d="M48 537V344H553V537" fill="#e1d6c4"/>
    <path d="M107 524V264H492V524" fill="#2b2825"/><path d="M72 537V161H528V537" fill="#2b2825"/><path d="M43 192L300 35L560 192" fill="#2b2825"/>
    <path d="M90 174L299 69L510 174" fill="#e1d6c4"/>
    <circle cx="300" cy="131" r="31" fill="#2b2825"/>{#each Array(7) as _, i (i)}<g transform={"translate("+(66+i*71)+" 192)"}><path d="M0 0H41V306H0" fill="#e1d6c4"/>
    <path d="M-7 2H48V25H-7" fill="#2b2825"/>
    <path d="M-7 292H48V313H-7" fill="#2b2825"/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#2b2825"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#e9bd60"/>
    <circle cx="316" cy="459" r="6" fill="#bbb8b5"/><path d="M52 541H535V553H52" fill="#2b2825"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#2b2825"/>
    <circle cx="0" cy="0" r="12" fill="#e1d6c4"/></g>{/each}<path d="M30 585Q266 560 569 582" stroke="#2b2825" fill="none" stroke-width="3"/><circle class="light" r="21" cx="302" cy="139" fill="#e1d6c4"/></g>
 </svg>
</figure>
<footer><p>Opera behind limestone columns.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></footer>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #bbb8b5 l c h);color:#2b2825;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Rethink Sans Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#2b2825;color:#bbb8b5;border:none;padding:0 1.4em;border-radius:0px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 main{grid-template-columns:55% 45%;align-items:center}header{order:1;align-self:end}figure{grid-row:span 2}svg{width:min(48vw,91dvh)}footer{order:2;flex-direction:column;align-items:start;align-self:start;gap:2em;margin-top:4dvh}h1{font-size:10.8vw}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 3.76s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-8deg) translateX(-46px)}to{transform:rotate(8deg) translateX(27px)}}
 }
 .open .light{fill:#e9bd60;animation:none} .light{fill:#e1d6c4} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
