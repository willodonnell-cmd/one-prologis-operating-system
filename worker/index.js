const DEFAULT_WORKSPACE = {
  "version": 1,
  "updatedAt": "",
  "updatedBy": "System",
  "decisions": {
    "customer-selection": { "status": "Unresolved", "decision": "", "notes": "" },
    "customer-ownership": { "status": "Unresolved", "decision": "", "notes": "" },
    "account-motion": { "status": "Unresolved", "decision": "", "notes": "" },
    "capabilities": { "status": "Unresolved", "decision": "", "notes": "" },
    "delivery-accountability": { "status": "Unresolved", "decision": "", "notes": "" },
    "enablement": { "status": "Unresolved", "decision": "", "notes": "" }
  },
  "accountCandidates": [],
  "capabilityReadiness": {
    "customer-understanding": { "status": "Unresolved", "notes": "" },
    "account-ownership": { "status": "Unresolved", "notes": "" },
    "solution-discovery": { "status": "Unresolved", "notes": "" },
    "solution-design": { "status": "Unresolved", "notes": "" },
    "engine-orchestration": { "status": "Unresolved", "notes": "" },
    "delivery-expansion": { "status": "Unresolved", "notes": "" }
  },
  "enablementReadiness": {
    "customer-data-strategy": { "status": "Unresolved", "notes": "" },
    "sales-operations": { "status": "Unresolved", "notes": "" },
    "it-tools": { "status": "Unresolved", "notes": "" },
    "hr-org-design": { "status": "Unresolved", "notes": "" },
    "marketing": { "status": "Unresolved", "notes": "" },
    "finance": { "status": "Unresolved", "notes": "" },
    "operations-delivery-governance": { "status": "Unresolved", "notes": "" }
  },
  "workstreams": {
    "segmentation-priority-accounts": { "status": "Unresolved", "accountableRole": "", "phase": "", "kpiDecision": "", "notes": "" },
    "integrated-account-ownership": { "status": "Unresolved", "accountableRole": "", "phase": "", "kpiDecision": "", "notes": "" },
    "engine-participation-decision-rights": { "status": "Unresolved", "accountableRole": "", "phase": "", "kpiDecision": "", "notes": "" },
    "delivery-customer-realization": { "status": "Unresolved", "accountableRole": "", "phase": "", "kpiDecision": "", "notes": "" },
    "enablement-foundation": { "status": "Unresolved", "accountableRole": "", "phase": "", "kpiDecision": "", "notes": "" },
    "proof-of-model-review": { "status": "Unresolved", "accountableRole": "", "phase": "", "kpiDecision": "", "notes": "" }
  },
  "proofMetrics": {
    "customer-problem-solved": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "value-realized": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "customer-feedback": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "expansion-pull-through": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "multi-engine-pipeline": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "conversion": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "expansion-revenue": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "attachment": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "priority-account-plans": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "discovery-beyond-lease-events": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "solution-designs-completed": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "account-cadence-adherence": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "delivery-milestone-reliability": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "handoff-quality": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "decision-cycle-time": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "unresolved-ownership-issues": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "salesforce-completeness": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "customer-data-quality": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "requirements-completion": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" },
    "role-clarity-feedback": { "selected": false, "threshold": "", "ownerRole": "", "notes": "" }
  },
  "questions": [],
  "globalNotes": ""
};

const WORKSPACE_ID = "one-prologis";
const saveRoles = new Set(["Admin / Discussion Lead", "Leadership Reviewer", "Contributor"]);

function json(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

function text(status, payload, contentType = "text/plain; charset=utf-8") {
  return new Response(payload, { status, headers: { "content-type": contentType, "cache-control": "no-store" } });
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

async function ensureSchema(db) {
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS workspace_state (id TEXT PRIMARY KEY, payload TEXT NOT NULL, updated_at TEXT NOT NULL)")
  ]);
}

async function readWorkspace(db) {
  await ensureSchema(db);
  const row = await db.prepare("SELECT payload FROM workspace_state WHERE id = ?").bind(WORKSPACE_ID).first();
  if (row?.payload) return normalizeWorkspace(JSON.parse(row.payload));
  const seed = normalizeWorkspace(DEFAULT_WORKSPACE);
  seed.updatedAt = new Date().toISOString();
  seed.updatedBy = "System seed";
  await db.prepare("INSERT INTO workspace_state (id, payload, updated_at) VALUES (?, ?, ?)").bind(WORKSPACE_ID, JSON.stringify(seed), seed.updatedAt).run();
  return seed;
}

function viewerFromRequest(request, payload = {}) {
  const headers = request.headers;
  const rawViewer = payload.viewer && typeof payload.viewer === "object" ? payload.viewer : {};
  const headerEmail = headers.get("oai-authenticated-user-email") || "";
  const encodedName = headers.get("oai-authenticated-user-full-name") || "";
  const headerName = headers.get("oai-authenticated-user-full-name-encoding") === "percent-encoded-utf-8" && encodedName ? decodeURIComponent(encodedName) : "";
  const email = String(rawViewer.email || headerEmail || "").trim();
  const name = String(rawViewer.name || headerName || email || "Anonymous").trim();
  return { name, email, role: String(rawViewer.role || payload.role || "Viewer").trim() };
}

