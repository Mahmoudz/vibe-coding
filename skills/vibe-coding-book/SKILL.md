---
name: vibe-coding-book
description: Help a reader apply Vibe Coding with Confidence to their project, find the relevant page, or follow a prompt from the handbook. Use when the reader refers to the book or asks to build using its approach.
---

# Vibe Coding with Confidence

This 15-chapter handbook helps people build and operate software with an AI agent. Read it at https://zalt.me/guides/vibe-coding. From Architect on, each chapter ends with premium pages; this skill does not contain or unlock them.

## Help the reader make progress

1. Establish what they want to do. If they gave you a prompt from the book, follow it; if they asked a question, answer it; if they asked for a change, do the work within their scope. Ask only for information you cannot reasonably discover and that blocks the next step.
2. With project access, inspect the relevant instructions, README, files and existing decisions first. Identify the actual project and its maturity; an existing app does not need to be rebuilt to follow the book. Without access, ask for the relevant context and give actionable guidance.
3. Use the page index below to select the most relevant page. When its details matter, read the page or text the reader provided, including the reasoning and prompt, before claiming the book recommends a particular approach. Adapt it to their goal and current project. Follow their instructions and existing project rules; surface material conflicts instead of silently changing prior decisions.
4. Take the next useful step. For a new project, work from setup to a small running foundation, plan, architecture, and incremental building; preserve the reader's ability to jump to a later topic. Prefer a practical baseline for testing, version control, modularity, and security; defer unnecessary complexity.
5. Explain what you did, how you verified it, what remains, and link the relevant page when useful. Use plain language suited to the reader; never assume they are a beginner or require them to follow a rigid sequence.

## When a page is unavailable

The index is a map, not the content. If the book's MCP server is connected, read pages with its `read_chapter` tool; premium ones work only with the buyer's key. A premium page may return a web page without its full text; a successful page load does not prove you read it. If you cannot access the relevant material, say so, link it, and offer to work from text the reader chooses to share or from clearly labelled general engineering knowledge. Do not claim to have read it, bypass the paywall, or ask for login credentials. On free pages the reader can use **Copy for AI** to share the text.

## Working with project records

Use the project's existing rules, spec, architecture and decision records when relevant. Update existing records when the task warrants it and the user has authorized the change; do not invent facts or create a collection of empty files. If the reader repeatedly corrects the same issue, suggest a concise rule or skill where useful rather than silently changing standing instructions.

## Where everything is

- **Introduction**
  - Preface — https://zalt.me/guides/vibe-coding/intro/start-here
  - How to Read Me — https://zalt.me/guides/vibe-coding/intro/how-to-read
  - About the Author — https://zalt.me/guides/vibe-coding/intro/the-author
  - Colophon — https://zalt.me/guides/vibe-coding/intro/colophon
- **Set Up**
  - Workspace: From a Blank Computer to a Working Agent — https://zalt.me/guides/vibe-coding/setup/set-up-your-workspace
  - Your Computer: Keep It, Upgrade It, or Rent One — https://zalt.me/guides/vibe-coding/setup/your-computer
  - Agent: Meeting Your AI — https://zalt.me/guides/vibe-coding/setup/meet-your-ai-agent
  - Rules: Correct Your Agent Once — https://zalt.me/guides/vibe-coding/setup/agent-rules
  - Existing Code: If You Already Started — https://zalt.me/guides/vibe-coding/setup/existing-code
  - Components: The Building Blocks — https://zalt.me/guides/vibe-coding/setup/the-pieces-of-an-app
  - Where It Runs: Website, Phone, Desktop or Extension — https://zalt.me/guides/vibe-coding/setup/web-phone-or-desktop
  - Stack: What to Build It With — https://zalt.me/guides/vibe-coding/setup/choosing-your-stack
  - Scaffolding: Blank Screen to Running App — https://zalt.me/guides/vibe-coding/setup/scaffolding
  - Version Control: Never Losing Work — https://zalt.me/guides/vibe-coding/setup/version-control
  - Secrets: Handling Keys and Config — https://zalt.me/guides/vibe-coding/setup/secrets-and-config
  - Files: What Each One Is For — https://zalt.me/guides/vibe-coding/setup/files-and-formats
  - Remote: Backing Up to a Remote — https://zalt.me/guides/vibe-coding/setup/remote-repository
  - Open Source: Use What Others Give Away — https://zalt.me/guides/vibe-coding/setup/open-source
  - Laptop or Cloud: Where Your Agent Does Its Work — https://zalt.me/guides/vibe-coding/setup/where-your-agent-works
