import http from "node:http";
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, "public");
const dataDir = path.join(__dirname, "data");
const defaultWorkspacePath = path.join(dataDir, "default-workspace.json");
const workspacePath = path.join(dataDir, "workspace-state.json");
const port = Number(process.env.PORT || 4173);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon"
};

async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, "utf-8"));
}

async function writeJsonAtomic(filePath, value) {
  await mkdir(path.dirname(filePath), { recursive: true });
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  await writeFile(tmp, `${JSON.stringify(value, null, 2)}\n`, "utf-8");
  await import("node:fs/promises").then(({ rename }) => rename(tmp, filePath));
}

async function ensureWorkspace() {
  await mkdir(dataDir, { recursive: true });
  try {
    await stat(workspacePath);
  } catch {
    const seed = await readJson(defaultWorkspacePath);
    seed.updatedAt = new Date().toISOString();
    seed.updatedBy = "System seed";
    await writeJsonAtomic(workspacePath, seed);
  }
}

async function readWorkspace() {
  await ensureWorkspace();
  return readJson(workspacePath);
}

async function saveWorkspace(workspace, viewer, event = "Workspace updated") {
  const next = normalizeWorkspace(workspace);
  next.updatedAt = new Date().toISOString();
  next.updatedBy = viewer.email ? `${viewer.name} <${viewer.email}>` : viewer.name;
  next.updatedByRole = viewer.role;
  next.auditTrail = [
    {
      id: crypto.randomUUID(),
      event,
      updatedAt: next.updatedAt,
      updatedBy: viewer.name,
      updatedByEmail: viewer.email,
      updatedByRole: viewer.role
    },
    ...(Array.isArray(next.auditTrail) ? next.auditTrail : [])
  ].slice(0, 100);
  await writeJsonAtomic(workspacePath, next);
  return next;
}

function normalizeWorkspace(workspace) {
  return {
    version: Number(workspace?.version || 1),
    updatedAt: workspace?.updatedAt || "",
    updatedBy: workspace?.updatedBy || "System",
    updatedByRole: workspace?.updatedByRole || "System",
    decisions: workspace?.decisions && typeof workspace.decisions === "object" ? workspace.decisions : {},
    accountCandidates: Array.isArray(workspace?.accountCandidates) ? workspace.accountCandidates : [],
    capabilityReadiness: workspace?.capabilityReadiness && typeof workspace.capabilityReadiness === "object" ? workspace.capabilityReadiness : {},
    enablementReadiness: workspace?.enablementReadiness && typeof workspace.enablementReadiness === "object" ? workspace.enablementReadiness : {},
    workstreams: workspace?.workstreams && typeof workspace.workstreams === "object" ? workspace.workstreams : {},
    proofMetrics: workspace?.proofMetrics && typeof workspace.proofMetrics === "object" ? workspace.proofMetrics : {},
    questions: Array.isArray(workspace?.questions) ? workspace.questions : [],
    globalNotes: typeof workspace?.globalNotes === "string" ? workspace.globalNotes : "",
    auditTrail: Array.isArray(workspace?.auditTrail) ? workspace.auditTrail : []
  };
}

function viewerFromRequest(req, payload = {}) {
  const rawViewer = payload.viewer;
  if (rawViewer && typeof rawViewer === "object") {
    return {
      name: String(rawViewer.name || req.headers["oai-authenticated-user-name"] || rawViewer.email || "Anonymous").trim(),
      email: String(rawViewer.email || req.headers["oai-authenticated-user-email"] || "").trim(),
      role: String(rawViewer.role || "Viewer").trim()
    };
  }
  const fallback = String(rawViewer || payload.identity || req.headers["oai-authenticated-user-name"] || req.headers["oai-authenticated-user-email"] || "Anonymous").trim();
  return {
    name: fallback || "Anonymous",
    email: String(req.headers["oai-authenticated-user-email"] || "").trim(),
    role: String(payload.role || "Viewer").trim()
  };
}

function canSave(role) {
  return role === "Admin / Discussion Lead" || role === "Leadership Reviewer" || role === "Contributor";
}

function canReset(role) {
  return role === "Admin / Discussion Lead";
}

function json(res, status, payload) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(payload));
}

function text(res, status, payload, contentType = "text/plain; charset=utf-8") {
  res.writeHead(status, { "content-type": contentType, "cache-control": "no-store" });
  res.end(payload);
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 5_000_000) {
        reject(new Error("Request body too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!body) return resolve({});
      try { resolve(JSON.parse(body)); } catch (error) { reject(error); }
    });
    req.on("error", reject);
  });
}

