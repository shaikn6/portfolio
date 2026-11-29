import type { CSSProperties } from 'react'
import ScrollReveal from './ScrollReveal'
import styles from './Manifesto.module.css'
const LINE = 'I build LLM and ML systems for regulated fintech that hold up when measured: governed LLM gateways, compliance RAG, credit-risk models, and evaluations that find the failure first.'
export default function Manifesto() {
  return <section className={styles.section}><div className={styles.sticky}>
    <p className={styles.eyebrow}>What I do</p>
    <ScrollReveal><h2 className={styles.line}>{LINE.split(' ').map((word, i) => <span className={styles.word} key={i} style={{ '--word-delay': `${Math.min(i, 15) * 20}ms` } as CSSProperties}>{word} </span>)}</h2></ScrollReveal>
  </div></section>
}
