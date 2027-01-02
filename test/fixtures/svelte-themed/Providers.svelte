<script lang="ts">
import { type Snippet, setContext } from "svelte";

const { children }: { children: Snippet } = $props();
setContext("currency", "EUR");
</script>
{@render children()}
