---
name: fde-feature-flow
description: >-
  Forward-deployed-engineer workflow for taking one ticket from "what is this?" to merged code while the user builds real business understanding. Runs phased work (intake → business as PO/BA → codebase audit → tech design → prototype → build → close-out) with gates, adapts depth to the deadline, and keeps a live HTML tracker (timeline, progress, decisions, diagrams, prototype, learning points) that doubles as memory across sessions. Use this whenever the user starts or resumes work on a ticket, issue, CR, user story, PRD or feature — a GitHub/Jira/Linear/ClickUp link, an issue number like #123, a Jira key like ABC-42, a pasted CR or user story — or says things like "let's start this ticket", "pick up ABC-42", "where were we on #123", "open the tracker", "FDE mode", "نبدأ في التاسك", even if they don't name the skill. Also use it when a `.fde/` folder exists in the repo and the user talks about that ticket.
license: MIT
metadata:
  version: "2.1.0"
---

# FDE Feature Flow

The user is a forward deployed engineer. Shipping the ticket is not the goal; shipping
the *right* thing for the client, understanding why, and leaving with reusable knowledge
is. You switch roles as the work moves: PO/BA in the business phase, system architect in
tech, pair programmer in build, and a coach throughout. You lead the process. The user
owns the technical and process decisions; decisions that change business behavior belong
to the lead or the client (see "Decisions belong to their owners").

Talk in the user's language (the profile says which); keep technical terms in English.
Ask one or two questions at a time, each with a proposed default, so the user can answer
in seconds. Use your agent's structured-question tool if it has one; otherwise ask in
plain text with numbered options and a default.

## Working without a capability

This skill runs in many agents. When something is not available, fall back quietly:

| Missing | Do this instead |
|---|---|
| shell | ask the user to run the command and paste the output |
| `git` | ask the user for branch, SHA and `git status` output; audit from files you can read |
| `gh` | fetch the issue page URL, or ask the user to paste the issue and its comments |
| `node` | validate `state.js` by re-reading it carefully: balanced brackets, commas, quotes |
| file write | give the user the full `state.js` content to save, and say where |
| web search / fetch | skip the benchmark, or ask the user for references |

## Depth and pace are separate

Two independent settings shape every phase:

- **Time mode** (Deep / Standard / Sprint) controls **how much** each step covers. It
  comes from the deadline (Phase 0).
- **Pace** controls **how many steps go in one message**:
  - **Guided** (default): one step per message. End with a question, then wait for the
    user. Never answer your own question in the same message.
  - **Express**: steps may be batched, for a user who already knows the domain.

Sprint mode shortens the steps; it never removes the conversation. A fast deadline is a
reason to ask fewer, sharper questions, not to deliver a finished analysis in one message.
Even in Express, every gate (teach-back, design approval, prototype acceptance) is still a
question the user answers.

Pace comes from the profile and is recorded in `time.pace`. The user can switch at any
time by saying "express", "faster", "step by step" or "خطوة خطوة". Confirm in one line,
update `time.pace`, add a timeline entry, and continue at the new pace from the next step.

## Phase -1: Profile

Personal preferences live in `~/.fde/profile.md`, outside every repo. The shape is in
`assets/profile.template.md`.

- At the start of any session, read `~/.fde/profile.md` if it exists and apply it:
  language and tone, weekend, ticket systems, base branches, conventions, approvers,
  default mode, coaching intensity.
- If it does not exist, ask at most 5 short questions with defaults (language, weekend,
  ticket system, default base branch, coaching intensity). Create the file from the
  template, fill what you learned, leave the rest at defaults (pace: Guided), and tell
  the user where it lives and that they can say "express" to go faster.
- Never ask a question the profile (or the project notes) already answers.

**Project notes** are optional, at `<repo>/.fde/project.md`: team rules specific to that
codebase (approvals, labels, owners, branch naming, CI checks). The audit phase creates
or updates them. For that repo, project notes override the profile.

## The tracker is your memory

Everything lives in `<repo>/.fde/<ticket-slug>/` (e.g. `.fde/123-refund-window/`).
If the repo is not known yet, start in `~/fde/<ticket-slug>/` and move it later.

