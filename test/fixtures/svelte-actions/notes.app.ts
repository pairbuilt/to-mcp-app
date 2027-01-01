import { z } from "zod";
import { toMcpApp } from "../../../src/svelte.js";
import Notes from "./Notes.svelte";

export default toMcpApp(Notes, {
  name: "notes",
  description: "Show the user's notes.",
  props: (data: { notes: string[] }) => ({ notes: data.notes }),
  actions: { onAdd: { tool: { input: z.object({ text: z.string() }) }, args: (text: string) => ({ text }) } },
});
