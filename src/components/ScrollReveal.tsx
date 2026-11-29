import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import styles from './ScrollReveal.module.css'
export default function ScrollReveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const node = ref.current
    if (!node || reduced || typeof IntersectionObserver === 'undefined') return
    node.dataset.pending = 'true'
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        delete node.dataset.pending
        observer.disconnect()
      }
    }, { threshold: 0.05 })
    observer.observe(node)
    return () => { observer.disconnect(); delete node.dataset.pending }
  }, [reduced])
  return <div ref={ref} className={`${styles.reveal} ${className}`} style={{ '--reveal-delay': `${delay}s` } as CSSProperties}>{children}</div>
}
