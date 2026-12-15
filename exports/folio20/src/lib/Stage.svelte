<script lang="ts">
import type {Component} from 'svelte'
interface Input {score:any;progress:number;paused:boolean}
let {score,progress,paused}:Input=$props()
const renderers=import.meta.glob<{default:Component<Input>}>('./*/Scene.svelte')
let module=$derived(renderers['./'+score.group+'/Scene.svelte']())
</script>
{#await module then m}
<div class="host" data-work={score.id}><m.default {score} {progress} {paused}/></div>
{/await}
<style>.host{position:relative;isolation:isolate;width:100%;height:100%;overflow:clip}</style>
