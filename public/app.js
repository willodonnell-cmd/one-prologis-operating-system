const app = document.getElementById("app");

const routes = [
  ["decision-room", "Decision Room"],
  ["segmentation", "Segmentation"],
  ["capabilities", "Capabilities"],
  ["enablement", "Enablement"],
  ["action-agenda", "Action Agenda"],
  ["proof-metrics", "Proof Metrics"],
  ["source-memo", "Source Memo"]
];

const roles = ["Admin / Discussion Lead", "Leadership Reviewer", "Contributor", "Viewer"];
const statuses = ["Unresolved", "In Discussion", "Needs Input", "Aligned", "Ready"];
const phases = ["", "Align", "Define", "Activate", "Operate", "Review / Scale"];
const editableRoles = new Set(["Admin / Discussion Lead", "Leadership Reviewer"]);
const noteRoles = new Set(["Admin / Discussion Lead", "Leadership Reviewer", "Contributor"]);

const motions = [
  {
    id: "standard",
    title: "Standard business-line motion",
    signal: "Discrete need; one Prologis strength can solve it well.",
    substance: "One Prologis should not make simple work heavier. Standard motion preserves business-line speed and accountability where an integrated motion would add friction."
  },
  {
    id: "coordinated",
    title: "Coordinated opportunity motion",
    signal: "Specific opportunity crosses two or more Prologis strengths.",
    substance: "This is the middle lane: coordinate relevant teams around the opportunity without making every account a fully integrated One Prologis account."
  },
  {
    id: "integrated",
    title: "Integrated One Prologis account motion",
    signal: "Priority customer with broader operating needs and expansion potential.",
    substance: "A smaller set of accounts should warrant deliberate integrated account motion because the customer problem crosses Prologis strengths and the company has permission to act as a broader partner."
  }
];

const outcomes = ["Throughput", "Labor productivity", "Speed", "Cost", "Resilience", "Sustainability", "Capital efficiency", "Growth flexibility", "Facility performance", "Energy reliability"];
const buyingGroup = ["CEO / COO", "Supply Chain / Operations", "Distribution / Transportation", "Industrial Engineering", "Energy / Sustainability", "Finance / Procurement", "Real Estate / Site Leaders"];
const criteria = ["Customer need complexity", "Prologis opportunity breadth", "Relationship permission", "Multi-site or multi-geography potential", "Delivery feasibility", "Size of value at stake"];

const capabilities = [
  ["customer-understanding", "Customer Understanding", "Prologis needs a deeper view of the customer's logistics needs, operating pressures, stakeholders, spend, sites, and growth plans.", "What customer context needs to be visible before Prologis can act as one partner?"],
  ["account-ownership", "Account Ownership", "Leadership needs to define how integrated customer ownership works when the opportunity crosses business lines.", "How should ownership work across engines without weakening the engines?"],
  ["solution-discovery", "Solution Discovery", "Prologis needs a repeatable way to identify customer pain beyond the lease event, including operational, energy, facility, and growth needs.", "How do we find the broader customer problem early enough to shape the opportunity?"],
  ["solution-design", "Solution Design", "Prologis needs to translate customer pain into connected solution options across real estate, development, Essentials, energy, data, and execution.", "Who helps turn customer need into a practical One Prologis answer?"],
  ["engine-orchestration", "Engine Orchestration", "Prologis needs a way to pull the right strengths together without weakening the expertise or accountability of the individual engines.", "How do we coordinate the engines without creating bureaucracy?"],
  ["delivery-expansion", "Delivery / Expansion", "Prologis needs to execute, help the customer realize value, and convert that value into a broader relationship.", "How do we make delivery and expansion part of the same customer motion?"]
];

