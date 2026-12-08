# Install fde-feature-flow

The skill follows the Agent Skills format (a folder with `SKILL.md`), so any agent that
loads skills can use it. Pick one way below.

## One-command install

```sh
npx skills add Hassannzidan/fde-feature-flow
```

Useful flags: `-g` installs for your user instead of the current project, `-a <agent>`
picks the agent (e.g. `-a claude-code`), `-y` skips prompts, `--list` only shows what
the repo contains.

Tested on 2026-12-07 (Windows 11, Node 24, `skills` CLI from npm), in a throwaway home
folder so no real install was touched:

- `npx skills add Hassannzidan/fde-feature-flow --list` cloned the repo and found
  1 skill, `fde-feature-flow`, with its description.
- `npx skills add Hassannzidan/fde-feature-flow -g -a claude-code -y` installed it to
  `~/.claude/skills/fde-feature-flow` and wrote a lock file at
  `~/.agents/.skill-lock.json`. On Windows it **copied** the files (no symlink), so
  updates come from `npx skills update`, not `git pull`.

## Manual install

Clone once, then copy or link the folder into your agent's skills folder:

```sh
git clone https://github.com/Hassannzidan/fde-feature-flow.git ~/code/fde-feature-flow
```

| Agent | Skills folder |
|---|---|
| Claude Code | `~/.claude/skills/` |
| Codex | `~/.codex/skills/` or `~/.agents/skills/` |
| GitHub Copilot | `.github/skills/` (per repo) |
| Cursor | `.cursor/skills/` (per repo) |
| Vendor-neutral | `~/.agents/skills/` |

These paths change between versions: check them against each agent's docs.

Link (keeps one copy, so `git pull` updates every agent):

```sh
# macOS / Linux
ln -s ~/code/fde-feature-flow ~/.claude/skills/fde-feature-flow
```

```bat
:: Windows (cmd). A junction needs no admin rights or Developer Mode.
mklink /J "%USERPROFILE%\.claude\skills\fde-feature-flow" "%USERPROFILE%\code\fde-feature-flow"
```

```powershell
# Windows (PowerShell), same junction
New-Item -ItemType Junction -Path "$HOME\.claude\skills\fde-feature-flow" -Target "$HOME\code\fde-feature-flow"
```

Swap `.claude/skills` for your agent's folder from the table. Restart the agent so it
picks up the skill.

## Profile (optional, recommended)

The skill keeps your personal settings in `~/.fde/profile.md`, outside this repo. It
creates the file on first use by asking a few questions, or you can start from
[`assets/profile.template.md`](assets/profile.template.md).

## Update

- Clone or link: `git pull` in `~/code/fde-feature-flow`.
- `npx` install: `npx skills update`, or re-run `npx skills add Hassannzidan/fde-feature-flow`.

## Agents without skill support

Paste this at the start of the conversation:

> Before we start: read the skill at https://github.com/Hassannzidan/fde-feature-flow,
> starting with SKILL.md and then every file it references. Use the raw files at
> https://raw.githubusercontent.com/Hassannzidan/fde-feature-flow/main/ if you can't
> clone. Follow it as your workflow for this ticket. Read ~/.fde/profile.md if it exists.
> The ticket is: <link or number>.

Agents that read `AGENTS.md` but not skills will find a short pointer to `SKILL.md` there.
