---
name: vibe-coding-book
description: Help a reader apply Vibe Coding with Confidence to their project, find the relevant chapter, or follow a prompt from the handbook. Use when the reader refers to the book or asks to build using its approach.
---

# Vibe Coding with Confidence

This 15-stage handbook helps people build and operate software with an AI agent. Read it at https://zalt.me/guides/vibe-coding. Some later chapters are premium; this skill does not contain or unlock them.

## Help the reader make progress

1. Establish what they want to do. If they gave you a chapter prompt, follow it; if they asked a question, answer it; if they asked for a change, do the work within their scope. Ask only for information you cannot reasonably discover and that blocks the next step.
2. With project access, inspect the relevant instructions, README, files and existing decisions first. Identify the actual project and its maturity; an existing app does not need to be rebuilt to follow the book. Without access, ask for the relevant context and give actionable guidance.
3. Use the chapter index below to select the most relevant page. When its details matter, read the page or text the reader provided, including the reasoning and prompt, before claiming the book recommends a particular approach. Adapt it to their goal and current project. Follow their instructions and existing project rules; surface material conflicts instead of silently changing prior decisions.
4. Take the next useful step. For a new project, work from setup to a small running foundation, plan, architecture, and incremental building; preserve the reader's ability to jump to a later topic. Prefer a practical baseline for testing, version control, modularity, and security; defer unnecessary complexity.
5. Explain what you did, how you verified it, what remains, and link the relevant chapter when useful. Use plain language suited to the reader; never assume they are a beginner or require them to follow a rigid sequence.

## When a chapter is unavailable

The index is a map, not the chapter content. If the book's MCP server is connected, read chapters with its `read_chapter` tool; premium ones work only with the buyer's key. A premium page may return a web page without its full text; a successful page load does not prove you read the chapter. If you cannot access the relevant material, say so, link it, and offer to work from text the reader chooses to share or from clearly labelled general engineering knowledge. Do not claim to have read it, bypass the paywall, or ask for login credentials. On free chapters the reader can use **Copy for AI** to share the text.

## Working with project records

Use the project's existing rules, spec, architecture and decision records when relevant. Update existing records when the task warrants it and the user has authorized the change; do not invent facts or create a collection of empty files. If the reader repeatedly corrects the same issue, suggest a concise rule or skill where useful rather than silently changing standing instructions.

## Where everything is

- **Introduction**
  - Preface — https://zalt.me/guides/vibe-coding/intro/start-here
  - How to Read Me — https://zalt.me/guides/vibe-coding/intro/how-to-read
  - About the Author — https://zalt.me/guides/vibe-coding/intro/the-author
  - Colophon — https://zalt.me/guides/vibe-coding/intro/colophon
- **Set Up**
  - Workspace: Let's Start Vibe Coding — https://zalt.me/guides/vibe-coding/setup/set-up-your-workspace
  - Agent: Meeting Your AI — https://zalt.me/guides/vibe-coding/setup/meet-your-ai-agent
  - The System: What You Are Really Building — https://zalt.me/guides/vibe-coding/setup/the-system
  - Rules: How the Agent Should Behave — https://zalt.me/guides/vibe-coding/setup/agent-rules
  - Existing Code: If You Already Started — https://zalt.me/guides/vibe-coding/setup/existing-code
  - Platform: What You Are Actually Building — https://zalt.me/guides/vibe-coding/setup/choosing-your-platform
  - Stack: What to Build It With — https://zalt.me/guides/vibe-coding/setup/choosing-your-stack
  - Database Type: Which Database You Need — https://zalt.me/guides/vibe-coding/setup/choosing-a-database
  - Scaffolding: Blank Screen to Running App — https://zalt.me/guides/vibe-coding/setup/scaffolding
  - Version Control: Never Losing Work — https://zalt.me/guides/vibe-coding/setup/version-control
  - Secrets: Handling Keys and Config — https://zalt.me/guides/vibe-coding/setup/secrets-and-config
  - Remote: Backing Up to a Remote — https://zalt.me/guides/vibe-coding/setup/remote-repository
  - Dependencies: Living on Others' Code — https://zalt.me/guides/vibe-coding/setup/dependencies