function workspaceToMarkdown(workspace) {
  const lines = [];
  lines.push("# One Prologis Operating System");
  lines.push("");
  lines.push(`Last updated: ${workspace.updatedAt || ""}`);
  lines.push(`Updated by: ${workspace.updatedBy || ""}`);
  lines.push("");
  lines.push("## Design Terrain Decisions");
  Object.entries(workspace.decisions || {}).forEach(([id, decision]) => {
    lines.push(`### ${id}`);
    lines.push(`- Status: ${decision.status || "Unresolved"}`);
    if (decision.decision) lines.push(`- Decision / direction: ${decision.decision}`);
    if (decision.notes) lines.push(`- Notes: ${decision.notes}`);
    lines.push("");
  });
  lines.push("## Workstreams");
  Object.entries(workspace.workstreams || {}).forEach(([id, item]) => {
    lines.push(`### ${id}`);
    lines.push(`- Status: ${item.status || "Unresolved"}`);
    lines.push(`- Accountable role: ${item.accountableRole || "Not decided"}`);
    lines.push(`- Phase: ${item.phase || "Not decided"}`);
    if (item.kpiDecision) lines.push(`- KPI / proof decision: ${item.kpiDecision}`);
    if (item.notes) lines.push(`- Notes: ${item.notes}`);
    lines.push("");
  });
  lines.push("## Selected Proof Metrics");
  const selected = Object.entries(workspace.proofMetrics || {}).filter(([, metric]) => metric.selected);
  if (!selected.length) lines.push("No metrics selected yet.");
  selected.forEach(([id, metric]) => lines.push(`- ${id}${metric.threshold ? ` — ${metric.threshold}` : ""}${metric.ownerRole ? ` (owner role: ${metric.ownerRole})` : ""}`));
  lines.push("");
  lines.push("## Candidate Accounts / Opportunities");
  if (!workspace.accountCandidates?.length) lines.push("No candidates entered yet.");
  (workspace.accountCandidates || []).forEach((item) => lines.push(`- ${item.account}: ${item.opportunity} — ${item.motion}${item.notes ? ` — ${item.notes}` : ""}`));
  lines.push("");
  lines.push("## Questions / Discussion Notes");
  if (!workspace.questions?.length) lines.push("No questions captured yet.");
  (workspace.questions || []).forEach((item) => lines.push(`- [${item.page}] ${item.body} — ${item.author || "Unknown"} (${item.status || "Open"})`));
  return lines.join("\n");
}

async function resetWorkspace(viewer) {
  const seed = await readJson(defaultWorkspacePath);
  seed.updatedAt = new Date().toISOString();
  seed.updatedBy = viewer.email ? `${viewer.name} <${viewer.email}>` : viewer.name;
  seed.updatedByRole = viewer.role;
  seed.auditTrail = [{ id: crypto.randomUUID(), event: "Workspace reset", updatedAt: seed.updatedAt, updatedBy: viewer.name, updatedByEmail: viewer.email, updatedByRole: viewer.role }];
  await writeJsonAtomic(workspacePath, seed);
  return seed;
}

async function handleApi(req, res, url) {
  if (req.method === "GET" && (url.pathname === "/api/workspace" || url.pathname === "/api/state")) {
    const workspace = await readWorkspace();
    return json(res, 200, url.pathname === "/api/state" ? { state: workspace, workspace } : { workspace });
  }

  if (req.method === "GET" && url.pathname === "/api/export.json") {
    return json(res, 200, await readWorkspace());
  }

  if (req.method === "GET" && url.pathname === "/api/export.md") {
    return text(res, 200, workspaceToMarkdown(await readWorkspace()), "text/markdown; charset=utf-8");
  }

  if (req.method === "PUT" && url.pathname === "/api/workspace") {
    const payload = await parseBody(req);
    const viewer = viewerFromRequest(req, payload);
    if (!canSave(viewer.role)) return json(res, 403, { error: "This role cannot save shared workspace changes." });
    if (!payload.workspace || typeof payload.workspace !== "object") return json(res, 400, { error: "Missing workspace payload." });
    const workspace = await saveWorkspace(payload.workspace, viewer, payload.event || "Workspace updated");
    return json(res, 200, { workspace });
  }

  if (req.method === "POST" && url.pathname === "/api/reset") {
    const payload = await parseBody(req);
    const viewer = viewerFromRequest(req, payload);
    if (!canReset(viewer.role)) return json(res, 403, { error: "Only Admin / Discussion Lead can reset the workspace." });
    const workspace = await resetWorkspace(viewer);
    return json(res, 200, { workspace });
  }

  return json(res, 404, { error: "API route not found" });
}

async function serveStatic(req, res, url) {
  let filePath = path.normalize(decodeURIComponent(url.pathname));
  if (filePath === "/") filePath = "/index.html";
  const absolutePath = path.join(publicDir, filePath);
  if (!absolutePath.startsWith(publicDir)) return text(res, 403, "Forbidden");
  try {
    const fileStat = await stat(absolutePath);
    if (!fileStat.isFile()) throw new Error("Not a file");
    const ext = path.extname(absolutePath).toLowerCase();
    res.writeHead(200, { "content-type": mimeTypes[ext] || "application/octet-stream", "cache-control": ext === ".html" ? "no-store" : "public, max-age=60" });
    createReadStream(absolutePath).pipe(res);
  } catch {
    const fallback = path.join(publicDir, "index.html");
    res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
    createReadStream(fallback).pipe(res);
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    if (url.pathname.startsWith("/api/")) return await handleApi(req, res, url);
    return await serveStatic(req, res, url);
  } catch (error) {
    console.error(error);
    return json(res, 500, { error: error instanceof Error ? error.message : "Unexpected error" });
  }
});

await ensureWorkspace();
server.listen(port, () => console.log(`One Prologis Operating System running at http://localhost:${port}`));
