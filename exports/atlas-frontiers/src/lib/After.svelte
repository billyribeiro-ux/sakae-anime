<script lang="ts">
 import {glyph} from './motion'
 let problem=$state(false)
 function enter(host:HTMLElement){
   const path='/after/desk.js'
   let leave:(()=>void)|undefined, active=true
   void import(/* @vite-ignore */ path).then(api=>{
    if(active)leave=api.mount(host,glyph)
   }).catch(error=>{problem=true;console.error(error)})
   return ()=>{active=false;leave?.()}
 }
</script>
{#if problem}
 <p>Could not start the player. <a href="/">Return to the library</a></p>
{:else}
 <div {@attach enter}></div>
{/if}
