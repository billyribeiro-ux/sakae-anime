declare module "troika-three-text" {
  import { Mesh } from "three";
  export class Text extends Mesh {
    font: string;
    text: string;
    anchorX: string;
    anchorY: string;
    color: string;
    fontSize: number;
    curveRadius: number;
    gpuAccelerateSDF: boolean;
    sync(cb: () => void): void;
    dispose(): void;
  }
}
