import { describe, expect, it } from 'vitest'
import results from '../data/profile/results.json'
import { buildDate, filterPrs, formatValue, pairWidths, runningCount, winner, type PullRequest } from './evidence'
const prs: PullRequest[] = [
  { repo: 'Team/Repo', number: 1, title: 'Fix streaming', summary: 'Events', url: '', merged: '2026-11-01', kind: 'code' },
  { repo: 'Other/Docs', number: 2, title: 'Setup', summary: 'Clarify installation', url: '', merged: '2026-10-01', kind: 'docs' },
]
describe('evidence', () => {
  it('filters kind and all search fields without changing order or input', () => {
    expect(filterPrs(prs, 'all', '')).toEqual(prs)
    expect(filterPrs(prs, 'code', '')).toEqual([prs[0]])
    expect(filterPrs(prs, 'docs', 'INSTALLATION')).toEqual([prs[1]])
    expect(filterPrs(prs, 'all', 'team')).toEqual([prs[0]])
    expect(filterPrs(prs, 'all', 'STREAMING')).toEqual([prs[0]])
    expect(filterPrs(prs, 'docs', 'streaming')).toEqual([])
    expect(filterPrs(prs, 'all', 'missing')).toEqual([])
    expect(prs).toHaveLength(2)
  })
  it('handles higher, lower, equal and zero results', () => {
    expect(winner({ mine: 2, base: 1, higher_is_better: true })).toBe('mine')
    expect(winner({ mine: 0, base: 1, higher_is_better: true })).toBe('base')
    expect(winner({ mine: 0, base: 1, higher_is_better: false })).toBe('mine')
    expect(winner({ mine: 0, base: 0, higher_is_better: false })).toBe('tie')
    expect(winner({ mine: 2, base: 2, higher_is_better: true })).toBe('tie')
    expect(winner(results.rows.find(row => row.project === 'orbitwatch')!)).toBe('base')
  })
  it.each(results.rows)('compares $project consistently with its metric direction', row => {
    const expected = row.higher_is_better ? (row.mine > row.base ? 'mine' : 'base') : (row.mine < row.base ? 'mine' : 'base')
    expect(winner(row)).toBe(expected)
  })
  it('scales each pair independently, including zeros and small values', () => {
    expect(pairWidths({ mine: 0, base: 0 })).toEqual({ mine: 0, base: 0 })
    expect(pairWidths({ mine: 0, base: 19.2 })).toEqual({ mine: 0, base: 100 })
    expect(pairWidths({ mine: 0.07, base: 0.14 })).toEqual({ mine: 50, base: 100 })
    expect(pairWidths({ mine: 19.2, base: 9.6 })).toEqual({ mine: 100, base: 50 })
  })
  it('formats without rounding or padding', () => {
    expect(formatValue(0.0819)).toBe('0.0819')
    expect(formatValue(19.2, '%')).toBe('19.2%')
    expect(formatValue(0)).toBe('0')
    expect(formatValue(0.760)).toBe('0.76')
  })
  it('counts only running spaces', () => {
    expect(runningCount([])).toBe(0)
    expect(runningCount([{ stage: 'RUNNING' }, { stage: 'SLEEPING' }, { stage: 'RUNNING' }])).toBe(2)
  })
  it('formats the build date in UTC', () => expect(buildDate('2026-11-29T00:00:00Z')).toBe('29 Nov 2026'))
})
