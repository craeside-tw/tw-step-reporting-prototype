/* =====================================================================
   Post-creation step-reporting concept prototype
   Vanilla JS. No build step, no dependencies — drop on any static host.
   ===================================================================== */

/* ---------- Inline icons (self-contained, Carbon-style outlines) ---------- */
const P = (d, extra = "") =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;

const ICONS = {
  dashboard: P(`<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>`),
  document: P(`<path d="M6 2.5h7.5L18 7v14.5H6z"/><path d="M13 2.5V7h5"/><path d="M9 12.5h6M9 16h6"/>`),
  meter: P(`<path d="M4 18a8 8 0 0 1 16 0"/><path d="M12 18l4.5-4.5"/><circle cx="12" cy="18" r="1" fill="currentColor" stroke="none"/>`),
  dollar: P(`<circle cx="12" cy="12" r="9"/><path d="M12 6.5v11M14.7 9c-.6-.9-1.7-1.3-2.9-1.3-1.6 0-2.9.8-2.9 2.1 0 1.4 1.3 1.9 2.9 2.2 1.7.3 3 .8 3 2.2 0 1.3-1.4 2.1-3 2.1-1.2 0-2.3-.4-2.9-1.3"/>`),
  users: P(`<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.1 2.7-5.2 6-5.2s6 2.1 6 5.2"/><path d="M16 5.4a3 3 0 0 1 0 5.2M21 20c0-2.6-1.6-4.4-4-4.9"/>`),
  upload: P(`<path d="M12 15.5V4M7.5 8.5 12 4l4.5 4.5"/><path d="M4.5 20h15"/>`),
  help: P(`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3a2.5 2.5 0 0 1 4.9.7c0 1.7-2.1 2-2.1 3.6"/><circle cx="12.2" cy="17.2" r=".8" fill="currentColor" stroke="none"/>`),
  chevronRight: P(`<path d="M9 5l7 7-7 7"/>`),
  chevronDown: P(`<path d="M5 9l7 7 7-7"/>`),
  back: P(`<path d="M19 12H5M11 6l-6 6 6 6"/>`),
  arrowRight: P(`<path d="M4 12h15M13 6l6 6-6 6"/>`),
  check: P(`<path d="M5 12l5 5L19 7"/>`),
  close: P(`<path d="M6 6l12 12M18 6 6 18"/>`),
  sparkle: P(`<path d="M12 3.5l1.9 5.4 5.4 1.9-5.4 1.9L12 18l-1.9-5.3L4.7 10.8l5.4-1.9z"/>`),
  home: P(`<path d="M4 11l8-6.5 8 6.5"/><path d="M6 10.2V20h12v-9.8"/>`),
  car: P(`<path d="M4 13l1.8-5h12.4L20 13"/><path d="M4 13h16v5H4z"/><circle cx="7.5" cy="18" r="1.4"/><circle cx="16.5" cy="18" r="1.4"/>`),
  finance: P(`<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>`),
  umbrella: P(`<path d="M12 3.2v1.8M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v6a2.4 2.4 0 0 0 4.8 0"/>`),
  building: P(`<path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M15 9h2a2 2 0 0 1 2 2v10"/><path d="M8 7h4M8 11h4M8 15h4"/>`),
  parcel: P(`<path d="M3.5 7.3 12 3.5l8.5 3.8v9.4L12 20.5 3.5 16.7z"/><path d="M3.5 7.3 12 11l8.5-3.7M12 11v9.5"/>`),
  menu: P(`<path d="M4 7h16M4 12h16M4 17h16"/>`),
  id: P(`<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M14 10h4M14 13.5h4M5.2 16c.6-1.5 2-2.2 3.3-2.2S11.2 14.5 11.8 16"/>`),
  stamp: P(`<circle cx="12" cy="9" r="4.5"/><path d="M8 20h8M9.2 14l-.4 6M14.8 14l.4 6"/>`),
  kebab: P(`<circle cx="12" cy="5" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.5" fill="currentColor" stroke="none"/>`),
};
function icon(name) { return ICONS[name] || ""; }

/* ---------- Real library assets (IBM Carbon icons + T&W logo) ----------
   Exported from the Figma file (file KOXQsPXaDlLphiCyTj5fEI) into assets/.
   Fixed-color brand/semantic icons render as <img>; the T&W logo renders as
   <img>; sidebar nav icons use a CSS mask so they still recolor via
   currentColor for the active/hover states. */
