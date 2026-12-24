declare module 'curtainsjs' {
	export interface CurtainsUniform {
		name: string;
		type: string;
		value: number | number[] | Float32Array;
	}

	export interface CurtainsParams {
		container: HTMLElement;
		pixelRatio?: number;
		watchScroll?: boolean;
		autoRender?: boolean;
		production?: boolean;
		alpha?: boolean;
	}

	export class Curtains {
		gl: WebGLRenderingContext | WebGL2RenderingContext | null;
		canvas: HTMLCanvasElement | null;
		constructor(params: CurtainsParams);
		render(): void;
		resize(): void;
		dispose(): void;
		onError(cb: () => void): this;
	}

	export interface PlaneParams {
		vertexShader: string;
		fragmentShader: string;
		widthSegments?: number;
		heightSegments?: number;
		uniforms?: Record<string, CurtainsUniform>;
	}

	export class Plane {
		uniforms: Record<string, CurtainsUniform>;
		constructor(curtains: Curtains, element: HTMLElement, params: PlaneParams);
		remove(): void;
	}
}
