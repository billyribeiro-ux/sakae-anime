<script lang="ts">
import {onNavigate} from '$app/navigation'
let {children}=$props()
onNavigate(nav=>{
 if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches||nav.willUnload)return
 return new Promise<void>(done=>{
   document.startViewTransition(async()=>{ done();await nav.complete })
 })
})
</script>
{@render children()}
<style>
@font-face{font-family:Beyond;src:url('/beyond.woff2');font-display:swap}
@font-face{font-family:Fair;src:url('/fair.woff2');font-display:swap}
@font-face{font-family:Fair;src:url('/fair-i.woff2');font-style:italic;font-display:swap}
:global(*),:global(*::before),:global(*::after){box-sizing:border-box}
@font-face{font-family:Archivo;src:url(/archivo.woff2);font-weight:100 900}@font-face{font-family:Fraunces;src:url(/fraunces.woff2);font-weight:100 900}
:global(body){margin:0;background:oklch(97% .01 85);font:16px Beyond,Arial,sans-serif;color:#171713}
:global(body:has(dialog[open])){overflow:hidden}
:global(:focus-visible){outline:3px solid #ef572f;outline-offset:-3px}
:global(::view-transition-group(root)){animation-duration:.27s}
</style>
