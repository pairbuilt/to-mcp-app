import { configDefaults, defineConfig } from "vitest/config";
import { NoSkips } from "./test/no-skips.js";

// What every View does, whatever framework renders it. These run again for Svelte, on each fixture's `svelte-` twin.
const SHARED = ["tracer", "outcomes", "conversation", "theme", "host", "bridge"];

export default defineConfig({
  test: {
    // Added to the defaults, which include github-actions annotations in CI.
    reporters: [...configDefaults.reporters, new NoSkips()],
    testTimeout: 120_000,
    hookTimeout: 180_000,
    fileParallelism: false,
    projects: [
      { extends: true, test: { name: "main", include: ["test/**/*.e2e.test.ts"], provide: { twin: "" } } },
      {
        extends: true,
        test: {
          name: "svelte",
          include: SHARED.map((suite) => `test/${suite}.e2e.test.ts`),
          provide: { twin: "svelte-" },
        },
      },
    ],
  },
});
