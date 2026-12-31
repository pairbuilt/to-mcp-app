// toMcpApp(): defineApp() with Svelte's types. It only returns a definition, so the build can import it in Node.
import type { Component, Snippet } from "svelte";
import type { input as ZodInput, ZodObject } from "zod";
import {
  type CallbackProps,
  defineApp,
  type AppConfig as SharedConfig,
  type AppDefinition as SharedDefinition,
} from "../app.contract.js";

type Wrapper = Component<{ children: Snippet }>;

/** A snippet's type is a function's, told apart by what it returns; a callback that returns `any` is not one. */
type IsSnippet<F> = F extends (...args: never[]) => infer R
  ? 0 extends 1 & R
    ? false
    : R extends ReturnType<Snippet>
      ? true
      : false
  : false;

type ActionProps<P> = {
  [K in CallbackProps<P>]: IsSnippet<NonNullable<P[K]>> extends true ? never : K;
}[CallbackProps<P>];

export type AppConfig<P, D, A extends string = string, I extends ZodObject = ZodObject> = SharedConfig<
  P,
  D,
  A,
  I,
  Wrapper
>;

// biome-ignore lint/suspicious/noExplicitAny: the defaults let any app's definition stand in for "some app".
export type AppDefinition<P extends object = any, D = any, Input = Record<string, unknown>> = SharedDefinition<
  P,
  D,
  Input,
  SvelteComponent<P>,
  Wrapper
>;

// biome-ignore lint/suspicious/noExplicitAny: a component may export anything and bind any prop.
type SvelteComponent<P extends object> = Component<P, any, any>;

export function toMcpApp<
  P extends object,
  D = unknown,
  A extends ActionProps<P> = never,
  I extends ZodObject = ZodObject,
>(component: SvelteComponent<P>, config: AppConfig<P, D, A, I>): AppDefinition<P, D, ZodInput<I>> {
  return defineApp(component, config, "svelte");
}
