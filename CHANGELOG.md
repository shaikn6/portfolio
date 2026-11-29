# Changelog

## [Unreleased]
### Added
- Build-time evidence data (`scripts/build-evidence.mjs`): merged upstream pull requests, research pull request
  states, Hugging Face Space status and the public repository count, read from public APIs before every build.
  The build fails on an API error, zero pull requests or a count below the committed snapshot.
- Sections driven by that data: a filterable merged-upstream timeline, an honest-results explorer, a live Spaces
  gallery with click-to-load demos, a simulated walk through the llm-gateway request path, published security
  advisories, and lab work with research in progress.
- Light theme that follows the system setting.

### Changed
- Headline is "Generative AI / LLM Engineer · Agentic AI · FinTech". The hero names the DBA in Applied AI at
  Belhaven University as in progress, and drops the work-authorization line and the employer-results sentence.
- Pull request and repository counts come from the evidence data, including the page description.
- Project cards use the figures in each repository README today (llm-gateway 476 tests at 100% line coverage,
  llm-safety-auditor 645 tests, readme-truth 76 discrepancies across 18 of 22 repositories).
- Certifications list the five on the résumé. The social image no longer carries a pull request count.

### Removed
- The three.js hero scene, particle background, Lenis, GSAP and Framer Motion, to keep the first load fast.

### Changed (earlier)
- Email and phone are not in the repository or the page. The contact section reveals them after a
  server-checked "select all the ..." puzzle (`api/contact.ts`), replacing the client-side maths question
  whose answer was readable in the page script.
- New two-page résumé added for download. Its header reads "contact via nagizaaz.vercel.app": no phone,
  email or work-authorization line, and no mailto link inside the file.

## [2.2.0] - 2026-10-31
### Changed
- Positioning: data engineering, then ML platforms, now generative and agentic AI. Hero, manifesto, marquee,
  footer, page title, social previews and the social image follow it; fintech is context, not the headline.
- Projects follow the featured order (lethe, llm-gateway, fin-lora, llm-safety-auditor, readme-truth,
  finance-agent-crew, nvidia-nim-rag-techniques, sigdet, exec-rl, guard-gap-detector), each card leading with
  its result as stated in the project README on 2026-10-31. New "Vision & RL" filter.
- Experience lines lead with the result and name no employers or locations; education drops locations.
- The advisory finding and working-paper text describe only the published advisory and the downstream fix.
- Social image no longer shows the outdated "15 merged PRs"; it shows 20, checked against GitHub.
- Downloadable resume rebuilt from the public build (no employer names, phone or work-authorization line).
- Public repository count 23.

## [2.1.0] - 2026-10-17
### Changed
- Positioning is now generative AI for fintech: RAG pipelines, agentic workflows and AWS ML platforms (hero, manifesto, marquee, footer, page title, social previews and og-image).
- Experience and skills follow the current resume; figures that could not be backed up were removed.
- lethe card uses the measured held-out results (0.611 vs 0.641, then 0.707); projects reordered to lead with Finance Agent Crew and LLM Gateway.
- Downloadable resume is now the two-page version (no phone number).

## [2.0.0] - 2026-10-15
### Changed
- Refocused the site on LLM, generative-AI and agentic AI engineering: projects, findings, papers, skills, experience and metadata.
- Replaced the resume with the current one-page LLM resume.
### Removed
- Non-LLM projects and findings, and outdated certifications.

## [1.0.0] - 2026-06-17
### Added
- Personal portfolio website showcasing ML, data engineering, and LLMOps projects
- Project cards with live demo links, GitHub links, and technology tags
- Skills and expertise section with visual proficiency indicators
- Contact form with email routing and spam protection
- Responsive design optimized for desktop and mobile viewports
- Automated deployment pipeline via GitHub Actions on main branch push
