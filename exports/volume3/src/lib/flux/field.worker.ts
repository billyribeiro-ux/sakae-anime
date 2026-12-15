import { field } from "./current";
import type { Score } from "./stage";
self.onmessage = ({ data }: { data: Score }) => {
  const page = new OffscreenCanvas(980, 980);
  const ctx = page.getContext("2d");
  if (ctx) {
    field(ctx, data, 0, 0.25, 0.5, 0.5, true);
    const texture = page.transferToImageBitmap();
    self.postMessage(texture, { transfer: [texture] });
  }
};
