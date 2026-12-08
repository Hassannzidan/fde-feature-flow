# Changelog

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