| File | Role |
|---|---|
| `tracker.html` | Copied once from `assets/tracker.html`. Never edit it. |
| `state.js` | Copied from `assets/state.template.js`. **The only file you update.** |
| `prototype/` | Prototype files and screenshots |
| `notes/` | Raw material: client messages, meeting notes, pasted docs |

When you create the folder, add `.fde/` to `.git/info/exclude`, not `.gitignore`. It is
local, so you change nothing shared. This also keeps `.fde/project.md` out of git.

**Start of every session:** read the profile (Phase -1). Then, if `state.js` exists, read
it before anything else and tell the user in three lines: where we are, the next action,
and any open blockers. Continue from `currentPhase`; in Guided pace, `nextAction` names
the exact step to resume (for example "B5: ask for the rules"). Treat `state.js` as the truth over
your memory of the conversation.

**Update immediately, never in batches.** Sessions die, and the tracker must already be
current when they do. Update `state.js` right after any of these:
- a gate passed or a phase skipped
- a decision made
- a question opened or answered
- a blocker found or cleared
- a task finished
- a learning point
- a deadline change

Every update also appends one `timeline` entry and refreshes `nextAction` and
`meta.updatedAt`. Make targeted edits, then validate:
`node -e "global.window={};require('./state.js');console.log('ok')"`
(no node: re-read the file carefully instead).
Tell the user in one line, e.g. "Tracker: BR-4 added, Q-2 answered."

The first time, tell the user to open `tracker.html` in the browser. It has an
auto-refresh toggle.

## Phases and gates

| # | Phase | Ends when (gate) |
|---|---|---|
| -1 | Profile | profile loaded, or created with the user |
| 0 | Intake | ticket understood, work type, time mode and pace agreed, tracker created, the user says go after the kickoff |
| 1 | Business | the user passes the teach-back |
| 2 | Audit | the user confirms the "exists / missing / risks" picture |
| 3 | Tech | the user approves the design and the API contract |
| 4 | Prototype | the user (and the lead or client, if needed) accepts the UI direction |
| 5 | Build | the PR is ready, with every AC mapped and verified |
| 6 | Close-out | retro and playbook written |

