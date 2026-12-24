declare module 'troika-three-text' {
	import type { Mesh, Material } from 'three';

	export class Text extends Mesh {
		text: string;
		fontSize: number;
		font: string | null;
		color: number | string;
		anchorX: number | 'left' | 'center' | 'right';
		anchorY: number | 'top' | 'top-baseline' | 'middle' | 'bottom-baseline' | 'bottom';
		letterSpacing: number;
		lineHeight: number;
		outlineWidth: number | string;
		outlineColor: number | string;
		fillOpacity: number;
		material: Material;
		sync(callback?: () => void): void;
		dispose(): void;
	}
}
