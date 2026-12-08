# FDE profile

<!--
Personal settings for the fde-feature-flow skill.
Lives at ~/.fde/profile.md. Never put it inside a project repo, never commit it.
The agent reads it at the start of every session and never asks what it already answers.
Project notes at <repo>/.fde/project.md override this file for that repo.
-->

## Language and tone
- Language: English
- Tone: direct, short answers, technical terms in English

## Working days
- Weekend: Sat, Sun
- Public holidays to skip: (none listed)

## Ticket systems
<!-- One line each: system, how to reach it (CLI / MCP or connector / link), default project or repo. -->
- GitHub Issues: `gh` CLI, repo `<owner>/<repo>`
- Jira: (connector or link), project key `<KEY>`
- ClickUp / Linear / other: (how to reach it)

## Git defaults
- Base branches to stay updated with: main
- Branch this work usually ships into: main

## Branch and PR conventions
- Branch naming: feat/<ticket>-<slug>, fix/<ticket>-<slug>
- PR title: <type>: <summary> (<ticket>)
- PR labels: (none)
- Required checks before review: tests, lint, typecheck

## Approvals
- Shared components / design system: (who to ask)
- New routes or API changes: (who to ask)

## Defaults
- Default mode when there is no deadline: standard   <!-- deep | standard | sprint -->
- Coaching intensity: medium                          <!-- high | medium | low -->
- Pace: guided                                        <!-- guided (one step per message, then wait) | express (steps may be batched) -->
