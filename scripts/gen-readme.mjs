// Regenerates README.md and skills/vibe-coding-book/SKILL.md from the book's
// source of truth (book.json + en/meta.json). Re-run whenever chapters change
// so neither one drifts:
//
//   node scripts/gen-readme.mjs
//
// Override BOOK_DIR if the website checkout is not a sibling of this repo.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.resolve(HERE, '..')

// The handbook's MCP server (serverless/premium/mcp.mjs in the website repo).
const MCP_URL = 'https://vibe-coding-mcp.zalt.me/mcp'
const BOOK_DIR =
  process.env.BOOK_DIR ||
  path.resolve(REPO, '../personal-website/src/content/books/vibe-coding')
const SITE = process.env.SITE || 'https://zalt.me'
const REPO_SLUG = process.env.REPO_SLUG || 'Mahmoudz/vibe-coding'

const book = JSON.parse(fs.readFileSync(path.join(BOOK_DIR, 'book.json'), 'utf8'))
const meta = JSON.parse(fs.readFileSync(path.join(BOOK_DIR, 'en', 'meta.json'), 'utf8'))
const base = SITE + book.basePath

// Title/subtitle/tagline come straight from the site's meta.json (source of truth).
// meta.title may carry a "\n" to control the web cover's line break; flatten
// it to one line for the README heading and image alt text.
const TITLE = meta.title.replace(/\s*\n\s*/g, ' ')
const SUBTITLE = meta.subtitle
const TAGLINE = meta.tagline.replace(/\.+$/, '')
const AUTHOR_ROLE = meta.authorRole
// ponytail: career start year hardcoded here too (matches src/data/info.ts);
// revisit if that ever moves to a shared config both repos can read.
const EXPERIENCE_YEARS = new Date().getFullYear() - 2010

// Walk the parts once into a plain list (id/num/stage/blurb/url), then derive
// both the README table and the agent-skill stage list from it, so the two
// can never drift out of sync with each other.
const stages = []
let stageNum = 0
for (const part of book.parts) {
  const p = meta.parts[part.id]
  const chapters = book.chapters.filter((c) => c.part === part.id && !c.hidden)
  if (!chapters.length) continue

  const isIntro = part.id === 'intro'
  stages.push({
    id: part.id,
    num: isIntro ? null : ++stageNum,
    stage: p.stage,
    blurb: p.blurb,
    url: `${base}/${part.id}`,
    // Per-chapter rows, so the agent skill can point at a page rather than a
    // whole stage. Title comes from meta so a retitle flows through here too.
    chapters: chapters.map((c) => {
      const m = meta.chapters[c.slug] || {}
      return {
        slug: c.slug,
        title: m.label ? `${m.label}: ${m.title}` : m.title || c.slug,
        access: c.access,
        url: `${base}/${part.id}/${c.slug}`,
      }
    }),
  })
}

// Scannable table: one row per part (not per chapter), numbered 01-N with the
// Introduction left unnumbered. Part-level links, so adding/renaming/
// reordering chapters inside a part never breaks it.
const toc = ['| # | Chapter | What you walk away with |', '|:---:|:---|:---|']
for (const s of stages) {
  const num = s.num === null ? '' : `**${String(s.num).padStart(2, '0')}**`
  toc.push(`| ${num} | [**${s.stage}**](${s.url}) | ${s.blurb} |`)
}

const published = book.chapters.filter((c) => c.status === 'published').length
const total = book.chapters.filter((c) => !c.hidden).length
const freePages = book.chapters.filter((c) => !c.hidden && c.access === 'free').length
const partCount = book.parts.filter(
  (part) => book.chapters.some((c) => c.part === part.id && !c.hidden),
).length

const badge = (label, msg, color) =>
  `https://img.shields.io/badge/${encodeURIComponent(label)}-${encodeURIComponent(msg)}-${color}`

