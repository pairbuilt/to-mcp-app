<!-- Renders the View's state. Shipped as it is: the user's own Svelte plugin compiles it (`pnpm build` copies it). -->
<script lang="ts">
import { createSubscriber } from "svelte/reactivity";
import type { View } from "../view.client.js";
import type { AppDefinition } from "./define.client.js";
import { provideHost } from "./host.client.js";

const { app, view }: { app: AppDefinition; view: View } = $props();

const subscribe = createSubscriber((update) => view.subscribe(update));
const state = $derived.by(() => {
  subscribe();
  return view.state();
});
provideHost(() => {
  const now = view.state(); // not `state`: the host never changes, so nothing that reads it should rerun
  return now?.status === "open" ? now.host : null;
});

const Component = $derived(app.component);
const Wrapper = $derived(app.config.wrapper);
</script>

{#if state?.status === "alert"}
  <p role="alert">{state.alert}</p>
{:else if state}
  {#if state.actionAlert}<p role="alert">{state.actionAlert}</p>{/if}
  {#if Wrapper}
    <Wrapper><Component {...state.props} /></Wrapper>
  {:else}
    <Component {...state.props} />
  {/if}
{/if}