const enablement = [
  ["customer-data-strategy", "Customer Data Strategy", "Defines what customer intelligence matters, what context needs to be captured, and what insights / AI use cases should be enabled.", "What customer context must be captured and shared for One Prologis to work?"],
  ["sales-operations", "Sales Operations", "Creates consistency in account planning, segmentation, Salesforce standards, business requirements, commercial cadence, and execution discipline.", "What should be standardized globally so One Prologis does not become a different motion in every business line?"],
  ["it-tools", "IT / Tools", "Enables Salesforce, Snowflake, integrations, security, architecture, system reliability, and technical delivery.", "What business requirements must be clear before IT can build or configure the right tools?"],
  ["hr-org-design", "HR / Org Design", "Clarifies roles, talent model, incentives, handoff ownership, capability building, and performance expectations.", "What role clarity, incentives, and talent capabilities are required for integrated customer ownership?"],
  ["marketing", "Marketing", "Creates the One Prologis narrative, customer-facing value story, proof points, sales enablement, demand generation, and a consistent answer to what Prologis is.", "What should customers believe Prologis can help them do beyond real estate?"],
  ["finance", "Finance", "Requires discussion of what common revenue, wallet-share, pricing, profitability, and investment views are needed across business units.", "What common financial view is needed to evaluate customer value and investment across business units?"],
  ["operations-delivery-governance", "Operations / Delivery Governance", "Clarifies who scopes, who owns delivery, who manages customer experience, and how execution responsibilities align. Delivery ownership overlap is the kind of issue that needs to be surfaced.", "Who owns delivery and customer realization when multiple Prologis strengths are involved?"]
];

const terrain = [
  ["customer-selection", "Customer selection", "Which customers and opportunities warrant standard, coordinated, or integrated motion?"],
  ["customer-ownership", "Customer ownership", "How would integrated customer ownership work when the opportunity crosses business lines?"],
  ["account-motion", "Account motion / decision rights", "Who convenes the right strengths, who decides priority, and how are tradeoffs escalated?"],
  ["capabilities", "Capabilities", "What customer-facing capabilities must exist for the model to work?"],
  ["delivery-accountability", "Delivery accountability", "Who scopes, owns delivery, manages customer experience, and resolves cross-engine execution issues?"],
  ["enablement", "Enablement", "What data, tools, processes, talent, narrative, and financial views must support the model?"]
];

const workstreams = [
  ["segmentation-priority-accounts", "Segmentation and priority accounts", "Define criteria for standard, coordinated, and integrated customer motion; identify initial accounts and opportunities.", "Which role owns segmentation governance and the priority list?", "What must be complete in the first decision cycle?", "How will we know the right accounts were selected?"],
  ["integrated-account-ownership", "Integrated account ownership", "Clarify who owns the integrated customer relationship when opportunities cross business lines.", "Which role owns the customer relationship and decision escalation?", "When must ownership rules be clear enough to operate?", "How will we measure ownership clarity and reduced handoff friction?"],
  ["engine-participation-decision-rights", "Engine participation and decision rights", "Define when Leasing, CLD, CLS, Essentials, Energy, Enterprise Customer, Global Operations, data, and other capabilities engage.", "Who can convene engines and who decides priority tradeoffs?", "When must the operating rules be documented and tested?", "How will we track speed, participation, and quality of coordination?"],
  ["delivery-customer-realization", "Delivery and customer realization", "Clarify scoping, delivery ownership, customer experience management, escalation, and expansion handoffs.", "Which role owns delivery accountability across multiple strengths?", "When must delivery governance be defined?", "How will we measure delivery reliability, customer value, and expansion?"],
  ["enablement-foundation", "Enablement foundation", "Define customer data, sales operations, tools, talent, narrative, finance, and governance requirements.", "Which roles own business requirements and execution support?", "When must minimum viable requirements be locked?", "How will we track adoption, data quality, cadence, and tool/process readiness?"],
  ["proof-of-model-review", "Proof-of-model review", "Create a review cadence that tests whether the motion is producing customer value and commercial growth.", "Which leadership group reviews progress and removes barriers?", "When will the first proof-of-model review happen?", "Which KPIs define success, adjustment, or stop/scale decisions?"]
];

const metricGroups = [
  ["Customer value", [["customer-problem-solved", "Customer problem solved"], ["value-realized", "Value realized"], ["customer-feedback", "Customer feedback"], ["expansion-pull-through", "Expansion pull-through"]]],
  ["Commercial traction", [["multi-engine-pipeline", "Multi-engine pipeline"], ["conversion", "Conversion"], ["expansion-revenue", "Expansion revenue"], ["attachment", "Attachment"], ["profitability-where-available", "Profitability where available"]]],
  ["Motion repeatability", [["priority-account-plans", "Priority account plans"], ["discovery-beyond-lease-events", "Discovery beyond lease events"], ["solution-designs-completed", "Solution designs completed"], ["account-cadence-adherence", "Account cadence adherence"]]],
  ["Delivery and accountability", [["time-to-solution-design", "Time from need to solution design"], ["delivery-milestone-reliability", "Delivery milestone reliability"], ["handoff-quality", "Handoff quality"], ["decision-cycle-time", "Decision cycle time"], ["unresolved-ownership-issues", "Unresolved ownership issues"], ["escalations-resolved", "Escalations resolved"]]],
  ["Operating backbone", [["salesforce-completeness", "Salesforce completeness"], ["customer-data-quality", "Customer data quality"], ["requirements-completion", "Requirements completion"], ["tool-process-adoption", "Tool/process adoption"], ["role-clarity-feedback", "Role clarity feedback"]]]
];

