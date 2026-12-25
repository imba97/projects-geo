import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

interface Page {
  route: string
  url: string
  project: string
  lang: string
  title: string
  description: string
}

interface Project {
  id: string
  url: string
  llms: string
  pages: Page[]
}

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) throw new Error('[geo] ' + message)
}

function checkMirrors(projects: Project[], pages: Page[]) {
  const ids = new Set(projects.map(project => project.id))
  const routes = new Set(pages.map(page => page.route))
  assert(ids.size === projects.length, 'Duplicate project IDs')
  assert(routes.size === pages.length, 'Duplicate page routes')
  for (const page of pages) {
    const zh = page.route.startsWith('/zh/')
    const mirror = zh ? page.route.slice(3) : '/zh' + page.route
    assert(routes.has(mirror), 'Missing translation ' + mirror)
    assert(page.lang === (zh ? 'zh-CN' : 'en'), 'Unexpected language on ' + page.route)
    if (page.project) {
      assert(ids.has(page.project), 'Unknown project on ' + page.route)
      const prefix = (zh ? '/zh' : '') + '/projects/' + page.project + '/'
      assert(page.route.startsWith(prefix), 'Wrong project on ' + page.route)
    }
  }
  for (const project of projects) {
    const paths = new Set(project.pages.map(page => page.route))
    for (const suffix of ['', 'getting-started', 'architecture', 'faq']) {
      const route = '/projects/' + project.id + '/' + suffix
      assert(paths.has(route) && paths.has('/zh' + route), 'Incomplete project pages for ' + route)
    }
  }
}

// Build times and filesystem modification times change on a fresh checkout.
function normalizeFeed(text: string) {
  return text.replaceAll('\r\n', '\n').replace(/^Generated: .+$/m, 'Generated:')
}

function stableSummary(summary: unknown) {
  return JSON.stringify(summary, (key, value) => {
    if (key === 'generatedAt') return undefined
    if (key === 'updated' && typeof value === 'string' && value.includes('T')) return undefined
    return value
  })
}

export async function checkGeo(
  root: string,
  summary: { projects: Project[], pages: Page[] },
  feeds: Map<string, string>
) {
  checkMirrors(summary.projects, summary.pages)
  const stored = JSON.parse(await readFile(join(root, 'summary.json'), 'utf8'))
  assert(stableSummary(stored) === stableSummary(summary), 'Stale summary.json. Run pnpm generate:geo')
  for (const [file, content] of feeds) {
    const existing = await readFile(join(root, file), 'utf8')
    assert(normalizeFeed(existing) === normalizeFeed(content), 'Stale ' + file + '. Run pnpm generate:geo')
  }
  const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8')
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
  assert(urls.length === summary.pages.length, 'Wrong sitemap page count')
  const indexed = new Set(urls)
  for (const page of summary.pages)
    assert(indexed.has(page.url), 'Missing sitemap URL ' + page.url)
}
