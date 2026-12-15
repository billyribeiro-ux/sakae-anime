<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
</script>
<main class={{open}}>
<section><small>Street theatre　/　02</small><h1>Odeon</h1></section>
<article>
 <svg role="img" aria-label="An art deco picture house." viewBox="0 0 600 600">
 <g class="sky"><circle cx="157" cy="143" r="69" fill="#fd7560"/><path d="M19 136Q102 97 213 127" fill="#b05b84"/>
    <path d="M439 78Q246 63 268 101" fill="#b05b84"/></g><g class="place"><path d="M48 537V344H553V537" fill="#fd7560"/>
    <path d="M107 524V264H492V524" fill="#ffdb9e"/><path d="M93 537V402H507V537" fill="#ffdb9e"/><path d="M162 330V170H210V141H271V73H329V141H390V170H438V330" fill="#ffdb9e"/>
    <path d="M261 309V173H339V309" fill="#fd7560"/>
    <path d="M91 370H509V267H91" fill="#ffdb9e"/>
    <path d="M114 282H487V352H114" fill="#b05b84"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(152+i*132)+" 416)"}><path d="M0 47V16a16 16 0 0 1 32 0V47" fill="#fd7560" class="light" style:animation-delay={-i*.41+"s"}/></g>{/each}<path d="M260 535V412Q300 347 340 412V535" fill="#ffdb9e"/>
    <path d="M271 535V420A29 29 0 0 1 329 420V535" fill="#b05b84"/>
    <circle cx="316" cy="459" r="6" fill="#221b38"/><path d="M52 541H535V553H52" fill="#ffdb9e"/>{#each Array(3) as _, i (i)}<g transform={"translate("+(110+i*189)+" 525)"}><path d="M-12 0H14L7 23H-6" fill="#ffdb9e"/>
    <circle cx="0" cy="0" r="12" fill="#fd7560"/></g>{/each}<path d="M30 585Q266 560 569 582" stroke="#ffdb9e" fill="none" stroke-width="3"/></g>
 </svg>
</article>
<aside><p>An art deco picture house.</p><button aria-pressed={open} onclick={()=>open=!open}>{open?'Step back':'Come closer'}</button></aside>
</main>
<style>
 main{position:relative;box-sizing:border-box;min-height:100dvh;isolation:isolate;overflow:clip;background:oklch(from #221b38 l c h);color:#ffdb9e;font:500 16px/1.4 system-ui;display:grid;padding:5dvh 6vw;align-content:space-between}
 h1{margin:.18em 0 0;font:730 clamp(3rem,20vw,12rem)/1 'Space Grotesk Variable',serif;letter-spacing:-.046em}
 small{font:500 12px ui-monospace,monospace;letter-spacing:.085em;text-transform:uppercase}
 article{margin:0;display:grid;place-items:center}
 svg{width:min(92vw,51dvh);display:block;overflow:visible}
 aside{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
 p{max-width:26ch;margin:0;font-size:clamp(.95rem,1.4vw,1.35rem)}
 button{background:#ffdb9e;color:#221b38;border:none;padding:0 1.4em;border-radius:5px;cursor:pointer;min-height:48px;font:inherit}
 .place,.sky{transform-box:view-box;transform-origin:300px 300px}
 .open .place{transform:translateY(-45px) scale(1.24)}
 
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid currentColor;outline-offset:-5px}}
 @media(min-width:825px) and (orientation:landscape){
 section,aside{display:flex;justify-content:space-between;align-items:center;border-block-end:1px solid;padding-bottom:1em}h1{font-size:8dvh}svg{width:62dvh}p{max-width:40ch}
 }
 @media(prefers-reduced-motion:no-preference){
 .place{transition:transform 1s cubic-bezier(.2,.8,.2,1)}
 .sky{animation:wind 2.71s ease-in-out infinite alternate}
 @keyframes wind{from{transform:rotate(-3deg) translateX(-46px)}to{transform:rotate(3deg) translateX(27px)}}
 }
 .open .light{fill:#b05b84;animation:none} .light{fill:#fd7560} @media(prefers-reduced-motion:no-preference){.light{animation:lamp 2.2s infinite alternate}@keyframes lamp{from{opacity:.45}to{opacity:1}}}</style>
