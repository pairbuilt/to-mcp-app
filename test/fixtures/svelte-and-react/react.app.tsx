import { toMcpApp } from "../../../src/index.js";
import { Greeting } from "../basic/Greeting.js";

export default toMcpApp(Greeting, {
  name: "from_react",
  description: "Greet with React.",
  props: (data: { name: string }) => ({ name: data.name }),
});
