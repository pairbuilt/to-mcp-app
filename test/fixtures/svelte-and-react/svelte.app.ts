import { toMcpApp } from "../../../src/svelte.js";
import Greeting from "../svelte/Greeting.svelte";

export default toMcpApp(Greeting, {
  name: "from_svelte",
  description: "Greet with Svelte.",
  props: (data: { name: string }) => ({ name: data.name }),
});
