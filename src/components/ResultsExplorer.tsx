import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import results from '../data/profile/results.json'
import { formatValue, pairWidths, winner, type ResultRow } from '../lib/evidence'
import styles from './ResultsExplorer.module.css'
function Pair({ row }: { row: ResultRow }) {
  const reduced = useReducedMotion()
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [])
  const widths = reduced || ready ? pairWidths(row) : { mine: 0, base: 0 }
  const better = winner(row)
  return <span className={styles.pair}>
    <span className={styles.metric}>{row.metric}</span>
    {!row.higher_is_better && <span className={styles.direction}>Lower is better</span>}
    {(['mine', 'base'] as const).map(key => <span className={styles.barRow} key={key}>
      <span className={styles.barLabel}><span>{key === 'mine' ? row.mine_label : row.base_label}</span><strong>{formatValue(row[key], row.unit)} {better === key && <span className={styles.better}>better</span>}{better === 'tie' && <span className={styles.better}>tie</span>}</strong></span>
      <span className={styles.track}><span className={`${styles.bar} ${better === key ? styles.winner : ''}`} style={{ width: `${widths[key]}%` }} /></span>
    </span>)}
  </span>
}
export default function ResultsExplorer() {
  const [selected, setSelected] = useState(0)
  const [all, setAll] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const row = results.rows[selected]
  function navigate(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    let next = i
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % results.rows.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + results.rows.length) % results.rows.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = results.rows.length - 1
    else return
    e.preventDefault()
    setSelected(next)
    tabs.current[next]?.focus()
  }
  return <section id="results" className={styles.section}>
    <p className={styles.tag}>Honest results</p>
    <h2 className={styles.heading}>{results.title}</h2>
    <p className={styles.sub}>{results.subtitle}. A plain baseline beat my model in most of these. Each caveat is quoted from the repository's own README.</p>
    <div className={styles.topline}><p>The baseline won {results.rows.filter(item => winner(item) === 'base').length} of {results.rows.length}</p><button aria-pressed={all} onClick={() => setAll(!all)}>Show all</button></div>
    {all ? <div className={styles.compact}>{results.rows.map(item => <div key={item.project} className={styles.compactPair}>
      <button className={styles.pairButton} tabIndex={0} aria-expanded={expanded === item.project} aria-describedby={`caveat-${item.project}`}
        onMouseEnter={() => setExpanded(item.project)} onMouseLeave={e => { if (document.activeElement !== e.currentTarget) setExpanded(null) }}
        onFocus={() => setExpanded(item.project)} onBlur={() => setExpanded(null)}
        onClick={() => setExpanded(item.project)} onKeyDown={e => { if (e.key === 'Escape') setExpanded(null) }}>
        <span className={styles.projectTitle}>{item.project}</span><Pair row={item} />
      </button>
      <div id={`caveat-${item.project}`} className={styles.tooltip} role="tooltip" hidden={expanded !== item.project}>{item.caveat}</div>
      <a href={item.source} target="_blank" rel="noopener noreferrer">Source ↗</a>
    </div>)}</div> : <div className={styles.explorer}>
      <div role="tablist" aria-label="Project results" className={styles.tabs}>{results.rows.map((item, i) => <button key={item.project} ref={node => { tabs.current[i] = node }} id={`tab-${item.project}`} role="tab" aria-selected={selected === i} aria-controls={`panel-${item.project}`} tabIndex={selected === i ? 0 : -1} onClick={() => setSelected(i)} onKeyDown={e => navigate(e, i)}>{item.project}</button>)}</div>
      {results.rows.map((item, i) => <div key={item.project} role="tabpanel" id={`panel-${item.project}`} aria-labelledby={`tab-${item.project}`} hidden={selected !== i} tabIndex={0} className={styles.panel}>
        {selected === i && <><h3>{row.project}</h3><Pair row={row} /><blockquote>{row.caveat}</blockquote><a href={row.source} target="_blank" rel="noopener noreferrer">Source ↗</a></>}
      </div>)}
    </div>}
  </section>
}