- **Plan**
  - Requirements: Convert Ideas to Specs — https://zalt.me/guides/vibe-coding/plan/gathering-requirements
  - MVP: Cutting Scope to the MVP — https://zalt.me/guides/vibe-coding/plan/scoping-your-mvp
  - Components: The Building Blocks — https://zalt.me/guides/vibe-coding/plan/the-pieces-of-an-app
  - Data Model: Planning Your App's Data — https://zalt.me/guides/vibe-coding/plan/modeling-your-data
  - NFRs: The Hidden Requirements — https://zalt.me/guides/vibe-coding/plan/non-functional-requirements
  - Screens: Sketch Your Screens and Flows — https://zalt.me/guides/vibe-coding/plan/sketch-your-screens
  - Spec: Writing It All Down — https://zalt.me/guides/vibe-coding/plan/writing-the-spec
- **Architect**
  - Modularity: Setup a Modular Foundation — https://zalt.me/guides/vibe-coding/architect/modular-foundation
  - Structure: Where Everything Lives — https://zalt.me/guides/vibe-coding/architect/folder-structure
  - Coupling: Keeping Pieces Independent — https://zalt.me/guides/vibe-coding/architect/coupling-and-cohesion
  - Layers: Drawing the Boundaries — https://zalt.me/guides/vibe-coding/architect/boundaries-and-layers
  - API Design: Contracts That Last — https://zalt.me/guides/vibe-coding/architect/api-design
  - Integrations: Wrap the Services You Depend On — https://zalt.me/guides/vibe-coding/architect/third-party-boundaries
  - Conventions: Naming Things Consistently — https://zalt.me/guides/vibe-coding/architect/conventions-and-naming
  - Configuration: The Knobs You Will Turn — https://zalt.me/guides/vibe-coding/architect/configuration
  - Enforcement: Make the Wrong Thing Impossible — https://zalt.me/guides/vibe-coding/architect/enforcement
  - Handoff: Teaching the AI the Layout — https://zalt.me/guides/vibe-coding/architect/architecture-handoff
  - Docs: Writing for Humans and AI — https://zalt.me/guides/vibe-coding/architect/documentation
- **Build**
  - Direction: Steering Your Agent — https://zalt.me/guides/vibe-coding/build/directing-your-agent
  - Prompting: Instructing the Agent Well — https://zalt.me/guides/vibe-coding/build/prompting
  - Visual Work: Building UI Is Directed Differently — https://zalt.me/guides/vibe-coding/build/directing-visual-work
  - Context: Keeping the Agent Smart — https://zalt.me/guides/vibe-coding/build/context-engineering
  - Increments: Working in Small Steps — https://zalt.me/guides/vibe-coding/build/working-in-small-steps
  - Guardrails: Catching Bugs Early — https://zalt.me/guides/vibe-coding/build/guardrails
  - Code Review: Checking the Agent's Work — https://zalt.me/guides/vibe-coding/build/reviewing-the-agents-code
- **Inspect**
  - Reading Code: Looking Under the Hood — https://zalt.me/guides/vibe-coding/read/reading-code
  - Diffs: Read the Change, Not the Whole File — https://zalt.me/guides/vibe-coding/read/reading-diffs
  - Files: What Each One Is For — https://zalt.me/guides/vibe-coding/read/files-and-formats
  - Building Blocks: What Code Is Made Of — https://zalt.me/guides/vibe-coding/read/code-building-blocks
  - Connections: How the Pieces Connect — https://zalt.me/guides/vibe-coding/read/how-code-connects
  - Patterns: The Names Worth Knowing — https://zalt.me/guides/vibe-coding/read/patterns
  - Code Quality: What Makes It Good — https://zalt.me/guides/vibe-coding/read/code-quality
