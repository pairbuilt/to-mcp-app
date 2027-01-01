import { toMcpApp } from "../../../src/svelte.js";
import Price from "./Price.svelte";
import Providers from "./Providers.svelte";

export default toMcpApp(Price, {
  name: "price",
  description: "Show a price.",
  props: (data: { amount: number }) => ({ amount: data.amount }),
  wrapper: Providers,
});