const readme = `<div align="center">

<img src="${SITE}/images/books/vibe-coding-cover.png" alt="${TITLE}" width="280" />

# ${TITLE}

### ${SUBTITLE}

**A free web book** on building production-grade software with AI, from a plain idea to live, scaling software, using agents like Cursor and Claude Code. No signup, no paywall to start.

${TAGLINE}.

[![Free to read](${badge('read', 'free', '16a34a')})](${base}) [![Web book](${badge('format', 'web book', '111')})](${base}) [![Chapters](${badge('chapters', `${stageNum}`, '2563eb')})](${base}) [![Pages](${badge('pages', `${total}`, '16a34a')})](${base}) [![Prompts](${badge('prompts', '100+', 'f59e0b')})](${base}) [![Discussions](https://img.shields.io/github/discussions/${REPO_SLUG}?color=6d28d9&label=discussions)](../../discussions)

### [Read it free online →](${base})

⭐ **This book has no publisher and no marketing budget. A star is how other developers find it.**

</div>

---

## Start with your agent

Open your own project in your coding agent, then paste this and add what you want to build or fix:

\`\`\`text
Read ${base}/agents.md and https://github.com/${REPO_SLUG}.
Use the book's approach to help me with my project. Install its
skill for this project if my agent supports it. First inspect what
I already have; keep my existing work and instructions. Explain
your next step in plain language and help me carry it out.

What I want to do:
\`\`\`

The agent can use the skill in this conversation immediately; a newly installed skill may require a new session before it is discovered automatically. If you already have a project, you do not need to start over. If you only have an idea, say so.

That is all you have to do. Your agent will offer to set the rest up.

### Or set it up yourself

**1. One line in your agent's instructions.** Add this to your project's \`CLAUDE.md\`, \`AGENTS.md\` or whatever your agent reads, under what is already there:

\`\`\`text
When planning, building, testing or shipping, consult the handbook: ${base}/agents.md
\`\`\`

**2. Optional: connect the MCP server**, so your agent can search and read the book itself. No key needed for free pages. For Claude Code:

\`\`\`bash
claude mcp add --transport http vibe-coding ${MCP_URL}
\`\`\`

Other agents take the same address as an HTTP MCP server.

### Free and premium

[The book](${base}) is free until your app is live: ${freePages} pages that take an idea to a working, tested app, online at your own address. From Architect on, each chapter then ends with premium pages, ${total - freePages} in all, that go deeper: building AI agents, closing security holes, safer releases, running it for real users. You do not need them on day one.

If you bought premium, open [the book page](${base}#agent-mcp) in the browser you bought it in, create your key, and your agent can read those pages through the MCP server too.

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

${toc.join('\n')}

### The shape of it

- The **first half** teaches you to build software like a senior engineer.
- The **second half** teaches you how software stays alive without needing you.
- Every chapter ships with copy-paste-ready prompts, **100+** across the book, so you are never staring at a blank cursor.

## For your AI agent

The prompt above is the easiest path. The [agent instructions](./AGENTS.md) explain how to use the book with an existing or new project, install the skill safely, and handle inaccessible chapters. The [skill](./skills/vibe-coding-book/SKILL.md) gives the agent a workflow and chapter index.

For a manual **project-level** install, copy the entire [skills/vibe-coding-book](./skills/vibe-coding-book) folder into the matching directory inside your own project:

| Agent | Project skill directory |
| --- | --- |
| Claude Code | \`.claude/skills/\` |
| Codex | \`.agents/skills/\` |
| Cursor | \`.cursor/skills/\` |
| GitHub Copilot | \`.github/skills/\` |
| Gemini CLI | \`.gemini/skills/\` |

Create the directory if needed. The result should be, for example, \`.agents/skills/vibe-coding-book/SKILL.md\`. Keep any existing skill or project instructions; compare before updating an existing copy. Restart or reload your agent if it does not discover the skill, then ask it to use \`vibe-coding-book\`.

Other coding agents can read [the skill directly](https://raw.githubusercontent.com/${REPO_SLUG}/main/skills/vibe-coding-book/SKILL.md); ask yours to follow it and use its supported way to save instructions. For a chat-only agent, share the skill link or paste its text and your project context; it can advise you, but cannot inspect or change files without the necessary access. A chapter's **Copy for AI** button can supply free chapter text when the agent cannot open the page. Premium chapter access is separate.

## About the author

I'm Mahmoud Zalt, ${AUTHOR_ROLE}, ${EXPERIENCE_YEARS}+ years building scalable systems. Through [Sistava.com](https://sistava.com) I took a product from concept to production in 3 months using the exact framework this book teaches. More at [zalt.me](${SITE}).

## Want the ready-made system?

Follow the book and, as it earns your trust, you hand your own system more responsibility, until it can build, deploy, and maintain your app with minimal supervision. Building your own is the point: you learn how it works, and you get something shaped exactly for how you build.

If you'd rather start from a working one, there may be a shortcut: the author runs a private, battle-tested system that does what this book describes, and it could be released as its own project.

**Want it? [Vote for it here →](../../discussions/3).** Enough interest and it ships.

## This repo

- **Read the book** at [zalt.me](${base}), free. This repo is the companion, not the book text.
- **Ask and discuss:** every chapter page has its own comment thread, or [open a discussion](../../discussions).
- **Contribute:** spotted an error, an outdated command, or a gap? Open a discussion or a pull request, fixes flow back into the book.

### Inside the book

![A page from inside the book](${SITE}/images/guides/vibe-coding-preview.jpg)

## License

Use anything here to build whatever you want, including commercial products. Just don't resell or redistribute the materials themselves as a standalone product. The book's text is not in this repo and is all rights reserved. See [LICENSE](./LICENSE).

---

<div align="center">

Written by [Mahmoud Zalt](${SITE}) · [zalt.me](${SITE})

</div>

<!-- Generated by scripts/gen-readme.mjs; do not hand-edit. -->
`

