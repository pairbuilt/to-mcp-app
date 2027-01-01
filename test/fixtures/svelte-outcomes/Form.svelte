<script lang="ts">
import { ActionError } from "../../../src/svelte.js";

type Callback = (text: string) => Promise<void>;
const { onSave, onTell, onSay }: { onSave: Callback; onTell: Callback; onSay: Callback } = $props();
let outcome = $state("idle");
async function run(action: Promise<void>) {
  try {
    await action;
    outcome = "ok";
  } catch (error) {
    outcome = error instanceof ActionError ? `${error.reason}: ${error.message}` : "not an ActionError";
  }
}
</script>
<h1>Form</h1>
<output>{outcome}</output>
{#each ["good", "bad", "broken", "unsendable"] as text (text)}
  <button onclick={() => run(onSave(text))}>Save {text}</button>
{/each}
<button onclick={() => run(onTell("hi"))}>Tell</button>
<button onclick={() => run(onSay("hi"))}>Say</button>
