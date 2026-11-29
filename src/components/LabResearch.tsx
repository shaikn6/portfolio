import { damie, papers } from '../data/content.json'
import { labPrs } from '../data/evidence.json'
import styles from './LabResearch.module.css'
const COLUMNS = [['run', 'Run'], ['iou', 'Pond IoU'], ['f1', 'Pond F1'], ['precision', 'Precision'], ['recall', 'Recall'], ['accuracy', 'Accuracy']] as const
export default function LabResearch() {
  return <section id="research" className={styles.section}>
    <p className={styles.tag}>Lab work and research</p>
    <h2 className={styles.heading}>Lab work and research</h2>
    <article className={styles.card}>
      <h3>Melt-pond segmentation</h3>
      <p><a href={damie.repo} target="_blank" rel="noopener noreferrer">damie-unet</a> is a small U-Net trained on the DAMIE sea-ice data.</p>
      <p className={styles.setup}>{damie.setup}</p>
      <table className={styles.table}><thead><tr>{COLUMNS.map(([, label]) => <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{damie.rows.map(row => <tr key={row.run}>{COLUMNS.map(([key, label]) => <td key={key} data-label={label}>{row[key]}</td>)}</tr>)}</tbody>
      </table>
      <p className={styles.caveatLabel}>The repository's own caveat</p><blockquote>{damie.caveat}</blockquote>
    </article>
    <div className={styles.part}><h3>Open pull requests to research code</h3>
      <p className={styles.sub}>{labPrs.every(pr => pr.state === 'open') ? 'Each is open and has no review yet.' : 'Status as read at the last build.'}</p>
      <ul className={styles.prs}>{labPrs.map(pr => <li key={`${pr.repo}-${pr.number}`}><span className={styles.repo}>{pr.repo}</span><a href={pr.url} target="_blank" rel="noopener noreferrer">#{pr.number} · {pr.title}</a><span className={styles.pill}>{pr.state}</span></li>)}</ul>
    </div>
    <div className={styles.part}><h3>Research in progress</h3><p className={styles.sub}>Each paper asks one question. None is posted yet.</p>
      <ol className={styles.papers}>{papers.map(paper => <li key={paper.title}><div><em>{paper.title}</em><p>{paper.question}</p><span className={styles.pill}>In progress</span>{paper.code && <a href={paper.code} target="_blank" rel="noopener noreferrer">Code ↗</a>}</div></li>)}</ol>
    </div>
  </section>
}
