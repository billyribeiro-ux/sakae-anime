import type { Component } from 'svelte';
import type { PageLoad } from './$types';

const loaders = import.meta.glob<{ default: Component }>('/src/lib/scenes/*.svelte');

export const load: PageLoad = async ({ params }) => {
	const key = `/src/lib/scenes/${params.id}.svelte`;
	const loader = loaders[key];
	if (!loader) {
		return { id: params.id, Scene: null as Component | null };
	}
	const mod = await loader();
	return { id: params.id, Scene: mod.default };
};
