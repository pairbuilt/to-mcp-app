// Browser entry for Svelte 5: what an app config of a Svelte component imports.
export { ActionError } from "./app/app.contract.js";
export { type AppConfig, type AppDefinition, toMcpApp } from "./app/svelte/define.client.js";
export { useHost } from "./app/svelte/host.client.js";
