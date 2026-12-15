<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let active=$state(false);
</script>
<main class={{active}}>
 <div><span>Puppet theatre　/　22</span><h1>Polo</h1></div>
 <figure>
 <svg viewBox="0 0 600 600" role="img" aria-label="A striped pony on the carousel.">
 {#each Array(24) as _, i (i)}<g transform={"rotate(" + i * 15.0 + " 300 300)"}><path d="M300 20L319 276H284Z" fill="#83464e"/></g>{/each}
 <g class="star">
 <path d="M293 21H316V581H293Z" fill="#2c1b28"/>
    <path d="M128 242H389V393H128Z" fill="#ffe8ab"/>
    <path d="M153 301L204 390L257 258Z" fill="#2c1b28"/>
    <path d="M208 241H352V297H208Z" fill="#e3472b"/><g class="sway" style="transform-origin:380px 292px"><path d="M332 306L390 54L465 140L551 215L503 256L424 229V350Z" fill="#ffe8ab"/>
    <circle cx="440" cy="173" r="11" fill="#2c1b28"/>
    <path d="M350 229L325 88L391 120Z" fill="#e3472b"/></g><g class="arm" style="transform-origin:275px 355px"><path d="M145 344L167 351L93 519H45ZM370 321L514 344L443 463L411 439L449 380L311 379Z" fill="#ffe8ab"/></g><g class="sway" style="transform-origin:161px 265px"><path d="M157 252Q6 152 36 410Q79 264 172 309Z" fill="#e3472b"/></g>
 </g>
 
 </svg>
 </figure>
 <aside><p>A striped pony on the carousel.</p><button aria-pressed={active} onclick={()=>active=!active}>{active?'Return':'Gallop'}</button></aside>
</main>
<style>
 main{min-height:100dvh;box-sizing:border-box;padding:5dvh 6vw;background:oklch(from #f6b955 l c h);color:#2c1b28;font:500 16px/1.35 system-ui;overflow:clip;display:grid;align-content:space-between;gap:1.1rem;position:relative}
 h1{margin:.13em 0 0;letter-spacing:-.055em;font:730 clamp(2.8rem,divINGvw,12rem)/.93 'Space Grotesk Variable',serif}
 span{font:clamp(.68rem,1vw,1rem) monospace;text-transform:uppercase;letter-spacing:.116em}
 figure{margin:0;display:grid;place-items:center}
 svg{width:min(86vw,50dvh);overflow:visible;display:block}
 aside{display:flex;align-items:start;gap:1.25rem;flex-direction:column}
 p{font-size:clamp(1rem,1.45vw,1.6rem);margin:0;max-width:28ch;text-wrap:balance}
 button{background:#2c1b28;color:#f6b955;min-height:48px;padding:0 1.6rem;border:0;border-radius:0px;font:inherit;cursor:pointer}
 @media(hover: hover) and (pointer: fine){button:hover{outline:1px solid;outline-offset:-6px}}
 .star{transform-origin:300px 300px}
 .active .star{transform:translateY(-38px) rotate(11deg)}
 .active .arm{transform:rotate(-69deg)}
 @media(prefers-reduced-motion:no-preference){
 .star,.arm{transition:transform .86s cubic-bezier(.22,1.31,.43,1)}
 .sway,.arm{animation:dance 1.79s ease-in-out infinite alternate}
 .arm{animation-direction:alternate-reverse;animation-delay:-.24s}
 .active .arm{animation:none}
 @keyframes dance{from{rotate:-12deg}to{rotate:12deg}}
 @keyframes roll{to{rotate:360deg}}
 }
 @media(min-width:860px) and (orientation:landscape){
 h1{font-size:min(11vw,15dvh)}
 main{justify-items:end;text-align:right}figure{position:absolute;left:3vw;top:50%;translate:0 -50%}svg{width:min(57vw,89dvh)}aside{align-items:end}
 }
 
</style>