const IMG = (file, cls = "") => `<img class="ico${cls ? " " + cls : ""}" src="assets/icons/${file}" alt="" />`;
const BRAND = (file, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="assets/brands/${file}" alt="Trust & Will" />`;
function maskIcon(file, cls = "") {
  const u = `url(assets/icons/${file})`;
  return `<span class="mask-icon${cls ? " " + cls : ""}" style="-webkit-mask-image:${u};mask-image:${u}"></span>`;
}

/* Dual-tone spinner (track + arc), eased rotation set in CSS */
const SPINNER = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8.5" opacity="0.3"/><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5"/></svg>`;

/* ---------- Flow / state ---------- */
const SCREENS = ["dashboard", "review", "sign", "fund", "done"];
const SCREEN_NAMES = {
  dashboard: "Dashboard",
  review: "Review docs",
  sign: "Sign & notarize",
  fund: "Fund trust",
  done: "Complete",
};
const CONCEPTS = {
  floating: "Floating action bar",
  topcard: "Top action card",
  bottom: "Bottom of page",
  footer: "Fixed footer",
};

/* Self-report CTA copy per step (matches the Figma strings) */
const CTA = {
  review: {
    stepLabel: "Step 2 \u00b7 In progress",
    nextUp: "Sign & notarize",
    barPrompt: "Done with review?",
    mark: "Mark as reviewed",
    confirm: "Reviewed",
    topPrompt: "Done reviewing?",
    bottomTitle: "Looking good?",
    bottomSub: "Next, we\u2019ll walk you through signing and notarizing.",
    next: "sign",
    flash: "Marked as reviewed",
  },
  sign: {
    stepLabel: "Step 3 \u00b7 In progress",
    nextUp: "Move assets into trust",
    barPrompt: "Done signing?",
    mark: "Mark as signed",
    confirm: "Signed",
    topPrompt: "Done signing & notarizing?",
    bottomTitle: "All signed and notarized?",
    bottomSub: "Next, you\u2019ll move your assets into the trust.",
    next: "fund",
    flash: "Marked as signed",
  },
  fund: {
    stepLabel: "Step 4 \u00b7 In progress",
    nextUp: "All done!",
    barPrompt: "Done funding?",
    mark: "Mark as complete",
    confirm: "Completed",
    topPrompt: "Finished funding your trust?",
    bottomTitle: "All set?",
    bottomSub: "This is the last step in setting up your plan.",
    next: "done",
    flash: "Plan complete",
  },
};

/* version: "v1" = the original four concepts; "v2" = the next batch built on v1.
   Only the floating concept has a v2 design so far; other concepts fall back to v1. */
const state = {
  concept: "floating", view: "desktop", screen: "dashboard", version: "v3",
  done: { review: false, sign: false, fund: false }, /* per-step completion (checkbox) */
  completedAt: {}, /* completion dates, M/D/YY */
  fundCategory: null, /* when set on the fund step, show that asset's detail page */
  /* v3 — numbered collapsible sections. open overrides default (default open = step not confirmed);
     acts tracks the action-section micro-states that turn a section green on their own. */
  v3: { open: {}, signDownloaded: false, signShipped: false, guideDownloaded: false },
};

/* ---------- v2 floating card (Figma node 38544:40353) ----------
   Copy pulled from the real spec. The card sits on each step page; the flow is
   dashboard -> step -> back to dashboard, not step -> step. */
const V2_ORDER = ["review", "sign", "fund"];
const V2_CTA = {
  review: { label: "Step 2 \u2013 Review documents", prompt: "All set? Mark as reviewed",
            doneLabel: "Step 2", doneText: "Documents reviewed" },
  sign:   { label: "Step 3 \u2013 Sign & notarize", prompt: "Made it official? Mark as done",
            doneLabel: "Sign & notarize", doneText: "Completed" },
  fund:   { label: "Step 4 \u2013 Trust funding", prompt: "Everything settled? Mark as done",
            doneLabel: "Trust funding", doneText: "Completed" },
};
const V2_HERO = {
  review: { title: "Review your documents",
            body: "Carefully check your choices, appointments, and distribution rules before making them legally binding." },
  sign:   { title: "Sign & notarize",
            body: "We\u2019ll walk you through signing and notarizing the documents that need it." },
  fund:   { title: "Transfer assets into your trust",
            body: "Move each asset under your trust\u2019s distribution rules so it\u2019s governed the way you planned." },
};

/* Concepts that have a v2 design; others fall back to v1 even in v2. */
const V2_CONCEPTS = ["floating", "bottom", "footer"];
/* Concepts not yet available in v2 — hidden from the controls */
const V2_HIDDEN_CONCEPTS = ["topcard"];
function isV2() { return state.version === "v2" && V2_CONCEPTS.includes(state.concept); }
function isV3() { return state.version === "v3"; }
/* v2 and v3 share the step chrome: badge header, hidden left nav, dashboard hero/milestone. */
function stepChrome() { return isV2() || isV3(); }
function isV2Floating() { return isV2() && state.concept === "floating"; }
function isV2Bottom() { return isV2() && state.concept === "bottom"; }
function isV2Footer() { return isV2() && state.concept === "footer"; }
function nextV2Step() { return V2_ORDER.find((s) => !state.done[s]) || null; }
function fmtDate(d = new Date()) {
  return `${d.getMonth() + 1}/${d.getDate()}/${String(d.getFullYear()).slice(-2)}`;
}

/* ---------- Shell ---------- */
const NAV = [
  ["nav-dashboard.svg", "Dashboard", true],
  ["nav-documents.svg", "Documents", false],
  ["nav-plan-strength.svg", "Plan strength", false],
  ["nav-estate-inventory.svg", "Estate inventory", false],
  ["nav-people.svg", "People", false],
  ["nav-digital-safe.svg", "Digital safe", false],
  ["nav-support.svg", "Support", false],
];

function sidebar() {
  return `
  <aside class="sidebar">
    ${BRAND("logo-light.svg", "brand-logo")}
    <div>
      <div class="nav-head">Your estate plan</div>
      <nav class="nav" style="margin-top:12px">
        ${NAV.map(([file, label, active]) => `
          <button class="nav-item ${active ? "is-active" : ""}">${maskIcon(file, "nav-icon")}<span>${label}</span></button>`).join("")}
      </nav>
    </div>
    <div class="nav-spacer"></div>
    <div class="user-row">
      <div class="avatar">A</div>
      <div style="flex:1">
        <div class="name">Allie McKinley</div>
        <div class="plan">Trust plan</div>
      </div>
      <button class="nav-item" style="width:auto;padding:6px">${icon("chevronDown")}</button>
    </div>
  </aside>`;
}

function topbar() {
  return `
  <header class="topbar">
    ${BRAND("logo-dark.svg", "brand-logo")}
    <div class="right">
      <div class="avatar">A</div>
      <button class="menu-btn">${icon("menu")}</button>
    </div>
  </header>`;
}

/* ---------- Page header (step pages) ---------- */
function stepHeader(stepKey, title, subtitle) {
  if (isV3()) {
    /* v3 header: title + eggplant status badge + subtitle; review adds the attorney link.
       Navigation lives in the fixed footer, so there is no top back-link row. (Figma 38624:58514) */
    const complete = state.done[stepKey];
    const badge = `<span class="status-badge ${complete ? "is-complete" : "is-eggplant"}">${complete ? "Completed" : "In progress"}</span>`;
    const sub = subtitle ? `<p class="page-subtitle body-md">${subtitle}</p>` : "";
    const attorney = stepKey === "review"
      ? `<button class="attorney-link" type="button">Want to review with a licensed attorney?</button>`
      : "";
    return `
    <div class="v3-topchrome">
      <div class="search-pill">${icon("sparkle")}<span>How can I help today?</span></div>
      <button class="v3-saveexit" type="button" data-go="dashboard"><span>Save &amp; exit</span>${icon("close")}</button>
    </div>
    <div class="page-title-row">
      <div class="grow">
        <h1 class="t-title-pg">${title}${badge}</h1>
        ${sub}
        ${attorney}
      </div>
    </div>`;
  }
  if (isV2()) {
    const complete = state.done[stepKey];
    const badge = `<span class="status-badge${complete ? " is-complete" : ""}">${complete ? "Completed" : "In progress"}</span>`;
    const sub = subtitle ? `<p class="page-subtitle body-md">${subtitle}</p>` : "";
    /* Review swaps the v1 attorney banner for a simple underlined link (Figma 38544:44948) */
    const attorney = stepKey === "review"
      ? `<button class="attorney-link" type="button">Do you want to review your documents with a licensed attorney?</button>`
      : "";
    return `
    <div class="step-top">
      <button class="back-link" data-go="dashboard">${icon("back")}<span>Save & exit</span></button>
      <div class="search-pill">${icon("sparkle")}<span>How can I help today?</span></div>
    </div>
    <div class="page-title-row">
      <div class="grow">
        <h1 class="t-title-pg">${title}${badge}</h1>
        ${sub}
        ${attorney}
      </div>
    </div>`;
  }
  const topCard = state.concept === "topcard" ? ctaTopCard(stepKey) : "";
  return `
    <button class="back-link" data-go="dashboard">${icon("back")}<span>Back to dashboard</span></button>
    <div class="page-title-row">
      <div class="grow">
        <h1 class="t-title-pg">${title}</h1>
        <p class="page-subtitle body-md">${subtitle}</p>
      </div>
      ${topCard}
    </div>`;
}

/* ---------- Dashboard ---------- */
function dashboard(done = false) {
  const v2 = stepChrome();
  const next = v2 ? nextV2Step() : null;
  if (v2) done = next === null;

  const completeHero = `<div class="hero">
         <span class="pill-tag">All set</span>
         <h1 class="t-display">Your plan is complete</h1>
         <p class="body-lg">You\u2019ve reviewed, signed, and funded your trust. We\u2019ll keep everything safe and remind you when anything needs another look.</p>
         <button class="btn btn-primary" data-reset>Back to start</button>
       </div>`;

  let hero;
  if (done) {
    hero = completeHero;
  } else if (v2) {
    const h = V2_HERO[next];
    hero = `<div class="hero">
         <span class="pill-tag">Next step</span>
         <h1 class="t-display">${h.title}</h1>
         <p class="body-lg">${h.body}</p>
         <button class="btn btn-primary" data-go="${next}">Start</button>
       </div>`;
  } else {
    hero = `<div class="hero">
         <span class="pill-tag">Next step</span>
         <h1 class="t-display">Review your documents</h1>
         <p class="body-lg">Carefully check your choices, appointments, and distribution rules before making them legally binding.</p>
         <button class="btn btn-primary" data-go="review">Start</button>
       </div>`;
  }

  return `
  <div class="main-inner">
    <div class="breadcrumb">California-based Revocable Living Trust</div>
    <div class="page-title-row">
      <div class="grow"><h1 class="t-title-lg">The Chliyeh-McKinley Trust</h1></div>
      <div class="search-pill">${icon("sparkle")}<span>How can I help today?</span></div>
    </div>

    <div class="section">
      <div class="dash-grid">
        ${hero}
        ${v2 ? milestoneCardV2(next) : milestoneCard(done)}
      </div>
    </div>

    <div class="section">
      <div class="section-head"><h2 class="t-title-sm">Reports</h2><h2 class="t-title-sm" style="margin-left:auto">Assets</h2></div>
      <div class="reports-grid">
        <div class="report-rows">
          ${reportRow("Estate tax report", "Tax liability & exemptions")}
          <div class="divider"></div>
          ${reportRow("Distribution flow report", "Beneficiaries & asset allocation")}
          <div class="divider"></div>
          ${reportRow("Estate plan report", "Full plan summary")}
        </div>
        <div class="assets-card">
          <div class="assets-art"></div>
          <div style="flex:1">
            <a href="#">Total assets listed</a>
            <div class="big-num">$2,763,866</div>
            <a href="#" class="view">View</a>
          </div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-head"><h2 class="t-title-sm">Resources</h2></div>
      <div class="resources-grid">
        <div class="res-card">
          <div>
            <h3 class="t-title-md">Ask the Estate Assistant</h3>
            <p class="body-sm" style="color:var(--gray-40);margin-top:2px">Quick answers about your plan.</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start">
            <span class="suggest">What counts as an asset?</span>
            <span class="suggest">Can I change my trustees later?</span>
            <span class="suggest">What\u2019s \u201cfunding\u201d a trust?</span>
          </div>
          <button class="btn btn-outline">Ask your own question</button>
        </div>
        <div class="res-card">
          <h3 class="t-title-md">Articles & guides</h3>
          <div class="res-list">
            <div class="row"><span>What is a last will?</span>${icon("chevronRight")}</div>
            <div class="row"><span>Will preparation checklist</span>${icon("chevronRight")}</div>
            <div class="row"><span>How to choose a guardian</span>${icon("chevronRight")}</div>
          </div>
          <button class="btn btn-outline">View all articles</button>
        </div>
        <div class="res-card center">
          <div class="attorney-art"></div>
          <h3 class="t-title-md">Talk to an estate attorney</h3>
          <p class="body-sm" style="color:var(--gray-40)">Get personalized answers about your life, assets, and your state\u2019s laws.</p>
          <button class="btn btn-outline">Learn more</button>
          <p class="fineprint">$299 for unlimited 30-minute calls for a year</p>
        </div>
      </div>
    </div>
  </div>`;
}

function reportRow(title, sub) {
  return `<div class="report-row"><div class="grow"><div class="title">${title}</div><div class="sub">${sub}</div></div>${icon("chevronRight")}</div>`;
}

function milestoneCard(done) {
  if (done) {
    return `
    <div class="card milestone-card">
      <div class="ms-header"><div class="name" style="font-family:var(--font-title);font-size:20px">The plan is completed</div></div>
      ${msDone("Create your plan")}
      ${msDone("Review documents")}
      ${msDone("Sign & notarize")}
      ${msDone("Move assets into trust")}
    </div>`;
  }
  return `
  <div class="card milestone-card">
    <div class="ms-header"><div class="step">Step 2</div><div class="name">Review documents</div></div>
    <div class="ms-tasks">
      <button class="ms-task current" data-go="review" style="border:0;background:transparent;text-align:left;width:100%">
        <span class="marker"><span class="dot-current"></span></span>
        <span style="flex:1">Confirm your review</span><span class="next">Next</span>
      </button>
    </div>
    <div class="ms-header upcoming"><div class="step">Step 3</div><div class="name">Sign & notarize</div></div>
    <div class="ms-tasks"><div class="ms-task upcoming"><span class="marker"><span class="ring-upcoming"></span></span><span>Confirm you\u2019ve signed</span></div></div>
    <div class="ms-header upcoming"><div class="step">Step 4</div><div class="name">Move assets into trust</div></div>
    <div class="ms-tasks"><div class="ms-task upcoming"><span class="marker"><span class="ring-upcoming"></span></span><span>Confirm you\u2019ve moved assets</span></div></div>
  </div>`;
}

function msDone(label) {
  return `<div class="ms-header"><span class="done-pill">Done</span><div class="name">${label}</div>
    <div class="ms-tasks" style="padding:8px 0 4px"><div class="ms-task"><span class="marker"><span class="check-done">${icon("check")}</span></span><span>${label}</span></div></div></div>`;
}

/* v2 milestone: reflects which steps are done and routes to the next one. */
function milestoneCardV2(next) {
  const NAME = { create: "Create your plan", review: "Review documents", sign: "Sign & notarize", fund: "Move assets into trust" };
  const TASK = { review: "Confirm your review", sign: "Confirm you\u2019ve signed", fund: "Confirm you\u2019ve moved assets" };
  const STEPNO = { review: "Step 2", sign: "Step 3", fund: "Step 4" };

  if (next === null) {
    return `
    <div class="card milestone-card">
      <div class="ms-header"><div class="name" style="font-family:var(--font-title);font-size:20px">The plan is completed</div></div>
      ${msDone(NAME.create)}${msDone(NAME.review)}${msDone(NAME.sign)}${msDone(NAME.fund)}
    </div>`;
  }

  let rows = msDone(NAME.create);
  for (const key of V2_ORDER) {
    if (state.done[key]) { rows += msDone(NAME[key]); continue; }
    if (key === next) {
      rows += `
      <div class="ms-header"><div class="step">${STEPNO[key]}</div><div class="name">${NAME[key]}</div></div>
      <div class="ms-tasks">
        <button class="ms-task current" data-go="${key}" style="border:0;background:transparent;text-align:left;width:100%">
          <span class="marker"><span class="dot-current"></span></span>
          <span style="flex:1">${TASK[key]}</span><span class="next">Next</span>
        </button>
      </div>`;
    } else {
      rows += `
      <div class="ms-header upcoming"><div class="step">${STEPNO[key]}</div><div class="name">${NAME[key]}</div></div>
      <div class="ms-tasks"><div class="ms-task upcoming"><span class="marker"><span class="ring-upcoming"></span></span><span>${TASK[key]}</span></div></div>`;
    }
  }
  return `<div class="card milestone-card">${rows}</div>`;
}

/* ---------- Review page ---------- */
const DOCS = [
  ["Revocable Living Trust", "Central hub for management, control, and distribution of assets during life and after death."],
  ["Schedule of Assets", "List of assets intended for the trust, funded or not; some (e.g. retirement) may pass outside the trust."],
  ["Certification of Trust", "For third parties: summary of key trust terms without full trust details."],
  ["Pour Over Will", "Your final wishes for your possessions and dependents."],
  ["HIPAA Authorization", "Authorizes trusted individuals to receive your protected health information for specified purposes."],
  ["Power of attorney", "Authorize someone to act on your behalf in legal and financial matters."],
  ["Advance Health Care Directive", "Specify your preferences for health care and medical treatment if you are ever unable to decide."],
];

function reviewPage() {
  return `
  <div class="main-inner">
    ${stepHeader("review", "Review your documents", "Take a few minutes to confirm your documents list the right people in the right roles, and represent your wishes as you described them.")}

    ${isV2() ? "" : `<div class="section card promo-banner" style="background:var(--sand-99)">
      <div class="grow">
        <p class="body-md semibold" style="color:var(--near-black)">Talk to an estate planning attorney</p>
        <p class="body-sm" style="color:var(--near-black)">Review your documents one-on-one with a licensed attorney who can answer questions about your plan.</p>
      </div>
      <button class="btn btn-tonal">Get attorney support ($299)</button>
      <button class="close">${icon("close")}</button>
    </div>`}

    <div class="section">
      <div class="section-head"><h2 class="t-title-sm" style="color:var(--gray-10)">Your documents</h2><button class="btn-flat" style="margin-left:auto">Back to edit</button></div>
      <div class="doc-table">
        ${DOCS.map(([t, s]) => `<div class="doc-row"><div class="grow"><div class="title">${t}</div><div class="sub">${s}</div></div>${icon("chevronRight")}</div>`).join("")}
      </div>
    </div>
    ${state.concept === "bottom" ? ctaBottom("review") : ""}
  </div>`;
}

/* ---------- Sign page ---------- */
/* The two shared sign step-blocks (used by v1 and v2 bottom). */
function signSteps() {
  return `
      <div class="step-block">
        <div class="step-main">
          <div class="step-head"><div class="step-marker">1</div><h3 class="t-title-md">Get your documents</h3></div>
          <div class="step-body">
            <p class="lead body-md">You have two options for obtaining a physical copy of your documents \u2014 we can ship them to you, or you can download and print them yourself.</p>
            <div class="btn-row">
              <button class="btn btn-tonal">${icon("parcel")}Ship my docs to me</button>
              <button class="btn btn-outline">Download all</button>
            </div>
          </div>
        </div>
        <div class="step-art"></div>
      </div>

      <div class="step-block">
        <div class="step-main">
          <div class="step-head"><div class="step-marker">2</div><h3 class="t-title-md">Sign & notarize</h3></div>
          <div class="step-body">
            <p class="lead body-md">Once you have a physical copy of your documents, you\u2019ll need to sign and notarize according to the instructions included in each document.</p>
            <div class="btn-row">
              <span class="chip">${icon("stamp")}Why do I need a notary?</span>
              <span class="chip">${icon("id")}What identification do I need to get my documents notarized?</span>
            </div>
            <div class="notary-grid">
              <div class="notary-card">
                <div style="display:flex;align-items:center;gap:8px"><h4 style="flex:1">Mobile notary</h4><span class="body-sm" style="color:var(--gray-50)">provided by Trust & Will</span></div>
                <p class="body-md">Schedule a notary & two witnesses to come to you.</p>
                <div>
                  <div class="feature">${icon("check")}<span>Notary and witnesses provided \u2014 they come to you</span></div>
                  <div class="feature">${icon("check")}<span>Schedule a time that works for you</span></div>
                </div>
                <p class="body-sm semibold">* Covers all documents.</p>
                <button class="btn btn-tonal" style="align-self:flex-start">Schedule notary (+$200)</button>
              </div>
              <div class="notary-card alt">
                <h4>Prefer to find your own notary?</h4>
                <p class="body-md">Notarize your documents with a local notary. Costs vary depending on state. <span class="learn-more">Learn more</span></p>
                <p class="body-sm muted">Many banks and credit unions offer notary services, but some won\u2019t notarize estate planning documents, so call ahead before you go.</p>
                <div class="btn-row" style="justify-content:flex-end">
                  <button class="btn btn-outline">Find a UPS store</button>
                  <button class="btn btn-outline">Google search</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`;
}

function signPage() {
  return `
  <div class="main-inner">
    ${stepHeader("sign", "Sign & notarize", "We\u2019ll walk you through each step to sign and notarize the documents that need it.")}
    <div class="section stepper">${signSteps()}</div>
    ${state.concept === "bottom" ? ctaBottom("sign") : ""}
  </div>`;
}

/* ---------- Fund page ---------- */
/* Per-category option guidance, ported from the reference-hub prototype
   (version A). Content aligned to funding-guidance-by-asset-type. */
const REAL_ESTATE_OPTIONS = [
  { icon: "option-retitle.svg", title: "Record deed into trust", desc: "Your new trust will be on the deed to your home, avoiding probate.",
    bullets: ["Recorded deed puts the home in the trust so transfer can skip probate and follow the plan.",
      "Revocable trust: you usually stay trustee and keep living in, selling, or refinancing the home."] },
  { icon: "option-individual.svg", title: "Leave as-is", desc: "Ownership on the deed stays as you entered it for this property.",
    bullets: ["If the deed includes right of survivorship, a surviving co-owner may take full title at the first death without probate on that step.",
      "No trust control in incapacity; when the last owner dies, the home may still go through probate and plan terms may not apply."] },
];
const BANK_BROKERAGE_OPTIONS = [
  { icon: "option-trust.svg", title: "Trust as beneficiary", desc: "The account stays in your name; at death it pays to the trust.",
    bullets: ["You keep full use of the account while you are alive\u2014only the death beneficiary changes.",
      "The balance can enter the trust so payouts follow your plan\u2019s backups, conditions, and coordination with other assets."] },
  { icon: "option-retitle.svg", title: "Retitle to trust", desc: "The account is owned in the trustees\u2019 names, not only paid to the trust at death.",
    bullets: ["A successor trustee can work with the bank or brokerage during incapacity, not only after death.",
      "Who gets the money, and on what schedule, is driven by the trust rather than a name on a bank form."] },
  { icon: "option-individual.svg", title: "Individual beneficiary", desc: "At death the account goes to a person, not the trust.",
    bullets: ["That person receives the account directly, often without tying it to the rest of your estate plan.",
      "The institution\u2019s designation controls this account even if your trust names someone else."] },
];
const RETIREMENT_OPTIONS = [
  { icon: "option-trust.svg", title: "Spouse primary, trust contingent", desc: "Spouse is first beneficiary; the trust inherits only if the spouse cannot.",
    bullets: ["A surviving spouse may have rollover options that often do not apply when the trust inherits first.",
      "The trust is backup so your longer-term plan can still run."] },
  { icon: "option-retitle.svg", title: "Trust primary", desc: "The trust is the first beneficiary on the plan forms.",
    bullets: ["Update beneficiaries only; do not put the plan itself in the trust\u2019s name without professional advice.",
      "Proceeds can follow trust payout rules instead of a default lump sum to an heir."] },
  { icon: "option-individual.svg", title: "Individual beneficiaries", desc: "Plan forms name people\u2014not the trust\u2014as primary or contingent payees.",
    bullets: ["This includes leaving spouse, children, or other individuals on file, including designations from when you added the plan.",
      "Proceeds follow the plan\u2019s beneficiary rules and may not match trust backup or payout terms."] },
];
const LIFE_INSURANCE_OPTIONS = [
  { icon: "option-trust.svg", title: "Spouse primary, trust contingent", desc: "Spouse receives the death benefit first; the trust is backup.",
    bullets: ["Proceeds can reach your spouse quickly without probate on the policy.",
      "If your spouse cannot inherit, the trust receives the benefit under your plan\u2019s rules."] },
  { icon: "option-retitle.svg", title: "Trust primary", desc: "The trust is the first payee when you die.",
    bullets: ["Most members change beneficiaries only; ownership transfer is usually unnecessary.",
      "Useful when beneficiaries are minors or you want controlled payouts from the trust."] },
  { icon: "option-individual.svg", title: "Individual beneficiaries", desc: "The policy pays one or more people\u2014not the trust.",
    bullets: ["This includes spouse or other individuals left on the policy, including who was named when you added this asset.",
      "Death benefits may not be coordinated with trust payout or backup rules."] },
];
const BUSINESS_OPTIONS = [
  { icon: "option-retitle.svg", title: "Assign interest to trust", desc: "Your ownership interest is transferred to the trustees on company records.",
    bullets: ["The interest can pass under trust terms instead of default agreement or probate paths.",
      "Partner consent, stock or membership ledgers, or state notices may be required."] },
  { icon: "option-individual.svg", title: "Leave ownership as-is", desc: "Your interest stays in your name on the company books; it has not been assigned to the trust.",
    bullets: ["The trust does not hold this interest on company records, so it is not part of your funded plan today.",
      "At death, the interest may pass under the operating agreement, default company rules, or probate\u2014not the succession terms in your trust."] },
];
const VEHICLE_OPTIONS = [
  { icon: "option-retitle.svg", title: "Retitle to trust", desc: "State title lists your trustees as owner.",
    bullets: ["The trust holds the vehicle on record; confirm your auto insurer allows trust ownership."] },
  { icon: "option-trust.svg", title: "Transfer-on-death (TOD) registration", desc: "Where the state allows, a beneficiary on the registration takes title at death.",
    bullets: ["You keep title in your name today; forms and who may be named vary by state."] },
  { icon: "option-individual.svg", title: "Leave title as-is", desc: "You have not retitled or filed TOD with the DMV; state title is unchanged.",
    bullets: ["The trust does not own the vehicle on record, so a successor trustee cannot use DMV records alone to manage this asset.",
      "Many members use this for daily drivers (pour-over will or state affidavit transfer), but transfer rules and timing vary by state."] },
];
const PERSONAL_PROPERTY_OPTIONS = [
  { icon: "option-retitle.svg", title: "Bill of Transfer", desc: "A signed list puts untitled items under the trust.",
    bullets: ["The bill documents transfer intent where no government title office exists for the item.",
      "Use broad categories unless your trust lists specific gifts."] },
  { icon: "option-individual.svg", title: "No Bill of Transfer yet", desc: "You have not signed a bill listing this item as trust property.",
    bullets: ["Without a bill, this item is not clearly tied to the trust in writing, even if your plan mentions personal property generally.",
      "Heirs may need extra steps to show the item was meant to pass under the trust instead of as part of the unfunded estate."] },
];

const FUND_CATEGORIES = [
  { slug: "real-estate", icon: "icon-building.svg", title: "Real estate",
    blurb: "Homes, land, and other titled property where county records show who owns the asset. Funding usually means recording a new deed so your trustees hold title.",
    intro: "Homes, land, and other titled property where county records show who owns the asset. Funding usually means recording a new deed so your trustees hold title\u2014not changing who lives there day to day under a revocable trust.",
    options: REAL_ESTATE_OPTIONS, bundle: true },
  { slug: "vehicles", icon: "icon-car.svg", title: "Vehicles",
    blurb: "Cars, trucks, boats, RVs, and other DMV-titled assets. Funding goes through the state motor vehicle agency, not the county recorder.",
    intro: "Cars, trucks, boats, RVs, and other DMV-titled assets\u2014not Bill of Transfer personal property. Funding goes through the state motor vehicle agency (title state), not the county recorder.",
    options: VEHICLE_OPTIONS, bundle: false },
  { slug: "bank-accounts", icon: "icon-finance.svg", title: "Bank accounts",
    blurb: "Checking, savings, and taxable investment accounts that are not retirement plans. Fund with beneficiary forms and/or changing who owns the account.",
    intro: "Checking, savings, and taxable investment accounts that are not retirement plans. These institutions let you fund a trust with beneficiary forms and/or changing who owns the account.",
    options: BANK_BROKERAGE_OPTIONS, bundle: false },
  { slug: "retirement", icon: "icon-finance.svg", title: "Retirement & tax-advantaged accounts",
    blurb: "401(k), IRA, 403(b), HSA, 529, and similar plans. Fund with beneficiary designations on the plan\u2019s forms \u2014 not by retitling into the trust.",
    intro: "401(k), IRA, 403(b), HSA, 529, and similar tax-advantaged plans. Fund with beneficiary designations on the plan\u2019s forms\u2014not by retitling the plan into the trust\u2019s name (often discouraged for tax reasons).",
    options: RETIREMENT_OPTIONS, bundle: false },
  { slug: "life-insurance", icon: "icon-diamond.svg", title: "Life insurance",
    blurb: "Term and permanent policies where death benefit proceeds matter for your plan. Usually funded by beneficiary designation.",
    intro: "Term and permanent policies where death benefit proceeds matter for your plan. Usually funded by beneficiary designation, not transferring policy ownership to the trust.",
    options: LIFE_INSURANCE_OPTIONS, bundle: false },
  { slug: "business-interests", icon: "icon-building.svg", title: "Business interests",
    blurb: "Ownership in an LLC, partnership, or corporation \u2014 membership shares, stock, or similar interests on the company\u2019s books.",
    intro: "Ownership in an LLC, partnership, or corporation\u2014membership shares, stock, or similar interests on the company\u2019s books. Sole proprietorships have no entity share to assign; fund business equipment and assets via personal property (Bill of Transfer).",
    options: BUSINESS_OPTIONS, bundle: false },
  { slug: "personal-property", icon: "icon-diamond.svg", title: "Personal property",
    blurb: "Furniture, jewelry, collectibles, and other items without deeds or titles. Funding is documenting intent that they are trust property.",
    intro: "Furniture, jewelry, collectibles, household goods, and other items without deeds or titles. Funding is documenting intent that they are trust property, not retitling.",
    options: PERSONAL_PROPERTY_OPTIONS, bundle: false },
];

/* Clickable asset rows -> per-category detail page */
function assetRows() {
  return FUND_CATEGORIES.map((c) =>
    `<button class="asset-row" type="button" data-fundcat="${c.slug}">
      <div class="asset-icon">${IMG(c.icon)}</div>
      <div class="grow"><div class="title">${c.title}</div><div class="sub">${c.blurb}</div></div>
      ${icon("chevronRight")}
    </button>`).join("");
}

function fundPage() {
  return `
  <div class="main-inner">
    ${stepHeader("fund", "Transfer assets into your trust", isV2() ? "" : "The Chliyeh-McKinley Trust \u00b7 Fund your trust")}
    <div class="section fund-lead">
      <div class="grow">
        <h3 class="t-title-sm" style="color:var(--gray-10);margin:0 0 8px">What \u201cfunding\u201d means for your trust</h3>
        <p class="body-md" style="color:var(--gray-40)">Funding aligns each asset with your trust\u2019s distribution rules, including backups your bank cannot set alone. Until you transfer or update beneficiaries, that asset is not governed by the trust.</p>
      </div>
      <div class="guide-card">
        <div style="flex:1">
          <p class="body-sm" style="color:var(--near-black);margin-bottom:12px">Download the trust funding guide for easy offline access.</p>
          <button class="btn btn-tonal" style="background:var(--blue-95);color:var(--midnight-30)">${icon("upload")}Download</button>
        </div>
        <div class="guide-art"></div>
      </div>
    </div>
    <div class="section asset-rows">
      ${assetRows()}
    </div>
    ${state.concept === "bottom" ? ctaBottom("fund") : ""}
  </div>`;
}

/* ---------- Fund category detail page (ported reference-hub guidance) ---------- */
function fundOptions(options) {
  return options.map((opt, i) => {
    const last = i === options.length - 1 ? " option--last" : "";
    const bullets = opt.bullets.map((b) => `<li>${b}</li>`).join("");
    return `<div class="option${last}">
      <div class="option__left">
        <span class="option__icon">${IMG(opt.icon)}</span>
        <div class="option__copy">
          <div class="option__title">${opt.title}</div>
          <div class="option__desc">${opt.desc}</div>
        </div>
      </div>
      <ul class="option__bullets">${bullets}</ul>
    </div>`;
  }).join("");
}

function fundBundleUpsell() {
  return `<div class="bundle-upsell">
    <div class="bundle-upsell__text">
      <p class="bundle-upsell__headline">Deed transfer with ${BRAND("brand-bundle.png", "bundle-upsell__brand")}</p>
      <p>Make the process easier with a hands-off experience.</p>
    </div>
    <button class="btn-learn" type="button">Learn more</button>
  </div>`;
}

function fundDetailPage(slug) {
  const cat = FUND_CATEGORIES.find((c) => c.slug === slug) || FUND_CATEGORIES[0];
  const header = stepChrome()
    ? `<div class="step-top">
        <button class="back-link" data-fundback>${icon("back")}<span>Back to trust funding</span></button>
        ${isV2() ? `<div class="search-pill">${icon("sparkle")}<span>How can I help today?</span></div>` : ""}
      </div>`
    : `<button class="back-link" data-fundback>${icon("back")}<span>Back to trust funding</span></button>`;
  return `
  <div class="main-inner">
    ${header}
    <div class="page-title-row">
      <div class="grow">
        <h1 class="t-title-pg">${cat.title}</h1>
        <p class="page-subtitle body-md">${cat.intro}</p>
      </div>
    </div>
    <div class="section">
      <div class="guidance-card">
        <h2 class="guidance-card__title t-title-sm">What are my options?</h2>
        <div class="guidance-card__options">${fundOptions(cat.options)}</div>
        ${cat.bundle ? fundBundleUpsell() : ""}
      </div>
    </div>
  </div>`;
}

/* =====================================================================
   v2 "bottom of page" concept — every step is numbered sections, and the
   final numbered section is the CTA ("Mark as ...") with floating-bar
   interactivity: loads, then becomes "Back to dashboard" + an undo overflow.
   ===================================================================== */
const V2B_CTA = {
  review: { title: "All done reviewing?", desc: "Once you\u2019re happy with your documents, mark them as reviewed to move on to the next step.", mark: "Mark as reviewed" },
  sign:   { title: "Are your documents signed & notarized?", desc: "Next up, we\u2019ll take a closer look at your assets and what needs to be moved into your trust", mark: "Mark as signed" },
  fund:   { title: "Done with moving assets into your trust?", desc: "Once you\u2019ve reviewed your options and you\u2019re happy with your designations and asset ownership, your estate plan will be complete.", mark: "Mark as complete" },
};

function chipAI(text) {
  return `<span class="chip">${icon("sparkle")}<span>${text}</span></span>`;
}

function reviewPageV2b() {
  return `
  <div class="main-inner">
    ${stepHeader("review", "Review your documents", "Take a few minutes to confirm your documents list the right people in the right roles, and represent your wishes as you described them.")}
    <div class="section stepper">
      <div class="step-block">
        <div class="step-main">
          <div class="step-head"><div class="step-marker">1</div><h3 class="t-title-md">Check your documents for accuracy</h3></div>
          <div class="step-body">
            <p class="lead body-md">Make sure everyone\u2019s names are spelled correctly, birthdates are accurate, and addresses are all correct. This is a final look before we ship your documents and you get them notarized.</p>
            <div class="btn-row">
              ${chipAI("What does {legal_term} mean?")}
              ${chipAI("What if I need to make a change in a document?")}
            </div>
            <div class="section-head" style="margin-top:8px"><h2 class="t-title-sm" style="color:var(--gray-10)">Your documents</h2><button class="btn-flat" style="margin-left:auto">Back to edit</button></div>
            <div class="doc-table">
              ${DOCS.map(([t, s]) => `<div class="doc-row"><div class="grow"><div class="title">${t}</div><div class="sub">${s}</div></div>${icon("chevronRight")}</div>`).join("")}
            </div>
          </div>
        </div>
      </div>
      ${ctaStepBottom("review", 2)}
    </div>
  </div>`;
}

function signPageV2b() {
  return `
  <div class="main-inner">
    ${stepHeader("sign", "Sign & notarize", "We\u2019ll walk you through each step to sign and notarize the documents that need it.")}
    <div class="section stepper">
      ${signSteps()}
      ${ctaStepBottom("sign", 3)}
    </div>
  </div>`;
}

function fundPageV2b() {
  return `
  <div class="main-inner">
    ${stepHeader("fund", "Transfer assets into your trust", "")}
    <div class="section stepper">
      <div class="step-block">
        <div class="step-main">
          <div class="step-head"><div class="step-marker">1</div><h3 class="t-title-md">Download the trust funding guide</h3></div>
          <div class="step-body">
            <p class="lead body-md">Funding aligns each asset with your trust\u2019s distribution rules, including backups your bank cannot set alone. Until you transfer or update beneficiaries, that asset is not governed by the trust.</p>
          </div>
        </div>
        <div class="guide-card">
          <div style="flex:1">
            <p class="body-sm" style="color:var(--near-black);margin-bottom:12px">Download the trust funding guide for easy offline access.</p>
            <button class="btn btn-tonal" style="background:var(--blue-95);color:var(--midnight-30)">${icon("upload")}Download</button>
          </div>
          <div class="guide-art"></div>
        </div>
      </div>
      <div class="step-block">
        <div class="step-main">
          <div class="step-head"><div class="step-marker">2</div><h3 class="t-title-md">Review the guidance for each of your assets</h3></div>
          <div class="step-body">
            <p class="lead body-md">Once you\u2019ve reviewed your options and you\u2019re happy with your designations and asset ownership, your estate plan will be complete.</p>
            <div class="btn-row">
              ${chipAI("What is Right of Survivorship?")}
              ${chipAI("How do I move my account into my trust?")}
            </div>
            <div class="asset-rows">
              ${assetRows()}
            </div>
          </div>
        </div>
      </div>
      ${ctaStepBottom("fund", 3)}
    </div>
  </div>`;
}

/* The final numbered section: a prompt + state-machine button that, once marked,
   morphs in place into a green "Marked as …" confirmation bar (Return home + undo). */
function ctaStepBottom(stepKey, n) {
  const phase = state.done[stepKey] ? "complete" : "idle";
  const done = phase === "complete";
  return `
      <div class="step-block cta-step${done ? " is-done" : ""}" data-b2card="${stepKey}" data-n="${n}" data-phase="${phase}">${b2Body(stepKey, n, phase)}</div>`;
}

/* Inner contents for a given phase. Idle/loading = numbered prompt + button;
   complete = the green confirmation bar. */
function b2Body(stepKey, n, phase) {
  const c = V2B_CTA[stepKey];
  if (phase === "complete") {
    const date = state.completedAt[stepKey] || fmtDate();
    const label = c.mark.replace(/^Mark as/, "Marked as");
    return `
      <div class="b2-done-main">
        <div class="b2-done-head">
          <div class="step-marker is-success">${icon("check")}</div>
          <h3 class="t-title-md">${label} ${date}</h3>
        </div>
      </div>
      <div class="b2-done-actions">
        <button class="b2-home" type="button" data-b2home="${stepKey}">Return home</button>
        <div class="v2-menu-wrap">
          <button class="v2-kebab" type="button" data-b2kebab aria-label="More options" aria-expanded="false" aria-haspopup="true">${icon("kebab")}</button>
          <div class="v2-menu" role="menu" hidden><button class="v2-menu-item" type="button" role="menuitem" data-b2undo="${stepKey}">Undo</button></div>
        </div>
      </div>`;
  }
  return `
      <div class="step-main">
        <div class="step-head"><div class="step-marker">${n}</div><h3 class="t-title-md">${c.title}</h3></div>
        <div class="step-body"><p class="lead body-md">${c.desc}</p></div>
      </div>
      <div class="cta-step-action">${b2Inner(stepKey, phase)}</div>`;
}

function b2Inner(stepKey, phase) {
  const c = V2B_CTA[stepKey];
  if (phase === "loading") {
    return `<button class="btn btn-primary is-loading" type="button" disabled><span class="fab-txt">${c.mark}</span><span class="fab-spin">${SPINNER}</span></button>`;
  }
  return `<button class="btn btn-primary" type="button" data-b2mark="${stepKey}">${c.mark}${icon("check")}</button>`;
}

/* idle -> loading (spinner on the button) -> complete (green bar) */
function runB2Mark(row) {
  if (row.dataset.phase !== "idle") return;
  const stepKey = row.getAttribute("data-b2card");
  setB2Phase(row, "loading");
  setTimeout(() => {
    state.completedAt[stepKey] = fmtDate();
    state.done[stepKey] = true;
    setB2Phase(row, "complete");
  }, 1150);
}

function setB2Phase(row, phase) {
  const stepKey = row.getAttribute("data-b2card");
  const n = +row.getAttribute("data-n");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const noAnim = reduce || state.view === "mobile";

  /* loading keeps the prompt layout and only crossfades the button -> spinner */
  if (phase === "loading") {
    row.dataset.phase = "loading";
    const action = row.querySelector(".cta-step-action");
    if (!action) { row.innerHTML = b2Body(stepKey, n, "loading"); return; }
    if (noAnim) { action.innerHTML = b2Inner(stepKey, "loading"); return; }
    action.style.opacity = "0";
    setTimeout(() => { action.innerHTML = b2Inner(stepKey, "loading"); action.style.opacity = "1"; }, 140);
    return;
  }

  /* complete / idle swap the whole block, with a height morph + staggered fade */
  updateV2Badge(phase === "complete");
  if (noAnim) {
    row.dataset.phase = phase;
    row.classList.toggle("is-done", phase === "complete");
    row.innerHTML = b2Body(stepKey, n, phase);
    return;
  }

  const prevH = row.getBoundingClientRect().height;
  row.dataset.phase = phase;
  row.classList.toggle("is-done", phase === "complete");
  row.innerHTML = b2Body(stepKey, n, phase);
  const newH = row.getBoundingClientRect().height;

  row.style.overflow = "hidden";
  row.style.height = prevH + "px";
  void row.offsetHeight;
  row.style.transition = "height .46s cubic-bezier(.2,0,0,1), background-color .4s ease, border-color .4s ease";
  row.style.height = newH + "px";

  const kids = [...row.children];
  kids.forEach((k) => { k.style.opacity = "0"; k.style.transform = "translateY(8px)"; });
  requestAnimationFrame(() => {
    kids.forEach((k, i) => {
      const d = 0.08 + i * 0.06;
      k.style.transition = `opacity .34s ease ${d}s, transform .42s cubic-bezier(.2,0,0,1) ${d}s`;
      k.style.opacity = "1";
      k.style.transform = "none";
    });
  });

  /* give the success check a springy pop */
  const marker = row.querySelector(".step-marker.is-success");
  if (marker) {
    marker.style.opacity = "0";
    marker.style.transform = "scale(.3)";
    requestAnimationFrame(() => {
      marker.style.transition = "transform .55s cubic-bezier(.34,1.56,.64,1) .1s, opacity .3s ease .1s";
      marker.style.opacity = "1";
      marker.style.transform = "scale(1)";
    });
  }

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    row.style.height = "";
    row.style.overflow = "";
    row.style.transition = "";
    kids.forEach((k) => { k.style.transition = ""; k.style.transform = ""; k.style.opacity = ""; });
    if (marker) { marker.style.transition = ""; marker.style.transform = ""; marker.style.opacity = ""; }
    row.removeEventListener("transitionend", onEnd);
  };
  const onEnd = (e) => { if (e.target === row && e.propertyName === "height") cleanup(); };
  row.addEventListener("transitionend", onEnd);
  setTimeout(cleanup, 800);
}

