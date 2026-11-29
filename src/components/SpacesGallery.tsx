import { useRef, useState } from 'react'
import evidence from '../data/evidence.json'
import { buildDate, runningCount, type Space } from '../lib/evidence'
import styles from './SpacesGallery.module.css'
function Demo({ space }: { space: Space }) {
  const [loaded, setLoaded] = useState(false)
  const loadRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const status = space.stage === 'RUNNING' ? 'Running' : space.stage.toLowerCase().replace(/_/g, ' ').replace(/^./, c => c.toUpperCase())
  return <article className={styles.card}>
    <h3>{space.title}</h3>
    <div className={styles.badges}><span className={styles.pill}>{space.sdk}</span><span className={styles.pill}><span className={space.stage === 'RUNNING' ? styles.live : styles.neutral} aria-hidden="true" />{status}</span></div>
    <div className={loaded ? `${styles.body} ${styles.embed}` : styles.body}>{loaded ? <iframe src={space.host} title={`${space.title} demo`} loading="lazy" /> : <p>{space.description}</p>}</div>
    <div className={styles.actions}><a href={space.url} target="_blank" rel="noopener noreferrer">Try it ↗</a>
      <button ref={loadRef} hidden={loaded} onClick={() => { setLoaded(true); requestAnimationFrame(() => closeRef.current?.focus()) }}>Load it here</button>
      {loaded && <button ref={closeRef} onClick={() => { setLoaded(false); requestAnimationFrame(() => loadRef.current?.focus()) }}>Close</button>}
    </div>
  </article>
}
export default function SpacesGallery() {
  return <section id="demos" className={styles.section}>
    <p className={styles.tag}>Live demos</p>
    <h2 className={styles.heading}>{runningCount(evidence.spaces)} of {evidence.spaces.length} demos running on Hugging Face</h2>
    <p className={styles.sub}>Status as read from the Hugging Face API at the last build on {buildDate(evidence.generatedAt)}. A sleeping demo can take a minute to wake up.</p>
    <div className={styles.grid}>{evidence.spaces.map(space => <Demo key={space.name} space={space} />)}</div>
  </section>
}
