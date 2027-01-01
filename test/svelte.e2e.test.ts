// Svelte 5 components as Views: the same build, server and host as React's.
import { afterAll, beforeAll, expect, it } from "vitest";
import { type Host, openApp, startHost } from "./e2e/harness.js";

let host: Host;
beforeAll(async () => {
  host = await startHost();
});
afterAll(() => host?.close());

it("renders a Svelte component with props from the open tool's data, inside its wrapper", async () => {
  const { view } = await openApp(host, "svelte", "greeting", { name: "Ada" });
  await view.getByRole("heading", { name: "Hello, Ada" }).waitFor({ timeout: 10_000 });
  expect(await view.getByText("Locale: en-IN").count()).toBe(1);
});

it("gives the wrapper the host too", async () => {
  const { view } = await openApp(host, "svelte", "greeting", { name: "Ada" });
  await view.getByText("Theme: light").waitFor({ timeout: 10_000 });
});

it("keeps the component's own state and styles", async () => {
  const { view } = await openApp(host, "svelte", "greeting", { name: "Ada" });
  await view.getByRole("button", { name: "Waved 0 times" }).click();
  await view.getByRole("button", { name: "Waved 1 times" }).waitFor({ timeout: 10_000 });
  const color = await view.getByRole("heading").evaluate((heading) => getComputedStyle(heading).color);
  expect(color).toBe("rgb(1, 2, 3)");
});

it("shows an alert when the app's props function throws", async () => {
  const { view } = await openApp(host, "svelte-throwing-props", "profile", {});
  const alert = view.getByRole("alert");
  await alert.waitFor({ timeout: 10_000 });
  expect(await alert.textContent()).toMatch(/profile.*props/i);
});