async function saveWorkspace(db, workspace, viewer, event = "Workspace updated") {
  const next = normalizeWorkspace(workspace);
  next.updatedAt = new Date().toISOString();
  next.updatedBy = viewer.email ? `${viewer.name} <${viewer.email}>` : viewer.name;
  next.updatedByRole = viewer.role;
  next.auditTrail = [{
    id: crypto.randomUUID(),
    event,
    updatedAt: next.updatedAt,
    updatedBy: viewer.name,
    updatedByEmail: viewer.email,
    updatedByRole: viewer.role
  }, ...(Array.isArray(next.auditTrail) ? next.auditTrail : [])].slice(0, 100);
  await db.prepare("INSERT OR REPLACE INTO workspace_state (id, payload, updated_at) VALUES (?, ?, ?)").bind(WORKSPACE_ID, JSON.stringify(next), next.updatedAt).run();
  return next;
}

function workspaceToMarkdown(workspace) {
  const lines = ["# One Prologis Operating System", "", `Last updated: ${workspace.updatedAt || ""}`, `Updated by: ${workspace.updatedBy || ""}`, "", "## Design Terrain Decisions"];
  Object.entries(workspace.decisions || {}).forEach(([id, decision]) => {
    lines.push(`### ${id}`, `- Status: ${decision.status || "Unresolved"}`);
    if (decision.decision) lines.push(`- Decision / direction: ${decision.decision}`);
    if (decision.notes) lines.push(`- Notes: ${decision.notes}`);
    lines.push("");
  });
  lines.push("## Workstreams");
  Object.entries(workspace.workstreams || {}).forEach(([id, item]) => {
    lines.push(`### ${id}`, `- Status: ${item.status || "Unresolved"}`, `- Accountable role: ${item.accountableRole || "Not decided"}`, `- Phase: ${item.phase || "Not decided"}`);
    if (item.kpiDecision) lines.push(`- KPI / proof decision: ${item.kpiDecision}`);
    if (item.notes) lines.push(`- Notes: ${item.notes}`);
    lines.push("");
  });
  lines.push("## Selected Proof Metrics");
  const selected = Object.entries(workspace.proofMetrics || {}).filter(([, metric]) => metric.selected);
  if (!selected.length) lines.push("No metrics selected yet.");
  selected.forEach(([id, metric]) => lines.push(`- ${id}${metric.threshold ? ` - ${metric.threshold}` : ""}${metric.ownerRole ? ` (owner role: ${metric.ownerRole})` : ""}`));
  lines.push("", "## Candidate Accounts / Opportunities");
  if (!workspace.accountCandidates?.length) lines.push("No candidates entered yet.");
  (workspace.accountCandidates || []).forEach((item) => lines.push(`- ${item.account}: ${item.opportunity} - ${item.motion}${item.notes ? ` - ${item.notes}` : ""}`));
  lines.push("", "## Questions / Discussion Notes");
  if (!workspace.questions?.length) lines.push("No questions captured yet.");
  (workspace.questions || []).forEach((item) => lines.push(`- [${item.page}] ${item.body} - ${item.author || "Unknown"} (${item.status || "Open"})`));
  return lines.join("\n");
}

async function handleApi(request, env, url) {
  if (!env.DB) return json(500, { error: "D1 binding DB is unavailable." });
  if (request.method === "GET" && (url.pathname === "/api/workspace" || url.pathname === "/api/state")) {
    const workspace = await readWorkspace(env.DB);
    return json(200, url.pathname === "/api/state" ? { state: workspace, workspace } : { workspace });
  }
  if (request.method === "GET" && url.pathname === "/api/export.json") return json(200, await readWorkspace(env.DB));
  if (request.method === "GET" && url.pathname === "/api/export.md") return text(200, workspaceToMarkdown(await readWorkspace(env.DB)), "text/markdown; charset=utf-8");
  if (request.method === "PUT" && url.pathname === "/api/workspace") {
    const payload = await request.json();
    const viewer = viewerFromRequest(request, payload);
    if (!saveRoles.has(viewer.role)) return json(403, { error: "This role cannot save shared workspace changes." });
    if (!payload.workspace || typeof payload.workspace !== "object") return json(400, { error: "Missing workspace payload." });
    return json(200, { workspace: await saveWorkspace(env.DB, payload.workspace, viewer, payload.event || "Workspace updated") });
  }
  if (request.method === "POST" && url.pathname === "/api/reset") {
    const payload = await request.json();
    const viewer = viewerFromRequest(request, payload);
    if (viewer.role !== "Admin / Discussion Lead") return json(403, { error: "Only Admin / Discussion Lead can reset the workspace." });
    return json(200, { workspace: await saveWorkspace(env.DB, DEFAULT_WORKSPACE, viewer, "Workspace reset") });
  }
  return json(404, { error: "API route not found" });
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      if (url.pathname.startsWith("/api/")) return await handleApi(request, env, url);
      const response = await env.ASSETS.fetch(request);
      if (response.status !== 404) return response;
      return env.ASSETS.fetch(new Request(new URL("/index.html", request.url), request));
    } catch (error) {
      return json(500, { error: error instanceof Error ? error.message : "Unexpected error" });
    }
  }
};