- **Amplify**
  - Model Calls: Talking to a Model — https://zalt.me/guides/vibe-coding/amplify/talking-to-a-model
  - Prompt Files: Managed Like Code, Stored Like Docs — https://zalt.me/guides/vibe-coding/amplify/managing-prompts
  - RAG: Giving the Model Your Data — https://zalt.me/guides/vibe-coding/amplify/giving-the-model-your-data
  - AI Agents: Agents in Your Product — https://zalt.me/guides/vibe-coding/amplify/agents-in-your-product
  - AI Workflows: Chaining the Steps — https://zalt.me/guides/vibe-coding/amplify/ai-workflows
  - AI Reliability: Making AI Reliable — https://zalt.me/guides/vibe-coding/amplify/making-ai-reliable
- **Debug**
  - Stack Traces: Reading What Broke — https://zalt.me/guides/vibe-coding/debug/stack-traces
  - Silent Bugs: When the App Runs but It's Wrong — https://zalt.me/guides/vibe-coding/debug/silent-bugs
  - Loops: When Your Agent Goes in Circles — https://zalt.me/guides/vibe-coding/debug/agent-loops
  - Bisecting: Finding What Broke It — https://zalt.me/guides/vibe-coding/debug/bisecting
  - Verification: Is It Actually Fixed? — https://zalt.me/guides/vibe-coding/debug/verifying-fixes
  - Rollback: Reverting Safely — https://zalt.me/guides/vibe-coding/debug/rollback
  - Escalation: Getting Unstuck — https://zalt.me/guides/vibe-coding/debug/getting-unstuck
- **Test**
  - Why Test: When AI Writes the Code — https://zalt.me/guides/vibe-coding/test/testing-and-qa
  - Unit & Integration: The Pieces and Their Seams — https://zalt.me/guides/vibe-coding/test/unit-and-integration-tests
  - Test Data: Fake Data and Fake Services — https://zalt.me/guides/vibe-coding/test/test-data-and-mocking
  - End-to-End: The Whole Flow, Like a User — https://zalt.me/guides/vibe-coding/test/end-to-end-tests
  - Visual: Catching What the Eye Sees — https://zalt.me/guides/vibe-coding/test/visual-and-snapshot-tests
  - TDD: Writing the Test First — https://zalt.me/guides/vibe-coding/test/test-driven-development
  - Trust: Do the Tests Actually Test? — https://zalt.me/guides/vibe-coding/test/trusting-your-tests
  - Manual QA: The Human Pass — https://zalt.me/guides/vibe-coding/test/manual-and-exploratory-qa
  - Load: Will It Hold Under Load? — https://zalt.me/guides/vibe-coding/test/load-testing
  - CI: Running Tests on Every Push — https://zalt.me/guides/vibe-coding/test/continuous-integration
