# fde-feature-flow

An agent skill for forward deployed engineers. It takes one ticket through phased work with
gates: intake → business (PO/BA) → codebase audit → tech design → prototype → build → close-out.
A live HTML tracker per ticket (`.fde/<ticket>/tracker.html` + `state.js`) shows progress and doubles as memory across sessions.

![Tracker with demo data](docs/tracker.png)

*Demo data only.*

## Install

```sh
npx skills add Hassannzidan/fde-feature-flow
```

Manual install, Windows junctions, other agents and a bootstrap prompt for agents
without skill support: see [INSTALL.md](INSTALL.md).

## Trigger

Just talk about a ticket, for example:

- `let's start this ticket: <GitHub / Jira / Linear link>`
- `pick up ABC-42`
- `where were we on #123`
- `open the tracker`
- `نبدأ في التاسك #123`

## Personal settings

Your language, weekend, ticket systems, branch conventions and coaching level live in
`~/.fde/profile.md`, never in this repo. See
[`assets/profile.template.md`](assets/profile.template.md).

## Version and license

Version 2.1.0. See [CHANGELOG.md](CHANGELOG.md). MIT licensed, see [LICENSE](LICENSE).