let workspace;
let route = routeFromLocation();
let role = "Admin / Discussion Lead";
let identity = "Will O'Donnell";
let saveState = "Loading";
let presentation = new URLSearchParams(location.search).get("presentation") === "1";

const esc = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
const clone = (value) => JSON.parse(JSON.stringify(value));
const canEdit = () => editableRoles.has(role);
const canNote = () => noteRoles.has(role);
const disabled = (allowed) => allowed ? "" : "disabled";

function routeFromLocation() {
  const raw = location.pathname.replace(/^\/|\/$/g, "");
  return routes.some(([id]) => id === raw) ? raw : "decision-room";
}

function statusClass(value) {
  return esc(value || "Unresolved").replace(/[^a-zA-Z0-9]+/g, "-");
}

function selectOptions(values, selected) {
  return values.map((value) => `<option value="${esc(value)}" ${value === selected ? "selected" : ""}>${esc(value || "Select")}</option>`).join("");
}

function metricTitle(id) {
  for (const [, metrics] of metricGroups) {
    const found = metrics.find(([metricId]) => metricId === id);
    if (found) return found[1];
  }
  return id;
}

function countAligned(collection) {
  const values = Object.values(collection || {});
  return values.filter((item) => ["Aligned", "Ready"].includes(item.status)).length;
}