/* "Return home" sends the user to the dashboard; undo reverts to in progress */
function returnB2Home(row) {
  state.done[row.getAttribute("data-b2card")] = true;
  go("dashboard");
}
function undoB2(row) {
  const stepKey = row.getAttribute("data-b2card");
  state.done[stepKey] = false;
  delete state.completedAt[stepKey];
  setB2Phase(row, "idle");
}

/* =====================================================================
   v2 "fixed footer" concept — a bar pinned to the bottom of the step page.
   Clicking its CTA opens a confirmation modal with task details; only after
   the user confirms does the footer run its loading -> completed states.
   Completed shows "Return home" + an undo overflow (Figma 38544:40599).
   ===================================================================== */
const FFV2 = {
  review: { step: "Step 2 - Review documents", prompt: "All set? Mark as reviewed",      mark: "Mark as reviewed", modalTitle: "Ready to move on to sign & notarize?" },
  sign:   { step: "Step 3 - Sign & notarize",  prompt: "Made it official? Mark as done",  mark: "Mark as signed",   modalTitle: "Ready to move on to trust funding?" },
  fund:   { step: "Step 4 - Trust funding", stepDone: "Step 4 - Move assets into your trust", prompt: "Everything settled? Mark as complete", mark: "Mark as complete", modalTitle: "Done moving assets into your trust?" },
};

