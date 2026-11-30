import ScrollReveal from './ScrollReveal'
import styles from './Experience.module.css'

// Each bullet leads with the outcome (styled), then the how. A short stack row
// per role makes the tooling scannable at a glance. Employers are named; no
// employer-internal volumes, percentages only.
const EXPERIENCE = [
  {
    period: 'Aug 2026 – Present',
    current: true,
    role: 'Doctoral Researcher, Applied AI',
    company: 'Belhaven University',
    stack: ['LLM security', 'Adversarial robustness', 'LoRA', 'vLLM', 'LlamaIndex'],
    bullets: [
      { lead: 'Security advisory + reporter credit', rest: 'reported a sandbox bypass in an AI-agent code executor; a downstream project, femto/minion, adopted the fix.' },
      { lead: 'Shipped guard-gap-detector', rest: 'a read-only static checker that reproduces the finding on a synthetic corpus — no third-party code, no exploit.' },
      { lead: 'Five-market robustness study', rest: 'measuring how planted text moves small financial-sentiment models.' },
    ],
  },
  {
    period: 'Jul 2025 – Jun 2026',
    current: false,
    role: 'ML Platform Engineer',
    company: 'Wright-Patt Credit Union · Fairborn, OH',
    stack: ['AWS SageMaker', 'MLflow', 'Terraform', 'ArgoCD', 'Claude', 'RAGAS'],
    bullets: [
      { lead: '85% fewer deployment failures', rest: 'in 60 days — founded the AWS ML platform: SageMaker endpoints & Pipelines, an MLflow registry with gated promotion and automated rollback, per-environment VPC isolation.' },
      { lead: 'One governed path to ship GenAI', rest: 'built the internal multi-provider gateway (Claude, OpenAI, Ollama) with evaluation guardrails, cost controls and RAGAS grounding checks.' },
      { lead: '2 NCUA audits, zero findings', rest: 'owned ML data security — AES-256, least-privilege IAM, audit logging — all as code in Terraform and ArgoCD.' },
      { lead: 'Grew the team', rest: 'mentored engineers into ML and platform ownership through weekly architecture and code reviews.' },
    ],
  },
  {
    period: 'Jul 2024 – Jun 2025',
    current: false,
    role: 'Machine Learning Engineer',
    company: 'Day Air Credit Union · Kettering, OH',
    stack: ['LangChain', 'BERT', 'XGBoost', 'Airflow', 'SageMaker', 'FastAPI'],
    bullets: [
      { lead: 'Two hours → under 20 minutes', rest: 'per policy question — a RAG system over 500+ internal policy and regulatory documents (LangChain, vector search, Claude).' },
      { lead: 'Sub-200 ms p99', rest: 'a 14-class BERT intent classifier that fixed support-request misrouting, served on FastAPI.' },
      { lead: 'First-pass loan underwriting', rest: 'built the consumer-loan model (XGBoost on SageMaker) as the first dedicated ML engineer, keeping approvals within risk thresholds.' },
      { lead: 'BSA/AML, KYC & real-time payments', rest: 'risk scoring on Verafin plus RTP/FedNow decisioning with cost-sensitive thresholds on transaction signals.' },
      { lead: 'Automated weekly retraining', rest: 'an Airflow pipeline with rolling-window retraining, holdout evaluation and AUC/precision/calibration gates; SageMaker Model Monitor caught drift before it reached credit decisions.' },
    ],
  },
  {
    period: 'Jul 2020 – Jun 2023',
    current: false,
    role: 'Senior Data Engineer',
    company: 'Cognizant · Financial-services client',
    stack: ['Oracle', 'Redshift', 'Airflow', 'SQL Server', 'Kafka'],
    bullets: [
      { lead: '60% faster queries', rest: 'led an Oracle 11g → Amazon Redshift migration across five business units, rebuilding stored procedures as Airflow DAGs.' },
      { lead: 'Caught 3 months of silent data corruption', rest: 'production ETL/ELT with multi-stage validation; promoted from Associate to Senior.' },
    ],
  },
  {
    period: 'Jan 2019 – Oct 2019',
    current: false,
    role: 'Python Intern',
    company: 'Uber',
    stack: ['Python', 'pandas'],
    bullets: [
      { lead: 'Automated a weekly ETL', rest: 'with Python and pandas plus rolling-baseline anomaly detection; earned a return-internship offer.' },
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
