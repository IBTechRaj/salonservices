// Boots the built Node server, fetches the page routes, writes them as
// static HTML into the generated public folder, then exits. Result: the
// public folder contains a fully static site suitable for Render's free
// Static Site plan.
import { spawn } from "node:child_process";
import { writeFile, mkdir, access } from "node:fs/promises";
import { dirname, join } from "node:path";

const PORT = 4173;
const HOST = "127.0.0.1";
const BASE = `http://${HOST}:${PORT}`;
const ROUTES = ["/"];

const buildTargets = [
  { serverEntry: ".output/server/index.mjs", publicDir: ".output/public" },
  { serverEntry: "dist/server/index.mjs", publicDir: "dist/client" },
];

let target;
for (const candidate of buildTargets) {
  try {
    await access(candidate.serverEntry);
    target = candidate;
    break;
  } catch {
    // Try the next possible build output layout.
  }
}

if (!target) {
  console.error("[prerender] missing built server entry; did the build run?");
  process.exit(1);
}

const env = { ...process.env, PORT: String(PORT), HOST, NODE_ENV: "production" };
const proc = spawn("node", [target.serverEntry], { env, stdio: ["ignore", "inherit", "inherit"] });
proc.on("exit", (code) => {
  if (code && code !== 0) console.error(`[prerender] server exited with ${code}`);
});

async function waitForServer(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(BASE + "/");
      if (r.status < 500) return;
    } catch {
      // not ready yet
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error("server did not start in time");
}

try {
  await waitForServer();
  for (const route of ROUTES) {
    const res = await fetch(BASE + route, { headers: { accept: "text/html" } });
    if (!res.ok) throw new Error(`fetch ${route} -> ${res.status}`);
    const html = await res.text();
    const file =
      route === "/"
        ? join(target.publicDir, "index.html")
        : join(target.publicDir, route.replace(/^\//, ""), "index.html");
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html, "utf8");
    console.log(`[prerender] wrote ${file} (${html.length} bytes)`);
  }
} finally {
  proc.kill("SIGTERM");
}