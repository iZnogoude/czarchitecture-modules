import './style.css'
import { defineComponent, h } from 'vue'
import ContractorPage from './ContractorPage.vue'
import ContractorsPage from './ContractorsPage.vue'
import CustomerProjects from './CustomerProjects.vue'
import DocumentPage from './DocumentPage.vue'
import DocumentsPage from './DocumentsPage.vue'
import DocumentTypesPage from './DocumentTypesPage.vue'
import { MESSAGES } from './messages.js'
import { addPortalPages } from './portal.js'
import PortalDocumentPage from './PortalDocumentPage.vue'
import PortalDocumentsPage from './PortalDocumentsPage.vue'
import ProjectPage from './ProjectPage.vue'
import ProjectsPage from './ProjectsPage.vue'

/** Slug of module.json: pages live under /admin/modules/building-projects. */
const MODULE = 'building-projects'
const ABILITY = 'building-projects:manage-projects'
const KNOWN_ERRORS = Object.keys(MESSAGES.en.building_projects.errors)

window.InvoiceShelf.booting((app, router, extensions) => {
  extensions.addMessages(MESSAGES)

  const t = (key, values) => app.config.globalProperties.$t(`building_projects.${key}`, values ?? {})
  // What every screen needs from the host: HTTP client, texts, navigation, notifications.
  const host = {
    client: extensions.client,
    t,
    error: (code) => t(`errors.${KNOWN_ERRORS.includes(code) ? code : 'invalid'}`),
    notify: (type, message) => extensions.notify(type, message),
    go: (path) => router.push(`/admin/modules/${MODULE}/${path}`),
  }
  // `key`: opening another record builds the page again instead of reusing the old one.
  const withHost = (component) => defineComponent({
    inheritAttrs: false,
    setup: (_props, { attrs }) => () => h(component, { ...attrs, key: attrs.id, host }),
  })

  for (const [id, path, component, title] of [
    ['projects', 'projects', ProjectsPage, 'projects'],
    ['project', 'projects/:id(\\d+)', ProjectPage, 'project'],
    ['documents', 'documents', DocumentsPage, 'documents'],
    ['document', 'documents/:id(\\d+)', DocumentPage, 'document'],
    ['document-types', 'documents/types', DocumentTypesPage, 'document_types'],
    ['contractors', 'contractors', ContractorsPage, 'contractors'],
    ['contractor', 'contractors/:id(\\d+)', ContractorPage, 'contractor'],
  ]) {
    extensions.registerPage({
      id, module: MODULE, path, component: withHost(component), meta: { ability: ABILITY, title: `building_projects.${title}` },
    })
  }

  addPortalPages(router, MODULE, [['documents', withHost(PortalDocumentsPage)], ['documents/:id(\\d+)', withHost(PortalDocumentPage)]])

  extensions.registerEntityPanel('customer', {
    id: `${MODULE}.customer-projects`,
    component: defineComponent({
      props: { context: { type: Object, required: true } },
      setup: (props) => () => {
        const customer = props.context.record()
        return customer && props.context.can(ABILITY) ? h(CustomerProjects, { key: customer.id, customerId: customer.id, host }) : null
      },
    }),
  })
})
