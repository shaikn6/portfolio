import { advisories } from '../data/content.json'
import styles from './Security.module.css'
export default function Security() {
  return <section id="security" className={styles.section}>
    <p className={styles.tag}>Security research</p>
    <h2 className={styles.heading}>Found it, reported it, got credit</h2>
    <p className={styles.sub}>{advisories.length} GitHub security advisories list me as the reporter, and each one is published.</p>
    <table className={styles.table}><thead><tr>{['Project', 'Finding', 'Severity', 'Published'].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>{advisories.map(advisory => <tr key={advisory.url}>
      <td data-label="Project"><a href={advisory.url} target="_blank" rel="noopener noreferrer">{advisory.project}</a></td>
      <td data-label="Finding">{advisory.finding}</td><td data-label="Severity"><span className={styles.pill}>{advisory.severity}</span></td><td data-label="Published"><time dateTime={advisory.published}>{advisory.published}</time></td>
    </tr>)}</tbody></table>
    <p className={styles.caption}>I turned the first finding into a tool, <a href="https://github.com/shaikn6/guard-gap-detector" target="_blank" rel="noopener noreferrer">guard-gap-detector</a>. It is a read-only static detector, and it separates all 3 vulnerable fixtures from all 5 clean ones on its synthetic corpus. Those are eight fixtures I wrote, so it is not an accuracy estimate.</p>
  </section>
}