function ctaFooterV2(stepKey) {
  const phase = state.done[stepKey] ? "complete" : "idle";
  return `<div class="cta-ffv2" data-ff="${stepKey}" data-phase="${phase}">${ffInner(stepKey, phase)}</div>`;
}

function ffInner(stepKey, phase) {
  const c = FFV2[stepKey];
  if (phase === "complete") {
    const date = state.completedAt[stepKey] || fmtDate();
    return `<div class="ffv2-inner">
      <div class="ffv2-label"><div class="ffv2-step">${c.stepDone || c.step}</div><div class="ffv2-done">Completed ${date}</div></div>
      <div class="ffv2-actions">
        <button class="ffv2-home" type="button" data-ffhome="${stepKey}">Return home</button>
        <div class="v2-menu-wrap">
          <button class="v2-kebab" type="button" data-ffkebab aria-label="More options" aria-expanded="false" aria-haspopup="true">${icon("kebab")}</button>
          <div class="v2-menu" role="menu" hidden><button class="v2-menu-item" type="button" role="menuitem" data-ffundo="${stepKey}">Undo</button></div>
        </div>
      </div>
    </div>`;
  }
  const btn = phase === "loading"
    ? `<button class="btn btn-primary is-loading" type="button" disabled><span class="fab-txt">${c.mark}</span><span class="fab-spin">${SPINNER}</span></button>`
    : `<button class="btn btn-primary" type="button" data-ffmark="${stepKey}">${c.mark}</button>`;
  return `<div class="ffv2-inner">
    <div class="ffv2-label"><div class="ffv2-step">${c.step}</div><div class="ffv2-prompt">${c.prompt}</div></div>
    <div class="ffv2-actions">${btn}</div>
  </div>`;
}

