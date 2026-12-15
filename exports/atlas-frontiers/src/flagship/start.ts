import { mount } from "svelte";
import Index from "./Index.svelte";
import Site from "./Site.svelte";
import "./style.css";
const target = document.getElementById("longform")!;
const data = document.getElementById("edition")?.textContent;
if (data) mount(Site, { target, props: { s: JSON.parse(data) } });
else mount(Index, { target });
