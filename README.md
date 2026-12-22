<div align="center">

<img src="https://zalt.me/images/books/vibe-coding-cover.png" alt="Vibe Coding with Confidence" width="280" />

# Vibe Coding with Confidence

### The Vibecoder's Handbook, from idea to production

**A free web book** on building production-grade software with AI, from a plain idea to live, scaling software, using agents like Cursor and Claude Code. No signup, no paywall to start.

Build Reliable Apps That Survive Production.

[![Free to read](https://img.shields.io/badge/read-free-16a34a)](https://zalt.me/guides/vibe-coding) [![Web book](https://img.shields.io/badge/format-web%20book-111)](https://zalt.me/guides/vibe-coding) [![Chapters](https://img.shields.io/badge/chapters-15-2563eb)](https://zalt.me/guides/vibe-coding) [![Pages](https://img.shields.io/badge/pages-181-16a34a)](https://zalt.me/guides/vibe-coding) [![Prompts](https://img.shields.io/badge/prompts-100%2B-f59e0b)](https://zalt.me/guides/vibe-coding) [![Discussions](https://img.shields.io/github/discussions/Mahmoudz/vibe-coding?color=6d28d9&label=discussions)](../../discussions)

### [Read it free online →](https://zalt.me/guides/vibe-coding)

⭐ **This book has no publisher and no marketing budget. A star is how other developers find it.**

</div>

---

## Start with your agent

Open your own project in your coding agent, then paste this and add what you want to build or fix:

```text
Read https://zalt.me/guides/vibe-coding/agents.md and https://github.com/Mahmoudz/vibe-coding.
Use the book's approach to help me with my project. Install its
skill for this project if my agent supports it. First inspect what
I already have; keep my existing work and instructions. Explain
your next step in plain language and help me carry it out.

What I want to do:
```

The agent can use the skill in this conversation immediately; a newly installed skill may require a new session before it is discovered automatically. If you already have a project, you do not need to start over. If you only have an idea, say so.

That is all you have to do. Your agent will offer to set the rest up.

### Or set it up yourself

**1. One line in your agent's instructions.** Add this to your project's `CLAUDE.md`, `AGENTS.md` or whatever your agent reads, under what is already there:

```text
When planning, building, testing or shipping, consult the handbook: https://zalt.me/guides/vibe-coding/agents.md
```

**2. Optional: connect the MCP server**, so your agent can search and read the book itself. No key needed for free pages. For Claude Code:

```bash
claude mcp add --transport http vibe-coding https://vibe-coding-mcp.zalt.me/mcp
```

Other agents take the same address as an HTTP MCP server.

### Free and premium

[The book](https://zalt.me/guides/vibe-coding) is free until your app is live: 94 pages that take an idea to a working, tested app, online at your own address. From Architect on, each chapter then ends with premium pages, 87 in all, that go deeper: building AI agents, closing security holes, safer releases, running it for real users. You do not need them on day one.

If you bought premium, open [the book page](https://zalt.me/guides/vibe-coding#agent-mcp) in the browser you bought it in, create your key, and your agent can read those pages through the MCP server too.

This repository is the book's companion: it contains an agent skill, instructions, and a discussion board. The skill is guidance, not access to paid pages or a complete starter application.

## Why this exists

Getting AI to write code is easy. Keeping the app alive after is the hard part: the agent forgets what it built last week, context drifts mid-session, it loops on the same bug, or it ships code that works but isn't safe. None of that is an AI problem, it's **software engineering at ten times the speed, with nobody enforcing the discipline that used to come from typing every line yourself.**

A prompt only tells the AI what to do next. It doesn't give it memory, architecture, tests, deployment, or a line between what it can decide alone and what needs you. I spent over a decade writing software by hand, then the last few years building almost everything with AI, and after the first few large AI-built projects broke in the same predictable ways, I wrote down what worked. **That became the 15 stages in this book, the same order I now run on every build.**

## Who it's for

Anyone who wants to build their own app with AI and keep it running. Find yourself here:

- **You are new to software.** Start at the beginning. No degree and no code needed.
- **You tried, and it fell apart.** You got a demo, then it broke or never got finished. See what was missing.
- **You have an idea or a business, and no developer.** Learn what to build, what it costs, and when to call a professional.
- **You are a developer filling in the other half.** Frontend to backend, or backend to product.
- **You are an engineer new to AI.** Get output you can trust from agents, alone or with a team.
- **You took over an app you did not write.** Understand it, make it safe, then change it.
- **Your app is growing and it hurts.** Go to Operate, Measure and Scale.
- **You want AI agents, or a business that runs itself.** Go straight to Agentify and Automate.

The lessons come from building [Sistava](https://sistava.com), an AI agent platform. What you build with them is up to you.

If all you need is a landing page, you do not need this book.

## What's inside

[![Watch the trailer](https://img.youtube.com/vi/oSfCZ2kIglk/maxresdefault.jpg)](https://www.youtube.com/watch?v=oSfCZ2kIglk)

[**▶ Watch the trailer on YouTube**](https://www.youtube.com/watch?v=oSfCZ2kIglk) · the complete arc, chapter by chapter, below:

| # | Chapter | What you walk away with |
|:---:|:---|:---|
|  | [**Introduction**](https://zalt.me/guides/vibe-coding/intro) | What this book is, how to read it, and who wrote it, the on-ramp before chapter one. |
| **01** | [**Set Up**](https://zalt.me/guides/vibe-coding/setup) | Set up your machine, your agent, and your stack, then get a real app booting and safely saved before you plan a single feature. |
| **02** | [**Plan**](https://zalt.me/guides/vibe-coding/plan) | Turn a vague idea into a clear, buildable spec before your AI agent writes a single line. |
| **03** | [**Architect**](https://zalt.me/guides/vibe-coding/architect) | Lay out a modular codebase your AI agent can actually navigate, extend, and not wreck. |
| **04** | [**Build**](https://zalt.me/guides/vibe-coding/build) | Direct your agent through small, reviewable slices, then learn to read and judge what it wrote. |
| **05** | [**Debug**](https://zalt.me/guides/vibe-coding/debug) | Read stack traces, break agent loops, bisect regressions, and roll back safely when it breaks. |
| **06** | [**Test**](https://zalt.me/guides/vibe-coding/test) | Lock the app behind tests so you can change it fast without breaking what worked. |
| **07** | [**Harden**](https://zalt.me/guides/vibe-coding/harden) | Round out the real product: interface, accounts, data changes, reliability, and clean code. |
| **08** | [**Agentify**](https://zalt.me/guides/vibe-coding/amplify) | Put AI inside your product: model calls, tools, your own data, memory, people in the loop, evals, and agents that hold up when strangers use them. |
| **09** | [**Automate**](https://zalt.me/guides/vibe-coding/ai-os) | Give your agents a real operating system: memory, tools, scheduling, and guardrails, not one-off chats. |
| **10** | [**Secure**](https://zalt.me/guides/vibe-coding/secure) | Learn what to protect and how to make your AI lock it down. No security degree required. |
| **11** | [**Protect**](https://zalt.me/guides/vibe-coding/protect) | The moment you have real users, their data is your responsibility. Do it right. |
| **12** | [**Ship**](https://zalt.me/guides/vibe-coding/ship) | Deploy to real infrastructure with environments, CI/CD, GitOps, and releases you can roll back. |
| **13** | [**Operate**](https://zalt.me/guides/vibe-coding/operate) | Keep it alive: logging, backups, observability, alerting, incidents, and the bill. |
| **14** | [**Measure**](https://zalt.me/guides/vibe-coding/measure) | Find out whether people get what they came for: grade AI answers on real traffic, tie changes to results, and let what you learn feed the next plan. |
| **15** | [**Scale**](https://zalt.me/guides/vibe-coding/scale) | Grow it to handle real traffic and data without blowing the budget or the database. |

### The shape of it

- The **first half** teaches you to build software like a senior engineer.
- The **second half** teaches you how software stays alive without needing you.
- Every chapter ships with copy-paste-ready prompts, **100+** across the book, so you are never staring at a blank cursor.

## For your AI agent

The prompt above is the easiest path. The [agent instructions](./AGENTS.md) explain how to use the book with an existing or new project, install the skill safely, and handle inaccessible chapters. The [skill](./skills/vibe-coding-book/SKILL.md) gives the agent a workflow and chapter index.

For a manual **project-level** install, copy the entire [skills/vibe-coding-book](./skills/vibe-coding-book) folder into the matching directory inside your own project:

| Agent | Project skill directory |
| --- | --- |
| Claude Code | `.claude/skills/` |
| Codex | `.agents/skills/` |
| Cursor | `.cursor/skills/` |
| GitHub Copilot | `.github/skills/` |
| Gemini CLI | `.gemini/skills/` |

Create the directory if needed. The result should be, for example, `.agents/skills/vibe-coding-book/SKILL.md`. Keep any existing skill or project instructions; compare before updating an existing copy. Restart or reload your agent if it does not discover the skill, then ask it to use `vibe-coding-book`.

Other coding agents can read [the skill directly](https://raw.githubusercontent.com/Mahmoudz/vibe-coding/main/skills/vibe-coding-book/SKILL.md); ask yours to follow it and use its supported way to save instructions. For a chat-only agent, share the skill link or paste its text and your project context; it can advise you, but cannot inspect or change files without the necessary access. A chapter's **Copy for AI** button can supply free chapter text when the agent cannot open the page. Premium chapter access is separate.

## About the author

I'm Mahmoud Zalt, Principal AI Architect, 16+ years building scalable systems. Through [Sistava.com](https://sistava.com) I took a product from concept to production in 3 months using the exact framework this book teaches. More at [zalt.me](https://zalt.me).

## Want the ready-made system?

Follow the book and, as it earns your trust, you hand your own system more responsibility, until it can build, deploy, and maintain your app with minimal supervision. Building your own is the point: you learn how it works, and you get something shaped exactly for how you build.

If you'd rather start from a working one, there may be a shortcut: the author runs a private, battle-tested system that does what this book describes, and it could be released as its own project.

**Want it? [Vote for it here →](../../discussions/3).** Enough interest and it ships.

## This repo

- **Read the book** at [zalt.me](https://zalt.me/guides/vibe-coding), free. This repo is the companion, not the book text.
- **Ask and discuss:** every chapter page has its own comment thread, or [open a discussion](../../discussions).
- **Contribute:** spotted an error, an outdated command, or a gap? Open a discussion or a pull request, fixes flow back into the book.

### Inside the book

![A page from inside the book](https://zalt.me/images/guides/vibe-coding-preview.jpg)

## License

Use anything here to build whatever you want, including commercial products. Just don't resell or redistribute the materials themselves as a standalone product. The book's text is not in this repo and is all rights reserved. See [LICENSE](./LICENSE).

---

<div align="center">

Written by [Mahmoud Zalt](https://zalt.me) · [zalt.me](https://zalt.me)

</div>

<!-- Generated by scripts/gen-readme.mjs; do not hand-edit. -->
