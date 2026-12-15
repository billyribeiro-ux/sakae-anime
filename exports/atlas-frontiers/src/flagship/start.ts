import { mount } from "svelte";
import Index from "./Index.svelte";
import Site from "./Site.svelte";
import { themes, type Entry } from "./art";
import "./style.css";
import "./motion.css";

const target = document.getElementById("longform")!;
const data = document.getElementById("edition")?.textContent;

async function openSite(s: Entry) {
  // Measure the pinned scene with its final type. Keep a bounded fallback for offline fonts.
  const display = themes[s.design].split(" ")[3];
  const fonts = new Set(["Grotesk", "Mono", display]);
  const loaded = Promise.allSettled([...fonts].map((f) => document.fonts.load("16px " + f)));
  await Promise.race([loaded, new Promise((resolve) => setTimeout(resolve, 650))]);
  mount(Site, { target, props: { s } });
}

if (data) void openSite(JSON.parse(data));
else mount(Index, { target });
