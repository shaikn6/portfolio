import ScrollReveal from './ScrollReveal'
import styles from './Experience.module.css'

// Each bullet leads with the outcome (styled), then the how. A short stack row
// per role makes the tooling scannable. More depth than the resume (no space
// limit here), but senior and factual: employers named, percentages only, no
// employer-internal volumes, nothing invented.
const EXPERIENCE = [
  {
    period: 'Aug 2026 – Present',
    current: true,
    role: 'Doctoral Researcher, Applied AI',
    company: 'Belhaven University · Jackson, MS',
    stack: ['LLM security', 'Adversarial robustness', 'LoRA / PEFT', 'vLLM', 'LlamaIndex', 'CUDA'],
    bullets: [
      { lead: 'Disclosed a sandbox bypass, reporter credit', rest: 'found and reported a sandbox-restriction bypass in the code executor of a widely used AI-agent framework through a GitHub security advisory, traced the copied pattern into 25 open-source projects, and released guard-gap-detector — a read-only static checker that reproduces the finding on a synthetic corpus.' },
      { lead: 'Adversarial robustness across five markets', rest: 'showed that a single planted label steers a LoRA-tuned financial-sentiment classifier to the attacker’s label on 92% of items, holding across five markets and three seeds.' },
      { lead: 'Nine open-weight model families, run locally', rest: 'study LLM security, agent reliability and robustness on 1–4 GPUs (24–80 GB each) with CUDA, vLLM and LlamaIndex.' },
      { lead: 'Inference kept efficient', rest: 'served models at 40–80 tokens/sec and cut latency 20–40%, quantizing to reduce memory 50–75% for a 1–3 point accuracy trade-off.' },
    ],
  },
  {
    period: 'Jul 2025 – Jun 2026',
    current: false,
    role: 'ML Platform Engineer',
    company: 'Wright-Patt Credit Union · Fairborn, OH',
    stack: ['AWS SageMaker', 'MLflow', 'Terraform', 'ArgoCD', 'Claude', 'RAGAS', 'VPC'],
    bullets: [
      { lead: '85% fewer deployment failures', rest: 'in 60 days — founded the production AWS ML platform: SageMaker endpoints and Pipelines, an MLflow registry with gated promotion and automated rollback, and per-environment VPC isolation, all managed as code in Terraform and ArgoCD.' },
      { lead: 'One governed path to ship GenAI', rest: 'architected the internal multi-provider LLM gateway (Claude, OpenAI, Ollama) with evaluation guardrails, cost-aware routing and monthly quotas, running at 99.5% availability.' },
      { lead: 'LLM cost down 20%, cloud cost 15–25%', rest: 'evaluated providers on cost, latency and quality, then implemented routing, monitoring and usage controls across AWS and Azure.' },
      { lead: 'Grounding that holds up', rest: 'RAGAS grounding evaluation, hallucination detection and guardrails raised answer faithfulness from 0.75 to 0.85 and cut the hallucination rate 15–25%.' },
      { lead: '2 NCUA exams, zero findings', rest: 'authored SR 11-7-style model-risk documentation, secured the stack with AES-256, least-privilege IAM and audit logging, and mentored two engineers into platform ownership.' },
    ],
  },
  {
    period: 'Jul 2024 – Jun 2025',
    current: false,
    role: 'Machine Learning Engineer',
    company: 'Day Air Credit Union · Kettering, OH',
    stack: ['LangChain', 'BERT', 'XGBoost', 'Airflow', 'SageMaker', 'FastAPI', 'Verafin'],
    bullets: [
      { lead: 'Two hours → under 20 minutes', rest: 'per policy question — built a LangChain RAG system over 500+ internal policy and regulatory documents as the credit union’s first dedicated ML engineer.' },
      { lead: 'Ticket misrouting down 35%', rest: 'fine-tuned a 14-class BERT intent classifier at sub-200 ms p99, served on FastAPI.' },
      { lead: '0.84-AUC loan underwriting', rest: 'built the first-pass consumer-loan underwriting model (XGBoost on SageMaker), keeping approvals within risk thresholds and flagging delinquent and pending accounts for collections.' },
      { lead: 'BSA/AML, KYC & real-time payments', rest: 'developed Verafin-based AML and KYC risk scoring and real-time payment decisioning over RTP and FedNow with cost-sensitive thresholds on transaction signals.' },
      { lead: 'Drift caught before it reached credit decisions', rest: 'built modular, fault-isolated SageMaker and Airflow pipelines with weekly retraining, holdout evaluation and promotion gates; SageMaker Model Monitor flagged two drift events early.' },
    ],
  },
  {
    period: 'Jul 2020 – Jun 2023',
    current: false,
    role: 'Senior Data Engineer',
    company: 'Cognizant · Hyderabad, India',
    stack: ['Oracle', 'Redshift', 'Airflow', 'SQL Server', 'Kafka', 'Azure Data Factory', 'Databricks'],
    bullets: [
      { lead: '60% faster queries', rest: 'led an Oracle 11g to Amazon Redshift migration across five business units, rebuilding 20+ stored procedures as Airflow DAGs.' },
      { lead: '15 production ETL/ELT pipelines', rest: 'across Oracle, SQL Server, REST APIs and Kafka, with financial data workflows on AWS Redshift and on Azure (Data Factory, Databricks, Synapse, Azure DevOps).' },
      { lead: 'Caught 3 months of silent corruption', rest: 'added CDC, retries, reconciliation and data-quality checks that surfaced upstream corruption in financial reporting.' },
      { lead: 'Owned quality across two accounts', rest: 'tuned SQL and dimensional models and led incident resolution and code reviews for three engineers.' },
      { lead: 'Associate → Senior in two years', rest: 'promoted for consistent delivery on the financial-services account.' },
    ],
  },
  {
    period: 'Aug 2019 – Dec 2019',
    current: false,
    role: 'SQL Intern',
    company: 'Uber · Hyderabad, India',
    stack: ['SQL', 'Vertica', 'Reporting'],
    bullets: [
      { lead: 'SQL & Vertica reporting', rest: 'built driver-utilization, trip-completion and surge-pricing reports for the city-operations team.' },
      { lead: 'Query fundamentals', rest: 'learned joins, aggregations and window functions over large operational tables, plus the basics of indexing and query tuning.' },
      { lead: 'Checks before reports shipped', rest: 'added validation queries to flag gaps and duplicates in source tables.' },
    ],
  },
  {
    period: 'Jan 2019 – Apr 2019',
    current: false,
    role: 'Python Intern',
    company: 'Uber · Hyderabad, India',
    stack: ['Python', 'pandas', 'SQL'],
    bullets: [
      { lead: 'First hands-on data engineering', rest: 'my first role — learned pipeline scheduling, version control and code review while supporting the city-operations team.' },
      { lead: 'Automated a 4-hour weekly ETL', rest: 'rebuilt a manual reporting job as a scheduled Python/pandas job with rolling-7-day-baseline anomaly detection — earned a return-internship offer.' },
      { lead: 'Reusable reporting scripts', rest: 'wrote small parameterized Python utilities the team reused for recurring driver and trip metrics.' },
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.wrap}>
        <ScrollReveal><div className={styles.sectionTag}>Experience</div></ScrollReveal>
        <ScrollReveal delay={0.05}><h2 className={styles.sectionH}>Where I've shipped.</h2></ScrollReveal>

        <div className={styles.timeline}>
          <div className={styles.timelineLine} aria-hidden="true" />
          {EXPERIENCE.map((exp, i) => (
            <ScrollReveal key={`${exp.company}-${exp.period}`} delay={i * 0.07}>
              <div className={`${styles.item} ${!exp.current ? styles.past : ''}`}>
                <span className={`${styles.dot} ${exp.current ? styles.dotCurrent : ''}`} aria-hidden="true" />
                <div className={styles.period}>
                  {exp.period}
                  {exp.current && (
                    <>
                      <br />
                      <span className={styles.current}>Current</span>
                    </>
                  )}
                </div>
                <div>
                  <div className={styles.role}>{exp.role}</div>
                  <div className={styles.company}>{exp.company}</div>
                  <div className={styles.stack}>
                    {exp.stack.map(s => <span key={s} className={styles.chip}>{s}</span>)}
                  </div>
                  <ul className={styles.bullets}>
                    {exp.bullets.map(b => (
                      <li key={b.lead}><span className={styles.metric}>{b.lead}</span> — {b.rest}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
