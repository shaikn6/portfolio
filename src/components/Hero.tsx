import { useEffect, useState } from 'react'
import evidence from '../data/evidence.json'
import content from '../data/content.json'
import facts from '../data/profile/facts.json'
import { buildDate, runningCount } from '../lib/evidence'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMagnetic } from '../hooks/useMagnetic'
import styles from './Hero.module.css'
const ROLES = ['LLM gateways', 'agentic AI systems', 'RAG pipelines', 'red-team tools']
function RotatingRole() {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const timer = setInterval(() => setIndex(i => (i + 1) % ROLES.length), 2800)
    return () => clearInterval(timer)
  }, [reduced])
  return <span className={styles.rotator}><span key={reduced ? 0 : index} className={styles.rotWord}>{ROLES[reduced ? 0 : index]}</span></span>
}
export default function Hero() {
  const m1 = useMagnetic<HTMLAnchorElement>(0.4)
  const m2 = useMagnetic<HTMLAnchorElement>(0.4)
  const m3 = useMagnetic<HTMLAnchorElement>(0.4)
  return <section id="hero" className={styles.hero}>
    <div className={styles.inner}>
      <p className={styles.eyebrow}>Generative AI / LLM Engineer · Agentic AI · FinTech</p>
      <h1 className={styles.name}><span className={styles.line}>Nagizaaz</span><span className={styles.line}>Shaik</span></h1>
      <div className={styles.kinetic}><span>I build</span> <RotatingRole /></div>
      <p className={styles.desc}>I build LLM gateways, agent memory and red-team tools, and I report what they measure, including when my own model loses. Every number on this page comes from a public repository or a public API, and the evidence below is rebuilt at every deploy.</p>
      <p className={styles.openBadge}>Doctoral researcher, DBA in Applied AI at Belhaven University (in progress)</p>
      <div className={styles.ctas}>
        <a ref={m1} href="/Nagizaaz_Shaik_Resume.pdf" download className={styles.cta}>Download résumé <span className={styles.arrow}>→</span></a>
        <a ref={m2} href="#projects" className={styles.cta}>Selected work <span className={styles.arrow}>→</span></a>
        <a ref={m3} href="https://github.com/shaikn6" target="_blank" rel="noopener noreferrer" className={styles.cta}>GitHub <span className={styles.arrow}>↗</span></a>
      </div>
    </div>
    <aside className={styles.evidence} aria-label="Public evidence">
      <p className={styles.eyebrow}>Evidence</p>
      <dl>
        <div><dt>merged upstream pull requests</dt><dd>{evidence.merged.count}<small>in {evidence.merged.repoCount} repositories</small></dd></div>
        <div><dt>published security advisories with reporter credit</dt><dd>{content.advisories.length}</dd></div>
        <div><dt>live demos on Hugging Face</dt><dd>{runningCount(evidence.spaces)} of {evidence.spaces.length}<small>running</small></dd></div>
        <div><dt>tests at 100% line coverage in llm-gateway</dt><dd>{facts.tiles.find(tile => tile.key === 'tests')?.value}</dd></div>
      </dl>
      <p className={styles.updated}>Rebuilt from the GitHub and Hugging Face APIs on {buildDate(evidence.generatedAt)}{evidence.stale ? ' (snapshot, live fetch failed)' : ''}</p>
    </aside>
  </section>
}
