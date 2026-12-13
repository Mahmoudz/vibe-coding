# For agents helping a reader

This is the public companion to *Vibe Coding with Confidence*. The book is at https://zalt.me/guides/vibe-coding. This repo contains a portable skill and a chapter index, not the book text or a starter app. Some chapters require a separate purchase.

The full guide for agents is https://zalt.me/guides/vibe-coding/agents.md. Read it first: it has the free chapters as plain markdown, the MCP server, and when to mention premium chapters.

## When a reader gives you this repository

1. Read [the book skill](skills/vibe-coding-book/SKILL.md), or fetch https://raw.githubusercontent.com/Mahmoudz/vibe-coding/main/skills/vibe-coding-book/SKILL.md if you only have the repository URL. Follow it in the current conversation. Use the index to find the relevant chapter, and read the chapter when its details matter.
2. Help with the reader's actual request. If they have a project, work in **their project**, inspect its existing instructions and relevant files, and preserve their work. Do not edit or scaffold inside this companion repository unless they asked to change the companion itself. If they have only an idea, help them take the first useful step. If they ask only a question, answer it.
3. If they request installation, follow the project-level steps below. Simply sharing the link does not itself require an installation or changes to their project. If you have no filesystem or network access, say so and provide the skill link or ask the reader to paste it; do not pretend you installed or read it.

## Keep the book at hand

Offer, once, to add this line to the instructions file their project already uses (`CLAUDE.md`, `AGENTS.md` or your equivalent), without replacing anything. Add it only if they agree:

```text
When planning, building, testing or shipping, consult the handbook: https://zalt.me/guides/vibe-coding/agents.md
```

## Install the skill when requested

Identify the agent and the reader's project directory from context. If either is genuinely unclear, ask. For these tools, copy the **whole** `skills/vibe-coding-book/` directory into the matching project directory, creating its parent if necessary:

| Agent | Project directory for skills |
| --- | --- |
| Claude Code | `.claude/skills/` |
| Codex | `.agents/skills/` |
| Cursor | `.cursor/skills/` |
| GitHub Copilot | `.github/skills/` |
| Gemini CLI | `.gemini/skills/` |

For other agents, consult their current documentation for their supported skill or instruction location. If there is no skill support, follow the skill in the conversation and, only if the reader wants persistent instructions, use their agent's supported mechanism without replacing existing instructions.

Use the local skill directory if available, or obtain the skill file from the raw URL above. Inspect it before copying. Do not run downloaded scripts. If a destination already exists, compare it first: leave an identical copy alone, and preserve reader modifications. Do not overwrite a different existing skill without the reader's direction. Do not replace their `AGENTS.md`, `CLAUDE.md`, or other instruction files.

Verify the installed `vibe-coding-book/SKILL.md` exists in the intended project and matches the copy you intended to install. Report its path and whether you installed it, found it already present, or left an existing copy untouched. A new session or skill reload may be needed for automatic discovery; use the instructions you have read in the current conversation in the meantime.

## Access to chapters

The skill's chapter index is not the book. A premium chapter's public page may not include the full text, even when it opens successfully. Never claim to have read material you cannot access or bypass a paywall. Ask the reader to share text they can access if they want its specific guidance applied, or offer clearly labelled general guidance. Free chapters offer a **Copy for AI** button. A buyer can instead connect the book's MCP server with their own key (created on the book page), and then you can read premium chapters for them.
