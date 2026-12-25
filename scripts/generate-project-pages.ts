import type { GeneratedProjectCandidate } from './project-candidates.ts'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { projectCandidates } from './project-candidates.ts'
import { examples } from './projects/examples.ts'
import { projectBoundaries } from './project-boundaries.ts'

const pageLabels = {
  en: { index: 'Overview', 'getting-started': 'Getting started', architecture: 'Architecture', faq: 'FAQ' },
  zh: { index: '总览', 'getting-started': '快速开始', architecture: '架构', faq: '常见问题' }
}
type Locale = keyof typeof pageLabels
type Page = keyof typeof pageLabels.en

function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replaceAll('`', '')
}

function projectPages(project: GeneratedProjectCandidate, locale: Locale) {
  const { id, name, repo, runtime, lastVerified } = project
  const zh = locale === 'zh'
  const labels = pageLabels[locale]
  const root = zh ? '/zh/' : '/'
  const base = root + 'projects/' + id + '/'
  const description = zh ? project.descriptionZh : project.description
  const example = project.example[locale]
  const architecture = project.architecture[locale]
  const question = project.question[locale]
  const flow = projectBoundaries[id]?.[locale]
  if (!flow) throw new Error('[project-pages] Missing data flow for ' + id)
  const directory = repo.split('/').at(-1)
  const commands = ['git clone ' + repo + '.git', 'cd ' + directory, ...project.commands]
  const sources = [
    '[' + (zh ? '源码与说明' : 'Source and README') + '](' + repo + '#readme)',
    project.docsUrl && '[' + (zh ? '项目文档' : 'Documentation') + '](' + project.docsUrl + ')'
  ].filter(Boolean).join(' · ')

  function page(key: Page, summary: string, sections: string[]) {
    const title = name + ' — ' + labels[key]
    const links = Object.entries(labels)
      .filter(([slug]) => slug !== key)
      .map(([slug, label]) => '[' + label + '](' + base + (slug === 'index' ? '' : slug) + ')')
    return [
      '---',
      'title: ' + JSON.stringify(title),
      'description: ' + JSON.stringify(plainText(summary)),
      'project: ' + id,
      'type: ' + (key === 'index' ? 'project' : key),
      'lang: ' + (zh ? 'zh-CN' : 'en'),
      'updated: ' + lastVerified,
      '---',
      '',
      '# ' + (key === 'index' ? name : title),
      '',
      sections.join('\n\n'),
      '',
      sources,
      '',
      links.join(' · '),
      ''
    ].join('\n')
  }

  const development = project.inDevelopment?.[locale]
  const preview = development ? [
    zh ? '## 本地开发中，尚未发布' : '## Local development preview (unreleased)',
    development
  ] : []
  const overview = [
    description,
    [
      zh ? '| 项目信息 | 说明 |' : '| Project detail | Value |',
      '| --- | --- |',
      '| ' + (zh ? '技术栈' : 'Stack') + ' | ' + runtime + ' |',
      '| ' + (zh ? '输入' : 'Input') + ' | ' + flow[0] + ' |',
      '| ' + (zh ? '输出' : 'Output') + ' | ' + flow[2] + ' |',
      '| ' + (zh ? '维护者' : 'Maintainer') + ' | [imba97](' + root + 'about) |'
    ].join('\n'),
    '[' + question + '](' + base + 'faq)'
  ]
  return {
    index: page('index', description, overview),
    'getting-started': page('getting-started', name + ' — ' + example, [
      zh ? '## 从源码运行' : '## Work from source',
      ['~~~bash', ...commands, '~~~'].join('\n'),
      zh ? '## 实际用法' : '## Try it in practice',
      example,
      ...(examples[id] ? [examples[id]] : [])
    ]),
    architecture: page('architecture', name + ' — ' + architecture, [
      architecture,
      zh ? '## 数据流' : '## Data flow',
      ['~~~text', flow.join('\n  ↓\n'), '~~~'].join('\n'),
      ...preview
    ]),
    faq: page('faq', name + ' — ' + question, [
      '## ' + question,
      project.answer[locale],
      zh ? '## 如何在本地验证？' : '## How do I check a local build?',
      (zh ? '按[快速开始](' : 'Follow [Getting started](') + base + 'getting-started)' +
        (zh ? '准备源码，然后运行 ' : ' to prepare the checkout, then run ') +
        '`' + project.commands.at(-1) + '`' + (zh ? '。' : '.')
    ])
  }
}

async function writeProjects(locale: Locale) {
  const root = join('docs', locale === 'zh' ? 'zh' : '', 'projects')
  const zh = locale === 'zh'
  const links: string[] = []
  for (const project of projectCandidates) {
    const { id, name, description, descriptionZh } = project
    const link = (zh ? '/zh' : '') + '/projects/' + id + '/'
    links.push('- [' + name + '](' + link + ') — ' + (zh ? descriptionZh : description))
    if (project.authored) continue
    const directory = join(root, id)
    await mkdir(directory, { recursive: true })
    for (const [key, content] of Object.entries(projectPages(project, locale)))
      await writeFile(join(directory, key + '.md'), content, 'utf8')
  }
  const title = zh ? '项目' : 'Projects'
  const description = zh
    ? '按项目查找使用场景、上手步骤、架构和常见问题。'
    : 'Find examples, setup instructions, architecture and answers by project.'
  const index = [
    '---',
    'title: ' + title + ' — Imba97 Projects',
    'description: ' + description,
    'type: index',
    'lang: ' + (zh ? 'zh-CN' : 'en'),
    '---',
    '',
    '# ' + title,
    '',
    description,
    '',
    zh ? '[按使用场景浏览六个专题](/zh/guide/topics)' : '[Explore six guides by task](/guide/topics)',
    '',
    (zh ? '## 全部项目' : '## All projects'),
    '',
    ...links,
    ''
  ]
  await writeFile(join(root, 'index.md'), index.join('\n'), 'utf8')
}

await writeProjects('en')
await writeProjects('zh')
console.log('[project-pages] indexed ' + projectCandidates.length + ' bilingual projects')
