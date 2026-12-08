# Changelog

## 2.1.0 (2026-12-08)

Guided pace. Field test: in Sprint mode the agent delivered the whole business phase and
the audit findings in one message. The content was right, but the user built no
understanding.

- **Depth and pace are separate.** Time mode (Deep / Standard / Sprint) sets how much
  each step covers. The new **pace** setting sets how many steps go in one message:
  Guided (default, one step, then wait) or Express (steps may be batched). Pace lives in
  the profile and `time.pace`; say "express" or "خطوة خطوة" to switch. Sprint shortens
  steps; it never removes the conversation.
- **Kickoff** after Intake: the 7-phase roadmap, the mode and the pace with reasons, and
  which business steps run, fold or skip. Then "نبدأ؟".
- **Guided business phase.** Each step opens with a question to the user before the
  agent's own view, then adds what they missed (gaps become learning points), and ends
  with a one-line tracker summary. Sprint keeps B2, B5, B6, B8 and the teach-back as
  their own turns, at most 2 steps per turn. Per-mode step table in `business.md`.
- **Phases stay separate.** No audit findings during Business. A CR's as-is may read
  code, labelled "peek at current behavior"; other findings go to `audit.parked`.
- **Benchmark for CRs too.** B10 is offered for CRs ("عايز نشوف الأنظمة التانية بتعمل ده
  إزاي؟"): 3–5 bullets and one takeaway. Sprint offers it with skip as the default.
- **Decisions belong to their owners.** Open questions get a `decider` (user / lead /
  client / backend owner). Business-behavior questions get a drafted message to the
  decider, never a default the user can just accept. The tracker shows a Decider column.

## 2.0.0 (2026-12-07)

Generic core, user profile, portability.

- **Agent-agnostic:** no agent-specific tool names or paths in `SKILL.md` or the
  references. Questions use the agent's structured-question tool if it has one, else
  plain text with numbered options and a default.
- **Capability fallbacks:** a capabilities check at the start of Intake, and a fallback
  for each missing piece (no shell, git, gh, node, file write, or web).
- **User profile:** Phase -1 reads `~/.fde/profile.md` (template in
  `assets/profile.template.md`) or creates it with at most 5 questions. Optional
  per-repo project notes at `<repo>/.fde/project.md`, filled by the audit, override it.
- **Generic description and examples:** trigger examples like `#123` and `ABC-42`;
  domain examples from e-commerce, fintech and SaaS admin.
- **Tracker robustness:** a missing or malformed field (for example a phase with no
  `status`, a `null` list item, a string where a list was expected) no longer crashes
  the page.
- **Portability files:** `AGENTS.md`, `INSTALL.md` (npx, manual, bootstrap prompt),
  `LICENSE` (MIT), this changelog, `.gitignore` for personal files.
- `version` and `license` added to the frontmatter.

## 1.0.0 (2026-12-07)

First version: phased ticket workflow (intake → business → audit → tech → prototype →
build → close-out) with gates, Deep / Standard / Sprint time modes, and a live HTML
tracker driven by `state.js` that doubles as memory across sessions.
