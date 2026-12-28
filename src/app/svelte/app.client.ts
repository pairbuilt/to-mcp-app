// mountApp(): renders a View with Svelte. The build's generated entry calls it; app configs never do.
import { mount } from "svelte";
import type { Bridge } from "../../bridge/bridge.client.js";
import { createView } from "../view.client.js";
import type { AppDefinition } from "./define.client.js";
import View from "./View.svelte";

/** `bridge` comes from the entry of an app with routes, installed there before the app's modules loaded. */
export function mountApp(app: AppDefinition, bridge?: Bridge) {
  const target = document.getElementById("root") ?? document.body.appendChild(document.createElement("div"));
  mount(View, { target, props: { app, view: createView(app, { bridge }) } });
}
