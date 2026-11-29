import styles from '../components/Projects.module.css'

export type Group = 'llm' | 'agents' | 'safety' | 'ml'

export interface Project {
  href: string
  group: Group
  demo?: { label: string; href: string }
  domain: string
  domainClass: string
  name: string
  desc: string
  pills: string[]
  stat: string
}

// Featured order — fintech first. Each card leads with its result; every figure comes from the linked repository.
export const PROJECTS: Project[] = [
  {
    href: 'https://github.com/shaikn6/llm-gateway',
    group: 'llm',
    domain: 'LLMOps', domainClass: styles.dCloud,
    name: 'LLM Gateway',
    desc: 'One OpenAI-compatible endpoint in front of Anthropic, OpenAI and local Ollama. It adds exact-match caching, sliding-window rate limits, deterministic A/B routing and per-key cost tracking, backed by Redis. Contract tests bind each provider request to the real SDK signatures.',
    pills: ['FastAPI', 'Claude', 'OpenAI', 'Ollama', 'Redis'],
    stat: '476 tests · 100% line coverage',
  },
  {
    href: 'https://github.com/shaikn6/finance-agent-crew',
    group: 'agents',
    domain: 'Multi-Agent', domainClass: styles.dAgents,
    name: 'Finance Agent Crew',
    desc: 'Turns a stock ticker into a sourced research brief from SEC, market and news data, and runs offline with no API keys. Fundamental, sentiment and risk agents run in parallel and a writer agent drafts the brief. Its BUY, HOLD or SELL call has never been scored against later returns, and the README says so.',
    pills: ['Python', 'asyncio', 'Claude', 'Pydantic', 'FastAPI'],
    stat: '340 tests · 99.89% coverage',
  },
  {
    href: 'https://github.com/shaikn6/credit-arena',
    group: 'ml',
    domain: 'Credit Risk', domainClass: styles.dMl,
    name: 'credit-arena',
    desc: 'Asks when a complex credit model is worth it, scored on AUC, calibration, expected cost and approval parity. On the 30,000-account Taiwan credit dataset (6,000 held out for test) gradient boosting reaches 0.774 test AUC against 0.746 for logistic regression, a paired gain of +0.0275 (95% CI 0.0187 to 0.0369). On the German data over 50 splits the gain is -0.0120.',
    pills: ['Python', 'scikit-learn', 'XGBoost', 'Paired Bootstrap', 'Fair Lending'],
    stat: '+0.0275 AUC (95% CI)',
  },
  {
    href: 'https://github.com/shaikn6/fin-lora',
    group: 'llm',
    demo: { label: 'Hugging Face model', href: 'https://huggingface.co/9mark9/fin-lora-news-qwen2.5-0.5b' },
    domain: 'Fine-Tuning', domainClass: styles.dMl,
    name: 'fin-lora',
    desc: 'LoRA-tuned Qwen2.5 (0.5B/1.5B) financial-sentiment adapters that raise news-sentiment accuracy from 59% to 84.7%, with a confidence cascade that cuts latency 63% for a 0.4-point accuracy loss — plus the attack that breaks them: five inert appended words move the gated cascade error from 13% to 58% (the LLM alone sits at 18%). The README notes the lead over TF-IDF and FinBERT is not statistically proven.',
    pills: ['PyTorch', 'LoRA / PEFT', 'Qwen2.5', 'FinBERT', 'Hugging Face'],
    stat: '84.7% acc · −63% latency',
  },
  {
    href: 'https://github.com/shaikn6/ledger-service',
    group: 'ml',
    domain: 'Fintech Backend', domainClass: styles.dCloud,
    name: 'ledger-service',
    desc: 'A double-entry ledger service in Go and Postgres with idempotent transfers. A concurrency test checks that balances stay conserved under parallel writes.',
    pills: ['Go', 'PostgreSQL', 'Double-Entry', 'Idempotency'],
    stat: 'Zero drift across about 365k transfers',
  },
  {
    href: 'https://github.com/shaikn6/lethe',
    group: 'agents',
    demo: { label: 'Live demo', href: 'https://huggingface.co/spaces/9mark9/lethe-agent-memory' },
    domain: 'Agent Memory', domainClass: styles.dAgents,
    name: 'lethe',
    desc: 'An agent memory server whose ranking learns from which memories helped. On held-out LoCoMo conversations the ranking learned from which memories helped puts 0.707 of the evidence in the top 10, against 0.641 for the best hand-set weights. On LongMemEval it only ties the best hand-set rule. One Go binary with Python, LangChain and MCP adapters.',
    pills: ['Go', 'Reinforcement Learning', 'LangChain', 'MCP', 'Python'],
    stat: '0.707 vs 0.641 held-out',
  },
  {
    href: 'https://github.com/shaikn6/llm-safety-auditor',
    group: 'safety',
    demo: { label: 'Live demo', href: 'https://huggingface.co/spaces/9mark9/llm-safety-auditor' },
    domain: 'LLM Safety', domainClass: styles.dSafety,
    name: 'LLM Safety Auditor',
    desc: 'Scores a model against the OWASP LLM Top 10. It has 50 curated attack prompts plus a mutation engine (6 strategies, 300 variants, 350 attack runs), a 6-layer detector and PDF reports. Two models and 50 prompts show the pipeline works on live output. They do not rank the models or validate the detector.',
    pills: ['Python', 'OWASP LLM Top 10', 'Red-Teaming', 'FastAPI', 'Streamlit'],
    stat: '645 tests · 98.55% coverage',
  },
  {
    href: 'https://github.com/shaikn6/readme-truth',
    group: 'safety',
    domain: 'Engineering Tools', domainClass: styles.dCloud,
    name: 'readme-truth',
    desc: 'Checks the claims in a README against the code, as a CLI or a GitHub Action. A hand audit of 22 repositories found 76 discrepancies across 18 of them. 62 of the 76 needed the code to run, so most drift is out of its reach.',
    pills: ['Python', 'GitHub Actions', 'CLI', 'Static Analysis'],
    stat: '76 discrepancies in 18 of 22 repos',
  },
  {
    href: 'https://github.com/shaikn6/nvidia-nim-rag-techniques',
    group: 'llm',
    domain: 'RAG', domainClass: styles.dMl,
    name: 'NVIDIA NIM RAG Techniques',
    desc: 'Five RAG techniques on NVIDIA NIM, from hybrid search to corrective RAG with LangGraph. Cross-encoder reranking lifts recall@1 from 0.857 to 0.964 over dense retrieval, with hybrid search at 0.893. The set has only 28 queries, which is too small to rank the techniques.',
    pills: ['NVIDIA NIM', 'LangGraph', 'RRF', 'Cross-Encoder', 'HyDE'],
    stat: 'recall@1 0.857 to 0.964 (28 queries)',
  },
  {
    href: 'https://github.com/shaikn6/sigdet',
    group: 'ml',
    domain: 'Computer Vision', domainClass: styles.dMl,
    name: 'sigdet',
    desc: 'Document signature detection on a leakage-aware split. YOLO11n reaches 0.934 test mAP50-95 on 26 test images and the larger YOLO11s scores 0.817, so the smaller model was better. Over three seeds YOLO11n holds 0.939 ± 0.005.',
    pills: ['PyTorch', 'YOLO11', 'Computer Vision', 'Multi-Seed Evaluation'],
    stat: '0.939 ± 0.005 mAP50-95 (3 seeds)',
  },
  {
    href: 'https://github.com/shaikn6/exec-rl',
    group: 'ml',
    domain: 'Reinforcement Learning', domainClass: styles.dMl,
    name: 'exec-rl',
    desc: 'A from-scratch PPO agent for trade execution. With an alpha signal it reaches 0.22 bps mean shortfall against 18.8 bps for TWAP on 20,000 held-out paths over 3 seeds. Without the signal PPO is at 19.86 bps, and a tuned two-parameter rule beats PPO. Simulation only.',
    pills: ['PyTorch', 'PPO', 'Reinforcement Learning', 'Simulation'],
    stat: '0.22 vs 18.8 bps (simulated)',
  },
  {
    href: 'https://github.com/shaikn6/guard-gap-detector',
    group: 'safety',
    domain: 'Agent Security', domainClass: styles.dSafety,
    name: 'guard-gap-detector',
    desc: 'A read-only static detector for the sandbox-guard gap in the AST-walking restricted Python interpreters that AI agents use to run code. It separates all 3 vulnerable fixtures from all 5 clean ones on its synthetic corpus. Those are eight fixtures written for the test, so it is not an accuracy estimate.',
    pills: ['Python', 'AST', 'Static Analysis', 'AI Agents'],
    stat: 'Companion tool for paper 1',
  },
]

export const FILTERS: { id: 'all' | Group; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'llm', label: 'LLM Systems' },
  { id: 'agents', label: 'Agents' },
  { id: 'safety', label: 'Safety, Evaluation & Tools' },
  { id: 'ml', label: 'ML & Systems' },
]
