export type Provider = 'Anthropic' | 'OpenAI' | 'Ollama'
export interface GatewayState { redisUp: boolean; cache: Set<string> }
export interface GatewayRequest { model: string; prompt: string; apiKey: string }
export interface Simulation {
  steps: Array<{ stage: 'ratelimit' | 'cache' | 'router' | 'provider' | 'usage'; result: string }>
  status: number
  provider?: Provider
  cache: 'hit' | 'miss' | 'skipped'
  note: string
  nextState: GatewayState
}
export function routeModel(model: string): Provider {
  if (model.startsWith('ollama/')) return 'Ollama'
  if (model.startsWith('gpt') || model.startsWith('o1')) return 'OpenAI'
  return 'Anthropic'
}
export function simulate(state: GatewayState, request: GatewayRequest): Simulation {
  const nextState = { redisUp: state.redisUp, cache: new Set(state.cache) }
  const steps: Simulation['steps'] = [{ stage: 'ratelimit', result: state.redisUp ? 'Quota checked' : 'Redis unreachable' }]
  if (!state.redisUp) return { steps, status: 503, cache: 'skipped', note: 'Rate limiter cannot reach Redis, so it fails closed with 503 and Retry-After: 5', nextState }
  // A tuple avoids collisions between adjoining fields.
  const key = JSON.stringify([request.apiKey, request.model, request.prompt])
  if (state.cache.has(key)) {
    steps.push({ stage: 'cache', result: 'Exact match' })
    return { steps, status: 200, cache: 'hit', note: 'Cache hit. Upstream not called, cost 0.0', nextState }
  }
  steps.push({ stage: 'cache', result: 'Miss' })
  const provider = routeModel(request.model)
  steps.push({ stage: 'router', result: provider }, { stage: 'provider', result: provider }, { stage: 'usage', result: 'Tokens and cost recorded per key' })
  nextState.cache.add(key)
  return { steps, status: 200, provider, cache: 'miss', note: 'Provider called. Tokens and cost recorded per key', nextState }
}
