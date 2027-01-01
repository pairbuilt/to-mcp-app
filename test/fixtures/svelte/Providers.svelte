<script lang="ts">
import { type Snippet, setContext } from "svelte";
import { useHost } from "../../../src/svelte.js";

const { children }: { children: Snippet } = $props();
setContext("locale", "en-IN");
const theme = useHost()?.getHostContext()?.theme;
</script>

<p>Theme: {theme}</p>
{@render children()}
