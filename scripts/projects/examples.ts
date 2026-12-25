// Code shared between the English and Chinese walkthroughs.
export const examples: Record<string, string> = {
  triggerix: `~~~ts
import { createRuntime, defineTrigger } from 'triggerix'

const runtime = createRuntime()
runtime.registerEvent('button.click')
runtime.registerAction('log', params => console.log(params.msg))
runtime.addTrigger(defineTrigger({
  id: 'save-feedback',
  event: { type: 'button.click', source: 'save' },
  actions: [{ type: 'log', params: { msg: 'Saved' } }]
}))
await runtime.emit('button.click', { source: 'save' })
~~~`,
  'bigseek-js': `~~~ts
import { serveSearch } from 'bigseek'

serveSearch({
  wasm: {
    glueUrl: '/search/bigseek.js',
    wasmUrl: '/search/bigseek_bg.wasm',
    indexUrl: '/search/search.idx'
  }
})
~~~`,
  'h2l-ranking': `~~~vue
<script setup lang="ts">
import H2lRanking from 'h2l-ranking'
import 'h2l-ranking/style.css'

const rankings = {
  hang: [{ title: 'Sunrise', cover: '/sunrise.jpg' }],
  upper: [],
  middle: [],
  lower: [],
  la: []
}
</script>

<template>
  <H2lRanking :rankings="rankings" />
</template>
~~~`,
  stagetty: `~~~ts
import { runStageCommand } from 'stagetty'

await runStageCommand('Build', 'pnpm', ['build'], {
  cwd: process.cwd(),
  maxLines: 5
})
~~~`,
  'nano-pastel': `~~~ts
import { pastelsFor } from 'nano-pastel'

const keys = ['design', 'engineering']
const colors = pastelsFor(keys, { strategy: 'hash' })
console.log(colors.design)
~~~`,
  'uno-colors': `~~~ts
import { defineConfig } from 'unocss'
import { unoColors } from 'uno-colors'

export default defineConfig({
  theme: {
    colors: unoColors({ primary: '#64cc96' })
  }
})
~~~`,
  'lodash-imports': `~~~ts
import { defineConfig } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import LodashImports from 'lodash-imports'

export default defineConfig({
  plugins: [AutoImport({ imports: [LodashImports()] })]
})
~~~`,
  'unplugin-build-stamp': `~~~ts
import { defineConfig } from 'vite'
import buildStamp from 'unplugin-build-stamp/vite'

export default defineConfig({
  plugins: [buildStamp()]
})
~~~`,
  'markdown-it-extra-link': `~~~ts
import MarkdownIt from 'markdown-it'
import extraLink from 'markdown-it-extra-link'

const md = new MarkdownIt().use(extraLink, { renderMode: 'anchor' })
console.log(md.renderInline('{link:github:imba97/blog-vite,My Blog}'))
~~~`
}