/* Crossfade the footer contents between phases. */
function setFfPhase(bar, phase) {
  const stepKey = bar.getAttribute("data-ff");
  bar.dataset.phase = phase;
  updateV2Badge(phase === "complete");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { bar.innerHTML = ffInner(stepKey, phase); return; }
  const inner = bar.querySelector(".ffv2-inner");
  if (inner) inner.style.opacity = "0";
  setTimeout(() => {
    bar.innerHTML = ffInner(stepKey, phase);
    const ni = bar.querySelector(".ffv2-inner");
    if (ni) { ni.style.opacity = "0"; requestAnimationFrame(() => { ni.style.opacity = "1"; }); }
  }, 150);
}

/* The footer CTA opens the modal; it does not advance until the user confirms. */
function runFfMark(bar) {
  if (bar.dataset.phase !== "idle") return;
  openFfModal(bar.getAttribute("data-ff"));
}

/* Confirming in the modal closes it, then runs loading -> completed. */
function confirmFf(stepKey) {
  closeFfModal();
  const bar = document.querySelector(`[data-ff="${stepKey}"]`);
  if (!bar) return;
  setFfPhase(bar, "loading");
  setTimeout(() => {
    state.completedAt[stepKey] = fmtDate();
    state.done[stepKey] = true;
    setFfPhase(bar, "complete");
  }, 1150);
}

function returnFfHome(bar) {
  state.done[bar.getAttribute("data-ff")] = true;
  go("dashboard");
}

function undoFf(bar) {
  const stepKey = bar.getAttribute("data-ff");
  state.done[stepKey] = false;
  delete state.completedAt[stepKey];
  setFfPhase(bar, "idle");
}

/* ---------- Fixed footer confirmation modal ---------- */
function ffModalBody(stepKey) {
  const checks = (items) => `<ul class="ffmodal-checks">${items.map((t) => `<li>${icon("check")}<span>${t}</span></li>`).join("")}</ul>`;
  const group = (label, items) => `<div class="ffmodal-group"><p class="ffmodal-caption">${label}</p>${checks(items)}</div>`;
  if (stepKey === "review") {
    return `
      <div class="ffmodal-group">
        <p class="ffmodal-caption">Here\u2019s what you checked for in your documents:</p>
        ${checks(["The right people are in the right roles", "All spelling and birth dates are accurate and correct", "Your wishes are listed as you expect"])}
      </div>
      <p class="ffmodal-note">Note: You can make edits later as your life changes, but some edits require your new documents to be signed and notarized again.</p>`;
  }
  if (stepKey === "sign") {
    return `
      <p class="ffmodal-sub">Let\u2019s check that all of your documents received the proper level of signatures and notarization to make them legally binding.</p>
      ${group("Documents that should be notarized:", ["Revocable Living Trust", "Certification of Trust", "Pour Over Will", "Advance Health Care Directive"])}
      ${group("Documents that just need signatures:", ["HIPAA Authorization", "Power of attorney"])}
      ${group("No signature needed or reference only:", ["Schedule of Assets"])}`;
  }
  return `
    <p class="ffmodal-sub">This is the final step to ensure your wishes are followed. You\u2019ve completed an important step, and you and your family are better off for having completed your estate plan.</p>
    <p class="ffmodal-sub">As your life and assets change and grow, we can still check in from time to time to ensure everything is still exactly where you need it, but for now you are all set.</p>`;
}

function openFfModal(stepKey) {
  const main = document.querySelector(".main");
  if (!main || main.querySelector(".ffmodal-scrim")) return;
  const c = FFV2[stepKey];
  const wrap = document.createElement("div");
  wrap.className = "ffmodal-scrim";
  wrap.setAttribute("data-ffmodal", stepKey);
  wrap.innerHTML = `
    <div class="ffmodal" role="dialog" aria-modal="true" aria-label="${c.modalTitle}">
      <button class="ffmodal-close" type="button" data-ffcancel aria-label="Close">${icon("close")}</button>
      <div class="ffmodal-main">
        <div class="ffmodal-head">
          <p class="ffmodal-eyebrow">${c.mark}</p>
          <h2 class="ffmodal-title">${c.modalTitle}</h2>
        </div>
        ${ffModalBody(stepKey)}
      </div>
      <div class="ffmodal-actions">
        <button class="btn ffmodal-cancel" type="button" data-ffcancel>Cancel</button>
        <button class="btn btn-primary" type="button" data-ffconfirm="${stepKey}">${c.mark}</button>
      </div>
    </div>`;
  main.appendChild(wrap);
  wrap.addEventListener("click", (e) => {
    if (e.target === wrap) return closeFfModal();
    if (e.target.closest("[data-ffcancel]")) return closeFfModal();
    const conf = e.target.closest("[data-ffconfirm]");
    if (conf) return confirmFf(conf.getAttribute("data-ffconfirm"));
  });
  const onKey = (e) => { if (e.key === "Escape") closeFfModal(); };
  wrap._onKey = onKey;
  document.addEventListener("keydown", onKey);
  requestAnimationFrame(() => wrap.classList.add("is-open"));
}

function closeFfModal() {
  const wrap = document.querySelector(".ffmodal-scrim");
  if (!wrap) return;
  if (wrap._onKey) document.removeEventListener("keydown", wrap._onKey);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { wrap.remove(); return; }
  wrap.classList.remove("is-open");
  let done = false;
  const fin = () => { if (done) return; done = true; wrap.remove(); };
  wrap.addEventListener("transitionend", (e) => { if (e.target === wrap && e.propertyName === "opacity") fin(); });
  setTimeout(fin, 340);
}

/* ---------- CTA concept renderers ---------- */
function markBtn(stepKey, label) {
  return `<button class="btn btn-primary" data-advance="${stepKey}">${label}${icon("check")}</button>`;
}

/* When each step's bar fades up and in: review after 2s, sign and fund after 4s */
const FAB_ENTER_DELAY = { review: "2s", sign: "4s", fund: "4s" };

function ctaFloating(stepKey) {
  const delay = FAB_ENTER_DELAY[stepKey] || "2s";
  return `<div class="cta-floating" data-fabbar="${stepKey}" data-phase="idle" style="--fab-delay:${delay}">${fabInner(stepKey, "idle")}</div>`;
}

/* Left label + button for each phase.
   idle/loading show the "Done with X?" prompt; confirm/completed show "Next up / <next>". */
function fabInner(stepKey, phase) {
  const c = CTA[stepKey];
  const left = (phase === "idle" || phase === "loading")
    ? `<div class="fab-left single">${c.barPrompt}</div>`
    : `<div class="fab-left"><div class="label">Next up</div><div class="value">${c.nextUp}</div></div>`;
  const cls = `fab-btn${phase === "loading" ? " is-loading" : ""}${phase === "completed" ? " is-completed" : ""}`;
  return `${left}<button class="${cls}" data-fab="${stepKey}" type="button"><span class="fab-content">${fabBtn(stepKey, phase)}</span></button>`;
}

