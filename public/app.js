const app = document.getElementById("app");

const routes = [
  { id: "command-center", number: "00", label: "Command Center", hint: "Decision cockpit" },
  { id: "north-star", number: "01", label: "North Star", hint: "Vision and boundaries" },
  { id: "customer-opportunity", number: "02", label: "Customer Opportunity", hint: "Outcomes and buyers" },
  { id: "segmentation", number: "03", label: "Segmentation", hint: "Who gets which motion" },
  { id: "commercial-logic", number: "04", label: "Commercial Logic", hint: "Why it matters" },
  { id: "current-state", number: "05", label: "Current State", hint: "Strengths and evidence" },
  { id: "design-question", number: "06", label: "Core Design Question", hint: "Decision terrain" },
  { id: "account-motion", number: "07", label: "Account Motion", hint: "Current vs future frame" },
  { id: "capabilities", number: "08", label: "Capabilities", hint: "What the model must support" },
  { id: "enablement", number: "09", label: "Enablement", hint: "Operating backbone" },
  { id: "decision-framework", number: "10", label: "Decision Framework", hint: "Accountability and timing" },
  { id: "proof-dashboard", number: "11", label: "Proof Dashboard", hint: "KPI selection" },
  { id: "presentation", number: "P", label: "Presentation Mode", hint: "Broader-share view" }
];

const roles = [
  { id: "Admin / Discussion Lead", short: "Admin", canEditFramework: true, canEditDecisions: true, canAddNotes: true, canReset: true },
  { id: "Leadership Reviewer", short: "Leadership", canEditFramework: false, canEditDecisions: true, canAddNotes: true, canReset: false },
  { id: "Contributor", short: "Contributor", canEditFramework: false, canEditDecisions: false, canAddNotes: true, canReset: false },
  { id: "Viewer", short: "Viewer", canEditFramework: false, canEditDecisions: false, canAddNotes: false, canReset: false }
];

const statuses = ["Unresolved", "In Progress", "Aligned", "Needs Work", "Ready"];
const phases = ["", "Align", "Define", "Activate", "Operate", "Review / Scale"];
const motions = [
  {
    id: "standard",
    title: "Standard business-line motion",
    use: "Discrete need; one Prologis strength can solve it well.",
    guardrail: "Do not force integration where it adds friction.",
    description: "Customers or opportunities with a narrow problem should keep moving through the existing business-line motion. One Prologis should not make simple work heavier."
  },
  {
    id: "coordinated",
    title: "Coordinated opportunity motion",
    use: "Specific opportunity crosses two or more Prologis strengths.",
    guardrail: "Coordinate the relevant teams around the opportunity.",
    description: "This is the middle lane: not every account needs a full integrated model, but a specific opportunity may require coordinated support across engines."
  },
  {
    id: "integrated",
    title: "Integrated One Prologis account motion",
    use: "Priority customer with broader operating needs and expansion potential.",
    guardrail: "Define account motion, ownership, delivery, and proof.",
    description: "A smaller set of accounts should warrant a deliberate integrated account motion because the customer problem crosses Prologis strengths and the relationship can expand."
  }
];

const segmentationCriteria = [
  "Customer need complexity",
  "Prologis opportunity breadth",
  "Relationship permission",
  "Multi-site or multi-geography potential",
  "Delivery feasibility",
  "Size of value at stake"
];

const customerOutcomes = ["Throughput", "Labor productivity", "Speed", "Cost", "Resilience", "Sustainability", "Capital efficiency", "Growth flexibility", "Facility performance", "Energy reliability"];
const buyingGroup = ["CEO / COO", "Supply Chain / Operations", "Distribution / Transportation", "Industrial Engineering", "Energy / Sustainability", "Finance / Procurement", "Real Estate / Site Leaders"];
const prologisStrengths = ["Leasing / Regional Teams", "CLS", "CLD", "Essentials", "Energy", "Enterprise Customer", "Global Operations", "Data / Customer Intelligence", "Other Capabilities"];
const valueChain = ["Customer Need", "Discovery", "Diagnostics", "Solution Design", "Engine Orchestration", "Delivery", "Customer Value", "Expansion"];
const accountMotionCurrent = ["Customer Need", "Leasing", "Essentials", "Energy", "CLD", "CLS"];
const accountMotionFuture = ["Customer Need", "Integrated Account Motion", "Right Prologis Strengths", "Customer Value", "Expansion"];

const designTerrain = [
  { id: "customer-selection", area: "Customer selection", question: "Which customers and opportunities warrant standard, coordinated, or integrated motion?" },
  { id: "customer-ownership", area: "Customer ownership", question: "How would integrated customer ownership work when the opportunity crosses business lines?" },
  { id: "account-motion", area: "Account motion / decision rights", question: "Who convenes the right strengths, who decides priority, and how are tradeoffs escalated?" },
  { id: "capabilities", area: "Capabilities", question: "What customer-facing capabilities must exist for the model to work?" },
  { id: "delivery-accountability", area: "Delivery accountability", question: "Who scopes, owns delivery, manages customer experience, and resolves cross-engine execution issues?" },
  { id: "enablement", area: "Enablement", question: "What data, tools, processes, talent, narrative, and financial views must support the model?" }
];

const capabilities = [
  {
    id: "customer-understanding",
    title: "Customer Understanding",
    means: "Prologis needs a deeper view of the customer's logistics needs, operating pressures, stakeholders, spend, sites, and growth plans.",
    question: "What customer context needs to be visible before Prologis can act as one partner?"
  },
  {
    id: "account-ownership",
    title: "Account Ownership",
    means: "Leadership needs to define how integrated customer ownership works when the opportunity crosses business lines.",
    question: "How should ownership work across engines without weakening the engines?"
  },
  {
    id: "solution-discovery",
    title: "Solution Discovery",
    means: "Prologis needs a repeatable way to identify customer pain beyond the lease event, including operational, energy, facility, and growth needs.",
    question: "How do we find the broader customer problem early enough to shape the opportunity?"
  },
  {
    id: "solution-design",
    title: "Solution Design",
    means: "Prologis needs to translate customer pain into connected solution options across real estate, development, Essentials, energy, data, and execution.",
    question: "Who helps turn customer need into a practical One Prologis answer?"
  },
  {
    id: "engine-orchestration",
    title: "Engine Orchestration",
    means: "Prologis needs a way to pull the right strengths together without weakening the expertise or accountability of the individual engines.",
    question: "How do we coordinate the engines without creating bureaucracy?"
  },
  {
    id: "delivery-expansion",
    title: "Delivery / Expansion",
    means: "Prologis needs to execute, help the customer realize value, and convert that value into a broader relationship.",
    question: "How do we make delivery and expansion part of the same customer motion?"
  }
];

const enablementAreas = [
  {
    id: "customer-data-strategy",
    title: "Customer Data Strategy",
    matters: "Defines what customer intelligence matters, what context needs to be captured, and what insights / AI use cases should be enabled. If Prologis wants to connect around the customer, teams need a shared understanding of customer needs, stakeholders, interactions, signals, opportunities, risks, and value potential.",
    question: "What customer context must be captured and shared for One Prologis to work?"
  },
  {
    id: "sales-operations",
    title: "Sales Operations",
    matters: "Creates consistency in account planning, segmentation, Salesforce standards, business requirements, commercial cadence, and execution discipline. Without this backbone, Prologis will keep restarting segmentation, account planning, account owner definitions, Salesforce workflows, and requirements across groups.",
    question: "What should be standardized globally so One Prologis does not become a different motion in every business line?"
  },
  {
    id: "it-tools",
    title: "IT / Tools",
    matters: "Enables Salesforce, Snowflake, integrations, security, architecture, system reliability, and technical delivery. IT should not be asked to guess the strategy; the business needs to define the customer motion and requirements clearly.",
    question: "What business requirements must be clear before IT can build or configure the right tools?"
  },
  {
    id: "hr-org-design",
    title: "HR / Org Design",
    matters: "Clarifies roles, talent model, incentives, handoff ownership, capability building, and performance expectations. If customer ownership crosses business lines, roles and incentives need to support collaboration without blurring accountability.",
    question: "What role clarity, incentives, and talent capabilities are required for integrated customer ownership?"
  },
  {
    id: "marketing",
    title: "Marketing",
    matters: "Creates the One Prologis narrative, customer-facing value story, proof points, sales enablement, demand generation, and a consistent answer to 'What is Prologis?' If employees explain Prologis differently, customers will experience the model differently.",
    question: "What should customers believe Prologis can help them do beyond real estate?"
  },
  {
    id: "finance",
    title: "Finance",
    matters: "Business unit finance teams currently handle revenue, pricing, profitability, and investment logic in their own areas. One Prologis requires discussion of what common revenue, wallet-share, pricing, profitability, and investment views are needed across business units.",
    question: "What common financial view is needed to evaluate customer value and investment across business units?"
  },
  {
    id: "operations-delivery-governance",
    title: "Operations / Delivery Governance",
    matters: "Clarifies who scopes, who owns delivery, who manages customer experience, and how execution responsibilities align. Coordinated selling without coordinated delivery creates customer friction; delivery ownership overlap is an example of the type of issue that needs to be surfaced.",
    question: "Who owns delivery and customer realization when multiple Prologis strengths are involved?"
  }
];

