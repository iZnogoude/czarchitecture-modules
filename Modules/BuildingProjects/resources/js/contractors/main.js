import './style.css'
import { createApp } from 'vue'
import { MESSAGES } from '../messages.js'
import App from './App.vue'
import { createClient, translator } from './client.js'

/** The contractors' portal: an application of its own, on a page of its own. */
const root = document.getElementById('contractors')
const { slug, company, logo } = root.dataset
const messages = MESSAGES[document.documentElement.lang]?.building_projects ?? MESSAGES.en.building_projects
const t = translator(messages)

createApp(App, {
  slug, company, logo,
  // The same shape as the host of the other screens, whose components are reused here.
  makeHost: (events) => ({
    client: createClient(events.signedOut),
    t,
    error: (code) => t(`errors.${code in messages.errors ? code : 'invalid'}`),
    notify: events.notify,
    go: events.go,
  }),
}).mount(root)
