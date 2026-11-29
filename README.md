# portfolio
[![CI](https://github.com/shaikn6/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/shaikn6/portfolio/actions/workflows/ci.yml)

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](package.json)
[![Live site](https://img.shields.io/badge/Live%20site-nagizaaz.vercel.app-FF9E0F)](https://nagizaaz.vercel.app)

**Source of [nagizaaz.vercel.app](https://nagizaaz.vercel.app): a single-page portfolio for generative and agentic AI engineering, built with React, TypeScript and Vite and deployed on Vercel.**

It covers agent memory, LLM gateways, fine-tuning, evaluation, computer vision and
reinforcement learning, with links to the code behind each project.

## Stack

- **React 19 + TypeScript + Vite**, CSS Modules and design tokens with light and dark themes
- No WebGL or animation libraries. Reveals and the gateway simulation use CSS and plain React, and all motion respects `prefers-reduced-motion`
- Deployed on **Vercel** — auto-deploys from `main`

## Quickstart

```bash
npm ci           # reproducible install from package-lock.json
npm run dev      # local dev server
npm run evidence # fetch the evidence data (also runs before every build)
npm run build    # evidence + type-check + production build to dist/
npm test         # unit tests
npm run preview  # serve the production build
```

## Evidence data

`scripts/build-evidence.mjs` runs before every build and writes `src/data/evidence.json` from public APIs:

- merged pull requests outside `shaikn6/*` from the GitHub search API, with a hand-kept code or docs label in `src/data/content.json`
- the state of the open pull requests to research repositories
- the runtime status of the eight Hugging Face Spaces
- the count of public, non-fork repositories

The build stops with a non-zero exit when an API call fails, when GitHub returns no merged pull requests, or when
the count is lower than the committed snapshot `src/data/evidence.snapshot.json`. `ALLOW_STALE=1` builds from the
snapshot instead and marks the page as stale. Refresh the snapshot on purpose with
`node scripts/build-evidence.mjs --update-snapshot`. A `GITHUB_TOKEN` or `GH_TOKEN` in the environment raises the
GitHub rate limit. It is read only by the script and never reaches the page bundle.

## Content

Site copy lives in the components under `src/components/`. Static facts (advisories, lab results, papers) are in
`src/data/content.json`, project cards in `src/data/projects.ts`, and the honest-results pairs in
`src/data/profile/results.json`. The search and social preview text is in `index.html`, and its pull request
counts are filled in from the evidence data at build time.

## Contact details

The email address and phone number are not in this repository or the page bundle. They
are Vercel environment variables (`CONTACT_EMAIL`, `CONTACT_PHONE`) that `api/contact.ts`
returns only after a visitor solves a "select all the ..." puzzle. The server signs each
puzzle with `PUZZLE_SECRET`, so the answer is never sent to the browser. Without the
three variables the contact section shows the public profile links only.
This stops generic scrapers and email harvesters. It does not stop a bot written for this
site: the emoji categories are in the code, so such a bot could solve it.

## Featured projects

| Project | Focus |
|---------|-------|
| [`lethe`](https://github.com/shaikn6/lethe) | Memory server for AI agents that learns from feedback which memories to return |
| [`llm-gateway`](https://github.com/shaikn6/llm-gateway) | OpenAI-compatible multi-provider LLM gateway with caching, rate limits, A/B routing and cost tracking |
| [`fin-lora`](https://github.com/shaikn6/fin-lora) | LoRA-tuned Qwen2.5 with a confidence cascade and a robustness study |
| [`llm-safety-auditor`](https://github.com/shaikn6/llm-safety-auditor) | Red-teaming harness: 50 curated attacks (350 with mutations), OWASP LLM Top 10, PDF reports |
| [`readme-truth`](https://github.com/shaikn6/readme-truth) | Checks README claims against the repository |
| [`finance-agent-crew`](https://github.com/shaikn6/finance-agent-crew) | Async multi-agent research over SEC EDGAR, market data and news |
| [`nvidia-nim-rag-techniques`](https://github.com/shaikn6/nvidia-nim-rag-techniques) | Five RAG techniques on NVIDIA NIM, scored against a naive baseline |
| [`sigdet`](https://github.com/shaikn6/sigdet) | Document signature detection with YOLO11, multi-seed evaluation |
| [`exec-rl`](https://github.com/shaikn6/exec-rl) | From-scratch PPO for trade execution on a simulated market |
| [`guard-gap-detector`](https://github.com/shaikn6/guard-gap-detector) | Static detector for a sandbox-guard gap in restricted Python interpreters |

## License

MIT — see [LICENSE](LICENSE).
