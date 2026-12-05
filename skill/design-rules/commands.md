# Suggesting commands

A builder can't use a quick command they don't know exists. So the agent **offers
the right command at the right moment**, in one line, and the builder decides. This
applies at every stage.

The names below are Claude Code's. Another harness has its own: look at what the
current one offers and map each moment to its nearest equivalent. If a command isn't
available in the current harness (for example a terminal-only dialog), don't suggest
it; name the app's own control, or leave it out.

## How to suggest

- **One command, one line, one reason:** "Context is long and the topic is changing:
  `/compact` keeps the decisions and frees space." Put it at the end of the answer.
- **At most one suggestion per turn**, and none while the builder is mid-decision.
- **Once per reason.** If the builder passes it over, don't offer it again unless the
  situation changed.
- **Commands the builder must type themselves** (`/ship`, `/steward`, anything that
  starts a billed cloud review) are named, never run by the agent: "type `/ship`".
- **Never suggest a command to avoid a gate.** Nothing here replaces "build".
- A command the agent runs itself (a check, a build tool) is not a suggestion; it
  follows the phases in SKILL.md.

## Moments and commands

| Moment | Suggest | Why, in a line |
|---|---|---|
| Starting a new project with no agent notes | `/init` | Creates the project notes file the agent reads each session. Merge it with the existing `AGENTS.md`, don't replace it |
| Coming back to unfinished work | `/resume` | Picks up the earlier conversation instead of re-explaining |
| Context long, same task continues | `/compact` | Keeps the decisions, frees room |
| A new, unrelated task starts | `/clear` | Starts clean so the old task doesn't bleed in |
| A build went the wrong way | `/rewind` | Returns to an earlier point of the conversation and files |
| The builder asks what they can run, or seems unsure how to proceed | the harness's command list (`/help`) | Shows what exists |
| Drafting something large or unclear | plan mode | Lets the agent think and propose without changing files |
| After a build, before a commit | `/code-review`, or `/simplify` for cleanups | A second look for bugs and repetition before it ships |
| The change touches sign-in, data or secrets | `/security-review` | Checks the diff for security problems |
| The agent keeps asking permission for the same safe commands | `/fewer-permission-prompts` | Adds a short allowlist so the flow isn't interrupted |
| The builder wants to see the app run | `/run` | Starts it and drives it, so a change is seen working |
| A full check is due (`check-budget.md`) | `/loop` or `/schedule` | Repeats or schedules it instead of remembering it |
| Work is ready to commit | `/ship` | Commits, pushes and opens a PR. The builder types it |
| A PR is open and CI or reviews need handling | `/steward` | Watches it and handles failures and comments. The builder types it |
| Limits are low, or the session feels heavy | the harness's context and usage views (`/context`, `/usage`) | Shows where the budget went before choosing what to defer |
| The task is design-heavy or read-only | `/model` | A stronger model for design, a lighter one for reading and search |

## Extras if installed

Plugins and skills the builder has added (design critique, accessibility audit,
type and spacing helpers) may be suggested at **Audit** or **Check** as a second
opinion. They never override the rules in `rules/`; if one disagrees with a rule,
name the rule and ask (SKILL.md, "When a rule is wrong").

## At session start (optional)

When a session starts in a project, and only if it was not asked something specific
first, one line is enough: the stage, what is owed in the ledger, and the one command
most useful right now.
