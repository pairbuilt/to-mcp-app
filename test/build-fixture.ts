// Builds a fixture folder with mcpApps() into a fresh temporary folder. A `svelte*` fixture gets the Svelte plugin too.

import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import react from "@vitejs/plugin-react";
import { build, type InlineConfig, type PluginOption } from "vite";
import { mcpApps } from "../src/vite.js";

export async function buildFixture(fixture: string, into?: string, extra: InlineConfig = {}): Promise<string> {
  const plugins: PluginOption[] = fixture.startsWith("svelte") ? [svelte(), react()] : [react()];
  const outDir = into ?? (await mkdtemp(join(tmpdir(), `to-mcp-app-${fixture}-`)));
  await build({
    root: fileURLToPath(new URL(`./fixtures/${fixture}`, import.meta.url)),
    configFile: false,
    ...extra,
    logLevel: "silent",
    plugins: [...plugins, extra.plugins, mcpApps({ apps: "*.app.{ts,tsx}", outDir })],
  });
  return outDir;
}
