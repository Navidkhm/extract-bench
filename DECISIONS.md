# Decisions

Key choices for this project: options considered, trade-offs, decision. Constraint: small, steady increments, so choices favour low setup and maintenance.

## D-001 Scope: generic structured extraction
Options: (a) generic text → JSON extraction with model comparison  (b) app built on my thesis research pipeline  (c) job-application assistant
- (a) Public data, no approvals needed, small expected answers that are quick to write. Same skills on show: LLM integration, evals, fullstack.
- (b) Strong research story, but ties the public repo to research data that isn't public yet.
- (c) Simple, but a very common portfolio project.
Decision: (a). A "scientific tables" preset can be added later.

## D-002 Stack: Next.js + TypeScript, frontend and backend in one app
Options: (a) Next.js full stack  (b) Next.js + Python FastAPI  (c) Nuxt full stack
- (a) One language and one deploy. React is the most-requested skill for my target roles.
- (b) Python is a plus for AI roles, but two services double the setup and deploy work.
- (c) Fastest for me, but weaker for the React-heavy job market.
Decision: (a).

## D-003 LLM access: Vercel AI SDK with Google, Groq and Mistral providers (free tiers)
Options: (a) AI SDK  (b) raw fetch against OpenAI-compatible endpoints  (c) LangChain
- (a) Schema-validated output; switching provider is one line, which the comparison feature depends on.
- (b) Fewer dependencies, but hand-written parsing and provider differences.
- (c) Too heavy for one LLM step.
Decision: (a). Start with Gemini; add Groq and Mistral later. API keys stay on the server only.

## D-004 Database: Postgres on Neon (free) + Drizzle ORM
Options: (a) Neon Postgres  (b) SQLite / Turso  (c) Supabase
- (a) Real Postgres; JSONB fits model outputs; free tier; easy Vercel connection.
- (b) Simplest locally; less common in production job stacks.
- (c) Includes sign-in and storage I don't need.
Decision: (a). Drizzle gives typed schema and versioned migrations.

## D-005 Hosting: Vercel Hobby (free)
Options: (a) Vercel  (b) Render / Fly.io  (c) Cloudflare
Decision: (a). Built for Next.js, deploys on every push, preview URLs. Free tiers of (b) sleep when idle, so the demo starts slowly.

## D-006 Repo: one Next.js app; the pipeline is plain TypeScript
Options: (a) single app  (b) pnpm monorepo  (c) separate repos
Decision: (a). `src/lib/pipeline` has no Next.js imports, so the MCP server can reuse it. Split into a monorepo only if the MCP server needs its own package.

## D-007 Live demo at €0: stored runs by default, live runs capped
Free API tiers have rate limits. The demo shows stored runs first; "Run live" is capped per day (counted in the database) and shows a clear message when the quota is used up.