function fabBtn(stepKey, phase) {
  const c = CTA[stepKey];
  if (phase === "loading") return `<span class="fab-txt">${c.mark}</span><span class="fab-spin">${SPINNER}</span>`;
  if (phase === "confirm") return `<span class="fab-txt">${c.confirm}</span><span class="fab-ico fab-pop">${icon("check")}</span>`;
  if (phase === "completed") {
    const label = stepKey === "fund" ? "Return home" : "Continue";
    return `<span class="fab-txt">${label}</span><span class="fab-ico">${icon("arrowRight")}</span>`;
  }
  return `<span class="fab-txt">${c.mark}</span>`;
}

/* Swap the whole bar between phases.
   The bar and its button resize together (Material 3 emphasized easing) in sync
   with a quick crossfade, so the width change reads as one clean motion. */
function setFabBarPhase(bar, phase) {
  const stepKey = bar.getAttribute("data-fabbar");
  bar.dataset.phase = phase;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* On mobile the bar is full-width, so skip the width animation there. */
  const animate = state.view === "desktop" && !reduce;
  if (!animate) {
    bar.innerHTML = fabInner(stepKey, phase);
    return;
  }

  const oldBtn = bar.querySelector(".fab-btn");
  const startW = bar.offsetWidth;
  const startBtnW = oldBtn ? oldBtn.offsetWidth : 0;

  /* 1) fade the current content out */
  bar.classList.add("is-swapping");

  setTimeout(() => {
    /* 2) swap in the new content while it is still invisible */
    bar.innerHTML = fabInner(stepKey, phase);
    const newBtn = bar.querySelector(".fab-btn");

    /* 3) measure the natural target sizes with transitions suppressed */
    bar.style.transition = "none";
    if (newBtn) newBtn.style.transition = "none";
    bar.style.width = "";
    if (newBtn) newBtn.style.width = "";
    const endW = bar.offsetWidth;
    const endBtnW = newBtn ? newBtn.offsetWidth : 0;

    /* 4) pin back to the start sizes, commit the reflow, then release transitions */
    bar.style.width = startW + "px";
    if (newBtn) newBtn.style.width = startBtnW + "px";
    void bar.offsetWidth;
    bar.style.transition = "";
    if (newBtn) newBtn.style.transition = "";

    /* 5) animate bar + button to their targets and fade the new content in together */
    bar.style.width = endW + "px";
    if (newBtn) newBtn.style.width = endBtnW + "px";
    bar.classList.remove("is-swapping");

    /* 6) hand width back to auto once the resize settles */
    let done = false;
    const clear = () => {
      if (done) return;
      done = true;
      bar.style.width = "";
      if (newBtn) newBtn.style.width = "";
      bar.removeEventListener("transitionend", onEnd);
    };
    const onEnd = (e) => {
      if (e.target === bar && e.propertyName === "width") clear();
    };
    bar.addEventListener("transitionend", onEnd);
    setTimeout(clear, 650);
  }, 110);
}

/* Drive the bar: idle -> loading -> confirm -> completed; completed advances the flow */
function runFab(bar) {
  if (!bar) return;
  const stepKey = bar.getAttribute("data-fabbar");
  const phase = bar.dataset.phase;
  if (phase === "completed") { go(CTA[stepKey].next); return; }
  if (phase !== "idle") return;
  setFabBarPhase(bar, "loading");
  setTimeout(() => {
    setFabBarPhase(bar, "confirm");
    setTimeout(() => setFabBarPhase(bar, "completed"), 1000);
  }, 1150);
}

function ctaFooter(stepKey) {
  const c = CTA[stepKey];
  return `<div class="cta-footer"><div class="inner">
    <div class="cta-nextup"><div class="label">Next up</div><div class="value">${c.nextUp}</div></div>
    ${markBtn(stepKey, c.mark)}
  </div></div>`;
}

function ctaTopCard(stepKey) {
  const c = CTA[stepKey];
  return `<div class="cta-topcard">
    <div class="status">
      <div class="step"><span class="dot"></span>${c.stepLabel}</div>
      <div class="prompt">${c.topPrompt}</div>
    </div>
    <button class="btn-flat" data-advance="${stepKey}">Mark complete</button>
  </div>`;
}

function ctaBottom(stepKey) {
  const c = CTA[stepKey];
  return `<div class="cta-bottom">
    <div class="grow"><div class="title">${c.bottomTitle}</div><div class="sub">${c.bottomSub}</div></div>
    ${markBtn(stepKey, c.mark)}
  </div>`;
}

/* floating + footer are overlays inside .main (absolute); topcard/bottom are inline */
function overlayCta(stepKey) {
  if (isV2Floating()) return ctaFloatingV2(stepKey);
  if (isV2Footer()) return ctaFooterV2(stepKey);
  if (state.concept === "floating") return ctaFloating(stepKey);
  if (state.concept === "footer") return ctaFooter(stepKey);
  return "";
}

/* ---------- v2 floating card ---------- */
/* v2 steps are reached one at a time from the dashboard, so the card fades up
   on a fixed 1600ms delay rather than the staggered v1 timings. */
const V2_ENTER_DELAY = "1600ms";
function ctaFloatingV2(stepKey) {
  const phase = state.done[stepKey] ? "complete" : "idle";
  return `<div class="cta-v2" data-v2card="${stepKey}" data-phase="${phase}" style="--fab-delay:${V2_ENTER_DELAY}">${v2Inner(stepKey, phase)}</div>`;
}

function v2Inner(stepKey, phase) {
  const c = V2_CTA[stepKey];
  if (phase === "complete") {
    const date = state.completedAt[stepKey] || fmtDate();
    return `
      <div class="v2-text">
        <div class="v2-label">${c.doneLabel}</div>
        <div class="v2-title">${c.doneText} ${date}</div>
      </div>
      <div class="v2-actions">
        <button class="v2-home" type="button" data-v2home="${stepKey}">Return home</button>
        <div class="v2-menu-wrap">
          <button class="v2-kebab" type="button" data-v2kebab aria-label="More options" aria-expanded="false" aria-haspopup="true">${icon("kebab")}</button>
          <div class="v2-menu" role="menu" hidden>
            <button class="v2-menu-item" type="button" role="menuitem" data-v2undo="${stepKey}">Undo</button>
          </div>
        </div>
      </div>`;
  }
  const btnInner = phase === "loading"
    ? `<span class="v2-spin">${SPINNER}</span>`
    : `<span class="v2-check">${icon("check")}</span>`;
  return `
    <div class="v2-text">
      <div class="v2-label">${c.label}</div>
      <div class="v2-title">${c.prompt}</div>
    </div>
    <button class="v2-circle${phase === "loading" ? " is-loading" : ""}" type="button" data-v2mark="${stepKey}" aria-label="${c.prompt}">${btnInner}</button>`;
}

/* Crossfade the card contents and animate its width to match the new state
   (same Material 3 emphasized easing used by the v1 bar). */
function swapV2Contents(card, html) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animate = state.view === "desktop" && !reduce;
  if (!animate) { card.innerHTML = html; return; }

  const startW = card.offsetWidth;
  card.classList.add("is-swapping");
  setTimeout(() => {
    card.innerHTML = html;
    card.style.transition = "none";
    card.style.width = "";
    const endW = card.offsetWidth;
    card.style.width = startW + "px";
    void card.offsetWidth;
    card.style.transition = "";
    card.style.width = endW + "px";
    card.classList.remove("is-swapping");

    let done = false;
    const clear = () => { if (done) return; done = true; card.style.width = ""; card.removeEventListener("transitionend", onEnd); };
    const onEnd = (e) => { if (e.target === card && e.propertyName === "width") clear(); };
    card.addEventListener("transitionend", onEnd);
    setTimeout(clear, 650);
  }, 110);
}

function setV2Phase(card, phase) {
  const stepKey = card.getAttribute("data-v2card");
  card.dataset.phase = phase;
  if (phase === "complete") updateV2Badge(true);
  if (phase === "idle") updateV2Badge(false);
  swapV2Contents(card, v2Inner(stepKey, phase));
}

function updateV2Badge(complete) {
  const badge = document.querySelector(".status-badge");
  if (!badge) return;
  badge.textContent = complete ? "Completed" : "In progress";
  badge.classList.toggle("is-complete", complete);
}

/* idle -> loading -> complete (no auto-advance; the card waits on this page) */
function runV2Mark(card) {
  if (card.dataset.phase !== "idle") return;
  const stepKey = card.getAttribute("data-v2card");
  setV2Phase(card, "loading");
  setTimeout(() => {
    state.completedAt[stepKey] = fmtDate();
    setV2Phase(card, "complete");
  }, 1150);
}

/* "Return home" commits the step as done and sends the user back to the dashboard */
function returnV2Home(card) {
  const stepKey = card.getAttribute("data-v2card");
  state.done[stepKey] = true;
  go("dashboard");
}

/* Undo resets the current step back to the in-progress card */
function undoV2(card) {
  const stepKey = card.getAttribute("data-v2card");
  state.done[stepKey] = false;
  delete state.completedAt[stepKey];
  setV2Phase(card, "idle");
}

function toggleV2Menu(card) {
  const menu = card.querySelector(".v2-menu");
  const btn = card.querySelector(".v2-kebab");
  if (!menu || !btn) return;
  if (menu.hasAttribute("hidden")) {
    menu.removeAttribute("hidden");
    btn.setAttribute("aria-expanded", "true");
    const close = (e) => {
      if (e.target.closest(".v2-menu-wrap")) return;
      menu.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", "false");
      document.removeEventListener("click", close, true);
    };
    setTimeout(() => document.addEventListener("click", close, true), 0);
  } else {
    menu.setAttribute("hidden", "");
    btn.setAttribute("aria-expanded", "false");
  }
}

/* =====================================================================
   v3 — "bottom of page, numbered & collapsible sections" (Figma 38624:58512)
   Each step is a stepper of numbered sections that collapse/expand, plus a
   final confirmation checkbox. The checkbox marks the step complete: it greens
   and collapses every section, flips the header badge to "Completed", and
   enables the fixed-footer CTA. Action sections (get documents, download guide)
   also turn green on their own action. No variant selector in v3.
   ===================================================================== */

/* Per-step page copy (header title + subtitle). Pulled from the step frames. */
const V3_PAGE = {
  review: { title: "Review your documents",
            subtitle: "Take a few minutes to confirm your documents list the right people in the right roles, and represent your wishes as you described them." },
  sign:   { title: "Sign & notarize",
            subtitle: "We\u2019ll walk you through each step to sign and notarize the documents that need it." },
  fund:   { title: "Transfer assets into your trust", subtitle: "" },
};

/* The confirmation checkbox per step: question (unchecked) -> statement (checked). */
const V3_CONFIRM = {
  review: { q: "All done reviewing?", done: "Documents reviewed",
            desc: "Once you\u2019re happy with your documents, mark them as reviewed to move on to the next step." },
  sign:   { q: "Are your documents signed & notarized?", done: "Documents signed & notarized",
            desc: "Next up, we\u2019ll take a closer look at your assets and what needs to be moved into your trust" },
  fund:   { q: "Done moving assets into your trust?", done: "Assets moved and retitled",
            desc: "Once you\u2019ve reviewed your options and you\u2019re happy with your designations and asset ownership, your estate plan will be complete." },
};

/* Fixed-footer CTA label + the step it advances to. */
const V3_FOOTER = {
  review: { cta: "Continue to sign & notarize", next: "sign" },
  sign:   { cta: "Continue to trust funding", next: "fund" },
  fund:   { cta: "Return home", next: "dashboard" },
};

/* The numbered sections per step. Order matches the Figma stepper. */
const V3_SECTIONS = {
  review: ["check"],
  sign: ["getdocs", "signnotarize"],
  fund: ["guide", "guidance"],
};