- **Plan**
  - Demand: Find Out If Anyone Wants It — https://zalt.me/guides/vibe-coding/plan/is-it-wanted
  - Requirements: Turn Your Idea Into a List — https://zalt.me/guides/vibe-coding/plan/gathering-requirements
  - MVP: Cutting Scope to the MVP — https://zalt.me/guides/vibe-coding/plan/scoping-your-mvp
  - Build or Buy: Build It, Pay for It, or Take It Free — https://zalt.me/guides/vibe-coding/plan/build-buy-or-reuse
  - Monthly Cost: The Whole Bill Before You Build — https://zalt.me/guides/vibe-coding/plan/what-it-will-cost
  - Data Model: Planning Your App's Data — https://zalt.me/guides/vibe-coding/plan/modeling-your-data
  - NFRs: The Hidden Requirements — https://zalt.me/guides/vibe-coding/plan/non-functional-requirements
  - Screens: Sketch Your Screens and Flows — https://zalt.me/guides/vibe-coding/plan/sketch-your-screens
  - Spec: Write It Down, Then Attack It — https://zalt.me/guides/vibe-coding/plan/writing-the-spec
- **Architect**
  - Modularity: Set Up a Modular Foundation — https://zalt.me/guides/vibe-coding/architect/modular-foundation
  - Structure: Where Everything Lives — https://zalt.me/guides/vibe-coding/architect/folder-structure
  - Layers: Screens Call Logic, Logic Calls Data — https://zalt.me/guides/vibe-coding/architect/boundaries-and-layers
  - API Design: Contracts That Last — https://zalt.me/guides/vibe-coding/architect/api-design
  - Handoff: Teaching the AI the Layout — https://zalt.me/guides/vibe-coding/architect/architecture-handoff
  - Configuration: The Knobs You Will Turn — https://zalt.me/guides/vibe-coding/architect/configuration
  - Docs: Writing for Humans and AI — https://zalt.me/guides/vibe-coding/architect/documentation
  - 3 premium pages — https://zalt.me/guides/vibe-coding/architect
- **Build**
  - Guardrails: Catching Bugs Early — https://zalt.me/guides/vibe-coding/build/guardrails
  - Prompting: Instructing the Agent Well — https://zalt.me/guides/vibe-coding/build/prompting
  - First Feature: Build One That Really Saves Data — https://zalt.me/guides/vibe-coding/build/your-first-real-feature
  - Increments: Working in Small Steps — https://zalt.me/guides/vibe-coding/build/working-in-small-steps
  - Visual Work: Show the Look, Don't Describe It — https://zalt.me/guides/vibe-coding/build/directing-visual-work
  - Context: Keeping the Agent Smart — https://zalt.me/guides/vibe-coding/build/context-engineering
  - Dependencies: Use Other People's Code Safely — https://zalt.me/guides/vibe-coding/build/dependencies
  - Code Review: Read the Risky Changes, Use Every One — https://zalt.me/guides/vibe-coding/build/reviewing-the-agents-code
  - Reading Code: Read Code Without Drowning in It — https://zalt.me/guides/vibe-coding/build/reading-code
  - Code Quality: Code You Can Still Change Later — https://zalt.me/guides/vibe-coding/build/code-quality
  - 2 premium pages — https://zalt.me/guides/vibe-coding/build
- **Debug**
  - Stack Traces: Reading What Broke — https://zalt.me/guides/vibe-coding/debug/stack-traces
  - Silent Bugs: When the App Runs but It's Wrong — https://zalt.me/guides/vibe-coding/debug/silent-bugs
  - Bisecting: Finding What Broke It — https://zalt.me/guides/vibe-coding/debug/bisecting
  - Verification: Is It Actually Fixed? — https://zalt.me/guides/vibe-coding/debug/verifying-fixes
  - Rollback: Reverting Safely — https://zalt.me/guides/vibe-coding/debug/rollback
  - Escalation: Getting Unstuck — https://zalt.me/guides/vibe-coding/debug/getting-unstuck
  - 2 premium pages — https://zalt.me/guides/vibe-coding/debug
- **Test**
  - Why Test: When AI Writes the Code — https://zalt.me/guides/vibe-coding/test/testing-and-qa
  - Unit & Integration: The Pieces and Their Seams — https://zalt.me/guides/vibe-coding/test/unit-and-integration-tests
  - Test Data: Fake Data and Fake Services — https://zalt.me/guides/vibe-coding/test/test-data-and-mocking
  - End-to-End: The Whole Flow, Like a User — https://zalt.me/guides/vibe-coding/test/end-to-end-tests
  - Visual: Catching What the Eye Sees — https://zalt.me/guides/vibe-coding/test/visual-and-snapshot-tests
  - TDD: Writing the Test First — https://zalt.me/guides/vibe-coding/test/test-driven-development
  - Manual QA: The Human Pass — https://zalt.me/guides/vibe-coding/test/manual-and-exploratory-qa
  - CI: Running Tests on Every Push — https://zalt.me/guides/vibe-coding/test/continuous-integration
  - 3 premium pages — https://zalt.me/guides/vibe-coding/test
