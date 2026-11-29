import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react(), {
    name: 'evidence-metadata',
    transformIndexHtml(html) {
      const evidence = JSON.parse(readFileSync(new URL('./src/data/evidence.json', import.meta.url), 'utf8'))
      return html.replaceAll('%MERGED_COUNT%', String(evidence.merged.count)).replaceAll('%MERGED_REPOS%', String(evidence.merged.repoCount))
    },
  }],
  build: { target: 'es2020' },
})
