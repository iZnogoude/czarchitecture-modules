import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

// Construit le front d'un module : MODULE=RendezVous vite build.
// Sortie dans Modules/<Module>/dist (init.js + style.css), commitée comme le demande le SDK.
const module = process.env.MODULE
// PAGE=contractors : une page à part du même module (resources/js/<page>/main.js, sortie
// dist/<page>.js et .css), avec son propre Vue puisque l'hôte n'y est pas chargé. À
// construire après init.js, qui vide dist/.
const page = process.env.PAGE
const racine = resolve(import.meta.dirname, 'Modules', module ?? '')
const entree = resolve(racine, 'resources/js', page ? `${page}/main.js` : 'init.js')
if (!module || !existsSync(entree)) {
  throw new Error('Préciser MODULE=<Nom> (un dossier de Modules/ avec resources/js/init.js).')
}

/**
 * Le module tourne sur l'instance Vue de l'hôte (window.__invoiceshelf_vue), ce qui
 * rend aussi disponibles ses composants Base* enregistrés globalement.
 */
function vueDeLHote() {
  return {
    name: 'vue-de-l-hote',
    enforce: 'pre',
    resolveId(source) {
      if (source === 'vue') return { id: 'vue', external: true }
    },
    renderChunk(code) {
      return code.replace(/import\s*(\{[^}]+\})\s*from\s*"vue"\s*;?/g, 'const $1 = window.__invoiceshelf_vue;')
    },
  }
}

export default defineConfig({
  define: page ? { 'process.env.NODE_ENV': '"production"' } : {},
  build: {
    outDir: resolve(racine, 'dist'),
    emptyOutDir: !page,
    lib: {
      entry: entree,
      formats: ['es'],
      fileName: () => `${page ?? 'init'}.js`,
      cssFileName: page ?? 'style',
    },
  },
  plugins: [...(page ? [] : [vueDeLHote()]), vue({ template: { transformAssetUrls: { base: null, includeAbsolute: false } } })],
})
