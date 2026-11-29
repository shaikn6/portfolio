import { useState, useEffect } from 'react'
import styles from './Nav.module.css'

const LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#upstream', label: 'Open source' },
  { href: '#results', label: 'Results' },
  { href: '#gateway', label: 'Gateway' },
  { href: '#demos', label: 'Demos' },
  { href: '#security', label: 'Security' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a className={styles.logo} href="#hero">nag·izaaz·shaik</a>
      <ul className={styles.links}>
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
      <a className={styles.cta} href="#contact">Hire Me</a>
    </nav>
  )
}
