import { defineComponent, h } from 'vue'
import CreneauxPage from './CreneauxPage.vue'

/** Slug du module.json : la page vit sous /admin/modules/rendez-vous. */
const MODULE = 'rendez-vous'

window.InvoiceShelf.booting((_app, _router, extensions) => {
  extensions.registerPage({
    id: 'creneaux',
    module: MODULE,
    path: 'creneaux',
    // La page reçoit le client HTTP de l'hôte (URL du serveur, jeton, en-tête company).
    component: defineComponent({
      setup: (_props, { attrs }) => () => h(CreneauxPage, { ...attrs, client: extensions.client, notifier: extensions.notify.bind(extensions) }),
    }),
    meta: { ability: 'rendez-vous:gerer-creneaux', title: 'Rendez-vous' },
  })
})
