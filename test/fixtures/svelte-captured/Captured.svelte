<script module lang="ts">
const send = globalThis.fetch;
const Xhr = globalThis.XMLHttpRequest;
</script>
<script lang="ts">
import { onMount } from "svelte";
const { heading }: { heading: string } = $props();
let orders = $state<string[]>([]);
let order = $state("");
onMount(() => {
  send("/api/orders?status=open").then((r) => r.json()).then((list) => { orders = list; }, (e) => { order = `List failed: ${e}`; });
  const xhr = new Xhr();
  xhr.open("GET", "/api/orders/A-100");
  xhr.onload = () => { order = `${xhr.status} ${xhr.responseText}`; };
  xhr.onerror = () => { order = "Order failed"; };
  xhr.send();
});
</script>
<h1>{heading}</h1>
<ul>{#each orders as id (id)}<li>{id}</li>{/each}</ul>
<output>{order}</output>
