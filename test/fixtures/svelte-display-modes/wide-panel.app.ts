import { toMcpApp } from "../../../src/svelte.js";
import Panel from "../svelte-host/Panel.svelte";

export default toMcpApp(Panel, {
  name: "wide_panel",
  description: "Show a panel that can fill the screen.",
  props: () => ({ title: "Panel" }),
  displayModes: ["inline", "fullscreen", "pip"],
});
