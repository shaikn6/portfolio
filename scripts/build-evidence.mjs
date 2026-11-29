// Builds src/data/evidence.json from public APIs at build time.
// The token (GITHUB_TOKEN or GH_TOKEN) is only read here, never shipped to the bundle.
// Any API error, an empty PR list or a count below the committed snapshot stops the build.
// ALLOW_STALE=1 is the only way to fall back to the committed snapshot.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const USER = 'shaikn6'
const HF_USER = '9mark9'
// Excluded on purpose: a classmate's course repository, not an upstream project.
const DENYLIST = new Set(['rohangoparaju028/commonml'])

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DATA = join(ROOT, 'src', 'data')
export const OUT = join(DATA, 'evidence.json')
export const SNAPSHOT = join(DATA, 'evidence.snapshot.json')

// "docs: fix X" or "[Docs] Fix X" -> "Fix X". Keeps the rest of the title as written.
export function cleanTitle(title) {
  const stripped = title.replace(/^(\[[^\]]+\]\s*|[a-z]+(\([^)]*\))?!?:\s*)/i, '').trim()
  return stripped.charAt(0).toUpperCase() + stripped.slice(1)
}

export function prKey(pr) {
  return `${pr.repo}#${pr.number}`
}

// The hand-kept map wins. A PR that is not in it falls back to its title prefix.
export function classifyPr(pr, kinds) {
  const mapped = kinds[prKey(pr)]
  if (mapped) return mapped
  return /^(\[docs?\]|docs?(\(|:|!))/i.test(pr.title) ? 'docs' : 'code'
}

export function upstreamPrs(items, kinds) {
  const prs = []
  for (const item of items) {
    const repo = item.repository_url.split('/repos/')[1]
    if (repo.split('/')[0].toLowerCase() === USER || DENYLIST.has(repo.toLowerCase())) continue
    const pr = { repo, number: item.number, title: item.title, url: item.html_url }
    prs.push({
      ...pr,
      summary: cleanTitle(item.title),
      merged: (item.pull_request?.merged_at ?? item.closed_at).slice(0, 10),
      kind: classifyPr(pr, kinds),
    })
  }
  return prs.sort((a, b) => b.merged.localeCompare(a.merged) || a.repo.localeCompare(b.repo))
}

export function spaceStatus(name, body) {
  const stage = body?.runtime?.stage
  if (!stage) throw new Error(`Hugging Face returned no runtime stage for ${name}`)
  return {
    name,
    title: body.cardData?.title ?? name,
    description: body.cardData?.short_description ?? '',
    sdk: body.sdk ?? 'unknown',
    stage,
    url: `https://huggingface.co/spaces/${HF_USER}/${name}`,
    host: body.host ?? null,
  }
}

export function labStatus(wanted, items) {
  const byKey = new Map(items.map((item) => [`${item.repository_url.split('/repos/')[1]}#${item.number}`.toLowerCase(), item]))
  return wanted.map(({ repo, number }) => {
    const item = byKey.get(`${repo}#${number}`.toLowerCase())
    if (!item) throw new Error(`GitHub search did not return ${repo}#${number}`)
    const state = item.pull_request?.merged_at ? 'merged' : item.state
    return { repo, number, title: cleanTitle(item.title), url: item.html_url, state, opened: item.created_at.slice(0, 10) }
  })
}

// Stop conditions. Each one throws so the build exits non-zero.
export function checkAgainstSnapshot(evidence, snapshot) {
  if (evidence.merged.count === 0) throw new Error('GitHub returned zero merged upstream pull requests')
  if (snapshot && evidence.merged.count < snapshot.merged.count) {
    throw new Error(`Merged PR count dropped from ${snapshot.merged.count} (snapshot) to ${evidence.merged.count}`)
  }
}

export function assemble({ prs, spaces, publicRepos, labPrs, generatedAt }) {
  return {
    generatedAt,
    stale: false,
    merged: { count: prs.length, repoCount: new Set(prs.map((p) => p.repo.toLowerCase())).size, prs },
    publicRepos,
    spaces,
    labPrs,
  }
}

async function getJson(url) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-evidence' }
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
  if (token && url.startsWith('https://api.github.com/')) headers.Authorization = `Bearer ${token}`
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} from ${url}`)
  return res.json()
}

async function searchAll(query) {
  const items = []
  for (let page = 1; ; page++) {
    const body = await getJson(`https://api.github.com/search/issues?q=${encodeURIComponent(query)}&per_page=100&page=${page}`)
    if (body.incomplete_results) throw new Error(`GitHub returned incomplete search results for ${query}`)
    items.push(...body.items)
    if (body.items.length < 100) return items
  }
}

async function countPublicRepos() {
  let count = 0
  for (let page = 1; ; page++) {
    const repos = await getJson(`https://api.github.com/users/${USER}/repos?type=owner&per_page=100&page=${page}`)
    count += repos.filter((r) => !r.fork && !r.private).length
    if (repos.length < 100) return count
  }
}

async function collect() {
  const content = JSON.parse(readFileSync(join(DATA, 'content.json'), 'utf8'))
  const prs = upstreamPrs(await searchAll(`author:${USER} is:pr is:merged`), content.prKinds)
  const labQuery = `author:${USER} is:pr ` + [...new Set(content.labPrs.map((p) => p.repo))].map((r) => `repo:${r}`).join(' ')
  const labPrs = labStatus(content.labPrs, await searchAll(labQuery))
  const spaces = []
  for (const name of content.spaces) {
    const res = await fetch(`https://huggingface.co/api/spaces/${HF_USER}/${name}`, { signal: AbortSignal.timeout(30_000) })
    if (!res.ok) throw new Error(`${res.status} ${res.statusText} from Hugging Face for ${name}`)
    spaces.push(spaceStatus(name, await res.json()))
  }
  const publicRepos = await countPublicRepos()
  return assemble({ prs, spaces, publicRepos, labPrs, generatedAt: new Date().toISOString() })
}

function readSnapshot() {
  try {
    return JSON.parse(readFileSync(SNAPSHOT, 'utf8'))
  } catch (err) {
    if (err.code === 'ENOENT') return null
    throw err
  }
}

function write(path, data) {
  writeFileSync(path, JSON.stringify(data, null, 2) + '\n')
}

async function main() {
  const snapshot = readSnapshot()
  try {
    const evidence = await collect()
    checkAgainstSnapshot(evidence, snapshot)
    write(OUT, evidence)
    if (process.argv.includes('--update-snapshot')) write(SNAPSHOT, evidence)
    console.log(`[evidence] ${evidence.merged.count} merged PRs in ${evidence.merged.repoCount} repositories, ` +
      `${evidence.spaces.length} Spaces, ${evidence.publicRepos} public repositories, ${evidence.labPrs.length} lab PRs`)
  } catch (err) {
    if (process.env.ALLOW_STALE === '1' && snapshot) {
      console.warn(`[evidence] FAILED: ${err.message}`)
      console.warn(`[evidence] ALLOW_STALE=1, so the snapshot from ${snapshot.generatedAt} is used and marked stale`)
      write(OUT, { ...snapshot, stale: true })
      return
    }
    console.error(`[evidence] FAILED: ${err.message}`)
    console.error('[evidence] Set ALLOW_STALE=1 to build from the committed snapshot instead.')
    process.exit(1)
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
