import { defineComponent, h } from 'vue'
import GuidePage from './GuidePage.vue'

/** Slug du module.json : la page vit sous /admin/modules/aide. */
const MODULE = 'aide'

window.InvoiceShelf.booting((_app, _router, extensions) => {
  extensions.registerPage({
    id: 'guide',
    module: MODULE,
    path: 'guide',
    // La page reçoit le client HTTP de l'hôte (URL du serveur, jeton, en-tête company).
    component: defineComponent({
      setup: (_props, { attrs }) => () => h(GuidePage, { ...attrs, client: extensions.client }),
    }),
    meta: { title: 'Aide' },
  })
})
