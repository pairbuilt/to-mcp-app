<script lang="ts">
import { type Snippet, setContext } from "svelte";

const { children }: { children: Snippet } = $props();
setContext("locale", "en-IN");
</script>

{@render children()}
