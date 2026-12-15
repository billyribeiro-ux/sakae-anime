declare module "curtainsjs" {
  export class Curtains {
    constructor(o: object);
    gl: WebGLRenderingContext;
    render(): void;
    dispose(): void;
    renderer: { nextRender: { execute(): void } };
  }
  export class Plane {
    constructor(c: Curtains, h: HTMLElement, o: object);
    loadCanvas(n: HTMLCanvasElement): void;
    uniforms: Record<string, { value: number }>;
  }
}
