<script lang="ts">
import { onMount } from "svelte";

const { heading }: { heading: string } = $props();
let orders = $state<string[]>([]);
let shown = $state("");
onMount(() => {
  fetch("/api/orders?status=open", { headers: { authorization: "Bearer view-token", accept: "application/json" } })
    .then((r) => r.json())
    .then(
      (list) => {
        orders = list;
      },
      (e) => {
        shown = `List failed: ${e}`;
      },
    );
});
function open(path: string) {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", path);
  xhr.setRequestHeader("accept", "application/json");
  xhr.onload = () => {
    shown = `${xhr.status} ${xhr.responseText} | ${xhr.getAllResponseHeaders().trim()}`;
  };
  xhr.onerror = () => {
    shown = "Failed";
  };
  xhr.send();
}
async function send(what: string, path: string, init?: RequestInit, body = false) {
  try {
    const response = await fetch(path, init);
    shown = `${what} ${response.status}${body ? ` ${await response.text()}` : ""}`;
  } catch (error) {
    shown = `${what} failed: ${(error as Error).name}: ${(error as Error).message}`;
  }
}
const refund = {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ reason: "late" }),
};
</script>
<h1>{heading}</h1>
<ul>{#each orders as id (id)}<li>{id}</li>{/each}</ul>
<button onclick={() => open("/api/orders/A-100")}>Open A-100</button>
<button onclick={() => open("/api/orders/Z-404")}>Open missing</button>
<button onclick={() => send("Refund", "/api/orders/A-100/refund", refund, true)}>Refund A-100</button>
<button onclick={() => send("Delete", "/api/orders/A-100", { method: "DELETE" })}>Delete A-100</button>
<button onclick={() => send("Customers", "/api/customers")}>Load customers</button>
<output>{shown}</output>
