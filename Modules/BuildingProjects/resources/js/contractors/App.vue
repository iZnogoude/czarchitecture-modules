<template>
  <Password v-if="page.name === 'password'" :host="host" :api="api" :company="company" :logo="logo" @done="enter" @back="go('')" />
  <template v-else-if="signedIn === false">
    <SignIn :host="host" :api="api" :company="company" :logo="logo" @done="enter" />
  </template>
  <template v-else>
    <header class="bpr-top">
      <a :href="base" class="bpr-brand" @click.prevent="go('')"><img v-if="logo" :src="logo" :alt="company"><strong v-else>{{ company }}</strong></a>
      <nav :aria-label="host.t('contractors_portal.menu')"><a :href="base" :aria-current="page.name === 'home' ? 'page' : undefined" @click.prevent="go('')">{{ host.t('documents') }}</a></nav>
      <div v-if="home" class="bpr-me"><span>{{ home.user.contractor }}</span><small>{{ home.user.name }} · <button type="button" class="bpr-link" @click="signOut">{{ host.t('contractors_portal.sign_out') }}</button></small></div>
    </header>
    <main ref="main" class="bpr bpr-main" tabindex="-1">
      <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
      <p v-else-if="!home" class="bpr-quiet">{{ host.t('loading') }}</p>
      <Paper v-else-if="page.name === 'document'" :id="page.id" :key="page.id" :host="host" :api="api" :company="company" :base="base" :max="home.max_file_mb" @changed="load" />
      <Home v-else :host="host" :api="api" :company="company" :base="base" :home="home" @added="(d) => { load(); go(`documents/${d.id}`) }" />
    </main>
  </template>
  <p v-if="toast" class="bpr-toast" role="status">{{ toast }}</p>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { readError } from '../shared.js'
import { pageOf } from './client.js'
import Home from './Home.vue'
import Paper from './Paper.vue'
import Password from './Password.vue'
import SignIn from './SignIn.vue'

const props = defineProps({
  slug: { type: String, required: true }, company: { type: String, required: true }, logo: { type: String, default: '' },
  makeHost: { type: Function, required: true },
})
const base = `/${props.slug}/customer/contractors`
const api = `/api/v1/${props.slug}/customer/building-projects/contractor`
const page = ref(pageOf(window.location.pathname, base))
/** null until the first answer; the address stays, to come back to it once signed in. */
const signedIn = ref(null)
const home = ref(null)
const error = ref('')
const toast = ref('')
const main = ref(null)
let timer

const host = props.makeHost({ signedOut, notify, go })

function signedOut() {
  signedIn.value = false
  home.value = null
}
function notify(_type, text) {
  toast.value = text
  clearTimeout(timer)
  timer = setTimeout(() => { toast.value = '' }, 5000)
}
async function go(path) {
  window.history.pushState(null, '', path ? `${base}/${path}` : base)
  await turn()
}
async function turn() {
  page.value = pageOf(window.location.pathname, base)
  window.scrollTo(0, 0)
  await nextTick()
  main.value?.focus({ preventScroll: true })
}
async function load() {
  error.value = ''
  try {
    home.value = (await host.client.get(`${api}/home`)).data
    signedIn.value = true
  } catch (e) {
    if (signedIn.value !== false) error.value = readError(e).general
  }
}
async function enter() {
  signedIn.value = null
  if (page.value.name === 'password') await go('')
  await load()
}
async function signOut() {
  try {
    await host.client.post(`${api}/sign-out`)
    signedOut()
    window.history.replaceState(null, '', base)
    page.value = { name: 'home' }
  } catch (e) {
    notify('error', host.error(readError(e).general))
  }
}
onMounted(() => {
  window.addEventListener('popstate', turn)
  if (page.value.name !== 'password') load()
})
onBeforeUnmount(() => window.removeEventListener('popstate', turn))
</script>
