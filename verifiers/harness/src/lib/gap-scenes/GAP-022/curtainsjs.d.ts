declare module 'curtainsjs' {
	export class Curtains {
		gl: WebGLRenderingContext | WebGL2RenderingContext | null;
		constructor(params: {
			container: HTMLElement;
			autoRender?: boolean;
			watchScroll?: boolean;
			pixelRatio?: number;
			production?: boolean;
		});
		render(): void;
		resize(): void;
		dispose(): void;
	}
	export class Plane {
		uniforms: Record<string, { name: string; type: string; value: number | number[] }>;
		constructor(
			curtains: Curtains,
			element: HTMLElement,
			params: {
				vertexShader: string;
				fragmentShader: string;
				widthSegments?: number;
				heightSegments?: number;
				uniforms?: Record<string, { name: string; type: string; value: number | number[] }>;
			}
		);
		remove(): void;
	}
}
