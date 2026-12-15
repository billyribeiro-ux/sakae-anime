import fs from "node:fs";
import path from "node:path";
import { areas, record, artists, frame, Tales } from "./static/after/score.js";
const out = "audit/after/dist";
const copy = (from, to) => {
  const dst = out + "/" + to;
  if (fs.statSync(from).isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (let f of fs.readdirSync(from)) copy(path.join(from, f), to + "/" + f);
  } else if (!fs.existsSync(dst)) fs.linkSync(from, dst);
};
for (const file of [
  "marks",
  "type",
  "rive.wasm",
  "rive_fallback.wasm",
  "rive-LICENSE.txt",
  "arc-media.json",
])
  copy("static/" + file, file);
for (const dir of ["media", "motion"]) {
  fs.mkdirSync(out + "/" + dir, { recursive: true });
  for (const key of fs
    .readdirSync("static/" + dir)
    .filter((k) => /^arc[a-j][a-j](\.webm|-tall.webm)?$/.test(k)))
    copy("static/" + dir + "/" + key, dir + "/" + key);
}
fs.cpSync("static/after", out + "/after", { recursive: true });
fs.cpSync("audit/after/shell", out, { recursive: true });
const shell = fs.readFileSync(out + "/after.html", "utf8");
fs.writeFileSync(out + "/index.html", shell);
const index = [],
  counts = [],
  names = new Set();
for (const [type, n] of [
  ["W", 1000],
  ["F", 12000],
]) {
  for (let i = 1; i <= n; i++) {
    const id = type + String(i).padStart(5, "0");
    const p = record(id),
      title = p.subject + " · " + p.title;
    if (!p || names.has(title) || typeof artists[p.area].draw !== "function") throw Error(title);
    names.add(title);
    let t = 0;
    const cues = p.times.map((length, shot) => {
      const cue = { start: t, length };
      const f = frame(p, t);
      if (p.area === 9 || p.area === 8) cue.text = Tales.caption(f);
      if (p.area === 8 && [0, 2, 4].includes(shot)) cue.choices = Tales.options(f);
      t += length;
      return cue;
    });
    index.push([id, title, p.area, p.theme, p.duration, p.times.length, p.variant]);
    counts[p.area] ??= [0, 0, 0];
    counts[p.area][p.site ? 0 : 1]++;
    if (!p.site) counts[p.area][2] += p.times.length;
    const body = JSON.stringify({ ...p, chapter: areas[p.area], cues }).replaceAll("<", "\\u003c");
    fs.writeFileSync(
      out + "/records/" + id + ".html",
      shell
        .replace("Rushes · Motion Atlas", title + " · Rushes")
        .replace(
          "<body>",
          '<body><script type="application/json" id="score">' + body + "</script>",
        ),
    );
  }
}
fs.writeFileSync(out + "/catalog.json", JSON.stringify(index));
fs.writeFileSync(out + "/counts.json", JSON.stringify(counts));
console.log(counts);
