# fde-feature-flow

A personal agent skill for forward deployed engineers. It takes one ticket through
phased work with gates: intake → business (PO/BA) → codebase audit → tech design → prototype → build → close-out.
It keeps a live HTML tracker per ticket (`.fde/<ticket>/tracker.html` + `state.js`) that also serves as memory across sessions.

## Install

Clone the repo, then symlink it into the Claude Code skills folder:

```sh
git clone https://github.com/Hassannzidan/fde-feature-flow.git ~/code/fde-feature-flow
ln -s ~/code/fde-feature-flow ~/.claude/skills/fde-feature-flow
```

On Windows, real symlinks need Developer Mode or admin. A directory junction works without
either and behaves the same (PowerShell):

```powershell
New-Item -ItemType Junction -Path "$HOME\.claude\skills\fde-feature-flow" -Target "$HOME\code\fde-feature-flow"
```

Restart Claude Code so it picks up the new skill.

## Trigger

Just talk about a ticket, for example:

- `نبدأ في #1399`
- `let's start this task: <GitHub/Jira link>`
- `where were we on #1399`

## Update

```sh
cd ~/code/fde-feature-flow && git pull
```