const leadershipQuestions = [
  ["How should One Prologis connect around the customer?", "Clarify the customer motion the future model must support."],
  ["Which customers and opportunities warrant an integrated motion?", "Define segmentation criteria, thresholds, and the initial target list."],
  ["How would integrated customer ownership work?", "Decide role-based accountability, decision rights, and escalation paths across engines."],
  ["What customer-facing capabilities must exist?", "Test the future model against the capabilities required to move from need to value."],
  ["What enablement foundations are required?", "Clarify the operating backbone: data, sales operations, tools, talent, narrative, finance, and delivery governance."],
  ["What actions, owners, and timing should leadership commit to now?", "Translate discussion into deliverables, accountable roles, and dates."],
  ["What evidence would prove the model is working?", "Choose a small set of KPIs that measure customer value, commercial traction, and operating repeatability."]
];

const workstreamDefinitions = [
  {
    id: "segmentation-priority-accounts",
    title: "Segmentation and priority accounts",
    deliverable: "Define criteria for standard, coordinated, and integrated customer motion; identify initial accounts and opportunities.",
    accountability: "Which role owns segmentation governance and the priority list?",
    timing: "What must be complete in the first decision cycle?",
    proof: "How will we know the right accounts were selected?"
  },
  {
    id: "integrated-account-ownership",
    title: "Integrated account ownership",
    deliverable: "Clarify who owns the integrated customer relationship when opportunities cross business lines.",
    accountability: "Which role owns the customer relationship and decision escalation?",
    timing: "When must ownership rules be clear enough to operate?",
    proof: "How will we measure ownership clarity and reduced handoff friction?"
  },
  {
    id: "engine-participation-decision-rights",
    title: "Engine participation and decision rights",
    deliverable: "Define when Leasing, CLD, CLS, Essentials, Energy, Enterprise Customer, Global Operations, data, and other capabilities engage.",
    accountability: "Who can convene engines and who decides priority tradeoffs?",
    timing: "When must the operating rules be documented and tested?",
    proof: "How will we track speed, participation, and quality of coordination?"
  },
  {
    id: "delivery-customer-realization",
    title: "Delivery and customer realization",
    deliverable: "Clarify scoping, delivery ownership, customer experience management, escalation, and expansion handoffs.",
    accountability: "Which role owns delivery accountability across multiple strengths?",
    timing: "When must delivery governance be defined?",
    proof: "How will we measure delivery reliability, customer value, and expansion?"
  },
  {
    id: "enablement-foundation",
    title: "Enablement foundation",
    deliverable: "Define customer data, sales operations, tools, talent, narrative, finance, and governance requirements.",
    accountability: "Which roles own business requirements and execution support?",
    timing: "When must minimum viable requirements be locked?",
    proof: "How will we track adoption, data quality, cadence, and tool/process readiness?"
  },
  {
    id: "proof-of-model-review",
    title: "Proof-of-model review",
    deliverable: "Create a review cadence that tests whether the motion is producing customer value and commercial growth.",
    accountability: "Which leadership group reviews progress and removes barriers?",
    timing: "When will the first proof-of-model review happen?",
    proof: "Which KPIs define success, adjustment, or stop/scale decisions?"
  }
];

const proofCategories = [
  {
    id: "customer-value",
    title: "Customer value",
    description: "Proof that One Prologis is solving customer problems and creating value beyond disconnected product attachment.",
    primary: true,
    metrics: [
      ["customer-problem-solved", "Customer problem solved", "Was the broader customer operating problem identified and addressed?"],
      ["value-realized", "Value realized", "Did the customer realize measurable operating, facility, energy, or growth value?"],
      ["customer-feedback", "Customer feedback", "Did customer stakeholders experience Prologis as more connected and valuable?"],
      ["expansion-pull-through", "Expansion pull-through", "Did the value created lead to a broader relationship or next opportunity?"]
    ]
  },
  {
    id: "commercial-traction",
    title: "Commercial traction",
    description: "Proof that connected customer value is becoming pipeline, conversion, expansion revenue, and investable growth.",
    primary: true,
    metrics: [
      ["multi-engine-pipeline", "Multi-engine pipeline", "Pipeline influenced by more than one Prologis strength."],
      ["conversion", "Conversion", "Conversion from discovery to solution design, proposal, or commercial action."],
      ["expansion-revenue", "Expansion revenue", "Revenue expansion created by broader customer relationship."],
      ["attachment", "Attachment", "Relevant cross-engine attachment where customer need justifies it."]
    ]
  },
  {
    id: "motion-repeatability",
    title: "Operating repeatability",
    description: "Proof that the motion can be repeated without heroics, ad hoc escalation, or customer handoff friction.",
    primary: true,
    metrics: [
      ["priority-account-plans", "Priority account plans", "Target account plans built against the agreed segmentation model."],
      ["discovery-beyond-lease-events", "Discovery beyond lease events", "Evidence that teams identify pain outside the lease event."],
      ["solution-designs-completed", "Solution designs completed", "Connected solution options designed across the right Prologis strengths."],
      ["account-cadence-adherence", "Account cadence adherence", "Cadence followed without every account becoming bespoke."]
    ]
  },
  {
    id: "delivery-accountability",
    title: "Delivery and accountability",
    description: "Supporting proof that coordinated selling does not create coordinated confusion after the customer says yes.",
    primary: false,
    metrics: [
      ["delivery-milestone-reliability", "Delivery milestone reliability", "Delivery commitments met across business lines."],
      ["handoff-quality", "Handoff quality", "Customer and internal experience when work moves between teams."],
      ["decision-cycle-time", "Decision cycle time", "Speed from customer need to decision-ready solution design."],
      ["unresolved-ownership-issues", "Unresolved ownership issues", "Open ownership gaps, handoff issues, and escalations."]
    ]
  },
  {
    id: "operating-backbone",
    title: "Operating backbone",
    description: "Supporting proof that data, tools, cadence, requirements, and role clarity are strong enough for scale.",
    primary: false,
    metrics: [
      ["salesforce-completeness", "Salesforce completeness", "Customer/account/opportunity records complete enough to support account motion."],
      ["customer-data-quality", "Customer data quality", "Customer intelligence reliable enough for account planning and AI use cases."],
      ["requirements-completion", "Requirements completion", "Business requirements defined before tool and process work starts."],
      ["role-clarity-feedback", "Role clarity feedback", "Teams understand who owns what and when to escalate."]
    ]
  }
];

const phaseDefinitions = [
  ["Align", "Agree on the customer-first ambition, the segmentation principle, and the design terrain leadership must resolve."],
  ["Define", "Define criteria, role-based accountability, minimum operating rules, and proof metrics."],
  ["Activate", "Deploy the motion against selected accounts or opportunity waves designed to generate evidence."],
  ["Operate", "Run account cadence, delivery governance, enablement support, and issue escalation."],
  ["Review / Scale", "Review customer value, commercial traction, repeatability, and whether to adjust, stop, or scale."]
];

