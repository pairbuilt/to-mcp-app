<script lang="ts">
// A plain Svelte 5 component: props, context, its own state and styles. It knows nothing about MCP.
import { getContext } from "svelte";

const { name }: { name: string } = $props();
const locale = getContext<string>("locale");
let waves = $state(0);
</script>

<h1>Hello, {name}</h1>
<p>Locale: {locale}</p>
<button onclick={() => waves++}>Waved {waves} times</button>

<style>
  h1 {
    color: rgb(1, 2, 3);
  }
</style>
