import { defineComponent, h } from 'vue'
import DemandesPage from './DemandesPage.vue'

/** Slug du module.json : la page vit sous /admin/modules/demandes. */
const MODULE = 'demandes'

window.InvoiceShelf.booting((_app, _router, extensions) => {
  extensions.registerPage({
    id: 'liste',
    module: MODULE,
    path: 'liste',
    // La page reçoit le client HTTP de l'hôte (URL du serveur, jeton, en-tête company).
    component: defineComponent({
      setup: (_props, { attrs }) => () => h(DemandesPage, { ...attrs, client: extensions.client }),
    }),
    meta: { ability: 'demandes:voir-demandes', title: 'Demandes' },
  })
})
