import { mount } from "svelte";
import Index from "./folio/Index.svelte";
import Site from "./folio/Site.svelte";
const target = document.getElementById("folio")!;
const data = document.querySelector("#edition")?.textContent;
if (data) mount(Site, { target, props: { s: JSON.parse(data) } });
else mount(Index, { target });

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let departure: Animation | undefined;
  document.addEventListener("click", (event) => {
    const a = event.target instanceof Element ? event.target.closest("a") : null;
    if (
      !a ||
      a.origin !== location.origin ||
      a.hasAttribute("download") ||
      a.target ||
      a.hash ||
      event.defaultPrevented ||
      event.button ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    )
      return;
    event.preventDefault();
    departure?.cancel();
    departure = target.animate([{ opacity: 1 }, { opacity: 0.08 }], {
      duration: 340,
      easing: "ease-in",
      fill: "forwards",
    });
    departure.onfinish = () => location.assign(a.href);
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) departure?.cancel();
  });
}
