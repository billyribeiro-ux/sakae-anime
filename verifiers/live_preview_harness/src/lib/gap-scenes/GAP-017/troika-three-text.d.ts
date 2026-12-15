declare module 'troika-three-text' {
	import type { Mesh } from 'three';
	export class Text extends Mesh {
		text: string;
		fontSize: number;
		color: string | number;
		anchorX: 'left' | 'center' | 'right' | number;
		anchorY: 'top' | 'middle' | 'bottom' | number;
		letterSpacing: number;
		lineHeight: number;
		sync(callback?: () => void): void;
		dispose(): void;
	}
}
