import { MercatorCoordinate } from "maplibre-gl";
import { WebMercatorViewport } from "@deck.gl/core";
import { calcExtents } from "layercake";
import type { Work, Ctx } from "./fields";
export function route(s: Work, w: number, h: number) {
  const lat = s.pitch * 8 - 39,
    lon = s.phase * 36 - 115;
  const stations = s.actors.map((a) =>
    MercatorCoordinate.fromLngLat([lon + 2 * (a.x - 0.5), lat + (a.y - 0.5)], a.size * 7800),
  );
  const {
    z: [low, high],
  } = calcExtents(stations, { z: (e) => e.toAltitude() });
  const box = Math.min(w, h) * 0.3;
  return (c: Ctx, t: number, p: number) => {
    const v = new WebMercatorViewport({
      width: box,
      height: box,
      latitude: lat,
      longitude: lon,
      zoom: Math.log2(box * 0.23),
      pitch: 40,
      bearing: t * 5,
    });
    const dots = stations.map((a) => {
      const ll = a.toLngLat();
      return v.project([ll.lng, ll.lat, a.toAltitude()]);
    });
    c.save();
    c.translate(w - box - 10, 10);
    c.beginPath();
    c.arc(box / 2, box / 2, box * 0.49, 0, Math.PI * 2);
    c.clip();
    c.fillStyle = s.colors[0];
    c.fillRect(0, 0, box, box);
    c.strokeStyle = s.colors[1];
    c.lineWidth = 1;
    c.stroke();
    c.beginPath();
    dots.forEach(([x, y]) => c.lineTo(x, y));
    c.stroke();
    dots.forEach(([x, y], i) => {
      const r = (stations[i].toAltitude() - low) / (high - low);
      c.fillStyle = s.colors[i === Math.round(p * (dots.length - 1)) ? 2 : 1];
      c.beginPath();
      c.arc(x, y, box * (0.016 + 0.018 * r), 0, Math.PI * 2);
      c.fill();
    });
    c.restore();
  };
}
