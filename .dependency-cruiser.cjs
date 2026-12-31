// ADR 0013: features on top, environment as the file suffix.
// Each comment is what an agent sees when the rule fails, so it is written as an instruction.
const REACT_LAYER = "^src/app/(app|define|host)\\.client\\.tsx?$";
const SVELTE_LAYER = "^src/(svelte\\.ts$|app/svelte/)";

module.exports = {
  forbidden: [
    {
      name: "client-imports-client-or-contract",
      severity: "error",
      comment:
        "A .client file runs in the browser View. Import only .client or .contract files; move shared types into a .contract file.",
      from: { path: "\\.client\\.tsx?$" },
      to: { path: "\\.(server|build)\\.tsx?$" },
    },
    {
      name: "server-imports-server-or-contract",
      severity: "error",
      comment:
        "A .server file runs in Node and never loads React or browser code. Import only .server or .contract files.",
      from: { path: "\\.server\\.tsx?$" },
      to: { path: "\\.(client|build)\\.tsx?$" },
    },
    {
      name: "build-imports-build-or-contract",
      severity: "error",
      comment: "A .build file runs in Vite. Import only .build or .contract files.",
      from: { path: "\\.build\\.tsx?$" },
      to: { path: "\\.(client|server)\\.tsx?$" },
    },
    {
      name: "contract-stays-environment-free",
      severity: "error",
      comment:
        "A .contract file is shared by every environment. Import only other .contract files and plain libraries.",
      from: { path: "\\.contract\\.tsx?$" },
      to: { path: "\\.(client|server|build)\\.tsx?$" },
    },
    {
      name: "entry-matches-environment",
      severity: "error",
      comment:
        "src/index.ts is the browser entry, src/server.ts the Node entry, src/vite.ts the build entry. Re-export only files of the matching suffix (or .contract).",
      from: { path: "^src/(server|vite)\\.ts$" },
      to: { path: "\\.client\\.tsx?$" },
    },
    {
      name: "react-stays-in-the-react-layer",
      severity: "error",
      comment:
        "Only the React layer (app.client.tsx, define.client.ts and host.client.ts in src/app/) imports React or the SDK's React hooks, types included. Put logic in framework-free code, such as view.client.ts, so every framework shares it (ADR 0017).",
      from: { path: "^src/", pathNot: REACT_LAYER },
      to: { path: "(^|/)(react|react-dom)(/|$)" },
    },
    {
      name: "svelte-stays-in-the-svelte-layer",
      severity: "error",
      comment:
        "Only the Svelte layer (src/app/svelte/) imports Svelte, types included. Put logic in framework-free code, such as view.client.ts, so every framework shares it (ADR 0017).",
      from: { path: "^src/", pathNot: SVELTE_LAYER },
      to: { path: ["(^|/)node_modules/svelte/", "^svelte(/|$)", SVELTE_LAYER] },
    },
    {
      name: "svelte-layer-never-loads-react",
      severity: "error",
      comment:
        "The Svelte layer never imports the React layer: a Svelte user does not have React installed (ADR 0017). Share code through a framework-free file.",
      from: { path: SVELTE_LAYER },
      to: { path: ["^src/index\\.ts$", REACT_LAYER] },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    // Type-only imports count too: a type from React reaches a user's type check.
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.json" },
    exclude: { path: "\\.test\\.tsx?$" },
  },
};
