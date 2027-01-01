import { toMcpApp } from "../../../src/svelte.js";
import Orders from "./Orders.svelte";

export default toMcpApp(Orders, {
  name: "orders",
  description: "Show the user's orders.",
  props: (data: { heading: string }) => ({ heading: data.heading }),
  network: {
    routes: [
      { route: "GET /api/orders", query: ["status"] },
      { route: "GET /api/orders/:id" },
      { route: "POST /api/orders/:id/refund", write: true },
    ],
  },
});
