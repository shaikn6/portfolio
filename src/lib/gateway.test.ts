import { describe, expect, it } from 'vitest'
import { routeModel, simulate } from './gateway'
const request = { model: 'claude-haiku-4-5', prompt: 'Hello', apiKey: 'demo' }
describe('gateway request path', () => {
  it.each([['claude-haiku-4-5', 'Anthropic'], ['gpt-4o-mini', 'OpenAI'], ['o1-mini', 'OpenAI'], ['ollama/llama3.2', 'Ollama'], ['unknown', 'Anthropic']])('routes %s to %s', (model, provider) => expect(routeModel(model)).toBe(provider))
  it('records the full path and caches repeats without upstream usage', () => {
    const first = simulate({ redisUp: true, cache: new Set() }, request)
    expect(first.steps.map(step => step.stage)).toEqual(['ratelimit', 'cache', 'router', 'provider', 'usage'])
    expect(first.cache).toBe('miss')
    const repeat = simulate(first.nextState, request)
    expect(repeat.cache).toBe('hit')
    expect(repeat.status).toBe(200)
    expect(repeat.steps.map(step => step.stage)).toEqual(['ratelimit', 'cache'])
    expect(repeat.note).toBe('Cache hit. Upstream not called, cost 0.0')
    expect(simulate(first.nextState, { ...request, model: 'gpt-4o-mini' }).cache).toBe('miss')
    expect(simulate(first.nextState, { ...request, apiKey: 'other' }).cache).toBe('miss')
    expect(simulate(first.nextState, { ...request, prompt: 'Other' }).cache).toBe('miss')
  })
  it('fails closed before cache, including with a warmed cache', () => {
    const first = simulate({ redisUp: true, cache: new Set() }, request)
    const result = simulate({ ...first.nextState, redisUp: false }, request)
    expect(result.status).toBe(503)
    expect(result.cache).toBe('skipped')
    expect(result.steps.map(step => step.stage)).toEqual(['ratelimit'])
    expect(result.note).toBe('Rate limiter cannot reach Redis, so it fails closed with 503 and Retry-After: 5')
  })
  it('never mutates input state or aliases its cache', () => {
    const state = { redisUp: true, cache: new Set<string>() }
    const result = simulate(state, request)
    expect(state.cache.size).toBe(0)
    expect(result.nextState.cache.size).toBe(1)
    expect(result.nextState.cache).not.toBe(state.cache)
  })
})
