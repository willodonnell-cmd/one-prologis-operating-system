import http from "node:http";
import { spawn } from "node:child_process";
import { rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const port = 3187;
await rm(path.join(root, "data", "workspace-state.json"), { force: true });

const server = spawn(process.execPath, ["server.mjs"], {
  cwd: root,
  env: { ...process.env, PORT: String(port) },
  stdio: ["ignore", "pipe", "pipe"]
});

function wait(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }
function request(pathname, options = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: "127.0.0.1", port, path: pathname, method: options.method || "GET", headers: options.headers || {} }, (res) => {
      let data = "";
      res.on("data", (chunk) => data += chunk);
      res.on("end", () => resolve({ status: res.statusCode, body: data, headers: res.headers }));
    });
    req.on("error", reject);
    if (options.body) req.write(options.body);
    req.end();
  });
}

try {
  await wait(700);
  const home = await request("/");
  if (home.status !== 200 || !home.body.includes("One Prologis Operating System")) throw new Error("Home page failed");

  const appJs = await request("/app.js");
  if (appJs.status !== 200 || !appJs.body.includes("/api/workspace")) throw new Error("App script failed");

  const workspaceResponse = await request("/api/workspace");
  if (workspaceResponse.status !== 200 || !workspaceResponse.body.includes("segmentation")) throw new Error("Workspace endpoint failed");
  const workspacePayload = JSON.parse(workspaceResponse.body);
  const workspace = workspacePayload.workspace;
  workspace.decisions["customer-selection"].status = "Needs Work";

  const save = await request("/api/workspace", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      workspace,
      viewer: { name: "Smoke Test", email: "test@example.com", role: "Admin / Discussion Lead" },
      event: "Smoke test update"
    })
  });
  if (save.status !== 200 || !save.body.includes("Needs Work")) throw new Error("Workspace save failed");

  const forbidden = await request("/api/workspace", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      workspace,
      viewer: { name: "Viewer", email: "viewer@example.com", role: "Viewer" },
      event: "Forbidden update"
    })
  });
  if (forbidden.status !== 403) throw new Error("Viewer permission check failed");

  const md = await request("/api/export.md");
  if (md.status !== 200 || !md.body.includes("# One Prologis Operating System")) throw new Error("Markdown export failed");

  console.log("Smoke test passed");
} finally {
  server.kill("SIGTERM");
}
