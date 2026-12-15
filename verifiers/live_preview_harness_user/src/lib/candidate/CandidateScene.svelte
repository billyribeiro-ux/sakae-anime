<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import { attachPaperSite } from './src/paperController';

  const attachSite: Attachment<HTMLElement> = (node) => attachPaperSite(node);
</script>

<div class="paper-root" {@attach attachSite}></div>

<style>
  :global(body) {
    font-family: "Host Grotesk", ui-sans-serif, system-ui, sans-serif !important;
  }

  .paper-root {
    min-height: 100vh;
    background-color: var(--color-ground, #fcfaf5);
    color: var(--color-ink, #0f0e0c);
  }
</style>
