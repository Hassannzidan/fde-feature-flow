window.FDE_STATE = {
  meta: {
    ticketId: "", title: "", url: "", workType: "cr", client: "",
    repo: "", baseBranches: [], featureBranch: "",
    createdAt: "", updatedAt: ""
  },
  time: { deadline: "", estimateDays: 0, availableDays: 0, mode: "standard", pace: "guided", weekend: [] },   // pace: guided | express
  currentPhase: "intake",
  phases: [
    { id: "intake",    name: "Intake",    status: "in_progress", gate: "" },
    { id: "business",  name: "Business",  status: "todo", gate: "" },
    { id: "audit",     name: "Audit",     status: "todo", gate: "" },
    { id: "tech",      name: "Tech",      status: "todo", gate: "" },
    { id: "prototype", name: "Prototype", status: "todo", gate: "" },
    { id: "build",     name: "Build",     status: "todo", gate: "" },
    { id: "closeout",  name: "Close-out", status: "todo", gate: "" }
  ],
  nextAction: "",
  blockers: [],            // { text, since, owner }
  business: {
    brief: "", problem: "", whyNow: "",
    actors: [],            // { who, role, impact }
    asIs: "", toBe: "", flowDiagram: "",
    rules: [],             // { id: "BR-1", text }
    edgeCases: [],         // { text, handling }
    acceptance: [],        // { id: "AC-1", gherkin, status: "clear|ambiguous|untestable|new" }
    inScope: [], outOfScope: [], assumptions: [],
    successMetric: "", benchmark: [],   // { product, how, takeaway }
    readingList: [],       // { title, link, why }
    teachBack: { passed: false, scores: [], gaps: [] }
  },
  audit: {
    snapshot: "",          // "test @ a1b2c3d, 2026-12-07"
    exists: [], missing: [], risks: [],
    entryPoints: [],       // { kind, path, note }
    sharedComponents: [], conventions: [], ticketMismatches: [],
    parked: []             // noticed during the business phase, discussed in the audit
  },
  tech: {
    summary: "",
    diagrams: [],          // { title, mermaid }
    lenses: [],            // { lens, verdict, notes }
    apiContract: "",
    decisions: [],         // { id: "D-1", title, options, decision, why }
    risks: []
  },
  prototype: { approach: "", howToRun: "", states: [], feedback: [], decisions: [], screenshots: [] },
  tasks: [],               // { id: "T-1", title, estimate, actual, status }
  openQuestions: [],       // { id: "Q-1", q, decider: "user|lead|client|backend owner", owner, default, status: "open|answered", answer }
  timeline: [],            // { at, phase, type, text }
  learning: [],            // { category, insight, nextTime, evidence }
  playbook: []
};
