// useHost() for Svelte: how a component inside a View reaches the host (ADR 0014).
import type { App } from "@modelcontextprotocol/ext-apps";
import { getContext, setContext } from "svelte";

const HOST = Symbol("to-mcp-app host");

/** For the View, which sets this before it has connected: so it gives a way to read the host, not the host. */
export function provideHost(host: () => App | null) {
  setContext(HOST, host);
}

/**
 * The View's connected ext-apps `App`, or `null` outside a View, as in the component's own app. Use it for display
 * modes, links, downloads and the host's context. Call it while the component initializes, as with `getContext`: not in
 * an event handler or after an `await`. Listen with `addEventListener`: setting an `on...` handler replaces the View's
 * own, which stops its props updating.
 */
export function useHost(): App | null {
  return getContext<(() => App | null) | undefined>(HOST)?.() ?? null;
}
