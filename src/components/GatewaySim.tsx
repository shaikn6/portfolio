import { useEffect, useRef, useState } from 'react'
import { simulate, type GatewayRequest, type GatewayState, type Simulation } from '../lib/gateway'
import { useReducedMotion } from '../hooks/useReducedMotion'
import styles from './GatewaySim.module.css'
const MODELS = ['claude-haiku-4-5', 'claude-sonnet-4-6', 'gpt-4o-mini', 'ollama/llama3.2']
const nodes = [
  { id: 'client', label: 'Client', x: 100, y: 30 },
  { id: 'ratelimit', label: 'Rate limit', x: 100, y: 95 },
  { id: 'cache', label: 'Exact-match cache', x: 100, y: 160 },
  { id: 'router', label: 'Router by model prefix', x: 100, y: 225 },
  { id: 'Anthropic', label: 'Anthropic', x: 48, y: 300 },
  { id: 'OpenAI', label: 'OpenAI', x: 152, y: 300 },
  { id: 'Ollama', label: 'Ollama', x: 256, y: 300 },
  { id: 'usage', label: 'Usage and cost tracker', x: 152, y: 380 },
  { id: '503', label: '503', x: 256, y: 95 },
]
const edges = [['client', 'ratelimit'], ['ratelimit', 'cache'], ['ratelimit', '503'], ['cache', 'router'], ['router', 'Anthropic'], ['router', 'OpenAI'], ['router', 'Ollama'], ['Anthropic', 'usage'], ['OpenAI', 'usage'], ['Ollama', 'usage']]
function pathFor(result: Simulation) {
  if (result.status === 503) return ['client', 'ratelimit', '503']
  if (result.cache === 'hit') return ['client', 'ratelimit', 'cache']
  return ['client', 'ratelimit', 'cache', 'router', result.provider!, 'usage']
}
export default function GatewaySim() {
  const [model, setModel] = useState(MODELS[0])
  const [redisUp, setRedisUp] = useState(true)
  const state = useRef<GatewayState>({ redisUp: true, cache: new Set() })
  const counter = useRef(0)
  const [last, setLast] = useState<GatewayRequest | null>(null)
  const [result, setResult] = useState<Simulation | null>(null)
  const [log, setLog] = useState<Array<{ id: number; request: GatewayRequest; result: Simulation }>>([])
  const [step, setStep] = useState(0)
  const reduced = useReducedMotion()
  const path = result ? pathFor(result) : []
  const busy = !!result && !reduced && step < path.length - 1
  useEffect(() => {
    if (!result || reduced || step >= pathFor(result).length - 1) return
    const timer = setTimeout(() => setStep(value => value + 1), 350)
    return () => clearTimeout(timer)
  }, [result, reduced, step])
  function send(repeat: boolean) {
    const request = repeat && last ? last : { model, prompt: `Prompt #${++counter.current}`, apiKey: 'portfolio-demo' }
    const outcome = simulate({ ...state.current, redisUp }, request)
    state.current = outcome.nextState
    setLast(request)
    setResult(outcome)
    setStep(0)
    setLog(items => [{ id: (items[0]?.id ?? 0) + 1, request, result: outcome }, ...items].slice(0, 5))
  }
  const visiblePath = reduced ? path : path.slice(0, step + 1)
  const active = nodes.find(node => node.id === visiblePath[visiblePath.length - 1])
  const previous = nodes.find(node => node.id === visiblePath[Math.max(0, visiblePath.length - 2)])
  return <section id="gateway" className={styles.section}>
    <p className={styles.tag}>How a request moves through llm-gateway</p>
    <h2 className={styles.heading}>Send a request through the gateway</h2>
    <p className={styles.sub}>Simulation. It follows the request path in the llm-gateway README and does not call a live gateway.</p>
    <div className={styles.layout}>
      <figure className={styles.figure}>
        <svg viewBox="0 0 310 420" role="img" aria-labelledby="gateway-title gateway-desc">
          <title id="gateway-title">Gateway request path</title><desc id="gateway-desc">Client to rate limit to exact-match cache to model router, then a provider and usage tracking. Redis failure stops at 503. A cache hit skips the provider.</desc>
          {edges.map(([from, to]) => {
            const a = nodes.find(node => node.id === from)!
            const b = nodes.find(node => node.id === to)!
            const used = visiblePath.includes(from) && visiblePath.includes(to)
            return <line key={`${from}-${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={used ? styles.used : styles.edge} />
          })}
          {nodes.map(node => <g key={node.id} className={`${styles.node} ${visiblePath.includes(node.id) ? styles.active : ''} ${node.id === '503' && result?.status === 503 ? styles.error : ''}`}>
            <rect x={node.x - (node.id === 'router' || node.id === 'usage' ? 87 : node.id === 'cache' ? 76 : 43)} y={node.y - 19} width={node.id === 'router' || node.id === 'usage' ? 174 : node.id === 'cache' ? 152 : 86} height="38" rx="4" />
            <text x={node.x} y={node.y} dominantBaseline="middle" textAnchor="middle">{node.label}</text>
          </g>)}
          {active && !reduced && <circle key={`${log[0]?.id}-${step}`} r="4" className={styles.packet}><animateMotion dur="350ms" fill="freeze" path={`M ${previous?.x ?? active.x} ${previous?.y ?? active.y} L ${active.x} ${active.y}`} /></circle>}
        </svg>
      </figure>
      <div className={styles.console}>
        <div className={styles.controls}>
          <label>Model<select value={model} onChange={e => setModel(e.target.value)}>{MODELS.map(name => <option key={name}>{name}</option>)}</select></label>
          <button aria-pressed={!redisUp} onClick={() => setRedisUp(up => !up)}>Kill Redis</button>
          <button disabled={busy} onClick={() => send(false)}>Send request</button>
          <button disabled={!last || busy} onClick={() => send(true)}>Repeat same request</button>
        </div>
        <div className={styles.readout} aria-live="polite" aria-atomic="true">{result ? <><strong className={result.status === 503 ? styles.failure : styles.success}>{result.status}</strong><p>Cache: {result.cache} · Provider: {result.provider ?? 'not called'}</p><p>{result.note}</p></> : <p>Ready. Send a request to trace its path.</p>}</div>
        <h3>Recent requests</h3>
        <ol className={styles.log}>{log.map(item => <li key={item.id}>{item.request.prompt} · {item.request.model}<br />{item.result.status} · cache {item.result.cache} · {item.result.provider ?? 'not called'}</li>)}</ol>
      </div>
    </div>
    <p className={styles.caption}>When Redis is down the limiter fails closed with 503, because a quota that cannot be checked is not enforced. If only the cache call fails, the cache degrades to a miss and the request still goes through.</p>
    <a href="https://github.com/shaikn6/llm-gateway#readme" target="_blank" rel="noopener noreferrer">Read the gateway README ↗</a>
  </section>
}
