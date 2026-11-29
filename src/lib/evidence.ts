export interface PullRequest {
  repo: string
  number: number
  title: string
  url: string
  summary: string
  merged: string
  kind: 'code' | 'docs'
}
export interface Space {
  name: string
  title: string
  description: string
  sdk: string
  stage: string
  url: string
  host: string
}
export interface LabPr {
  repo: string
  number: number
  title: string
  url: string
  state: string
  opened: string
}
export interface Evidence {
  generatedAt: string
  stale: boolean
  merged: { count: number; repoCount: number; prs: PullRequest[] }
  publicRepos: number
  spaces: Space[]
  labPrs: LabPr[]
}
export type PrKind = 'all' | PullRequest['kind']
export interface ResultRow {
  project: string
  metric: string
  mine_label: string
  mine: number
  base_label: string
  base: number
  higher_is_better: boolean
  unit?: string
  caveat: string
  source: string
}
export function filterPrs<T extends PullRequest>(prs: T[], kind: PrKind, query: string): T[] {
  const needle = query.toLowerCase()
  return prs.filter(pr => (kind === 'all' || pr.kind === kind) &&
    [pr.repo, pr.summary, pr.title].some(text => text.toLowerCase().includes(needle)))
}
export function winner(row: Pick<ResultRow, 'mine' | 'base' | 'higher_is_better'>): 'mine' | 'base' | 'tie' {
  if (row.mine === row.base) return 'tie'
  return (row.mine > row.base) === row.higher_is_better ? 'mine' : 'base'
}
export function pairWidths(row: Pick<ResultRow, 'mine' | 'base'>): { mine: number; base: number } {
  const max = Math.max(row.mine, row.base)
  return max === 0 ? { mine: 0, base: 0 } : { mine: row.mine / max * 100, base: row.base / max * 100 }
}
export function formatValue(value: number, unit?: string): string {
  return `${value}${unit ?? ''}`
}
export function runningCount(spaces: Pick<Space, 'stage'>[]): number {
  return spaces.filter(space => space.stage === 'RUNNING').length
}
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })
export function buildDate(date: string): string {
  return dayFormat.format(new Date(date))
}
export function monthLabel(month: string): string {
  return monthFormat.format(new Date(`${month}-01T00:00:00Z`))
}
