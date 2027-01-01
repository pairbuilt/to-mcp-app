<script lang="ts">
import { useHost } from "../../../src/svelte.js";

const { title }: { title: string } = $props();
const host = useHost();
let context = $state.raw(host?.getHostContext());
$effect(() => {
  if (!host) return;
  const update = () => {
    context = host.getHostContext();
  };
  host.addEventListener("hostcontextchanged", update);
  return () => host.removeEventListener("hostcontextchanged", update);
});
const contents = [{ type: "resource" as const, resource: { uri: "file:///a.txt", mimeType: "text/plain", text: "A" } }];
</script>
<h1>{title}</h1>
<output>{[context?.theme, context?.locale, context?.displayMode, context?.safeAreaInsets?.top].join(" ")}</output>
<button onclick={() => host?.requestDisplayMode({ mode: "fullscreen" })}>Full screen</button>
<button onclick={() => host?.openLink({ url: "https://example.com/docs" })}>Docs</button>
<button onclick={() => host?.downloadFile({ contents })}>Download</button>
