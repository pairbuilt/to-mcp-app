import { toMcpApp } from "../../../src/svelte.js";
import Greeting from "./Greeting.svelte";

export default toMcpApp(Greeting, {
  name: "greeting",
  description: "Greet the user by name.",
  props: (data: { name: string }) => ({ name: data.name }),
});
