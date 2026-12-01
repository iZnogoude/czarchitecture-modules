import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

// Construit le front d'un module : MODULE=RendezVous vite build.
// Sortie dans Modules/<Module>/dist (init.js + style.css), commitée comme le demande le SDK.
const module = process.env.MODULE
const racine = resolve(import.meta.dirname, 'Modules', module ?? '')
if (!module || !existsSync(resolve(racine, 'resources/js/init.js'))) {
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
  build: {
    outDir: resolve(racine, 'dist'),
    emptyOutDir: true,
    lib: {
      entry: resolve(racine, 'resources/js/init.js'),
      formats: ['es'],
      fileName: () => 'init.js',
      cssFileName: 'style',
    },
  },
  plugins: [vueDeLHote(), vue({ template: { transformAssetUrls: { base: null, includeAbsolute: false } } })],
})
