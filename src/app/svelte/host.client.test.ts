import { svelte } from "@sveltejs/vite-plugin-svelte";
import { createServer } from "vite";
import { expect, expectTypeOf, it } from "vitest";
import type { useHost as reactUseHost } from "../../index.js";
import { useHost } from "../../svelte.js";

it("is null outside a View, so a component still renders on its own app's server", async () => {
  const vite = await createServer({
    configFile: false,
    logLevel: "silent",
    plugins: [svelte()],
    server: { middlewareMode: true },
  });
  try {
    const { render } = await vite.ssrLoadModule("svelte/server");
    const { default: Panel } = await vite.ssrLoadModule("/test/fixtures/svelte-host/Panel.svelte");
    expect(render(Panel, { props: { title: "Own app" } }).body).toContain("<h1>Own app</h1>");
  } finally {
    await vite.close();
  }
});

it("gives the same host as React's", () => {
  expectTypeOf(useHost).toEqualTypeOf<typeof reactUseHost>();
});
