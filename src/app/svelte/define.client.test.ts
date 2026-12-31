// What toMcpApp() from to-mcp-app/svelte promises a Svelte user's types. Checked by `typecheck`.
import type { Component, Snippet } from "svelte";
import { expect, expectTypeOf, it } from "vitest";
import { z } from "zod";
import type { OpenArgs } from "../../server.js";
import { type AppConfig, type AppDefinition, toMcpApp } from "../../svelte.js";

type Props = {
  notes: string[];
  onAdd: (text: string) => void;
  // biome-ignore lint/suspicious/noExplicitAny: a callback may return any.
  onAny?: () => any;
  children?: Snippet;
  row?: Snippet<[string]>;
};
const component = (() => ({})) as unknown;
const Notes = component as Component<Props>;
const Providers = component as Component<{ children: Snippet }>;

const config = { name: "notes", description: "Show notes." };
const props = (data: { notes: string[] }) => ({ notes: data.notes });
const say = () => ({ message: "Hello" });

const app = toMcpApp(Notes, {
  ...config,
  input: z.object({ folder: z.string() }),
  props,
  actions: { onAdd: { tool: { input: z.object({ text: z.string() }) }, args: (text: string) => ({ text }) } },
  wrapper: Providers,
});

it("infers the props, the open tool's data and its arguments", () => {
  expect(app.component).toBe(Notes);
  expectTypeOf(app).toEqualTypeOf<AppDefinition<Props, { notes: string[] }, { folder: string }>>();
  expectTypeOf<OpenArgs<typeof app>>().toEqualTypeOf<{ folder: string }>();
});

it("takes a Svelte component as the wrapper", () => {
  expectTypeOf<AppConfig<Props, unknown>["wrapper"]>().toEqualTypeOf<Component<{ children: Snippet }> | undefined>();
  // @ts-expect-error a wrapper is a component, not a name
  toMcpApp(Notes, { ...config, props, actions: { onAdd: say }, wrapper: "div" });
});

it("rejects props that do not fit the component", () => {
  // @ts-expect-error `notes` is missing
  toMcpApp(Notes, { ...config, props: () => ({ onAdd: () => {} }) });
});

it("offers callbacks as actions, whatever they return, but not snippets", () => {
  toMcpApp(Notes, { ...config, props, actions: { onAdd: say, onAny: say } });
  // @ts-expect-error `children` is markup the parent passes in
  toMcpApp(Notes, { ...config, props, actions: { onAdd: say, children: say } });
  // @ts-expect-error so is a snippet with parameters
  toMcpApp(Notes, { ...config, props, actions: { onAdd: say, row: say } });
});

it("takes a component whose props are not typed", () => {
  // biome-ignore lint/suspicious/noExplicitAny: what TypeScript without svelte-check sees for a .svelte file.
  const Untyped = component as Component<Record<string, any>>;
  toMcpApp(Untyped, { ...config, props, actions: { onAdd: say } });
});