/* Asset-types table for fund section 2 (Figma 38653:64822). Icons are the real
   Carbon library glyphs; each row opens the matching category detail page. */
const V3_ASSETS = [
  { slug: "real-estate", icon: "asset-home.svg", title: "Real estate",
    desc: "Homes, land, and other titled property where county records show who owns the asset. Funding usually means recording a new deed so your trustees hold title\u2014not changing who lives there day to day under a revocable trust." },
  { slug: "vehicles", icon: "asset-car.svg", title: "Vehicles",
    desc: "Cars, trucks, boats, RVs, and other DMV-titled assets\u2014not Bill of Transfer personal property. Funding goes through the state motor vehicle agency (title state), not the county recorder." },
  { slug: "bank-accounts", icon: "asset-finance.svg", title: "Bank accounts",
    desc: "Checking, savings, and taxable investment accounts that are not retirement plans. These institutions let you fund a trust with beneficiary forms and/or changing who owns the account." },
  { slug: "retirement", icon: "asset-piggy-bank.svg", title: "Retirement & tax advantaged accounts",
    desc: "401(k), IRA, 403(b), HSA, 529, and similar tax-advantaged plans. Fund with beneficiary designations on the plan\u2019s forms\u2014not by retitling the plan into the trust\u2019s name (often discouraged for tax reasons)." },
  { slug: "life-insurance", icon: "asset-umbrella.svg", title: "Life insurance",
    desc: "Term and permanent policies where death benefit proceeds matter for your plan. Usually funded by beneficiary designation, not transferring policy ownership to the trust." },
  { slug: "business-interests", icon: "asset-building.svg", title: "Business interests",
    desc: "Ownership in an LLC, partnership, or corporation\u2014membership shares, stock, or similar interests on the company\u2019s books. Sole proprietorships have no entity share to assign; fund business equipment and assets via personal property (Bill of Transfer)." },
  { slug: "personal-property", icon: "asset-model.svg", title: "Personal property",
    desc: "Furniture, jewelry, collectibles, household goods, and other items without deeds or titles. Funding is documenting intent that they are trust property, not retitling." },
];

/* Is a given section green? True once the step is confirmed, or (for action
   sections) once its own action has been taken. */
function v3SectionDone(stepKey, sectionId) {
  if (state.done[stepKey]) return true;
  if (sectionId === "getdocs") return state.v3.signDownloaded || state.v3.signShipped;
  if (sectionId === "guide") return state.v3.guideDownloaded;
  return false;
}

/* Default (no manual state yet): expand only the first not-yet-done section;
   collapse the rest. A manual toggle, or entering the step, writes an explicit
   override. */
function v3SectionOpen(stepKey, sectionId) {
  const key = `${stepKey}:${sectionId}`;
  if (key in state.v3.open) return state.v3.open[key];
  return sectionId === v3FirstIncomplete(stepKey);
}

/* The first section of a step that isn't green yet (undefined once all done). */
function v3FirstIncomplete(stepKey) {
  return (V3_SECTIONS[stepKey] || []).find((id) => !v3SectionDone(stepKey, id));
}

/* On entering a step, expand only the first not-yet-done section and collapse
   the rest. The user can still open more afterward; those choices stick until
   they leave and come back to the step. Once the step is complete this
   collapses everything. */
function v3InitStepOpen(stepKey) {
  const first = v3FirstIncomplete(stepKey);
  (V3_SECTIONS[stepKey] || []).forEach((id) => {
    state.v3.open[`${stepKey}:${id}`] = id === first;
  });
}

/* ---- Section detail bodies (shown only when the section is expanded) ---- */
function v3Detail(stepKey, sectionId) {
  if (sectionId === "check") {
    return `
      <div class="v3-subhead"><h4 class="t-title-sm">Your documents</h4><button class="btn-flat">Back to edit</button></div>
      <div class="v3-table">
        ${DOCS.map(([t, s]) => `
          <div class="v3-table-row">
            <div class="v3-table-icon">${IMG("asset-document.svg")}</div>
            <div class="grow"><div class="title">${t}</div><div class="sub">${s}</div></div>
            <button class="btn-flat v3-row-action">Review</button>
            <span class="v3-row-chev">${icon("chevronRight")}</span>
          </div>`).join("")}
      </div>`;
  }
  if (sectionId === "getdocs") {
    const dl = state.v3.signDownloaded;
    const sh = state.v3.signShipped;
    const shipBtn = sh
      ? `<button class="v3-sec-btn is-disabled" type="button" disabled>Shipment in progress</button>`
      : `<button class="v3-sec-btn" type="button" data-v3ship>Ship my documents to me</button>`;
    const dlBtn = dl
      ? `<button class="v3-sec-btn is-done" type="button" disabled>Downloaded ${IMG("check-list.svg")}</button>`
      : `<button class="v3-sec-btn" type="button" data-v3download>Download now</button>`;
    return `
      <div class="v3-getdocs">
        <div class="v3-btn-row">${shipBtn}${dlBtn}</div>
        <img class="v3-product" src="assets/brands/tw-product.png" alt="Your printed estate plan documents" />
      </div>`;
  }
  if (sectionId === "signnotarize") {
    return `
      <div class="v3-chips">
        <span class="v3-chip">${IMG("help-why.svg")}<span>Why do I need a notary?</span></span>
        <span class="v3-chip">${IMG("help-id.svg")}<span>What identification do I need to get my documents notarized?</span></span>
      </div>
      <div class="v3-notary-grid">
        <div class="v3-notary-card">
          <div class="v3-notary-copy">
            <h4 class="v3-notary-title">Find your own local notary</h4>
            <p class="body-md">Notarize your documents with a local notary. Costs vary depending on state. <span class="v3-learn">Learn more</span></p>
            <p class="body-sm v3-notary-fine">Many banks and credit unions offer notary services, but some won\u2019t notarize estate planning documents, so call ahead before you go.</p>
          </div>
          <div class="v3-notary-actions">
            <button class="v3-sec-btn v3-sec-btn--sm" type="button">Find a UPS store ${IMG("launch.svg")}</button>
            <button class="v3-sec-btn v3-sec-btn--sm" type="button">Google search ${IMG("launch.svg")}</button>
          </div>
        </div>
        <div class="v3-notary-card v3-notary-card--mobile">
          <div class="v3-notary-copy">
            <div class="v3-notary-head"><h4 class="v3-notary-title2">Mobile notary</h4>${BRAND("mobile-notary-logo.png", "v3-mobile-logo")}</div>
            <p class="body-md">Schedule a notary & two witnesses to come to you, just $299.</p>
            <div class="v3-check-list">
              <div class="v3-check-item">${IMG("check-list.svg")}<span>Notary and witnesses provided \u2014 they come to you</span></div>
              <div class="v3-check-item">${IMG("check-list.svg")}<span>Schedule a time that works for you</span></div>
            </div>
          </div>
          <p class="body-sm semibold">* Covers all documents.</p>
          <button class="v3-sec-btn" type="button" style="align-self:flex-start">Schedule a notary</button>
        </div>
      </div>`;
  }
  if (sectionId === "guide") {
    const dl = state.v3.guideDownloaded;
    const btn = dl
      ? `<button class="v3-guide-btn is-done" type="button" disabled>Downloaded ${IMG("check-list.svg")}</button>`
      : `<button class="v3-guide-btn" type="button" data-v3guide>Download ${IMG("download.svg")}</button>`;
    return `
      <div class="v3-guide-card">
        <div class="v3-guide-copy">
          <p class="body-sm">Download the trust funding guide for easy offline access.</p>
          ${btn}
        </div>
        <img class="v3-guide-thumb" src="assets/brands/guide-thumb.png" alt="Trust funding guide" />
      </div>`;
  }
  if (sectionId === "guidance") {
    return `
      <div class="v3-subhead"><h4 class="t-title-sm">Asset types</h4></div>
      <div class="v3-table">
        ${V3_ASSETS.map((a) => `
          <button class="v3-table-row v3-table-row--link" type="button" data-fundcat="${a.slug}">
            <div class="v3-table-icon">${IMG(a.icon)}</div>
            <div class="grow"><div class="title">${a.title}</div><div class="sub">${a.desc}</div></div>
            <span class="btn-flat v3-row-action">Learn more</span>
            <span class="v3-row-chev">${icon("chevronRight")}</span>
          </button>`).join("")}
      </div>`;
  }
  return "";
}

/* Section titles (the New Spirit 24px headers). */
const V3_SECTION_TITLE = {
  check: "Check your documents for accuracy",
  getdocs: "Get your documents",
  signnotarize: "Sign & notarize",
  guide: "Download the trust funding guide",
  guidance: "Review the guidance for each of your assets",
};

/* Section intro paragraphs (always shown, even collapsed). */
const V3_SECTION_INTRO = {
  check: "Make sure everyone\u2019s names are spelled correctly, birthdates are accurate, and addresses are all correct. This is a final look before we ship your documents and you get them notarized.",
  getdocs: "You have two options for obtaining a physical copy of your documents, we can ship them to you or you can download them and print them yourself.",
  signnotarize: "Once you have a physical copy of your documents, you\u2019ll need to sign and notarize according to the instructions included in each document.",
  guide: "Funding aligns each asset with your trust\u2019s distribution rules, including backups your bank cannot set alone. Until you transfer or update beneficiaries, that asset is not governed by the trust.",
  guidance: "Once you\u2019ve reviewed your options and you\u2019re happy with your designations and asset ownership, your estate plan will be complete.",
};

function v3Section(stepKey, n, sectionId) {
  const done = v3SectionDone(stepKey, sectionId);
  const open = v3SectionOpen(stepKey, sectionId);
  const marker = done
    ? `<div class="v3-marker is-done">${IMG("check-white.svg")}</div>`
    : `<div class="v3-marker">${n}</div>`;
  const chev = IMG(open ? "chevron-up.svg" : "chevron-down.svg");
  return `
    <div class="v3-sec${done ? " is-done" : ""}${open ? " is-open" : ""}">
      <div class="v3-sec-head" data-v3toggle="${stepKey}:${sectionId}">
        ${marker}
        <h3 class="v3-sec-title t-title-md">${V3_SECTION_TITLE[sectionId]}</h3>
        <div class="v3-expand">${chev}</div>
      </div>
      <div class="v3-sec-body">
        <p class="v3-sec-intro body-md">${V3_SECTION_INTRO[sectionId]}</p>
        ${open ? v3Detail(stepKey, sectionId) : ""}
      </div>
    </div>`;
}

function v3ConfirmRow(stepKey) {
  const c = V3_CONFIRM[stepKey];
  const checked = !!state.done[stepKey];
  return `
    <div class="v3-confirm${checked ? " is-checked" : ""}">
      <div class="v3-confirm-head" data-v3confirm="${stepKey}" role="checkbox" aria-checked="${checked}" tabindex="0">
        <span class="v3-checkbox">${checked ? IMG("checkbox-check.svg") : ""}</span>
        <h3 class="t-title-md">${checked ? c.done : c.q}</h3>
      </div>
      <div class="v3-confirm-body"><p class="body-md">${c.desc}</p></div>
    </div>`;
}

function stepPageV3(stepKey) {
  const p = V3_PAGE[stepKey];
  const sections = V3_SECTIONS[stepKey].map((id, i) => v3Section(stepKey, i + 1, id)).join("");
  return `
  <div class="main-inner">
    ${stepHeader(stepKey, p.title, p.subtitle)}
    <div class="section v3-stepper">
      ${sections}
      ${v3ConfirmRow(stepKey)}
    </div>
  </div>`;
}