- **Harden**
  - Flow: Designing How It Flows — https://zalt.me/guides/vibe-coding/harden/designing-the-flow
  - Interface: How It Looks and Feels — https://zalt.me/guides/vibe-coding/harden/designing-the-interface
  - Login Choice: Who Keeps Your Users' Passwords — https://zalt.me/guides/vibe-coding/harden/choosing-a-login
  - Ownership: Whose Data Is It — https://zalt.me/guides/vibe-coding/harden/whose-data-is-it
  - Login: Let People Log In — https://zalt.me/guides/vibe-coding/harden/data-accounts-and-payments
  - First Payment: Your First Test Payment — https://zalt.me/guides/vibe-coding/harden/first-test-payment
  - File Uploads: Let People Add Photos and Files — https://zalt.me/guides/vibe-coding/harden/letting-people-upload-files
  - Email: Send Email Without Landing in Spam — https://zalt.me/guides/vibe-coding/harden/sending-email-and-notifications
  - Migrations: Changing the Database Safely — https://zalt.me/guides/vibe-coding/harden/database-migrations
  - Reliability: Handling Failure Gracefully — https://zalt.me/guides/vibe-coding/harden/making-it-reliable
  - Refactoring: Clean Up by Deleting — https://zalt.me/guides/vibe-coding/harden/refactoring
  - 3 premium pages — https://zalt.me/guides/vibe-coding/harden
- **Agentify**
  - Model Calls: Talking to a Model — https://zalt.me/guides/vibe-coding/amplify/talking-to-a-model
  - Choosing a Model: Let Your Own Examples Pick the Model — https://zalt.me/guides/vibe-coding/amplify/choosing-a-model
  - Prompt Files: Managed Like Code, Stored Like Docs — https://zalt.me/guides/vibe-coding/amplify/managing-prompts
  - AI Agents: Agents in Your Product — https://zalt.me/guides/vibe-coding/amplify/agents-in-your-product
  - Agent Frameworks: Your Own Loop or a Framework — https://zalt.me/guides/vibe-coding/amplify/agent-frameworks
  - 14 premium pages — https://zalt.me/guides/vibe-coding/amplify
- **Automate**
  - Home: One Place for Everything — https://zalt.me/guides/vibe-coding/ai-os/os-first
  - Roles: Give Each Agent a Job and a File — https://zalt.me/guides/vibe-coding/ai-os/configuring-agents
  - Tools: Let Your Agent Look Instead of Guess — https://zalt.me/guides/vibe-coding/ai-os/agent-tools
  - 6 premium pages — https://zalt.me/guides/vibe-coding/ai-os
- **Secure**
  - Why Secure: Working Code Isn't Safe Code — https://zalt.me/guides/vibe-coding/secure/security
  - Attack Surface: Where They'll Get In — https://zalt.me/guides/vibe-coding/secure/attack-surface
  - 13 premium pages — https://zalt.me/guides/vibe-coding/secure
- **Protect**
  - Responsibility: You Own What You Collect — https://zalt.me/guides/vibe-coding/protect/owning-user-data
  - 5 premium pages — https://zalt.me/guides/vibe-coding/protect
- **Ship**
  - Hosting: Pick a Host by Who Will Look After It — https://zalt.me/guides/vibe-coding/ship/choosing-a-host
  - Big Clouds: When AWS, Google or Azure Makes Sense — https://zalt.me/guides/vibe-coding/ship/the-big-clouds
  - Deployment: Go Live, and Know How to Undo It — https://zalt.me/guides/vibe-coding/ship/deploying-to-production
  - Your Own Server: Run Your App on a Server You Rent — https://zalt.me/guides/vibe-coding/ship/deploying-to-your-own-server
  - Domains: Your Real Address and the Padlock — https://zalt.me/guides/vibe-coding/ship/domains-dns-and-tls
  - Being found: Get Found by Search Engines and AI Agents — https://zalt.me/guides/vibe-coding/ship/being-found
  - First Users: Bring In Ten People and Watch Them — https://zalt.me/guides/vibe-coding/ship/your-first-users
  - Changelog: Show Users You Keep Improving — https://zalt.me/guides/vibe-coding/ship/changelog-and-roadmap
  - 12 premium pages — https://zalt.me/guides/vibe-coding/ship
- **Operate**
  - Logging: Leaving a Trail — https://zalt.me/guides/vibe-coding/operate/logging
  - 12 premium pages — https://zalt.me/guides/vibe-coding/operate
- **Measure**
  - Measuring: Know Which Question You Are Asking — https://zalt.me/guides/vibe-coding/measure/what-to-measure-first
  - 8 premium pages — https://zalt.me/guides/vibe-coding/measure
- **Scale**
  - Bottlenecks: Finding the Limits — https://zalt.me/guides/vibe-coding/scale/bottlenecks
  - Expertise: When to Call a Pro — https://zalt.me/guides/vibe-coding/scale/when-to-call-a-pro
  - What Next: Beyond the Software — https://zalt.me/guides/vibe-coding/scale/beyond-the-software
  - 4 premium pages — https://zalt.me/guides/vibe-coding/scale

## Using this well

- Choose the most relevant page and read it when its details matter; if unavailable, follow the fallback above.
- Full table of contents and search: https://zalt.me/guides/vibe-coding
- This is reference material. Ground your judgment in it; do not paste walls of it back at them.
