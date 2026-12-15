import { onMount } from "svelte";

// Keep only the current tab's in-memory drafts. Neither the URL nor persistent storage receives user text.
const drafts = new Map<string, unknown>();
export function retain<T>(id: () => string, read: () => T, write: (value: T) => void) {
  onMount(() => {
    const key = id();
    if (drafts.has(key)) write(drafts.get(key) as T);
    return () => {
      drafts.set(key, read());
    };
  });
}
