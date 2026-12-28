// The packed package in a Svelte project that has no React: it installs, type-checks, builds and opens.
import { execFile } from "node:child_process";
import { cp, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { McpServer } from "@modelcontextprotocol/server";
import { afterAll, beforeAll, expect, it } from "vitest";
import { registerApps } from "../src/server.js";
import { type Host, openServer, startHost } from "./e2e/harness.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const USED = [
  "@modelcontextprotocol/client",
  "@modelcontextprotocol/core",
  "@modelcontextprotocol/ext-apps",
  "@modelcontextprotocol/server",
  "@sveltejs/vite-plugin-svelte",
  "svelte",
  "svelte-check",
  "typescript",
  "vite",
  "zod",
];

let project: string;
let host: Host;

/** Runs the pnpm that runs these tests. */
async function pnpm(cwd: string, ...args: string[]) {
  const cli = process.env.npm_execpath;
  if (!cli) throw new Error("run this test through pnpm (`pnpm e2e`)");
  const [command, before] = /\.[cm]?js$/.test(cli) ? [process.execPath, [cli]] : [cli, []];
  try {
    return (await promisify(execFile)(command, [...before, ...args], { cwd })).stdout;
  } catch (error) {
    const { stdout, stderr } = error as { stdout?: string; stderr?: string };
    throw new Error(`pnpm ${args.join(" ")} failed:\n${stdout}\n${stderr}`, { cause: error });
  }
}

beforeAll(async () => {
  project = await mkdtemp(join(tmpdir(), "to-mcp-app-packed-"));
  await pnpm(root, "build");
  await pnpm(root, "pack", "--pack-destination", project);
  const tarball = (await readdir(project)).find((file) => file.endsWith(".tgz"));

  const { devDependencies } = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  const dependencies = Object.fromEntries(USED.map((name) => [name, devDependencies[name]]));
  const files = {
    "package.json": {
      type: "module",
      private: true,
      dependencies: { ...dependencies, "to-mcp-app": `file:${tarball}` },
    },
    "tsconfig.json": {
      compilerOptions: {
        target: "ES2022",
        module: "ESNext",
        moduleResolution: "bundler",
        lib: ["ES2023", "DOM", "DOM.Iterable"],
        types: [],
        strict: true,
        skipLibCheck: false,
        verbatimModuleSyntax: true,
        rootDir: "src",
        outDir: "types",
        declaration: true,
        emitDeclarationOnly: true,
      },
      include: ["src"],
    },
  };
  for (const [name, content] of Object.entries(files)) await writeFile(join(project, name), JSON.stringify(content));
  await writeFile(
    join(project, "vite.config.ts"),
    'import { svelte } from "@sveltejs/vite-plugin-svelte";\n' +
      'import { mcpApps } from "to-mcp-app/vite";\n' +
      'export default { plugins: [svelte(), mcpApps({ apps: "src/*.app.ts", outDir: "mcp" })] };\n',
  );
  await cp(join(root, "test/fixtures/svelte"), join(project, "src"), {
    recursive: true,
    filter: (path) => !path.endsWith("node_modules"), // earlier builds' cache
  });
  const app = join(project, "src/greeting.app.ts");
  await writeFile(app, (await readFile(app, "utf8")).replace("../../../src/svelte.js", "to-mcp-app/svelte"));

  await pnpm(project, "install", "--ignore-workspace", "--prefer-offline");
  host = await startHost();
});

afterAll(async () => {
  await host?.close();
  if (project) await rm(project, { recursive: true, force: true });
});

it("installs without React or its types", async () => {
  const installed = await readdir(join(project, "node_modules/.pnpm"));
  expect(installed.some((name) => name.startsWith("svelte@"))).toBe(true);
  expect(installed.filter((name) => /^(react|react-dom|@types\+react(-dom)?)@/.test(name))).toEqual([]);
});

it("type-checks with library checks on, and emits declarations", async () => {
  await pnpm(project, "exec", "svelte-check", "--tsconfig", "./tsconfig.json", "--fail-on-warnings");
  await pnpm(project, "exec", "tsc");
  expect(await readFile(join(project, "types/greeting.app.d.ts"), "utf8")).toContain('import("to-mcp-app/svelte")');
});

it("builds a View that opens in the host", async () => {
  await pnpm(project, "exec", "vite", "build");
  const server = new McpServer({ name: "packed", version: "0.0.0" });
  const open = () => ({ text: "Opened greeting.", data: { name: "Ada" } });
  registerApps(server, { dir: join(project, "mcp"), apps: { greeting: { open } } });
  const { view } = await openServer(host, server, "greeting");
  await view.getByRole("heading", { name: "Hello, Ada" }).waitFor({ timeout: 10_000 });
  expect(await view.getByText("Locale: en-IN").count()).toBe(1);
});
