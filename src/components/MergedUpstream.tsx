import { useMemo, useState } from 'react'
import raw from '../data/evidence.json'
import { buildDate, filterPrs, monthLabel, type Evidence, type PrKind } from '../lib/evidence'
import styles from './MergedUpstream.module.css'
const evidence = raw as Evidence
const kinds: Array<{ kind: PrKind; label: string }> = [{ kind: 'all', label: 'All' }, { kind: 'code', label: 'Code fixes' }, { kind: 'docs', label: 'Docs fixes' }]
const kindCounts: Record<PrKind, number> = {
  all: evidence.merged.count,
  code: filterPrs(evidence.merged.prs, 'code', '').length,
  docs: filterPrs(evidence.merged.prs, 'docs', '').length,
}
export default function MergedUpstream() {
  const [kind, setKind] = useState<PrKind>('all')
  const [query, setQuery] = useState('')
  const prs = useMemo(() => filterPrs(evidence.merged.prs, kind, query), [kind, query])
  const months = useMemo(() => {
    const byMonth = new Map<string, typeof prs>()
    for (const pr of prs) {
      const month = pr.merged.slice(0, 7)
      const list = byMonth.get(month)
      if (list) list.push(pr)
      else byMonth.set(month, [pr])
    }
    return byMonth
  }, [prs])
  return <section id="upstream" className={styles.section}>
    <p className={styles.tag}>Open source</p>
    <h2 className={styles.heading}>{evidence.merged.count} pull requests merged upstream</h2>
    <p className={styles.sub}>Merged into {evidence.merged.repoCount} repositories I do not own. Most fix documentation that no longer matched the code. The code fixes include a streaming event bug in crewAI, a path-containment fix in GENesis-AGI and a restart bug in mercury-agent.</p>
    <div className={styles.controls}>
      <div className={styles.filters} role="group" aria-label="Pull request kind">{kinds.map(item => <button key={item.kind} aria-pressed={kind === item.kind} onClick={() => setKind(item.kind)}>{item.label} ({kindCounts[item.kind]})</button>)}</div>
      <label className={styles.search}>Search pull requests<input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>
    </div>
    <p aria-live="polite" className={styles.count}>{prs.length} of {evidence.merged.count} shown</p>
    {prs.length === 0 && <p>No pull request matches that search.</p>}
    <div className={styles.timeline}>{[...months].map(([month, items]) => <div key={month} className={styles.month}>
      <h3>{monthLabel(month)}</h3>
      <ol>{items.map(pr => <li key={`${pr.repo}-${pr.number}`}>
        <div className={styles.meta}><span>{pr.repo}</span><span className={styles.pill}>{pr.kind}</span><time dateTime={pr.merged}>{buildDate(pr.merged)}</time></div>
        <a href={pr.url} target="_blank" rel="noopener noreferrer">#{pr.number} · {pr.summary}</a>
      </li>)}</ol>
    </div>)}</div>
    <a href="https://github.com/search?q=author%3Ashaikn6+is%3Apr+is%3Aopen+-user%3Ashaikn6&type=pullrequests" target="_blank" rel="noopener noreferrer">See every open pull request on GitHub ↗</a>
  </section>
}
