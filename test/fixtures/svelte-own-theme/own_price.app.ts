import { toMcpApp } from "../../../src/svelte.js";
import Price from "../svelte-themed/Price.svelte";
import Providers from "../svelte-themed/Providers.svelte";

export default toMcpApp(Price, {
  name: "own_price",
  description: "Show a price in the app's own colors.",
  props: (data: { amount: number }) => ({ amount: data.amount }),
  wrapper: Providers,
  theme: false,
});