function shell(content) {
  document.body.classList.toggle("presentation-mode", presentation);
  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark">OP</div>
          <div>
            <strong>One Prologis<br/>Operating System</strong>
            <span>Leadership decision workspace</span>
          </div>
        </div>
        <nav class="nav">
          ${routes.map(([id, label]) => `<button class="nav-link ${route === id ? "active" : ""}" data-route="${id}">${esc(label)}</button>`).join("")}
        </nav>
        <div class="operating-note">Preserve the memo's substance. Frame decisions leadership must resolve. Do not recommend a final organization design.</div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div>
            <span class="workspace-dot"></span>
            <span class="top-kicker">Shared workspace</span>
            <strong>${esc(routes.find(([id]) => id === route)?.[1] || "Decision Room")}</strong>
          </div>
          <div class="tools">
            <select data-action="role">${roles.map((item) => `<option ${item === role ? "selected" : ""}>${esc(item)}</option>`).join("")}</select>
            <input data-action="identity" value="${esc(identity)}" aria-label="Identity" />
            <button data-action="export-md">Export Markdown</button>
            <button data-action="export-json">Export JSON</button>
            <button data-action="presentation">${presentation ? "Exit Presentation" : "Presentation"}</button>
            <span class="save-state">${esc(saveState)}</span>
          </div>
        </header>
        ${presentation ? `<div class="presentation-banner">Presentation mode hides scratch inputs and shows selected frameworks, decisions, and proof metrics.</div>` : ""}
        ${content}
      </main>
    </div>
  `;
}

function hero(kicker, title, copy, signal) {
  return `
    <section class="hero">
      <div>
        <p class="eyebrow">${esc(kicker)}</p>
        <h1>${esc(title)}</h1>
        <p>${esc(copy)}</p>
        ${signal ? `<div class="signal">${esc(signal)}</div>` : ""}
      </div>
      <div class="hero-panel">
        <span>Workspace Signal</span>
        <strong>${countAligned(workspace.decisions)}/${Object.keys(workspace.decisions || {}).length}</strong>
        <p>design areas aligned or ready</p>
        <strong>${Object.values(workspace.proofMetrics || {}).filter((item) => item.selected).length}</strong>
        <p>proof metrics selected</p>
      </div>
    </section>
  `;
}

function decisionRoom() {
  const panels = [
    ["Who is this for?", "Segmentation decision", motions.map((item) => item.title), "segmentation"],
    ["What must Prologis be able to do?", "Capabilities", capabilities.map((item) => item[1]), "capabilities"],
    ["What backbone must support it?", "Enablement", enablement.map((item) => item[1]), "enablement"],
    ["What must leadership decide next?", "Action agenda", ["Role-based accountability", "Generic phases", "Proof metrics", "Open decisions"], "action-agenda"]
  ];
  return `
    ${hero("Decision Room", "Turn One Prologis into operational decisions.", "This workspace turns the leadership memo into a boardroom decision environment: segmentation, capabilities, enablement foundations, role-based accountability, timing, and proof.", "It does not recommend a final organization design. First decision: which customer opportunities warrant standard, coordinated, or integrated motion?")}
    <section class="decision-panels">
      ${panels.map(([title, label, items, target]) => `
        <button class="decision-panel" data-route="${target}">
          <span>${esc(label)}</span>
          <h2>${esc(title)}</h2>
          <ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
          <strong>Open workspace</strong>
        </button>
      `).join("")}
    </section>
    <section class="content-grid">
      <div>
        ${section("Executive Message", "One Prologis is a customer value initiative. The leadership conversation is not whether Prologis has the ingredients. It does. The question is how to connect those strengths around the customer in a repeatable, scalable motion.")}
        ${section("Memo Logic", "The app is intentionally not a final org chart, an Essentials-only story, a mandate to involve every capability in every account, or cross-selling disconnected products. It is a frame for deciding what customer motion the organization must support.")}
      </div>
      ${notesPanel("decision-room", "Decision Room Notes")}
    </section>
  `;
}

function section(title, body) {
  return `<article class="card"><p class="eyebrow">${esc(title)}</p><p>${esc(body)}</p></article>`;
}

function segmentationPage() {
  return `
    ${hero("Segmentation", "One Prologis should not mean the same motion for every customer.", "Leadership needs to define which customers and opportunities warrant standard, coordinated, or integrated motion, and who decides when each motion applies.", "Large customers are not automatically One Prologis customers. The right targets are where the customer problem crosses Prologis strengths and Prologis has permission to act as a broader partner.")}
    <section class="card-grid three">${motions.map((item) => `<article class="card clickable"><p class="eyebrow">${esc(item.title)}</p><h3>${esc(item.signal)}</h3><p>${esc(item.substance)}</p></article>`).join("")}</section>
    <section class="content-grid">
      <div>
        <article class="card"><h2>Segmentation Criteria</h2><div class="chips">${criteria.map((item) => `<span>${esc(item)}</span>`).join("")}</div></article>
        <article class="card"><h2>Customer Outcomes</h2><div class="chips">${outcomes.map((item) => `<span>${esc(item)}</span>`).join("")}</div><h2>Broader Buying Group</h2><div class="chips">${buyingGroup.map((item) => `<span>${esc(item)}</span>`).join("")}</div></article>
        ${candidateWorkspace()}
      </div>
      ${notesPanel("segmentation", "Segmentation Notes")}
    </section>
  `;
}

function capabilitiesPage() {
  return `
    ${hero("Capabilities", "Test the future model against the capabilities One Prologis must support.", "The question is not how to organize these capabilities yet. The question is whether the future model can consistently support them.", "The future model discussion should start with customer capabilities, not boxes on an org chart.")}
    <section class="content-grid">
      <div class="card-grid two">${capabilities.map(([id, title, means, question]) => readinessCard("capabilityReadiness", "capability", id, title, means, question)).join("")}</div>
      ${notesPanel("capabilities", "Capability Notes")}
    </section>
  `;
}

function enablementPage() {
  return `
    ${hero("Enablement", "One Prologis will not scale through relationships alone.", "It needs an operating backbone that makes the customer motion repeatable across business lines, geographies, and target accounts.", "Enablement is not a side issue. It is what makes the customer motion repeatable.")}
    <section class="content-grid">
      <div class="card-grid two">${enablement.map(([id, title, means, question]) => readinessCard("enablementReadiness", "enablement", id, title, means, question)).join("")}</div>
      ${notesPanel("enablement", "Enablement Notes")}
    </section>
  `;
}

function readinessCard(bucket, kind, id, title, means, question) {
  const state = workspace[bucket]?.[id] || { status: "Unresolved", notes: "" };
  return `
    <article class="card">
      <div class="card-head"><p class="eyebrow">${esc(title)}</p><span class="status ${statusClass(state.status)}">${esc(state.status)}</span></div>
      <p>${esc(means)}</p>
      <div class="question">${esc(question)}</div>
      <label>Status<select data-update="${kind}" data-id="${id}" data-field="status" ${disabled(canEdit())}>${selectOptions(statuses, state.status)}</select></label>
      <label>Shared notes<textarea data-update="${kind}" data-id="${id}" data-field="notes" ${disabled(canNote())}>${esc(state.notes)}</textarea></label>
    </article>
  `;
}

function actionAgendaPage() {
  return `
    ${hero("Action Agenda", "The next step is a role-based framework for segmentation, accountability, timing, and proof.", "Pilots may be useful, but they should not become the objective. A pilot should be an evidence-generating deployment wave inside a broader action agenda designed to drive decisions and results.", "The output should clarify which customers are in scope, which roles are accountable, what must be delivered by when, and which KPIs prove value.")}
    <section class="content-grid">
      <div class="workstream-list">${workstreams.map(workstreamCard).join("")}</div>
      ${notesPanel("action-agenda", "Action Agenda Notes")}
    </section>
  `;
}

function workstreamCard([id, title, deliverable, accountability, timing, proof]) {
  const state = workspace.workstreams?.[id] || {};
  return `
    <article class="card">
      <div class="card-head"><h2>${esc(title)}</h2><span class="status ${statusClass(state.status)}">${esc(state.status || "Unresolved")}</span></div>
      <p>${esc(deliverable)}</p>
      <div class="three-fields">
        <div><strong>Accountability</strong><p>${esc(accountability)}</p></div>
        <div><strong>Timing</strong><p>${esc(timing)}</p></div>
        <div><strong>Proof</strong><p>${esc(proof)}</p></div>
      </div>
      <div class="edit-grid">
        <label>Status<select data-update="workstream" data-id="${id}" data-field="status" ${disabled(canEdit())}>${selectOptions(statuses, state.status)}</select></label>
        <label>Accountable role<input data-update="workstream" data-id="${id}" data-field="accountableRole" value="${esc(state.accountableRole)}" ${disabled(canEdit())} placeholder="Role, not name" /></label>
        <label>Phase<select data-update="workstream" data-id="${id}" data-field="phase" ${disabled(canEdit())}>${selectOptions(phases, state.phase)}</select></label>
        <label>KPI / proof decision<textarea data-update="workstream" data-id="${id}" data-field="kpiDecision" ${disabled(canEdit())}>${esc(state.kpiDecision)}</textarea></label>
      </div>
    </article>
  `;
}

function proofMetricsPage() {
  return `
    ${hero("Proof Metrics", "Select evidence that proves whether One Prologis is working.", "The KPI discussion should avoid vanity metrics. Leadership should select a small set of proof measures showing customer value, commercial traction, and operating repeatability.", "Do not invent KPI data. This page captures metric choices, thresholds, owner roles, and unresolved proof decisions.")}
    <section class="content-grid">
      <div class="metric-groups">${metricGroups.map(metricGroup).join("")}</div>
      ${notesPanel("proof-metrics", "Proof Notes")}
    </section>
  `;
}

function metricGroup([title, metrics]) {
  return `<article class="card"><h2>${esc(title)}</h2>${metrics.map(([id, label]) => metricRow(id, label)).join("")}</article>`;
}

function metricRow(id, label) {
  const state = workspace.proofMetrics?.[id] || { selected: false, threshold: "", ownerRole: "", notes: "" };
  return `
    <div class="metric-row ${state.selected ? "selected" : ""}">
      <button class="toggle ${state.selected ? "on" : ""}" data-action="toggle-metric" data-id="${id}" ${disabled(canEdit())} aria-label="Toggle ${esc(label)}"><span></span></button>
      <div>
        <strong>${esc(label)}</strong>
        ${state.selected && !presentation ? `<div class="edit-grid metric-edit">
          <label>Threshold / test<input data-update="metric" data-id="${id}" data-field="threshold" value="${esc(state.threshold)}" ${disabled(canEdit())} /></label>
          <label>Owner role<input data-update="metric" data-id="${id}" data-field="ownerRole" value="${esc(state.ownerRole)}" ${disabled(canEdit())} /></label>
          <label>Notes<textarea data-update="metric" data-id="${id}" data-field="notes" ${disabled(canNote())}>${esc(state.notes)}</textarea></label>
        </div>` : ""}
      </div>
    </div>
  `;
}

function sourceMemoPage() {
  return `
    ${hero("Source Memo", "One Prologis is a customer value initiative.", "The vision is clear: connect Prologis strengths around customers' logistics needs to create greater customer value and more revenue.", "This memo does not recommend a final organizational structure. It frames information leadership needs to discuss the future model.")}
    <section class="content-grid">
      <div>
        ${memoSection("Executive Summary", ["The leadership conversation is not whether Prologis has the ingredients. It does. The question is how to connect those strengths around the customer in a repeatable, scalable motion.", "This memo frames which customers warrant an integrated motion, what role-based accountability is required, what must be delivered by when, and what evidence will prove the model is working."])}
        ${memoSection("North Star", ["One Prologis is the move from separate growth engines to connected customer value.", "Real estate may open the door. The opportunity is helping customers solve broader logistics, operations, energy, facility performance, and growth challenges."])}
        ${memoSection("Core Design Question", ["The gap is not capability existence. The gap is repeatable connection around the customer.", "How does Prologis connect around the customer in a way that scales?"])}
        <article class="card"><h2>Design Terrain</h2>${terrain.map(([id, area, question]) => decisionEditor(id, area, question)).join("")}</article>
      </div>
      ${notesPanel("source-memo", "Source Memo Notes")}
    </section>
  `;
}

function memoSection(title, paragraphs) {
  return `<article class="card"><h2>${esc(title)}</h2>${paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</article>`;
}

function decisionEditor(id, area, question) {
  const state = workspace.decisions?.[id] || { status: "Unresolved", decision: "", notes: "" };
  return `
    <div class="decision-editor">
      <div class="card-head"><div><p class="eyebrow">${esc(area)}</p><strong>${esc(question)}</strong></div><span class="status ${statusClass(state.status)}">${esc(state.status)}</span></div>
      ${presentation ? (state.decision ? `<p><strong>Current decision:</strong> ${esc(state.decision)}</p>` : "") : `<div class="edit-grid">
        <label>Status<select data-update="decision" data-id="${id}" data-field="status" ${disabled(canEdit())}>${selectOptions(statuses, state.status)}</select></label>
        <label>Current decision / direction<textarea data-update="decision" data-id="${id}" data-field="decision" ${disabled(canEdit())}>${esc(state.decision)}</textarea></label>
        <label>Notes<textarea data-update="decision" data-id="${id}" data-field="notes" ${disabled(canNote())}>${esc(state.notes)}</textarea></label>
      </div>`}
    </div>
  `;
}

function candidateWorkspace() {
  return `
    <article class="card">
      <h2>Candidate Accounts / Opportunities</h2>
      <p>This is a shared working list, not a final target list.</p>
      ${!presentation && canEdit() ? `<div class="candidate-form">
        <input id="candidate-account" placeholder="Customer / account" />
        <input id="candidate-opportunity" placeholder="Opportunity or need" />
        <select id="candidate-motion">${motions.map((item) => `<option value="${item.id}">${esc(item.title)}</option>`).join("")}</select>
        <input id="candidate-notes" placeholder="Why this belongs here" />
        <button data-action="add-candidate">Add</button>
      </div>` : ""}
      <div class="candidate-list">${(workspace.accountCandidates || []).map((item) => `<div><strong>${esc(item.account)}</strong><span>${esc(item.opportunity)} · ${esc(motions.find((motion) => motion.id === item.motion)?.title || item.motion)}</span>${item.notes ? `<p>${esc(item.notes)}</p>` : ""}</div>`).join("") || `<div class="empty">No candidates added yet.</div>`}</div>
    </article>
  `;
}

function notesPanel(page, title) {
  const notes = (workspace.questions || []).filter((item) => item.page === page);
  return `
    <aside class="notes">
      <h2>${esc(title)}</h2>
      ${!presentation && canNote() ? `<textarea id="note-body" placeholder="Capture a shared question, decision issue, or follow-up..."></textarea><button data-action="add-note" data-page="${page}">Add note</button>` : ""}
      <div class="note-list">${notes.map((item) => `<article><p>${esc(item.body)}</p><small>${esc(item.author || "Unknown")} · ${esc(item.role || "")} · ${esc(item.status || "Open")}</small>${canEdit() && !presentation ? `<button data-action="resolve-note" data-id="${item.id}">Resolve</button>` : ""}</article>`).join("") || `<div class="empty">No shared notes yet.</div>`}</div>
    </aside>
  `;
}

function render() {
  if (!workspace) return;
  const pages = {
    "decision-room": decisionRoom,
    segmentation: segmentationPage,
    capabilities: capabilitiesPage,
    enablement: enablementPage,
    "action-agenda": actionAgendaPage,
    "proof-metrics": proofMetricsPage,
    "source-memo": sourceMemoPage
  };
  shell((pages[route] || decisionRoom)());
}

async function loadWorkspace() {
  try {
    const response = await fetch("/api/workspace", { cache: "no-store" });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "Workspace failed to load");
    workspace = payload.workspace;
    saveState = "Loaded";
    render();
  } catch (error) {
    app.innerHTML = `<main class="loading-screen"><div class="loading-card"><h1>Workspace failed to load</h1><p>${esc(error.message)}</p></div></main>`;
  }
}

async function persist(next, event = "Workspace updated") {
  workspace = next;
  saveState = "Saving";
  render();
  try {
    const response = await fetch("/api/workspace", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ workspace: next, viewer: { name: identity, role }, event })
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "Save failed");
    workspace = payload.workspace;
    saveState = "Saved";
  } catch (error) {
    saveState = error.message;
  }
  render();
}

function updateNested(kind, id, field, value) {
  const next = clone(workspace);
  const map = { decision: "decisions", capability: "capabilityReadiness", enablement: "enablementReadiness", workstream: "workstreams", metric: "proofMetrics" };
  const bucket = map[kind];
  next[bucket] ||= {};
  next[bucket][id] ||= {};
  next[bucket][id][field] = value;
  persist(next, `${kind} updated`);
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.dataset.route) {
    route = target.dataset.route;
    history.pushState({}, "", route === "decision-room" ? "/" : `/${route}${presentation ? "?presentation=1" : ""}`);
    render();
    scrollTo({ top: 0, behavior: "smooth" });
  }
  if (target.dataset.action === "presentation") {
    presentation = !presentation;
    history.pushState({}, "", `${route === "decision-room" ? "/" : `/${route}`}${presentation ? "?presentation=1" : ""}`);
    render();
  }
  if (target.dataset.action === "export-md") location.href = "/api/export.md";
  if (target.dataset.action === "export-json") location.href = "/api/export.json";
  if (target.dataset.action === "toggle-metric" && canEdit()) {
    const next = clone(workspace);
    next.proofMetrics[target.dataset.id] ||= {};
    next.proofMetrics[target.dataset.id].selected = !next.proofMetrics[target.dataset.id].selected;
    persist(next, "Proof metric toggled");
  }
  if (target.dataset.action === "add-note" && canNote()) {
    const body = document.getElementById("note-body")?.value.trim();
    if (!body) return;
    const next = clone(workspace);
    next.questions ||= [];
    next.questions.unshift({ id: crypto.randomUUID(), page: target.dataset.page, body, author: identity, role, status: "Open", createdAt: new Date().toISOString() });
    persist(next, "Note added");
  }
  if (target.dataset.action === "resolve-note" && canEdit()) {
    const next = clone(workspace);
    const note = next.questions?.find((item) => item.id === target.dataset.id);
    if (note) note.status = "Resolved";
    persist(next, "Note resolved");
  }
  if (target.dataset.action === "add-candidate" && canEdit()) {
    const account = document.getElementById("candidate-account")?.value.trim();
    const opportunity = document.getElementById("candidate-opportunity")?.value.trim();
    if (!account || !opportunity) return;
    const next = clone(workspace);
    next.accountCandidates ||= [];
    next.accountCandidates.unshift({
      id: crypto.randomUUID(),
      account,
      opportunity,
      motion: document.getElementById("candidate-motion")?.value || "coordinated",
      notes: document.getElementById("candidate-notes")?.value.trim() || "",
      status: "Unresolved"
    });
    persist(next, "Candidate added");
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (target.dataset.action === "role") {
    role = target.value;
    render();
  }
  if (target.dataset.update) updateNested(target.dataset.update, target.dataset.id, target.dataset.field, target.value);
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (target.dataset.action === "identity") identity = target.value;
});

document.addEventListener("focusout", (event) => {
  const target = event.target;
  if (target.dataset.update && (target.tagName === "TEXTAREA" || target.tagName === "INPUT")) {
    updateNested(target.dataset.update, target.dataset.id, target.dataset.field, target.value);
  }
});

addEventListener("popstate", () => {
  route = routeFromLocation();
  presentation = new URLSearchParams(location.search).get("presentation") === "1";
  render();
});

loadWorkspace();
