import { editions } from "./folio_data.mjs";
import fs from "node:fs";
const root = "audit/folio/dist";
const read = (p) => JSON.parse(fs.readFileSync(p));
function link(src, dest) {
  if (!fs.existsSync(root + "/" + dest)) fs.linkSync(src, root + "/" + dest);
}
for (const dir of ["after", "thumb", "records", "marks", "media", "motion", "instruments", "type"])
  fs.mkdirSync(root + "/" + dir, { recursive: true });
for (const name of ["rive.wasm", "rive_fallback.wasm", "rive-LICENSE.txt"])
  link("static/" + name, name);
for (const name of fs.readdirSync("static/type")) link("static/type/" + name, "type/" + name);
fs.cpSync("static/folio", root + "/after", { recursive: true });
fs.copyFileSync("static/after/surface.js", root + "/after/surface.js");
const old = read("src/lib/legacy.json").map(({ slug, name, direction, collection }, i) => ({
  id: "O" + String(i + 1).padStart(4, "0"),
  name,
  area: collection,
  theme: direction,
  url: "http://127.0.0.1:4325/?site=" + slug,
  img: "/thumb/O-" + slug + ".jpg",
  batch: "Original",
}));
for (const r of old) link("../atlas-web/static/covers/" + r.img.slice(9), r.img.slice(1));
const arc = read("static/arc-catalog.json");
const names = [
  "Racing & sport",
  "WebGL worlds",
  "Scroll cinema",
  "Luxury objects",
  "Kinetic type",
  "Rive gardens",
  "Spatial galleries",
  "Reactive sound",
  "Field guides",
  "Print studios",
  "3D products",
  "Camera journeys",
  "Athletes",
  "Physics",
  "Rive machines",
  "Documentaries",
  "Architecture",
  "Portals",
  "Branching stories",
  "Shop & book",
];
const front = [...read("audit/catalog.json"), ...arc].map(({ slug, name, direction, area }, i) => {
  link("static/covers/" + slug + ".jpg", "thumb/A-" + slug + ".jpg");
  return {
    id: "A" + String(i + 1).padStart(4, "0"),
    name,
    area: names[area],
    theme: direction,
    url: "http://127.0.0.1:4326/?site=" + slug,
    img: "/thumb/A-" + slug + ".jpg",
    batch: area < 10 ? "Frontiers" : "Arc",
  };
});
const rush = read("audit/after/dist/catalog.json")
  .filter(([id]) => id[0] === "W")
  .map(([id, title, a]) => {
    const [theme, name] = title.split(" · ");
    link("audit/after/dist/thumb/" + id + ".jpg", "thumb/" + id + ".jpg");
    return {
      id,
      name,
      area: [
        "Cut room",
        "Long take",
        "Dynamics",
        "Sound studio",
        "Projection",
        "Racing",
        "Living type",
        "Print studio",
        "Story paths",
        "Field films",
      ][a],
      theme,
      url: "http://127.0.0.1:4328/records/" + id + ".html",
      img: "/thumb/" + id + ".jpg",
      batch: "Rushes",
    };
  });
const latest = editions(arc, read("static/arc-media.json"));
for (const s of latest) {
  fs.mkdirSync(root + "/media/" + s.group, { recursive: true });
  for (const file of [
    s.image,
    s.film,
    s.film.replace(".webm", "-tall.webm"),
    "/marks/" + s.g + ".riv",
  ])
    link("static" + file, file.slice(1));
  if (s.family === 5) {
    const f = "instruments/" + (s.i % 40) + ".riv";
    link("static/" + f, f);
  }
}
const cards = latest.map(({ id, name, area, theme, url, img, batch }) => ({
  id,
  name,
  area,
  theme,
  url,
  img,
  batch,
}));
const all = [
  ...cards.sort((a, b) => ((+a.id.slice(1) - 1) % 10) - ((+b.id.slice(1) - 1) % 10)),
  ...rush,
  ...front,
  ...old,
];
for (const key of ["url", "id", "img"])
  if (new Set(all.map((r) => r[key])).size !== 4000) throw Error(key);
fs.writeFileSync(root + "/catalog.json", JSON.stringify(all));
fs.writeFileSync(root + "/editions.json", JSON.stringify(latest));
fs.writeFileSync(
  root + "/probe.html",
  '<!doctype html><html lang="en"><meta charset="utf-8"><title>Folio verifier</title><link rel="stylesheet" href="/after/style.css"></html>',
);
if (fs.existsSync("audit/folio/shell/folio.html")) {
  fs.cpSync("audit/folio/shell", root, { recursive: true });
  const html = fs.readFileSync(root + "/folio.html", "utf8");
  fs.writeFileSync(root + "/index.html", html);
  for (const s of latest) {
    const copy = html
      .replace("Folio · Motion Atlas", s.name + " · " + s.theme)
      .replace(
        "<body>",
        '<body><script type="application/json" id="edition">' +
          JSON.stringify(s).replaceAll("<", "\\u003c") +
          "</script>",
      );
    fs.writeFileSync(root + s.url, copy);
  }
}
console.log(
  all.length,
  new Set(latest.map((p) => p.name)).size,
  new Set(latest.map((p) => p.theme)).size,
);