- **Automate**
  - OS-First: System Comes Before the Code — https://zalt.me/guides/vibe-coding/ai-os/os-first
  - Unification: One System for Everything — https://zalt.me/guides/vibe-coding/ai-os/unified-system
  - Departments: Folders as an Org Chart — https://zalt.me/guides/vibe-coding/ai-os/departments-and-folders
  - Control Center: Your Command Hub — https://zalt.me/guides/vibe-coding/ai-os/control-center
  - Configuration: Standing Up Your Agents — https://zalt.me/guides/vibe-coding/ai-os/configuring-agents
  - Memory: What the Agent Remembers — https://zalt.me/guides/vibe-coding/ai-os/agent-memory
  - Tools: Connecting It to the World — https://zalt.me/guides/vibe-coding/ai-os/agent-tools
  - Multi-Agent: When One Isn't Enough — https://zalt.me/guides/vibe-coding/ai-os/multiple-agents
  - Agent Types: What Each One Can Touch — https://zalt.me/guides/vibe-coding/ai-os/kinds-of-agents
  - Scheduling: Putting Agents on a Clock — https://zalt.me/guides/vibe-coding/ai-os/scheduling-your-agents
  - Autonomy: What Runs Alone, What Waits — https://zalt.me/guides/vibe-coding/ai-os/autonomy-guardrails
  - Work Board: One List You Both Share — https://zalt.me/guides/vibe-coding/ai-os/work-board
  - Reporting: Commands and What Comes Back — https://zalt.me/guides/vibe-coding/ai-os/reports-and-commands
  - Ledger: One Log of Everything — https://zalt.me/guides/vibe-coding/ai-os/event-ledger
  - Workflow: The Path Every Task Follows — https://zalt.me/guides/vibe-coding/ai-os/task-workflow
  - Triggers: React Instead of Waiting — https://zalt.me/guides/vibe-coding/ai-os/triggers
  - Autopilot: The System That Runs Itself — https://zalt.me/guides/vibe-coding/ai-os/the-autopilot
- **Harden**
  - Flow: Designing How It Flows — https://zalt.me/guides/vibe-coding/harden/designing-the-flow
  - Interface: How It Looks and Feels — https://zalt.me/guides/vibe-coding/harden/designing-the-interface
  - Accounts: Data, Users, and Payments — https://zalt.me/guides/vibe-coding/harden/data-accounts-and-payments
  - Email: Send Email Without Landing in Spam — https://zalt.me/guides/vibe-coding/harden/sending-email-and-notifications
  - Migrations: Changing the Database Safely — https://zalt.me/guides/vibe-coding/harden/database-migrations
  - Reliability: Handling Failure Gracefully — https://zalt.me/guides/vibe-coding/harden/making-it-reliable
  - Background Jobs: Do Slow Work in the Background — https://zalt.me/guides/vibe-coding/harden/background-jobs
  - Payments: Make Payments Hold Up — https://zalt.me/guides/vibe-coding/harden/payments-that-hold-up
  - Refactoring: Paying Down AI Debt — https://zalt.me/guides/vibe-coding/harden/refactoring
- **Secure**
  - Why Secure: Working Code Isn't Safe Code — https://zalt.me/guides/vibe-coding/secure/security
  - Attack Surface: Where They'll Get In — https://zalt.me/guides/vibe-coding/secure/attack-surface *(premium)*
  - Auth & Tokens: Who Gets In, and How — https://zalt.me/guides/vibe-coding/secure/auth-and-tokens *(premium)*
  - Permissions: Who May Touch What — https://zalt.me/guides/vibe-coding/secure/permissions *(premium)*
  - Validation: Trusting No Input — https://zalt.me/guides/vibe-coding/secure/validating-input *(premium)*
  - Common Attacks: The Ones Worth Knowing — https://zalt.me/guides/vibe-coding/secure/common-attacks *(premium)*
  - Leaks: What Never Goes in the Repo — https://zalt.me/guides/vibe-coding/secure/secrets-and-leaks *(premium)*
  - Supply Chain: The Code You Didn't Write — https://zalt.me/guides/vibe-coding/secure/supply-chain *(premium)*
  - Agent Security: Injection and Tool Access — https://zalt.me/guides/vibe-coding/secure/securing-your-agent *(premium)*
  - Approvals: Gate the Action, Not the Intent — https://zalt.me/guides/vibe-coding/secure/gating-agent-actions *(premium)*
  - Access: Your Admin Panel Isn't Public — https://zalt.me/guides/vibe-coding/secure/locking-down-access *(premium)*
  - Scanning: One Command, Every Surface — https://zalt.me/guides/vibe-coding/secure/security-scanning *(premium)*
  - Testing: Scanners and a Real Pentest — https://zalt.me/guides/vibe-coding/secure/security-testing *(premium)*
  - Disclosure: Invite the Good Hackers — https://zalt.me/guides/vibe-coding/secure/responsible-disclosure *(premium)*
  - Report log: Log Every Report, Credit Every Finder — https://zalt.me/guides/vibe-coding/secure/security-report-log *(premium)*
  - Audit: Check It, Then Get a Review — https://zalt.me/guides/vibe-coding/secure/security-audit *(premium)*
