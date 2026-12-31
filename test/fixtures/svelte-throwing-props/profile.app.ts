import { toMcpApp } from "../../../src/svelte.js";
import Greeting from "../svelte/Greeting.svelte";

export default toMcpApp(Greeting, {
  name: "profile",
  description: "Show a profile.",
  props: (data: { user: { name: string } }) => ({ name: data.user.name }),
});