let workspace = null;
let activePage = routeFromLocation();
let role = "Admin / Discussion Lead";
let identity = "Will O'Donnell";
let saveState = "Loading";
let mobileNavOpen = false;

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function slugStatus(value) {
  return String(value || "open").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function routeFromLocation() {
  const path = window.location.pathname.replace(/^\//, "").replace(/\/$/, "");
  return routes.some((item) => item.id === path) ? path : "command-center";
}

function routeTo(id) {
  activePage = id;
  const path = id === "command-center" ? "/" : `/${id}`;
  window.history.pushState({}, "", path);
  mobileNavOpen = false;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("popstate", () => {
  activePage = routeFromLocation();
  render();
});

function permission() {
  return roles.find((item) => item.id === role) || roles[3];
}

function canEditDecisions() {
  return permission().canEditDecisions;
}

function canAddNotes() {
  return permission().canAddNotes;
}

function canReset() {
  return permission().canReset;
}

function attrDisabled(allowed) {
  return allowed ? "" : "disabled";
}

function getDecisionCounts() {
  const values = Object.values(workspace?.decisions || {});
  return {
    aligned: values.filter((item) => ["Aligned", "Ready"].includes(item.status)).length,
    unresolved: values.filter((item) => ["Unresolved", "Needs Work"].includes(item.status)).length,
    total: values.length
  };
}

function getSelectedMetricCount() {
  return Object.values(workspace?.proofMetrics || {}).filter((item) => item.selected).length;
}

function readinessPercent(collection) {
  const values = Object.values(collection || {});
  if (!values.length) return 0;
  const ready = values.filter((item) => ["Aligned", "Ready"].includes(item.status)).length;
  return Math.round((ready / values.length) * 100);
}

function statusPill(status) {
  return `<span class="status-pill ${slugStatus(status)}">${escapeHtml(status || "Open")}</span>`;
}

function selectOptions(options, selected) {
  return options.map((item) => `<option value="${escapeHtml(item)}" ${item === selected ? "selected" : ""}>${escapeHtml(item || "Select phase")}</option>`).join("");
}

function sourceDetails(title, paragraphs) {
  return `
    <details class="drawer">
      <summary class="details-button"><span>${escapeHtml(title)}</span><strong>Open</strong></summary>
      <div class="details-content open-native">
        ${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
      </div>
    </details>
  `;
}

function hero({ eyebrow, title, message, signal, panel }) {
  return `
    <section class="hero">
      <div class="hero-grid">
        <div>
          <p class="eyebrow">${escapeHtml(eyebrow)}</p>
          <h1>${escapeHtml(title)}</h1>
          <p class="hero-message">${escapeHtml(message)}</p>
          ${signal ? `<div class="hero-signal">${escapeHtml(signal)}</div>` : ""}
        </div>
        <div class="hero-panel">${panel || renderHeroMetrics()}</div>
      </div>
    </section>
  `;
}

function renderHeroMetrics() {
  const decisions = getDecisionCounts();
  const selected = getSelectedMetricCount();
  const capabilityPct = readinessPercent(workspace?.capabilityReadiness);
  const enablementPct = readinessPercent(workspace?.enablementReadiness);
  return `
    <p class="eyebrow">Workspace signal</p>
    <div class="metric-grid">
      <div class="metric-card"><strong>${decisions.aligned}/${decisions.total}</strong><span>design questions aligned or ready</span></div>
      <div class="metric-card"><strong>${decisions.unresolved}</strong><span>open or needs-work decision areas</span></div>
      <div class="metric-card"><strong>${selected}</strong><span>proof metrics selected</span></div>
      <div class="metric-card"><strong>${capabilityPct}%</strong><span>capability readiness signal</span></div>
    </div>
    <div class="hero-signal" style="margin-top:16px">Enablement readiness signal: ${enablementPct}% aligned or ready. This is a discussion input, not a scorecard.</div>
  `;
}

function sectionHead(title, subtitle, kicker = "") {
  return `
    <div class="section-head">
      <div>
        ${kicker ? `<p class="eyebrow">${escapeHtml(kicker)}</p>` : ""}
        <h2 class="section-title">${escapeHtml(title)}</h2>
        ${subtitle ? `<p class="section-subtitle">${escapeHtml(subtitle)}</p>` : ""}
      </div>
    </div>
  `;
}

function renderSidebar() {
  return `
    <aside class="sidebar ${mobileNavOpen ? "open" : ""}">
      <div class="logo-block">
        <div class="logo-row">
          <div class="logo-mark">OP</div>
          <div>
            <div class="logo-title">One Prologis<br/>Operating System</div>
          </div>
        </div>
        <p class="logo-subtitle">A shared leadership workspace for segmentation, accountability, timing, and proof.</p>
      </div>
      <div class="nav-section-label">Modules</div>
      <nav class="nav-list">
        ${routes.map((item) => `
          <button class="nav-item ${activePage === item.id ? "active" : ""}" data-route="${item.id}">
            <span class="nav-index">${escapeHtml(item.number)}</span>
            <span class="nav-copy"><strong>${escapeHtml(item.label)}</strong><small>${escapeHtml(item.hint)}</small></span>
          </button>
        `).join("")}
      </nav>
      <div class="sidebar-footer">
        <p><strong>Operating principle:</strong> preserve the memo's substance, but make the leadership decisions easier to work through.</p>
      </div>
    </aside>
  `;
}

function renderTopbar() {
  return `
    <header class="topbar">
      <button class="toolbar-button mobile-nav-toggle" data-action="toggle-mobile-nav">☰ Menu</button>
      <div class="breadcrumb"><span class="live-dot"></span><span>Shared workspace</span><span>·</span><span>${escapeHtml(routes.find((item) => item.id === activePage)?.label || "Command Center")}</span></div>
      <div class="toolbar">
        <select class="role-select" data-action="set-role" aria-label="Role">
          ${roles.map((item) => `<option value="${escapeHtml(item.id)}" ${item.id === role ? "selected" : ""}>${escapeHtml(item.id)}</option>`).join("")}
        </select>
        <input class="identity-input" data-action="set-identity" value="${escapeHtml(identity)}" placeholder="Your name or email" />
        <button class="toolbar-button" data-action="export-markdown">Export Markdown</button>
        <button class="toolbar-button" data-action="export-json">Export JSON</button>
        <button class="toolbar-button" data-route="presentation">Presentation</button>
        ${canReset() ? `<button class="danger-button" data-action="reset-workspace">Reset</button>` : ""}
        <span class="save-state">${escapeHtml(saveState)}</span>
      </div>
    </header>
  `;
}

function renderCommandCenter() {
  const decisions = getDecisionCounts();
  const openQuestions = (workspace.questions || []).filter((item) => item.status !== "Resolved").length;
  const panel = `
    <p class="eyebrow">Decision cockpit</p>
    <div class="metric-grid">
      <div class="metric-card"><strong>${decisions.unresolved}</strong><span>decision areas still unresolved or needs work</span></div>
      <div class="metric-card"><strong>${workspace.accountCandidates.length}</strong><span>candidate accounts / opportunities entered</span></div>
      <div class="metric-card"><strong>${getSelectedMetricCount()}</strong><span>proof metrics selected</span></div>
      <div class="metric-card"><strong>${openQuestions}</strong><span>open shared questions</span></div>
    </div>
  `;

  return `
    ${hero({
      eyebrow: "Executive operating system",
      title: "Turn One Prologis from discussion into decisions.",
      message: "This workspace does not recommend a final org model. It gives leadership a shared way to decide who One Prologis is for, how accountability works, what needs to be delivered, and what evidence proves the motion works.",
      signal: "The operating question: how does Prologis connect around the customer in a way that scales?",
      panel
    })}

    <section class="section-block">
      ${sectionHead("What leadership needs to resolve", "The memo's conclusion becomes the front door of the app: segmentation, accountability, timing, and proof.", "Decision architecture")}
      <div class="card-grid four">
        ${[
          ["Segmentation", "Decide which customers and opportunities warrant standard, coordinated, or integrated motion.", "Output: criteria + priority list"],
          ["Accountability", "Decide role-based ownership, decision rights, escalation, and delivery accountability.", "Output: accountability map"],
          ["Timing", "Decide the generic phase sequence and what must be complete before the motion moves forward.", "Output: phase-bound action agenda"],
          ["KPIs / proof", "Decide the evidence that proves customer value, commercial traction, and operating repeatability.", "Output: proof-of-model dashboard"]
        ].map(([title, copy, output]) => `
          <article class="card">
            <span class="mini-label">Decision lane</span>
            <h3>${escapeHtml(title)}</h3>
            <p>${escapeHtml(copy)}</p>
            <p><strong>${escapeHtml(output)}</strong></p>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Workstream status", "This is role-based by design. Marv, Scott, and Will can use it to decide accountability, timing, and proof without the app pretending to assign owners.", "Shared state")}
      ${renderWorkstreamCards(true)}
    </section>

    <section class="section-block">
      ${sectionHead("Generic phase path", "Pilots can generate evidence, but they are not the objective. The action agenda should drive results.", "Timing")}
      <div class="phase-lane">
        ${phaseDefinitions.map(([title, copy]) => `<div class="phase-card"><strong>${escapeHtml(title)}</strong><p>${escapeHtml(copy)}</p></div>`).join("")}
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Shared questions", "Capture questions without burying the main argument. Contributors can add questions; leadership can resolve them.", "Discussion capture")}
      ${renderQuestionComposer("command-center")}
      ${renderQuestions("command-center")}
    </section>
  `;
}

function renderNorthStar() {
  return `
    ${hero({
      eyebrow: "North Star",
      title: "Connecting Prologis strengths to create greater customer value.",
      message: "One Prologis is how Prologis brings the full strength of the company together around customers' logistics needs: real estate, development, Essentials, energy, data, and execution.",
      signal: "Real estate may open the door. The opportunity is helping customers solve broader logistics, operations, energy, facility performance, and growth challenges."
    })}

    <section class="section-block">
      ${sectionHead("What One Prologis is — and is not", "The boundaries matter because the site will be shown broadly. This is a customer value initiative, not a disguised org chart.")}
      <div class="card-grid two">
        <article class="card">
          <span class="mini-label">One Prologis is</span>
          <ul class="list">
            <li>A customer value initiative.</li>
            <li>A repeatable way to connect the right Prologis strengths.</li>
            <li>A frame for organizing against customer needs.</li>
          </ul>
        </article>
        <article class="card soft">
          <span class="mini-label">One Prologis is not</span>
          <ul class="list">
            <li>A final org chart.</li>
            <li>An Essentials-only story.</li>
            <li>A mandate to involve every capability in every account.</li>
            <li>Cross-selling disconnected products.</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Growth logic", "Connected Prologis Strengths is the center of the logic, not a side box.")}
      <div class="flow">
        <div class="flow-step">Customer Need</div>
        <div class="flow-step featured">Connected Prologis Strengths</div>
        <div class="flow-step">Customer Value</div>
        <div class="flow-step">Revenue Growth</div>
      </div>
      ${sourceDetails("Substance from memo", [
        "One Prologis should be judged by whether it creates a more valuable customer relationship and a more repeatable path to revenue growth.",
        "The leadership conversation is not whether Prologis has the ingredients. It does. The question is how to connect those strengths around the customer in a repeatable, scalable motion."
      ])}
    </section>
  `;
}

function renderCustomerOpportunity() {
  return `
    ${hero({
      eyebrow: "Customer opportunity",
      title: "Start with customer outcomes, not Prologis business lines.",
      message: "Customers are organized around operating outcomes: throughput, labor productivity, cost, speed, resilience, sustainability, capital efficiency, growth flexibility, facility performance, and energy reliability.",
      signal: "Real estate may be the entry point, but the broader operating outcome often includes supply chain, operations, transportation, engineering, energy, sustainability, finance, procurement, and site leadership."
    })}

    <section class="section-block">
      ${sectionHead("Customer operating outcomes", "The memo's customer-first premise is the anchor for the rest of the operating system.")}
      <div class="card-grid two">
        <article class="card">
          <span class="mini-label">Outcomes customers manage</span>
          <ul class="list">${customerOutcomes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </article>
        <article class="card">
          <span class="mini-label">Broader buying group</span>
          <ul class="list">${buyingGroup.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </article>
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Implication for leadership", "One Prologis should be designed around where Prologis has permission to help solve a broader customer problem.")}
      <div class="card-grid three">
        <article class="card"><h3>Customer need complexity</h3><p>The target is not simply the largest account. It is the customer problem that crosses Prologis strengths.</p></article>
        <article class="card"><h3>Relationship permission</h3><p>Integrated motion requires permission to act as a broader partner, not just access to a lease event.</p></article>
        <article class="card"><h3>Delivery feasibility</h3><p>The opportunity must be one Prologis can deliver without creating unclear ownership or customer friction.</p></article>
      </div>
    </section>
  `;
}

function renderSegmentation() {
  return `
    ${hero({
      eyebrow: "Segmentation control point",
      title: "One Prologis should not mean the same motion for every customer.",
      message: "Leadership needs to define which customers and opportunities warrant standard, coordinated, or integrated motion, and who decides when each motion applies.",
      signal: "Large customers are not automatically One Prologis customers. The right targets are where the customer problem crosses Prologis strengths and Prologis has permission to act as a broader partner."
    })}

    <section class="section-block">
      ${sectionHead("Customer outcomes and buying group", "The discussion starts with customer outcomes because customers do not organize their problems around Prologis business lines.")}
      <div class="card-grid two">
        <article class="card">
          <span class="mini-label">Operating outcomes</span>
          <ul class="list">${customerOutcomes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </article>
        <article class="card">
          <span class="mini-label">Customer buying group</span>
          <ul class="list">${buyingGroup.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </article>
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Segmentation frame", "Integrated motion should be selective, not universal.")}
      <div class="card-grid three">
        ${motions.map((motion) => `
          <article class="card ${motion.id === "integrated" ? "gold" : ""}">
            <span class="mini-label">${escapeHtml(motion.id)} motion</span>
            <h3>${escapeHtml(motion.title)}</h3>
            <p><strong>Use:</strong> ${escapeHtml(motion.use)}</p>
            <p><strong>Guardrail:</strong> ${escapeHtml(motion.guardrail)}</p>
            <p>${escapeHtml(motion.description)}</p>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Criteria leadership needs to define", "The site provides the framework. Leadership still decides thresholds, governance, and the first target list.")}
      <div class="card-grid two">
        <article class="card">
          <span class="mini-label">Selection criteria</span>
          <ul class="list">${segmentationCriteria.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </article>
        <article class="card soft">
          <span class="mini-label">Discussion question</span>
          <h3>Which customers deserve which motion, and who decides?</h3>
          <p>This prevents One Prologis from becoming universal, slow, and expensive. It also prevents the opposite failure mode: leaving high-value integrated opportunities to fragmented motion.</p>
        </article>
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Candidate accounts / opportunities", "Shared working list for the conversation. This is not a final target list.", "Shared workspace")}
      ${renderAccountCandidateForm()}
      ${renderAccountCandidates()}
    </section>
  `;
}

function renderCommercialLogic() {
  return `
    ${hero({
      eyebrow: "Commercial logic",
      title: "The upside comes from becoming relevant to more of the customer's operating problem.",
      message: "The growth opportunity is not simply competing harder for the lease. It is helping customers address a larger set of logistics, operations, facility, energy, and execution needs where Prologis has credible strengths.",
      signal: "This does not mean Prologis should try to solve every customer problem. It means connected strengths can expand the relationship when the customer need justifies it."
    })}

    <section class="section-block">
      ${sectionHead("From lease relevance to operating relevance", "The app should keep the commercial argument specific, not flatten it into generic dashboard copy.")}
      <div class="flow">
        <div class="flow-step">Building / lease decision</div>
        <div class="flow-step featured">Broader operating problem</div>
        <div class="flow-step">Connected Prologis strengths</div>
        <div class="flow-step featured">Expanded relationship</div>
      </div>
      <div class="card-grid two">
        <article class="card">
          <span class="mini-label">Commercial premise</span>
          <p>If rent is only a small share of supply-chain spend, the bigger opportunity is helping customers solve a broader operating problem where Prologis can credibly create value.</p>
        </article>
        <article class="card soft">
          <span class="mini-label">Guardrail</span>
          <p>One Prologis is not a mandate to attach every product to every account. The commercial logic works only when the customer problem and relationship permission justify a connected motion.</p>
        </article>
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("What the commercial case must prove", "Leadership should choose evidence that shows customer value and commercial traction together.")}
      <div class="card-grid three">
        <article class="card"><h3>Customer value</h3><p>Did Prologis solve a broader logistics, operations, facility, energy, or growth problem?</p></article>
        <article class="card"><h3>Commercial traction</h3><p>Did the connected motion create pipeline, conversion, expansion revenue, or relevant attachment?</p></article>
        <article class="card"><h3>Repeatability</h3><p>Can the motion be repeated without heroics, ad hoc escalation, or unclear handoffs?</p></article>
      </div>
    </section>
  `;
}

function renderCurrentState() {
  return `
    ${hero({
      eyebrow: "Current state and evidence",
      title: "The strengths are real. The opportunity is connecting them around the customer.",
      message: "Prologis has strong customer-facing pieces today: Leasing and Regional Teams, CLS, CLD, Essentials, Energy, Enterprise Customer, Global Operations, data / customer intelligence, and other capabilities.",
      signal: "This is not a critique of the current model. The current model has strong pieces. The question is how to make the customer experience more connected and repeatable without weakening the engines."
    })}

    <section class="section-block">
      ${sectionHead("Current customer engagement map", "The customer is in the center. The capabilities around it are real; the opportunity is a more connected customer experience.")}
      <div class="card">
        <div class="flow" style="justify-content:center">
          ${prologisStrengths.slice(0, 4).map((item) => `<div class="flow-step">${escapeHtml(item)}</div>`).join("")}
        </div>
        <div class="flow" style="justify-content:center;margin-top:12px">
          <div class="flow-step featured" style="flex:0 1 220px">Customer</div>
        </div>
        <div class="flow" style="justify-content:center;margin-top:12px">
          ${prologisStrengths.slice(4).map((item) => `<div class="flow-step">${escapeHtml(item)}</div>`).join("")}
        </div>
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Evidence pattern", "Recent wins show the same pattern: connected strengths can create more value than any individual business line alone.")}
      <div class="card-grid two">
        <article class="card">
          <span class="mini-label">Pattern</span>
          <p>Recent wins across Leasing, CLD, Essentials, CLS, Energy, and other teams show an emerging pattern: when multiple Prologis strengths connect around a customer need, Prologis can create more value than any one business line alone.</p>
          <p><strong>The pattern is coordinated customer motion. It is not tied to one business line, and it should not become an Essentials-only story.</strong></p>
        </article>
        <article class="card soft">
          <span class="mini-label">Sean Mueller process view</span>
          <p>A process flow shared by Sean Mueller helps name the pattern: customer need turns into value when Prologis can discover the problem, diagnose the opportunity, design the solution, orchestrate the right strengths, deliver, and expand the relationship.</p>
        </article>
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Customer value chain", "Coordinated customer motion across Prologis strengths, not an Essentials-only process.")}
      <div class="flow">${valueChain.map((item, index) => `<div class="flow-step ${index >= 6 ? "featured" : ""}">${escapeHtml(item)}</div>`).join("")}</div>
    </section>
  `;
}

function renderDesignQuestion() {
  return `
    ${hero({
      eyebrow: "Core design question",
      title: "How does Prologis connect around the customer in a way that scales?",
      message: "The gap is not capability existence. The gap is repeatable connection around the customer.",
      signal: "This page does not answer the future model. It frames the design requirements leadership needs to resolve before deciding how Prologis should organize against customer needs."
    })}

    <section class="section-block">
      ${sectionHead("The gap", "Customers need integrated help solving logistics, operations, energy, facility, and growth problems. Prologis often engages today through multiple valuable strengths and separate motions.")}
      <div class="comparison">
        <article class="card"><span class="mini-label">What customers need</span><h3>Integrated help solving logistics, operations, energy, facility, and growth problems.</h3></article>
        <div class="arrow-node">→</div>
        <article class="card"><span class="mini-label">How Prologis often engages today</span><h3>Multiple valuable strengths through separate motions.</h3></article>
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Design terrain leadership needs to resolve", "Each area below is a leadership discussion. The status and notes are shared state.")}
      <div class="card-grid two">
        ${designTerrain.map((item) => renderDecisionCard(item)).join("")}
      </div>
    </section>
  `;
}

function renderAccountMotion() {
  return `
    ${hero({
      eyebrow: "Account motion",
      title: "Frame the customer motion before deciding the operating model.",
      message: "The future discussion frame is not a final organization answer. It clarifies the customer motion leadership needs to design.",
      signal: "Leadership must define target accounts, accountability, delivery, and expansion. The account motion should pull the right Prologis strengths together without weakening engine expertise."
    })}

    <section class="section-block">
      ${sectionHead("Current pattern", "A customer need can branch separately to multiple Prologis strengths.")}
      <div class="flow">${accountMotionCurrent.map((item, index) => `<div class="flow-step ${index === 0 ? "featured" : ""}">${escapeHtml(item)}</div>`).join("")}</div>
    </section>

    <section class="section-block">
      ${sectionHead("Future discussion frame", "Customer Need → Integrated Account Motion → Right Prologis Strengths → Customer Value → Expansion.")}
      <div class="flow">${accountMotionFuture.map((item, index) => `<div class="flow-step ${index === 1 || index >= 3 ? "featured" : ""}">${escapeHtml(item)}</div>`).join("")}</div>
      ${sourceDetails("Operating implication", [
        "The core design question is not 'what is the org chart?' It is 'what customer motion must the organization support, and what accountability model makes it real?'",
        "The future model should be tested against whether it can support customer understanding, account ownership, solution discovery, solution design, engine orchestration, and delivery / expansion."
      ])}
    </section>

    <section class="section-block">
      ${sectionHead("Account motion questions", "These questions should be resolved before selected accounts enter the One Prologis motion.")}
      <div class="card-grid three">
        ${[
          ["Who owns the integrated customer relationship?", "Clarify ownership when the opportunity crosses business lines."],
          ["Who can convene the engines?", "Clarify the right to pull Leasing, CLD, CLS, Essentials, Energy, Enterprise Customer, Global Operations, data, and other capabilities into the conversation."],
          ["Who owns delivery and realization?", "Coordinated selling without coordinated delivery creates customer friction."],
          ["How are tradeoffs escalated?", "Clarify how priority, economics, timing, and customer experience tradeoffs get resolved."],
          ["What is the expansion handoff?", "Delivery and expansion should be part of the same customer motion, not separate aftermath."],
          ["What proof will we review?", "Define the small set of evidence that tells leadership whether to adjust, stop, or scale."]
        ].map(([title, copy]) => `<article class="card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(copy)}</p></article>`).join("")}
      </div>
    </section>
  `;
}

function renderCapabilities() {
  return `
    ${hero({
      eyebrow: "Capabilities",
      title: "Start with the customer capabilities One Prologis must support.",
      message: "The question is not how to organize these capabilities yet. The question is whether the future model can consistently support them.",
      signal: "The future model discussion should start with the customer capabilities One Prologis must support, not with boxes on an org chart."
    })}

    <section class="section-block">
      ${sectionHead("Capability house", "Customer value sits at the top; enablement foundations support the customer-facing motion.")}
      <div class="card">
        <div class="flow" style="justify-content:center"><div class="flow-step featured" style="flex:0 1 400px">Customer Value</div></div>
        <div class="flow" style="margin-top:14px">${capabilities.map((item) => `<div class="flow-step">${escapeHtml(item.title)}</div>`).join("")}</div>
        <div class="flow" style="margin-top:14px"><div class="flow-step featured" style="flex-basis:100%">Enablement Foundation</div></div>
        <div class="flow" style="margin-top:14px">${enablementAreas.map((item) => `<div class="flow-step">${escapeHtml(item.title)}</div>`).join("")}</div>
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Capability definitions and readiness", "These definitions frame leadership discussion. They do not prescribe how the capabilities should be organized.")}
      <div class="card-grid two">
        ${capabilities.map((item) => renderCapabilityCard(item)).join("")}
      </div>
    </section>
  `;
}

function renderEnablement() {
  return `
    ${hero({
      eyebrow: "Enablement foundations",
      title: "One Prologis will not scale through relationships alone.",
      message: "It needs an operating backbone that makes the customer motion repeatable across business lines, geographies, and target accounts.",
      signal: "Enablement is not a side issue. It is what makes the customer motion repeatable."
    })}

    <section class="section-block">
      ${sectionHead("Operating backbone", "Shared data, cadence, tools, roles, narrative, finance view, and delivery governance support the value chain.")}
      <div class="flow">${["Need", "Discovery", "Design", "Orchestrate", "Deliver", "Expand"].map((item, index) => `<div class="flow-step ${index >= 4 ? "featured" : ""}">${escapeHtml(item)}</div>`).join("")}</div>
      <div class="flow" style="margin-top:18px">${enablementAreas.map((item) => `<div class="flow-step">${escapeHtml(item.title)}</div>`).join("")}</div>
    </section>

    <section class="section-block">
      ${sectionHead("Enablement areas", "Each area is presented by what it must clarify for the leadership discussion, not as a pre-decided structure.")}
      <div class="card-grid two">
        ${enablementAreas.map((item) => renderEnablementCard(item)).join("")}
      </div>
    </section>
  `;
}

function renderDecisionFramework() {
  return `
    ${hero({
      eyebrow: "Leadership decision framework",
      title: "Decide the framework for segmentation, accountability, timing, and proof.",
      message: "The output should be practical and role-based: which customers and opportunities are in scope, which roles are accountable for each part of the motion, what must be delivered by when, and which KPIs prove the model is working.",
      signal: "Pilots may be useful, but they should not become the objective. A pilot should be an evidence-generating deployment wave inside a broader action agenda designed to drive decisions and results."
    })}

    <section class="section-block">
      ${sectionHead("Leadership questions to answer", "This is the meeting guide, not a recommendation slate.")}
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Leadership question</th><th>Why it matters</th></tr></thead>
          <tbody>${leadershipQuestions.map(([question, why]) => `<tr><td><strong>${escapeHtml(question)}</strong></td><td>${escapeHtml(why)}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Action agenda framework", "Intentionally role-based rather than name-based. Leadership uses this to decide accountability, timing, and KPIs after alignment on the customer motion.")}
      ${renderWorkstreamTable()}
    </section>
  `;
}

function renderProofDashboard() {
  return `
    ${hero({
      eyebrow: "Proof dashboard",
      title: "Choose proof metrics that show whether One Prologis is operationally real.",
      message: "The KPI discussion should avoid vanity metrics. Leadership should select a small set of measures that show customer value, commercial traction, and operating repeatability.",
      signal: "The decision is not whether One Prologis is attractive. It is what evidence proves who it is for, who owns what, what happens by when, and whether the model works."
    })}

    <section class="section-block">
      ${sectionHead("Primary proof buckets", "These are the three headline buckets. Supporting categories help test delivery and the operating backbone.")}
      <div class="kpi-grid">
        ${proofCategories.filter((category) => category.primary).map((category) => renderKpiCategory(category)).join("")}
      </div>
    </section>

    <section class="section-block">
      ${sectionHead("Supporting proof categories", "These metrics prevent the team from measuring only revenue while ignoring whether the motion can scale.")}
      <div class="card-grid two">
        ${proofCategories.filter((category) => !category.primary).map((category) => renderKpiCategory(category)).join("")}
      </div>
    </section>
  `;
}

function renderPresentationMode() {
  const selectedMetrics = Object.entries(workspace.proofMetrics || {}).filter(([, value]) => value.selected);
  return `
    <div class="presentation-bar"><strong>Presentation mode</strong><span>Broader-share view. Internal scratch notes are deemphasized.</span></div>
    ${hero({
      eyebrow: "One Prologis Operating System",
      title: "A leadership framework for turning customer value ambition into operating choices.",
      message: "One Prologis is a customer value initiative. This operating system frames the decisions leadership must work through: segmentation, role-based accountability, timing, and proof.",
      signal: "It does not recommend a final organizational structure. It frames what must be true for One Prologis to work."
    })}
    <section class="section-block">
      ${sectionHead("Decision agenda", "The broader audience should understand the agenda without seeing every scratch note.")}
      <div class="card-grid four">
        ${["Segmentation", "Accountability", "Timing", "KPIs / proof"].map((title) => `<article class="card"><span class="mini-label">Decision lane</span><h3>${title}</h3><p>${presentationCopy(title)}</p></article>`).join("")}
      </div>
    </section>
    <section class="section-block">
      ${sectionHead("Design terrain status", "Status is visible; detailed internal notes are not shown in this mode.")}
      <div class="card-grid two">${designTerrain.map((item) => {
        const state = workspace.decisions[item.id] || {};
        return `<article class="card"><div style="display:flex;justify-content:space-between;gap:12px;align-items:start"><h3>${escapeHtml(item.area)}</h3>${statusPill(state.status)}</div><p>${escapeHtml(item.question)}</p>${state.decision ? `<p><strong>Current decision:</strong> ${escapeHtml(state.decision)}</p>` : ""}</article>`;
      }).join("")}</div>
    </section>
    <section class="section-block">
      ${sectionHead("Selected proof metrics", "The selected metrics should show customer value, commercial traction, and operating repeatability.")}
      ${selectedMetrics.length ? `<div class="card-grid three">${selectedMetrics.map(([id, value]) => `<article class="card"><span class="mini-label">Selected metric</span><h3>${escapeHtml(metricTitle(id))}</h3><p>${value.threshold ? `Threshold: ${escapeHtml(value.threshold)}` : "Threshold not yet defined."}</p></article>`).join("")}</div>` : `<div class="empty-state">No proof metrics selected yet.</div>`}
    </section>
  `;
}

function presentationCopy(title) {
  const map = {
    "Segmentation": "Which customers and opportunities warrant standard, coordinated, or integrated motion?",
    "Accountability": "Which roles own customer relationship, engine participation, delivery, escalation, and proof?",
    "Timing": "Which generic phases move the work from alignment to definition, activation, operation, and review?",
    "KPIs / proof": "Which measures prove customer value, commercial traction, and operating repeatability?"
  };
  return map[title] || "";
}

function renderDecisionCard(item) {
  const state = workspace.decisions[item.id] || { status: "Unresolved", decision: "", notes: "" };
  const disabled = attrDisabled(canEditDecisions());
  return `
    <article class="card decision-card">
      <div style="display:flex;align-items:start;justify-content:space-between;gap:12px">
        <div><span class="mini-label">${escapeHtml(item.area)}</span><h3>${escapeHtml(item.question)}</h3></div>
        ${statusPill(state.status)}
      </div>
      <label class="form-field"><span>Status</span><select class="select" data-update="decision" data-id="${item.id}" data-field="status" ${disabled}>${selectOptions(statuses, state.status)}</select></label>
      <label class="form-field"><span>Current decision / direction</span><textarea class="textarea" data-update="decision" data-id="${item.id}" data-field="decision" ${disabled} placeholder="Capture the decision or current direction...">${escapeHtml(state.decision)}</textarea></label>
      <label class="form-field"><span>Notes</span><textarea class="textarea" data-update="decision" data-id="${item.id}" data-field="notes" ${attrDisabled(canAddNotes())} placeholder="Capture unresolved issues, tradeoffs, or next questions...">${escapeHtml(state.notes)}</textarea></label>
    </article>
  `;
}

function renderCapabilityCard(item) {
  const state = workspace.capabilityReadiness[item.id] || { status: "Unresolved", notes: "" };
  return `
    <article class="card">
      <div style="display:flex;align-items:start;justify-content:space-between;gap:12px">
        <div><span class="mini-label">Capability</span><h3>${escapeHtml(item.title)}</h3></div>${statusPill(state.status)}
      </div>
      <p><strong>What it means:</strong> ${escapeHtml(item.means)}</p>
      <p><strong>Leadership discussion:</strong> ${escapeHtml(item.question)}</p>
      <label class="form-field"><span>Readiness</span><select class="select" data-update="capability" data-id="${item.id}" data-field="status" ${attrDisabled(canEditDecisions())}>${selectOptions(statuses, state.status)}</select></label>
      <label class="form-field"><span>Notes</span><textarea class="textarea" data-update="capability" data-id="${item.id}" data-field="notes" ${attrDisabled(canAddNotes())} placeholder="What needs to be clarified?">${escapeHtml(state.notes)}</textarea></label>
    </article>
  `;
}

function renderEnablementCard(item) {
  const state = workspace.enablementReadiness[item.id] || { status: "Unresolved", notes: "" };
  return `
    <article class="card">
      <div style="display:flex;align-items:start;justify-content:space-between;gap:12px">
        <div><span class="mini-label">Enablement</span><h3>${escapeHtml(item.title)}</h3></div>${statusPill(state.status)}
      </div>
      <p><strong>Why it matters:</strong> ${escapeHtml(item.matters)}</p>
      <p><strong>Discussion:</strong> ${escapeHtml(item.question)}</p>
      <label class="form-field"><span>Readiness</span><select class="select" data-update="enablement" data-id="${item.id}" data-field="status" ${attrDisabled(canEditDecisions())}>${selectOptions(statuses, state.status)}</select></label>
      <label class="form-field"><span>Notes</span><textarea class="textarea" data-update="enablement" data-id="${item.id}" data-field="notes" ${attrDisabled(canAddNotes())} placeholder="Business requirements, dependencies, or leadership issues...">${escapeHtml(state.notes)}</textarea></label>
    </article>
  `;
}

function renderWorkstreamCards(compact = false) {
  return `<div class="card-grid three">${workstreamDefinitions.map((item) => {
    const state = workspace.workstreams[item.id] || {};
    return `
      <article class="card">
        <div style="display:flex;justify-content:space-between;gap:12px;align-items:start"><h3>${escapeHtml(item.title)}</h3>${statusPill(state.status)}</div>
        <p>${escapeHtml(item.deliverable)}</p>
        ${compact ? `<p><strong>Accountability:</strong> ${escapeHtml(state.accountableRole || "Not assigned")}</p><p><strong>Phase:</strong> ${escapeHtml(state.phase || "Not selected")}</p>` : ""}
      </article>
    `;
  }).join("")}</div>`;
}

function renderWorkstreamTable() {
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Workstream</th><th>Deliverable to define</th><th>Accountability decision</th><th>Timing decision</th><th>KPI / proof decision</th><th>Shared state</th></tr></thead>
        <tbody>
          ${workstreamDefinitions.map((item) => {
            const state = workspace.workstreams[item.id] || {};
            return `
              <tr>
                <td><strong>${escapeHtml(item.title)}</strong></td>
                <td>${escapeHtml(item.deliverable)}</td>
                <td>${escapeHtml(item.accountability)}</td>
                <td>${escapeHtml(item.timing)}</td>
                <td>${escapeHtml(item.proof)}</td>
                <td style="min-width:260px">
                  <label class="form-field"><span>Status</span><select class="select" data-update="workstream" data-id="${item.id}" data-field="status" ${attrDisabled(canEditDecisions())}>${selectOptions(statuses, state.status)}</select></label>
                  <label class="form-field"><span>Accountable role</span><input class="input" value="${escapeHtml(state.accountableRole)}" data-update="workstream" data-id="${item.id}" data-field="accountableRole" ${attrDisabled(canEditDecisions())} placeholder="Role, not name" /></label>
                  <label class="form-field"><span>Phase</span><select class="select" data-update="workstream" data-id="${item.id}" data-field="phase" ${attrDisabled(canEditDecisions())}>${selectOptions(phases, state.phase)}</select></label>
                  <label class="form-field"><span>KPI / proof decision</span><textarea class="textarea" data-update="workstream" data-id="${item.id}" data-field="kpiDecision" ${attrDisabled(canEditDecisions())} placeholder="What evidence will prove this workstream is working?">${escapeHtml(state.kpiDecision)}</textarea></label>
                  <label class="form-field"><span>Notes</span><textarea class="textarea" data-update="workstream" data-id="${item.id}" data-field="notes" ${attrDisabled(canAddNotes())} placeholder="Discussion notes...">${escapeHtml(state.notes)}</textarea></label>
                </td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderKpiCategory(category) {
  return `
    <article class="kpi-card">
      <div class="kpi-card-head">
        <span class="mini-label">${category.primary ? "Primary bucket" : "Supporting bucket"}</span>
        <h3>${escapeHtml(category.title)}</h3>
        <p>${escapeHtml(category.description)}</p>
      </div>
      ${category.metrics.map(([id, title, hint]) => {
        const state = workspace.proofMetrics[id] || { selected: false, threshold: "", ownerRole: "", notes: "" };
        return `
          <div class="metric-row">
            <input class="checkbox" type="checkbox" data-action="toggle-metric" data-id="${id}" ${state.selected ? "checked" : ""} ${attrDisabled(canEditDecisions())} />
            <div>
              <strong>${escapeHtml(title)}</strong>
              <small>${escapeHtml(hint)}</small>
              ${state.selected ? `
                <div style="display:grid;gap:8px;margin-top:10px">
                  <input class="input" value="${escapeHtml(state.threshold)}" data-update="metric" data-id="${id}" data-field="threshold" ${attrDisabled(canEditDecisions())} placeholder="Threshold or test" />
                  <input class="input" value="${escapeHtml(state.ownerRole)}" data-update="metric" data-id="${id}" data-field="ownerRole" ${attrDisabled(canEditDecisions())} placeholder="Owner role" />
                  <textarea class="textarea" data-update="metric" data-id="${id}" data-field="notes" ${attrDisabled(canAddNotes())} placeholder="Notes...">${escapeHtml(state.notes)}</textarea>
                </div>` : ""}
            </div>
          </div>
        `;
      }).join("")}
    </article>
  `;
}

function renderAccountCandidateForm() {
  if (!canEditDecisions()) {
    return `<div class="empty-state">Only Admin / Discussion Lead or Leadership Reviewer can add candidate accounts or opportunity waves.</div>`;
  }
  return `
    <div class="card" style="margin-bottom:14px">
      <div class="form-row">
        <label class="form-field"><span>Customer / account</span><input class="input" id="candidate-account" placeholder="Account or segment" /></label>
        <label class="form-field"><span>Opportunity</span><input class="input" id="candidate-opportunity" placeholder="Need, site, wave, or opportunity" /></label>
        <label class="form-field"><span>Recommended motion</span><select class="select" id="candidate-motion">${motions.map((item) => `<option value="${item.id}">${escapeHtml(item.title)}</option>`).join("")}</select></label>
        <label class="form-field"><span>Notes</span><input class="input" id="candidate-notes" placeholder="Why this belongs here" /></label>
        <button class="primary-button" data-action="add-candidate">Add</button>
      </div>
    </div>
  `;
}

function renderAccountCandidates() {
  if (!workspace.accountCandidates.length) {
    return `<div class="empty-state">No candidate accounts or opportunities added yet. Use this area to create a shared list for leadership discussion.</div>`;
  }
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Customer / account</th><th>Opportunity</th><th>Motion</th><th>Notes</th><th>Status</th><th></th></tr></thead>
        <tbody>${workspace.accountCandidates.map((item) => `
          <tr>
            <td><strong>${escapeHtml(item.account)}</strong></td>
            <td>${escapeHtml(item.opportunity)}</td>
            <td>${escapeHtml(motions.find((motion) => motion.id === item.motion)?.title || item.motion)}</td>
            <td>${escapeHtml(item.notes || "")}</td>
            <td>${statusPill(item.status || "Unresolved")}</td>
            <td>${canEditDecisions() ? `<button class="toolbar-button" data-action="delete-candidate" data-id="${item.id}">Delete</button>` : ""}</td>
          </tr>`).join("")}</tbody>
      </table>
    </div>
  `;
}

function renderQuestionComposer(pageId) {
  if (!canAddNotes()) return `<div class="empty-state">Viewer mode is read-only. Switch to Contributor or Leadership Reviewer to add a question.</div>`;
  return `
    <div class="card" style="margin-bottom:14px">
      <label class="form-field"><span>Add question / discussion note</span><textarea class="textarea" id="question-body" placeholder="Write a focused question, decision issue, or follow-up..."></textarea></label>
      <div class="toolbar" style="justify-content:flex-start;margin-top:10px">
        <select class="select" id="question-visibility" style="max-width:180px"><option>Public</option><option>Leadership only</option><option>Scratch</option></select>
        <button class="primary-button" data-action="add-question" data-page="${pageId}">Add question</button>
      </div>
    </div>
  `;
}

function renderQuestions(pageId) {
  const questions = (workspace.questions || []).filter((item) => item.page === pageId || pageId === "all");
  if (!questions.length) return `<div class="empty-state">No questions captured for this page yet.</div>`;
  return `<div class="card-grid two">${questions.map((item) => `
    <article class="question-card">
      <div class="question-meta"><span>${escapeHtml(item.author || "Unknown")} · ${escapeHtml(item.role || "")}</span>${statusPill(item.status || "Open")}</div>
      <p>${escapeHtml(item.body)}</p>
      <div class="question-meta"><span>${escapeHtml(item.visibility || "Public")} · ${escapeHtml(item.createdAt ? new Date(item.createdAt).toLocaleString() : "")}</span>${canEditDecisions() ? `<button class="toolbar-button" data-action="resolve-question" data-id="${item.id}">Resolve</button>` : ""}</div>
    </article>
  `).join("")}</div>`;
}

function metricTitle(id) {
  for (const category of proofCategories) {
    const found = category.metrics.find((metric) => metric[0] === id);
    if (found) return found[1];
  }
  return id;
}

function renderPageContent() {
  if (!workspace) return "";
  const map = {
    "command-center": renderCommandCenter,
    "north-star": renderNorthStar,
    "customer-opportunity": renderCustomerOpportunity,
    "segmentation": renderSegmentation,
    "commercial-logic": renderCommercialLogic,
    "current-state": renderCurrentState,
    "design-question": renderDesignQuestion,
    "account-motion": renderAccountMotion,
    "capabilities": renderCapabilities,
    "enablement": renderEnablement,
    "decision-framework": renderDecisionFramework,
    "proof-dashboard": renderProofDashboard,
    "presentation": renderPresentationMode
  };
  return (map[activePage] || renderCommandCenter)();
}

function render() {
  app.innerHTML = `
    <div class="layout">
      ${renderSidebar()}
      <main class="main">
        ${renderTopbar()}
        <div class="page">${renderPageContent()}</div>
      </main>
    </div>
  `;
}

async function loadWorkspace() {
  saveState = "Loading";
  try {
    const response = await fetch("/api/workspace", { cache: "no-store" });
    const payload = await response.json();
    if (!response.ok || !payload.workspace) throw new Error(payload.error || "Workspace unavailable");
    workspace = payload.workspace;
    saveState = "Loaded";
    render();
  } catch (error) {
    app.innerHTML = `<div class="boot-screen"><div class="boot-card"><div class="brand-orb"></div><p class="eyebrow">Load failed</p><h1>Could not load workspace</h1><p>${escapeHtml(error.message)}</p></div></div>`;
  }
}

async function saveWorkspace(nextWorkspace, message = "Saved") {
  workspace = nextWorkspace;
  saveState = "Saving...";
  render();
  try {
    const response = await fetch("/api/workspace", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ workspace: nextWorkspace, viewer: { name: identity, email: "", role }, event: message })
    });
    const payload = await response.json();
    if (!response.ok || !payload.workspace) throw new Error(payload.error || "Save failed");
    workspace = payload.workspace;
    saveState = message;
    render();
  } catch (error) {
    saveState = "Save failed";
    console.error(error);
    render();
  }
}

function updateNested(scope, id, field, value) {
  const next = clone(workspace);
  const maps = {
    decision: "decisions",
    capability: "capabilityReadiness",
    enablement: "enablementReadiness",
    workstream: "workstreams",
    metric: "proofMetrics"
  };
  const key = maps[scope];
  if (!key) return;
  next[key][id] = { ...(next[key][id] || {}), [field]: value };
  saveWorkspace(next);
}

function handleFieldUpdate(target) {
  const scope = target.dataset.update;
  if (!scope) return;
  updateNested(scope, target.dataset.id, target.dataset.field, target.value);
}

function addCandidate() {
  const account = document.getElementById("candidate-account")?.value.trim();
  const opportunity = document.getElementById("candidate-opportunity")?.value.trim();
  const motion = document.getElementById("candidate-motion")?.value;
  const notes = document.getElementById("candidate-notes")?.value.trim();
  if (!account && !opportunity) return;
  const next = clone(workspace);
  next.accountCandidates.push({
    id: crypto.randomUUID(),
    account: account || "Unnamed account",
    opportunity: opportunity || "Opportunity to define",
    motion: motion || "standard",
    notes: notes || "",
    status: "Unresolved",
    createdAt: new Date().toISOString(),
    createdBy: identity
  });
  saveWorkspace(next, "Candidate added");
}

function deleteCandidate(id) {
  const next = clone(workspace);
  next.accountCandidates = next.accountCandidates.filter((item) => item.id !== id);
  saveWorkspace(next, "Candidate deleted");
}

function toggleMetric(id, selected) {
  const next = clone(workspace);
  next.proofMetrics[id] = { ...(next.proofMetrics[id] || {}), selected };
  saveWorkspace(next, selected ? "Metric selected" : "Metric removed");
}

function addQuestion(page) {
  const body = document.getElementById("question-body")?.value.trim();
  const visibility = document.getElementById("question-visibility")?.value || "Public";
  if (!body) return;
  const next = clone(workspace);
  next.questions.push({
    id: crypto.randomUUID(),
    page,
    body,
    visibility,
    status: "Open",
    author: identity,
    role,
    createdAt: new Date().toISOString()
  });
  saveWorkspace(next, "Question added");
}

function resolveQuestion(id) {
  const next = clone(workspace);
  next.questions = next.questions.map((item) => item.id === id ? { ...item, status: "Resolved", resolvedAt: new Date().toISOString(), resolvedBy: identity } : item);
  saveWorkspace(next, "Question resolved");
}

async function resetWorkspace() {
  if (!canReset()) return;
  const confirmed = window.confirm("Reset the shared workspace state? This keeps the app framework but clears saved decisions, candidates, notes, and selected metrics.");
  if (!confirmed) return;
  saveState = "Resetting...";
  render();
  const response = await fetch("/api/reset", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ viewer: { name: identity, email: "", role } }) });
  const payload = await response.json();
  workspace = payload.workspace;
  saveState = "Reset";
  render();
}

function exportJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    exportedBy: identity,
    title: "One Prologis Operating System",
    workspace
  };
  downloadFile("one-prologis-operating-system-export.json", JSON.stringify(payload, null, 2), "application/json");
}

function exportMarkdown() {
  const selectedMetrics = Object.entries(workspace.proofMetrics || {}).filter(([, value]) => value.selected);
  const lines = [];
  lines.push("# One Prologis Operating System Export");
  lines.push("");
  lines.push(`Exported: ${new Date().toISOString()}`);
  lines.push(`Exported by: ${identity}`);
  lines.push("");
  lines.push("## Design Terrain Decisions");
  designTerrain.forEach((item) => {
    const state = workspace.decisions[item.id] || {};
    lines.push(`### ${item.area}`);
    lines.push(`Status: ${state.status || "Unresolved"}`);
    lines.push(`Question: ${item.question}`);
    if (state.decision) lines.push(`Decision / direction: ${state.decision}`);
    if (state.notes) lines.push(`Notes: ${state.notes}`);
    lines.push("");
  });
  lines.push("## Workstreams");
  workstreamDefinitions.forEach((item) => {
    const state = workspace.workstreams[item.id] || {};
    lines.push(`### ${item.title}`);
    lines.push(`Deliverable: ${item.deliverable}`);
    lines.push(`Status: ${state.status || "Unresolved"}`);
    lines.push(`Accountable role: ${state.accountableRole || "Not decided"}`);
    lines.push(`Phase: ${state.phase || "Not decided"}`);
    if (state.kpiDecision) lines.push(`KPI / proof decision: ${state.kpiDecision}`);
    if (state.notes) lines.push(`Notes: ${state.notes}`);
    lines.push("");
  });
  lines.push("## Selected Proof Metrics");
  if (!selectedMetrics.length) {
    lines.push("No metrics selected yet.");
  } else {
    selectedMetrics.forEach(([id, state]) => {
      lines.push(`- ${metricTitle(id)}${state.threshold ? ` — ${state.threshold}` : ""}${state.ownerRole ? ` (owner role: ${state.ownerRole})` : ""}`);
    });
  }
  lines.push("");
  lines.push("## Candidate Accounts / Opportunities");
  if (!workspace.accountCandidates.length) lines.push("No candidates entered yet.");
  workspace.accountCandidates.forEach((item) => {
    lines.push(`- ${item.account}: ${item.opportunity} — ${motions.find((motion) => motion.id === item.motion)?.title || item.motion}${item.notes ? ` — ${item.notes}` : ""}`);
  });
  downloadFile("one-prologis-operating-system-export.md", lines.join("\n"), "text/markdown");
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function handleAction(action, target) {
  if (action === "set-role") {
    role = target.value;
    render();
    return;
  }
  if (action === "set-identity") {
    identity = target.value.trim() || "Unknown";
    return;
  }
  if (action === "toggle-mobile-nav") {
    mobileNavOpen = !mobileNavOpen;
    render();
    return;
  }
  if (action === "add-candidate") addCandidate();
  if (action === "delete-candidate") deleteCandidate(target.dataset.id);
  if (action === "toggle-metric") toggleMetric(target.dataset.id, target.checked);
  if (action === "add-question") addQuestion(target.dataset.page);
  if (action === "resolve-question") resolveQuestion(target.dataset.id);
  if (action === "reset-workspace") resetWorkspace();
  if (action === "export-json") exportJson();
  if (action === "export-markdown") exportMarkdown();
}

app.addEventListener("click", (event) => {
  const routeTarget = event.target.closest("[data-route]");
  if (routeTarget) {
    routeTo(routeTarget.dataset.route);
    return;
  }
  const actionTarget = event.target.closest("[data-action]");
  if (actionTarget && actionTarget.tagName !== "SELECT" && actionTarget.tagName !== "INPUT") {
    handleAction(actionTarget.dataset.action, actionTarget);
  }
});

app.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.dataset.action) {
    handleAction(target.dataset.action, target);
    return;
  }
  if (target.dataset.update && target.tagName !== "TEXTAREA") {
    handleFieldUpdate(target);
  }
});

app.addEventListener("blur", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.dataset.action === "set-identity") {
    identity = target.value.trim() || "Unknown";
    render();
    return;
  }
  if (target.dataset.update) {
    handleFieldUpdate(target);
  }
}, true);

loadWorkspace();