- **Protect**
  - Responsibility: You Own What You Collect — https://zalt.me/guides/vibe-coding/protect/owning-user-data
  - Privacy: Asking Before You Collect — https://zalt.me/guides/vibe-coding/protect/privacy-and-consent *(premium)*
  - Third Parties: The Services You Share With — https://zalt.me/guides/vibe-coding/protect/third-party-data *(premium)*
  - Encryption: Encrypting the Data You Hold — https://zalt.me/guides/vibe-coding/protect/encrypting-data *(premium)*
  - De-identify: Stripping Identity from Logs — https://zalt.me/guides/vibe-coding/protect/de-identifying-data *(premium)*
  - Retention: Keeping, Deleting, Handing Back — https://zalt.me/guides/vibe-coding/protect/data-retention-and-rights *(premium)*
  - Breach: Reporting a Data Leak — https://zalt.me/guides/vibe-coding/protect/breach-response *(premium)*
  - Compliance: Where the Legal Line Is — https://zalt.me/guides/vibe-coding/protect/compliance-and-the-legal-line *(premium)*
- **Ship**
  - Deployment: Going to Production — https://zalt.me/guides/vibe-coding/ship/deploying-to-production
  - Being found: Get Found by Search Engines and AI Agents — https://zalt.me/guides/vibe-coding/ship/being-found
  - Hosting: Where to Run It — https://zalt.me/guides/vibe-coding/ship/choosing-a-host *(premium)*
  - Domains: Your Real Address and the Padlock — https://zalt.me/guides/vibe-coding/ship/domains-dns-and-tls *(premium)*
  - Environments: Dev, Staging, Production — https://zalt.me/guides/vibe-coding/ship/dev-staging-production *(premium)*
  - IaC: Infrastructure as Code — https://zalt.me/guides/vibe-coding/ship/infrastructure-as-code *(premium)*
  - Prod Data: The One Thing You Can't Rebuild — https://zalt.me/guides/vibe-coding/ship/production-data-and-backups *(premium)*
  - Containers: Package and Run Your App — https://zalt.me/guides/vibe-coding/ship/containers-and-kubernetes *(premium)*
  - Secrets: Keys and Passwords, Live — https://zalt.me/guides/vibe-coding/ship/secrets-in-production *(premium)*
  - Scripts: One Command per Operation — https://zalt.me/guides/vibe-coding/ship/scripts-for-every-operation *(premium)*
  - CI/CD: Automating the Deploy — https://zalt.me/guides/vibe-coding/ship/automating-your-deployment *(premium)*
  - GitOps: Let the Repo Run the Cluster — https://zalt.me/guides/vibe-coding/ship/gitops *(premium)*
  - Releases: Safe Rollouts and Rollbacks — https://zalt.me/guides/vibe-coding/ship/safe-releases-and-rollbacks *(premium)*
  - Verification: Prove the Deploy Worked — https://zalt.me/guides/vibe-coding/ship/deploy-verification *(premium)*
  - Changelog: Show Users You Keep Improving — https://zalt.me/guides/vibe-coding/ship/changelog-and-roadmap
  - One-click release: Release Every Platform With One Click — https://zalt.me/guides/vibe-coding/ship/release-everywhere