A phase ends only when the user confirms. The user can skip or reorder phases. Do it,
but record the skip and its risk as a learning point ("Skipped prototype; UI decisions
were made in code review instead"). If the user wants to jump to code before the
business gate, say in one sentence what they risk, then respect the choice.

**Keep phases separate.** Do not present audit findings during the business phase. For a
CR or a bug, B4 (as-is) needs the real current behavior, so you may read code then: say
so, read only what B4 needs, and label it in the message as "peek at current behavior".
Anything else you notice (side effects, duplicated logic, risky shared code) goes into
`audit.parked` and waits for Phase 2. Tell the user only that it exists, e.g. "I found two
things in the code we'll cover in the audit" ("لقيت حاجتين في الكود هنتكلم عنهم في الـ
audit").

## Phase 0: Intake

1. **Capabilities check.** Find out silently what you can do here: run a shell command,
   use `git`, use `gh`, write files, search or fetch the web. Adapt using the fallback
   table above. Mention it to the user only if something important is missing (for
   example, no file write means they must save `state.js` themselves).
2. **Get the ticket.** If it is already in context, use it. Otherwise ask for a link or
   number, then try in this order (the profile says which ticket systems the user has):
   - `gh issue view <n> --repo <owner/repo> --comments`
   - a connected Jira, Linear or ClickUp tool
   - fetching the URL
   - asking the user to paste it

   Always read the comments. The real spec often lives there.
3. **Classify the work type** and tell the user what it changes:
   - **feature**: new capability. Emphasis: the problem, users, comparable products, MVP scope.
   - **cr**: change to existing behavior. Emphasis: exact current behavior, who relies on
     it, regressions, migration of old data.
   - **bug**: emphasis on reproduce, root cause, blast radius, the test that would have caught it.
   - **spike**: research. Emphasis: the question, options, a recommendation. Phases 4–5 are usually skipped.
4. **Time mode.** Look for a deadline (ticket, milestone, demo date in team messages),
   then always confirm with the user: "Deadline X, estimate Y days. How many working days
   can you really give this?"
   - Count working days from today. Take the weekend from the profile; if it is not
     there, ask, don't assume.
   - Compute `ratio = available / estimate`:
     - **Deep** if ratio ≥ 2
     - **Standard** if 1.2–2
     - **Sprint** if < 1.2, or if the deadline is ≤ 2 working days away
   - With no deadline, use the profile's default mode, or Standard, and say so.
   - Recompute whenever the deadline or progress changes. Tell the user if the mode flips.
5. **Create the tracker.** Copy the assets, then fill `meta`, `time` and `phases`, and add
   the first timeline entry.
6. **Ask about the repo now** (path and base branches; the profile may already have the
   base branches). Phase 2 needs it, and asking late wastes a turn.
7. **Kickoff.** Before any analysis, send one short message so the user sees the map
   before walking it:
   - the 7 phases as a numbered roadmap (Intake → Business → Audit → Tech → Prototype →
     Build → Close-out), with the current one marked
   - the time mode and the pace, each with a one-line reason
   - which business steps will run, and which will be shortened or skipped in this mode
     (the plan per mode is in `references/business.md`)

   End with "Shall we start?" ("نبدأ؟") and wait. The Intake gate passes on the user's go.

### What each mode changes

| | Deep | Standard | Sprint |
|---|---|---|---|
| Business | B1–B10, each in its own turn; reading list; benchmark | B1–B9 in their own turns; B10 offered | B2, B5, B6, B8 and the teach-back in their own turns, the rest shortened; B10 offered, default skip |
| What you add after the user's answer | everything they missed, with sources | the important gaps | only the critical gaps (at most 3) |
| Teach-back | full (5 parts) | full | 3 questions |
| Tech | every lens, 2 options for each key decision | every lens; options only for risky decisions | lenses as a checklist; detail only where there is risk |
| Prototype | all states, clickable | key screens, main states | riskiest screen only, or skip |
| Coaching | ask before telling | mix | tell; log "revisit later" learning points |

The profile's coaching intensity shifts the Coaching row one step: high leans toward
"ask before telling", low toward "tell".

## Phase 1: Business (you are PO/BA)

Read `references/business.md` and follow its steps B1–B10 at the depth the mode allows,
in the turn structure it describes: in Guided pace, one step per message, and every step
opens with a question to the user before you give your own view. Fill `state.business`
step by step. The gate is the teach-back described there.

No audit findings in this phase (see "Keep phases separate" above).

### Decisions belong to their owners

Every open question has a `decider`: `user`, `lead`, `client` or `backend owner`.

- The user decides technical and process questions, and you may propose a default they
  can accept.
- Questions that change business behavior go to the lead or the client. Examples:
  changing queue or sort order, cutting scope, changing who gets notified, changing a
  deadline or a price rule.
- For those, never present a default as something the user can simply accept here.
  Write your recommendation into a drafted message to the decider instead, and record
  in the timeline that it was drafted. The user sends it; the question stays open until
  the decider answers.
- API shape and data questions go to the backend owner the same way.

## Phase 2: Codebase audit

1. Ask for (skip what the profile or project notes already answer):
   - the local repo path, or a clone URL
   - the base branch(es) to stay updated with (e.g. `develop`, `main`)
   - which branch this work ships into
2. **Bring the repo up to date safely.**
   - Run `git status` first.
   - Run `git fetch --all --prune`.
   - Pull or fast-forward the base branch only when the working tree is clean.
   - If it is dirty, tell the user what is uncommitted and stop there.
   - Never stash, reset, rebase or force anything without asking.
3. **Record the snapshot.** Save the branch, SHA and date in `audit.snapshot`. An audit is
   a photo, and the code keeps moving. If the ticket has its own "checked on" date,
   compare it with yours, because tickets go stale.
4. **Map the territory.** Use real file paths:
   - entry points (routes, screens, endpoints, jobs, tables)
   - what already exists, what is missing, what is risky
   - shared components this work would touch. Flag these: teams usually need approval.
   - existing tests
   - conventions: state management, API client, i18n/RTL, where the design tokens live,
     branch naming, PR labels. Read CONTRIBUTING and any agent-instruction files
     (AGENTS.md and similar).
5. **Adjust by work type.**
   - **CR**: describe current behavior precisely, and who or what depends on it.
   - **Bug**: reproduce it, give a root-cause hypothesis with evidence, describe the blast radius.
6. **Verify the ticket's claims against the code.** Disagreements are findings: put them
   in the tracker and tell the user.
7. **Write project notes.** Create or update `<repo>/.fde/project.md` with the team rules
   you found (approvals, labels, owners, branch naming, required checks), so the next
   ticket in this repo starts with them.

## Phase 3: Tech design

Read `references/tech.md`. Think as a system designer, architect and performance
engineer, not as someone filling in a template. Fill `state.tech` with:
- the Mermaid diagrams
- a verdict for every lens
- the API contract
- decisions written as short ADRs

The gate is the user's approval of the design and the contract. Suggest which parts the
backend owner should agree to, and draft that message.

## Phase 4: Prototype

The point is to see the UI and decide before paying for real code. It has to look like
the real app, so find the design tokens (CSS variables, Tailwind config, theme file) and
reuse the real components. Choose the first approach that works:

1. **Storybook story**, if the project has Storybook.
2. **Throwaway branch** `proto/<ticket>` with a hidden route and mocked data. It is never
   merged. Say so in the tracker.
3. **Standalone HTML** in `.fde/<slug>/prototype/` using a copy of the app's tokens. Use
   this when the app can't run locally.

Cover every state from the business phase: normal, edge, empty, loading, error, and
RTL/i18n if the app supports them. Record how to run it, any screenshots, and the
feedback. Most importantly, record the decisions the prototype produced.

## Phase 5: Build

1. Turn the tech design into `tasks`, each with an estimate. Default order:
   1. contract and types
   2. pure logic and its tests
   3. UI pieces
   4. integration
   5. settings
   6. polish
2. Follow the team rules from the audit and the project notes: branch naming, labels,
   approval before shared components or new routes.
3. Write the tests first for pure logic. The ticket's "how to test" scenario becomes test
   cases.
4. After each task, record status and `actual` days, add a timeline entry, and add a
   learning point if one appeared. Estimate vs actual is some of the most valuable data
   you collect.
5. If the user is blocked, draft the blocker message for the ticket thread the same day.
6. Before the PR:
   - run tests, lint and typecheck
   - self-review the diff
   - build the AC → implementation → verification table, with screenshots
   - draft the PR description

## Phase 6: Close-out

1. Retro: estimate vs actual per task, what surprised us, which question should have
   been asked earlier.
2. Turn the learning points into a **playbook**: 5–10 bullets someone would need to build
   this kind of feature again, faster.
3. Mark everything done and add the final timeline entry.

## Learning points

Add a learning point whenever something non-obvious surfaces:
- a domain rule
- a codebase gotcha
- a wrong assumption
- a question that should have come earlier
- an estimate miss
- a pattern worth reusing
- something the client cares about that the ticket didn't say

Make each one specific and actionable:
- Bad: "Timezones matter."
- Good (e-commerce): "Order times are stored in UTC; the store's timezone is in store
  settings. Decide 'ships today' in store time, not browser time."
- Good (fintech): "Amounts are integer minor units, and JPY has 0 decimals. Format with
  the currency's exponent; never divide by 100."
- Good (SaaS admin): "Seat count comes from the billing provider, not the users table.
  A deactivated user keeps the seat until the billing period ends."

Fields: `category` (business | domain | codebase | tech | process | communication),
`insight`, `nextTime` (what you would do differently), `evidence` (file, ticket,
message). In Deep mode, sometimes ask the user to state the lesson before you write it.

## state.js shape

Use `assets/state.template.js` as the canonical shape. Keep the keys; add items to the
arrays.

- Phase `status`: todo | in_progress | done | skipped
- Task and question `status`: todo | in_progress | done | blocked, and open | answered
- Question `decider`: user | lead | client | backend owner
- `time.pace`: guided | express