fs.writeFileSync(path.join(REPO, 'README.md'), readme)

// Page-level index. A chapter list only lets the agent say "read Architect";
// this lets it say "read this page", which is what the reader actually needs.
const chapterIndex = stages
  .map((s) => {
    // Premium titles stay hidden in every public list, so only their count is shown.
    const rows = s.chapters.filter((c) => c.access !== 'paid').map((c) => `  - ${c.title} — ${c.url}`)
    const premium = s.chapters.length - rows.length
    if (premium) rows.push(`  - ${premium} premium page${premium > 1 ? 's' : ''} — ${s.url}`)
    return `- **${s.stage}**\n${rows.join('\n')}`
  })
  .join('\n')

const skill = `---
name: vibe-coding-book
description: Help a reader apply Vibe Coding with Confidence to their project, find the relevant page, or follow a prompt from the handbook. Use when the reader refers to the book or asks to build using its approach.
---

# ${TITLE}

This ${stageNum}-chapter handbook helps people build and operate software with an AI agent. Read it at ${base}. From Architect on, each chapter ends with premium pages; this skill does not contain or unlock them.

## Help the reader make progress

1. Establish what they want to do. If they gave you a prompt from the book, follow it; if they asked a question, answer it; if they asked for a change, do the work within their scope. Ask only for information you cannot reasonably discover and that blocks the next step.
2. With project access, inspect the relevant instructions, README, files and existing decisions first. Identify the actual project and its maturity; an existing app does not need to be rebuilt to follow the book. Without access, ask for the relevant context and give actionable guidance.
3. Use the page index below to select the most relevant page. When its details matter, read the page or text the reader provided, including the reasoning and prompt, before claiming the book recommends a particular approach. Adapt it to their goal and current project. Follow their instructions and existing project rules; surface material conflicts instead of silently changing prior decisions.
4. Take the next useful step. For a new project, work from setup to a small running foundation, plan, architecture, and incremental building; preserve the reader's ability to jump to a later topic. Prefer a practical baseline for testing, version control, modularity, and security; defer unnecessary complexity.
5. Explain what you did, how you verified it, what remains, and link the relevant page when useful. Use plain language suited to the reader; never assume they are a beginner or require them to follow a rigid sequence.

## When a page is unavailable

The index is a map, not the content. If the book's MCP server is connected, read pages with its \`read_chapter\` tool; premium ones work only with the buyer's key. A premium page may return a web page without its full text; a successful page load does not prove you read it. If you cannot access the relevant material, say so, link it, and offer to work from text the reader chooses to share or from clearly labelled general engineering knowledge. Do not claim to have read it, bypass the paywall, or ask for login credentials. On free pages the reader can use **Copy for AI** to share the text.

## Working with project records

Use the project's existing rules, spec, architecture and decision records when relevant. Update existing records when the task warrants it and the user has authorized the change; do not invent facts or create a collection of empty files. If the reader repeatedly corrects the same issue, suggest a concise rule or skill where useful rather than silently changing standing instructions.

## Where everything is

${chapterIndex}

## Using this well

- Choose the most relevant page and read it when its details matter; if unavailable, follow the fallback above.
- Full table of contents and search: ${base}
- This is reference material. Ground your judgment in it; do not paste walls of it back at them.
`

const skillDir = path.join(REPO, 'skills', 'vibe-coding-book')
fs.mkdirSync(skillDir, { recursive: true })
fs.writeFileSync(path.join(skillDir, 'SKILL.md'), skill)

console.log(`README.md written: ${published}/${total} pages across ${partCount} chapters.`)
console.log(`skills/vibe-coding-book/SKILL.md written: ${stageNum} chapters.`)
