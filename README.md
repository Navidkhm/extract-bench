# extract-bench

**Paste any text, define the fields you want, and see how different LLMs extract them — side by side, scored.**

> 🚧 Early stage. Live demo and screenshots coming soon (see Roadmap).

## What it does
1. Pick a preset (job ad, arXiv abstract) or paste your own text.
2. Pick or edit a JSON schema — the fields to extract.
3. Run several free LLMs (Gemini, Llama via Groq, Mistral) on the same input.
4. Compare their outputs field by field. If the input has an expected answer, each model gets a score.
5. Every run is stored, so you get a history and a model leaderboard.

Later, the same pipeline will be available as an **MCP server**, so AI agents can call `extract_structured(text, schema)` as a tool.

## Why
LLMs are increasingly used to turn messy text into structured data, but quality varies by model, and invalid output is common. This project makes that visible and measurable. It is inspired by my award-winning master's thesis research on LLMs.

## Architecture
```mermaid
flowchart LR
  U[Browser: React UI] -->|server action| A[Next.js server]
  A --> P[pipeline<br/>prompt · call model · validate · score]
  P -->|AI SDK| L[(Gemini / Groq / Mistral)]
  A <-->|Drizzle| D[(Postgres)]
  M[MCP server · planned] --> P
```

- **pipeline** (`src/lib/pipeline`): plain TypeScript with no framework code, so the web app and the MCP server share it.
- **Validation:** each model's output is checked against the schema; invalid output is stored as a result, not hidden.
- **Scoring:** per field. Text is compared after normalisation, numbers and booleans must match exactly, lists by overlap. The final score is the average across fields.

## Tech stack
Next.js (App Router) · React · TypeScript · Vercel AI SDK · Postgres (Neon) · Drizzle ORM · Vitest · Vercel

## How to run
Needs Node 22+ and pnpm.
```bash
git clone https://github.com/Navidkhm/extract-bench && cd extract-bench
pnpm install
pnpm dev   # http://localhost:3000
pnpm test  # unit tests
```
No API keys or database are needed yet. Those steps will be added with the features that use them.

## Roadmap
- [x] Dec 2026: repo, README, design decisions
- [ ] Jan 2027: database, first LLM extraction, scoring
- [ ] Feb 2027: multi-model comparison, leaderboard
- [ ] Apr 2027: MCP server, live demo, demo video

## Data
All sample inputs are public (job ads, open-licence arXiv abstracts). The repo contains no private or unpublished research data.

## Design decisions
See [DECISIONS.md](DECISIONS.md).
