<script lang="ts">
  import type {Input} from './draw'
  import Desk from './Desk.svelte'
  import Gesture from './Gesture.svelte'
  import Music from './Music.svelte'
  let {score,progress,paused,time}:Input=$props()
</script>
<div class="craft" style:--p={score.colors[0]} style:--i={score.colors[1]} style:--a={score.colors[2]}>
  {#if score.family<4}
    <Desk {score} {progress} {time} {paused}/>
  {:else if score.family<7}
    <Gesture {score} {progress} {time} {paused}/>
  {:else}
    <Music {score} {progress} {time} {paused}/>
  {/if}
</div>
<style>
.craft{container-type:size;position:relative;width:100%;height:100%;max-height:100dvh;overflow:clip;background:var(--p);color:var(--i);font:clamp(14px,1.1vw,18px)/1.1 Beyond,sans-serif;--thin:color-mix(in oklch,var(--i) 26%,transparent);--gap:clamp(12px,2.5cqw,40px)}
.craft :global(*){box-sizing:border-box}
.craft :global(canvas){display:block;width:100%;height:100%}
.craft :global(.tag){font:500 clamp(10px,.94cqw,14px)/1.25 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.06em}
.craft :global(button),.craft :global(input){font:inherit;cursor:pointer;color:inherit;min-width:44px;min-height:44px;margin:0}
.craft :global(input[type=range]){width:100%;height:44px;accent-color:var(--a)}
.craft :global(button){padding:0 12px;background:var(--p);border:1px solid var(--thin);border-radius:6px}
.craft :global(button.active){background:var(--i);color:var(--p)}
.craft :global(button:disabled){cursor:default;opacity:.55}
.craft :global(:focus-visible){outline:3px solid var(--a);outline-offset:2px}
@media (hover: hover) and (pointer: fine){.craft :global(button:hover){border-color:var(--a);box-shadow:0 0 0 1px var(--a)}}
@media (prefers-reduced-motion:reduce){.craft :global(*){transition:none;animation:none}}
</style>
