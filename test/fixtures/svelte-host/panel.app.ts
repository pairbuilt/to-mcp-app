import { toMcpApp } from "../../../src/svelte.js";
import Panel from "./Panel.svelte";

export default toMcpApp(Panel, {
  name: "panel",
  description: "Show a panel.",
  props: () => ({ title: "Panel" }),
});