function footerV3(stepKey) {
  const f = V3_FOOTER[stepKey];
  const enabled = !!state.done[stepKey];
  /* On the final step, once complete the back link is dropped — "Return home" is the way back. */
  const showBack = !(stepKey === "fund" && enabled);
  const back = showBack
    ? `<button class="v3-foot-back" type="button" data-go="dashboard">${icon("back")}<span>Back to dashboard</span></button>`
    : `<span></span>`;
  const cta = enabled
    ? `<button class="v3-foot-cta" type="button" data-v3next="${stepKey}">${f.cta}</button>`
    : `<button class="v3-foot-cta is-disabled" type="button" disabled>${f.cta}</button>`;
  return `<div class="v3-footer"><div class="v3-footer-inner">${back}${cta}</div></div>`;
}

/* ---- v3 interactions (full re-render, preserving scroll position) ---- */
function v3Rerender() {
  const sc = document.querySelector(".main-scroll");
  const top = sc ? sc.scrollTop : 0;
  render();
  const sc2 = document.querySelector(".main-scroll");
  if (sc2) sc2.scrollTop = top;
}

function toggleV3Section(key) {
  const [stepKey, sectionId] = key.split(":");
  state.v3.open[key] = !v3SectionOpen(stepKey, sectionId);
  v3Rerender();
}

function toggleV3Confirm(stepKey) {
  const now = !state.done[stepKey];
  state.done[stepKey] = now;
  if (now) {
    state.completedAt[stepKey] = fmtDate();
    /* Completed state: collapse every numbered section. */
    V3_SECTIONS[stepKey].forEach((id) => { state.v3.open[`${stepKey}:${id}`] = false; });
  } else {
    delete state.completedAt[stepKey];
    /* Reopened: back to only the first incomplete section expanded. */
    v3InitStepOpen(stepKey);
  }
  v3Rerender();
}

function v3Next(stepKey) {
  if (!state.done[stepKey]) return;
  go(V3_FOOTER[stepKey].next);
}

/* ---------- Render ---------- */
function screenMarkup() {
  switch (state.screen) {
    case "review": return isV3() ? stepPageV3("review") : (isV2Bottom() ? reviewPageV2b() : reviewPage());
    case "sign": return isV3() ? stepPageV3("sign") : (isV2Bottom() ? signPageV2b() : signPage());
    case "fund":
      if (state.fundCategory) return fundDetailPage(state.fundCategory);
      return isV3() ? stepPageV3("fund") : (isV2Bottom() ? fundPageV2b() : fundPage());
    case "done": return dashboard(true);
    default: return dashboard(false);
  }
}

function render() {
  const device = document.getElementById("device");
  device.className = "device " + (state.view === "mobile" ? "is-mobile" : "is-desktop");
  device.setAttribute("data-version", state.version);

  const isStep = ["review", "sign", "fund"].includes(state.screen);
  /* The fund asset detail page is reference content with no step CTA overlay. */
  const onFundDetail = state.screen === "fund" && state.fundCategory;
  /* v2/v3 step pages drop the left navigation; it only shows on dashboard pages. */
  const hideNav = stepChrome() && isStep;
  const shell = state.view === "mobile" ? topbar() : (hideNav ? "" : sidebar());

  let footer = "";
  if (isStep && !onFundDetail) footer = isV3() ? footerV3(state.screen) : overlayCta(state.screen);

  device.innerHTML = `
    <div class="app${hideNav ? " no-nav" : ""}">
      ${shell}
      <div class="main">
        <div class="main-scroll">${screenMarkup()}</div>
        ${footer}
      </div>
    </div>`;

  syncBanner();
  wireScreen();
}

function flash(msg) {
  const main = document.querySelector(".main");
  if (!main) return;
  const f = document.createElement("div");
  f.className = "flash";
  f.textContent = msg + "  \u2713";
  main.appendChild(f);
  setTimeout(() => f.remove(), 1900);
}

/* ---------- Events ---------- */
function go(screen) {
  state.screen = screen;
  state.fundCategory = null; /* entering any step/page starts at its top level */
  /* Arriving at a v3 step: expand only the first incomplete section. */
  if (isV3() && V3_SECTIONS[screen]) v3InitStepOpen(screen);
  render();
  const s = document.querySelector(".main-scroll");
  if (s) s.scrollTop = 0;
}

/* Open an asset's funding-options detail page within the fund step */
function openFundCategory(slug) {
  state.fundCategory = slug;
  render();
  const s = document.querySelector(".main-scroll");
  if (s) s.scrollTop = 0;
}

/* Return from a detail page to the fund asset list (stay on the fund step) */
function fundBack() {
  state.fundCategory = null;
  render();
  const s = document.querySelector(".main-scroll");
  if (s) s.scrollTop = 0;
}

function advance(stepKey) {
  const c = CTA[stepKey];
  flash(c.flash);
  setTimeout(() => go(c.next), 420);
}

function wireScreen() {
  document.querySelectorAll("[data-go]").forEach((el) =>
    el.addEventListener("click", () => go(el.getAttribute("data-go"))));
  document.querySelectorAll("[data-advance]").forEach((el) =>
    el.addEventListener("click", () => advance(el.getAttribute("data-advance"))));
  /* Delegate on the persistent bar: its inner button is recreated on each phase swap */
  document.querySelectorAll("[data-fabbar]").forEach((bar) =>
    bar.addEventListener("click", (e) => { if (e.target.closest(".fab-btn")) runFab(bar); }));
  /* Delegate on the persistent v2 card; its inner buttons are recreated on each swap */
  document.querySelectorAll("[data-v2card]").forEach((card) =>
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-v2mark]")) return runV2Mark(card);
      if (e.target.closest("[data-v2home]")) return returnV2Home(card);
      if (e.target.closest("[data-v2undo]")) return undoV2(card);
      if (e.target.closest("[data-v2kebab]")) return toggleV2Menu(card);
    }));
  /* Delegate on the persistent v2 fixed footer (buttons are recreated on swap) */
  document.querySelectorAll("[data-ff]").forEach((bar) =>
    bar.addEventListener("click", (e) => {
      if (e.target.closest("[data-ffmark]")) return runFfMark(bar);
      if (e.target.closest("[data-ffhome]")) return returnFfHome(bar);
      if (e.target.closest("[data-ffundo]")) return undoFf(bar);
      if (e.target.closest("[data-ffkebab]")) return toggleV2Menu(bar);
    }));
  /* Delegate on the persistent v2 bottom CTA section (buttons are recreated on swap) */
  document.querySelectorAll("[data-b2card]").forEach((row) =>
    row.addEventListener("click", (e) => {
      if (e.target.closest("[data-b2mark]")) return runB2Mark(row);
      if (e.target.closest("[data-b2home]")) return returnB2Home(row);
      if (e.target.closest("[data-b2undo]")) return undoB2(row);
      if (e.target.closest("[data-b2kebab]")) return toggleV2Menu(row);
    }));
  /* v3 numbered collapsible sections, confirmation checkbox, actions and footer CTA */
  document.querySelectorAll("[data-v3toggle]").forEach((el) =>
    el.addEventListener("click", () => toggleV3Section(el.getAttribute("data-v3toggle"))));
  document.querySelectorAll("[data-v3confirm]").forEach((el) => {
    el.addEventListener("click", () => toggleV3Confirm(el.getAttribute("data-v3confirm")));
    el.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggleV3Confirm(el.getAttribute("data-v3confirm")); }
    });
  });
  document.querySelectorAll("[data-v3ship]").forEach((el) =>
    el.addEventListener("click", () => { state.v3.signShipped = true; v3Rerender(); }));
  document.querySelectorAll("[data-v3download]").forEach((el) =>
    el.addEventListener("click", () => { state.v3.signDownloaded = true; v3Rerender(); }));
  document.querySelectorAll("[data-v3guide]").forEach((el) =>
    el.addEventListener("click", () => { state.v3.guideDownloaded = true; v3Rerender(); }));
  document.querySelectorAll("[data-v3next]").forEach((el) =>
    el.addEventListener("click", () => v3Next(el.getAttribute("data-v3next"))));
  /* Trust-funding asset rows open their category detail page; back returns to the list */
  document.querySelectorAll("[data-fundcat]").forEach((el) =>
    el.addEventListener("click", () => openFundCategory(el.getAttribute("data-fundcat"))));
  document.querySelectorAll("[data-fundback]").forEach((el) =>
    el.addEventListener("click", fundBack));
  document.querySelectorAll("[data-reset]").forEach((el) =>
    el.addEventListener("click", reset));
  /* Dismiss the attorney upsell banner (not persisted; reappears on re-render) */
  document.querySelectorAll(".promo-banner .close").forEach((btn) =>
    btn.addEventListener("click", () => dismissPromo(btn.closest(".promo-banner"))));
}

/* Collapse the promo banner smoothly, then remove it so content below slides up */
function dismissPromo(card) {
  if (!card || card.dataset.dismissing) return;
  card.dataset.dismissing = "1";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const remove = () => { if (card.parentNode) card.remove(); };
  if (reduce) { remove(); return; }

  /* Lock the current height so max-height can animate down to 0 */
  card.style.maxHeight = card.scrollHeight + "px";
  void card.offsetHeight; /* commit the start height before collapsing */
  card.classList.add("is-dismissing");

  let done = false;
  const finish = () => { if (done) return; done = true; remove(); };
  card.addEventListener("transitionend", (e) => {
    if (e.target === card && e.propertyName === "max-height") finish();
  });
  setTimeout(finish, 600);
}

function reset() {
  state.done = { review: false, sign: false, fund: false };
  state.completedAt = {};
  state.v3 = { open: {}, signDownloaded: false, signShipped: false, guideDownloaded: false };
  go("dashboard");
}

/* ---------- Banner ---------- */
function syncBanner() {
  const versionSel = document.getElementById("version-select");
  if (versionSel) versionSel.value = state.version;
  /* v3 is a single design — hide the whole concept selector. */
  const conceptGroup = document.getElementById("concept-group");
  if (conceptGroup) conceptGroup.hidden = isV3();
  /* Top card and Fixed footer are hidden in v2 for now (footer v2 design is in progress) */
  document.querySelectorAll("[data-concept]").forEach((b) => {
    const concept = b.getAttribute("data-concept");
    const unavailable = state.version === "v2" && V2_HIDDEN_CONCEPTS.includes(concept);
    b.hidden = unavailable;
    b.setAttribute("aria-pressed", concept === state.concept);
  });
  document.querySelectorAll("[data-view]").forEach((b) =>
    b.setAttribute("aria-pressed", b.getAttribute("data-view") === state.view));
  document.getElementById("step-name").textContent = SCREEN_NAMES[state.screen];
  const idx = SCREENS.indexOf(state.screen);
  document.getElementById("flow-prev").disabled = idx <= 0;
  document.getElementById("flow-next").disabled = idx >= SCREENS.length - 1;
}

function wireBanner() {
  const versionSel = document.getElementById("version-select");
  if (versionSel) {
    versionSel.value = state.version;
    versionSel.addEventListener("change", () => {
      state.version = versionSel.value;
      if (state.version === "v2" && V2_HIDDEN_CONCEPTS.includes(state.concept)) state.concept = "floating";
      render();
    });
  }
  document.querySelectorAll("[data-concept]").forEach((b) =>
    b.addEventListener("click", () => { state.concept = b.getAttribute("data-concept"); render(); }));
  document.querySelectorAll("[data-view]").forEach((b) =>
    b.addEventListener("click", () => { state.view = b.getAttribute("data-view"); render(); }));
  document.getElementById("flow-prev").addEventListener("click", () => {
    const i = SCREENS.indexOf(state.screen); if (i > 0) go(SCREENS[i - 1]);
  });
  document.getElementById("flow-next").addEventListener("click", () => {
    const i = SCREENS.indexOf(state.screen); if (i < SCREENS.length - 1) go(SCREENS[i + 1]);
  });
  document.getElementById("btn-reset").addEventListener("click", reset);
}

document.addEventListener("DOMContentLoaded", () => { wireBanner(); render(); });
