import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  assemble, checkAgainstSnapshot, classifyPr, cleanTitle, labStatus, spaceStatus, upstreamPrs,
} from './build-evidence.mjs'

const content = JSON.parse(readFileSync(new URL('../src/data/content.json', import.meta.url), 'utf8'))
const profilePrs = JSON.parse(readFileSync(new URL('../src/data/profile/prs.json', import.meta.url), 'utf8'))

const item = (repo, number, title, merged = '2026-10-12T10:00:00Z') => ({
  repository_url: `https://api.github.com/repos/${repo}`,
  number,
  title,
  html_url: `https://github.com/${repo}/pull/${number}`,
  pull_request: { merged_at: merged },
  closed_at: merged,
})

describe('upstreamPrs', () => {
  it('drops the owner repos and the denylisted repo, keeps the rest newest first', () => {
    const prs = upstreamPrs([
      item('shaikn6/lethe', 1, 'feat: own repo'),
      item('RohanGoparaju028/CommonML', 1, 'docs: course repo'),
      item('jackc/pgx', 2638, 'docs(pgxpool): correct the default', '2026-09-07T00:00:00Z'),
      item('crewAIInc/crewAI', 8061, 'fix(anthropic): emit the event'),
    ], content.prKinds)
    expect(prs.map((p) => p.repo)).toEqual(['crewAIInc/crewAI', 'jackc/pgx'])
    expect(prs[0]).toMatchObject({ merged: '2026-10-12', kind: 'code', summary: 'Emit the event' })
    expect(prs[1].kind).toBe('docs')
  })
})

describe('classifyPr', () => {
  it('lets the hand-kept map override the title prefix', () => {
    expect(classifyPr({ repo: 'jiegui2025/hwspec', number: 75, title: 'docs: looks like docs' }, content.prKinds)).toBe('code')
  })

  it('reads docs prefixes in every form the merged titles use', () => {
    for (const title of ['docs: x', 'docs(pgxpool): x', 'DOC: x', '[Docs] Fix x']) {
      expect(classifyPr({ repo: 'a/b', number: 1, title }, {})).toBe('docs')
    }
    expect(classifyPr({ repo: 'a/b', number: 1, title: 'fix(cli): x' }, {})).toBe('code')
  })

  it('files exactly the five known code fixes as code in the profile PR list', () => {
    const code = profilePrs.filter((pr) => classifyPr(pr, content.prKinds) === 'code').map((pr) => `${pr.repo}#${pr.number}`)
    expect(code.sort()).toEqual(Object.keys(content.prKinds).sort())
  })
})

describe('cleanTitle', () => {
  it('strips conventional and bracket prefixes and capitalises', () => {
    expect(cleanTitle('docs: fix stale import paths')).toBe('Fix stale import paths')
    expect(cleanTitle('[Docs] Fix broken samples')).toBe('Fix broken samples')
    expect(cleanTitle('Plain title')).toBe('Plain title')
  })
})

describe('spaceStatus', () => {
  it('fails loudly when the runtime stage is missing', () => {
    expect(() => spaceStatus('x', {})).toThrow(/no runtime stage/)
  })

  it('keeps a sleeping stage instead of failing', () => {
    expect(spaceStatus('x', { runtime: { stage: 'SLEEPING' }, sdk: 'gradio' }).stage).toBe('SLEEPING')
  })
})

describe('labStatus', () => {
  it('reports merged, open and missing pull requests', () => {
    const open = { ...item('justinkay/coda', 19, 'Move the CLI'), pull_request: {}, state: 'open', created_at: '2026-11-25T00:00:00Z' }
    const merged = { ...item('tidalove/molmo2fish', 3, 'Add pycocotools'), state: 'closed', created_at: '2026-11-14T00:00:00Z' }
    const rows = labStatus([{ repo: 'justinkay/coda', number: 19 }, { repo: 'tidalove/molmo2fish', number: 3 }], [open, merged])
    expect(rows.map((r) => r.state)).toEqual(['open', 'merged'])
    expect(() => labStatus([{ repo: 'a/b', number: 9 }], [open])).toThrow(/did not return a\/b#9/)
  })
})

describe('checkAgainstSnapshot', () => {
  const evidence = (count) => assemble({
    prs: Array.from({ length: count }, (_, i) => ({ repo: `org/r${i % 3}`, number: i })),
    spaces: [], publicRepos: 1, labPrs: [], generatedAt: 'now',
  })

  it('counts repositories case-insensitively', () => {
    expect(evidence(5).merged).toMatchObject({ count: 5, repoCount: 3 })
  })

  it('fails on zero pull requests and on a drop below the snapshot', () => {
    expect(() => checkAgainstSnapshot(evidence(0), null)).toThrow(/zero/)
    expect(() => checkAgainstSnapshot(evidence(24), evidence(25))).toThrow(/dropped from 25/)
    expect(() => checkAgainstSnapshot(evidence(25), evidence(25))).not.toThrow()
    expect(() => checkAgainstSnapshot(evidence(26), evidence(25))).not.toThrow()
  })
})