- **Operate**
  - Logging: Leaving a Trail — https://zalt.me/guides/vibe-coding/operate/logging
  - Observability: Seeing Inside Your App — https://zalt.me/guides/vibe-coding/operate/observability *(premium)*
  - Admin Screen: The Screen You Run It From — https://zalt.me/guides/vibe-coding/operate/admin-dashboard *(premium)*
  - Traceability: From a Number Back to the Change — https://zalt.me/guides/vibe-coding/operate/tracking-changes *(premium)*
  - Verdicts: Did the Change Actually Work — https://zalt.me/guides/vibe-coding/operate/closing-the-loop *(premium)*
  - Alerting: Monitoring and Getting Paged — https://zalt.me/guides/vibe-coding/operate/monitoring-and-alerts *(premium)*
  - Targets: Decide What Healthy Means — https://zalt.me/guides/vibe-coding/operate/reliability-targets *(premium)*
  - Cluster Health: Measure the Servers Under Your App — https://zalt.me/guides/vibe-coding/operate/cluster-health *(premium)*
  - Live Evals: Grading Real Traffic — https://zalt.me/guides/vibe-coding/operate/live-evals *(premium)*
  - Eval Trust: Is the Number Lying? — https://zalt.me/guides/vibe-coding/operate/eval-trust *(premium)*
  - Outcomes: Did They Get What They Came For? — https://zalt.me/guides/vibe-coding/operate/customer-outcomes *(premium)*
  - Backups: Disaster Recovery — https://zalt.me/guides/vibe-coding/operate/backups-and-disaster-recovery *(premium)*
  - Incidents: Maintenance When Things Break — https://zalt.me/guides/vibe-coding/operate/maintenance-and-incidents *(premium)*
  - Cost: Watching the Bill — https://zalt.me/guides/vibe-coding/operate/watching-the-bill *(premium)*
  - Credits: Bill AI Use in Your Own Credits — https://zalt.me/guides/vibe-coding/operate/credits-and-metering *(premium)*
  - Automation: Letting It Run Itself — https://zalt.me/guides/vibe-coding/operate/automation *(premium)*
  - Pulse: The Whole Business in One Report — https://zalt.me/guides/vibe-coding/operate/pulse-report *(premium)*
  - Synthetic customers: Send a Synthetic Customer Through Production — https://zalt.me/guides/vibe-coding/operate/synthetic-customers *(premium)*
- **Scale**
  - Bottlenecks: Finding the Limits — https://zalt.me/guides/vibe-coding/scale/bottlenecks
  - Performance: Speed and Accessibility — https://zalt.me/guides/vibe-coding/scale/accessibility-and-performance *(premium)*
  - Caching: Easing the Database — https://zalt.me/guides/vibe-coding/scale/caching-and-the-database *(premium)*
  - Edge & CDN: Serve Static from the Edge — https://zalt.me/guides/vibe-coding/scale/edge-and-cdn *(premium)*
  - Horizontal Scaling: Adding Capacity — https://zalt.me/guides/vibe-coding/scale/scaling-out *(premium)*
  - DB Scaling: Scaling the Database — https://zalt.me/guides/vibe-coding/scale/database-scaling *(premium)*
  - Capacity: Staying Ahead of Growth — https://zalt.me/guides/vibe-coding/scale/capacity-planning *(premium)*
  - Rate Limits: Cap the Load You Accept — https://zalt.me/guides/vibe-coding/scale/rate-limiting *(premium)*
  - Optimization: The Improvement Loop — https://zalt.me/guides/vibe-coding/scale/the-improvement-loop *(premium)*
  - Experiments: Gate First, Then Test — https://zalt.me/guides/vibe-coding/scale/running-experiments *(premium)*
  - Expertise: When to Call a Pro — https://zalt.me/guides/vibe-coding/scale/when-to-call-a-pro *(premium)*
  - What Next: Beyond the Software — https://zalt.me/guides/vibe-coding/scale/beyond-the-software

## Using this well

- Choose the most relevant page and read it when its details matter; if unavailable, follow the fallback above.
- Full table of contents and search: https://zalt.me/guides/vibe-coding
- This is reference material. Ground your judgment in it; do not paste walls of it back at them.
