<template>
  <BasePage>
    <BasePageHeader :title="host.t('documents')" :help="host.t('documents_help')">
      <template #actions>
        <button type="button" class="bpr-btn" @click="host.go('documents/types')">{{ host.t('document_types') }}</button>
        <button type="button" class="bpr-btn bpr-primary" @click="creating = true">{{ host.t('add_document') }}</button>
      </template>
    </BasePageHeader>

    <div class="bpr">
      <div class="bpr-tabs">
        <button v-for="v in VIEWS" :key="v" type="button" :aria-pressed="v === view" @click="view = v"><strong>{{ counts?.[v] ?? '…' }}</strong>{{ host.t(`views.${v}`) }}</button>
      </div>
      <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
      <p v-else-if="documents === null" class="bpr-quiet">{{ host.t('loading') }}</p>
      <div v-else class="bpr-card">
        <p v-if="documents.length === 0" class="bpr-empty">{{ host.t(`no_document.${view}`) }}</p>
        <DocumentTable v-else :host="host" :documents="documents" with-project />
      </div>
      <button v-if="more" type="button" class="bpr-btn bpr-start" :disabled="busy" @click="load(page + 1)">{{ host.t('older') }}</button>
    </div>
    <DocumentForm v-if="creating" :host="host" @close="creating = false" @saved="(d) => host.go(`documents/${d.id}`)" />
  </BasePage>
</template>

<script setup>
import { ref, watch } from 'vue'
import DocumentForm from './DocumentForm.vue'
import DocumentTable from './DocumentTable.vue'
import { API, readError } from './shared.js'

const VIEWS = ['mine', 'others', 'closed']
const props = defineProps({ host: { type: Object, required: true } })
const view = ref('mine')
const documents = ref(null)
const counts = ref(null)
const page = ref(1)
const more = ref(false)
const busy = ref(false)
const error = ref('')
const creating = ref(false)

async function load(wanted) {
  const asked = view.value
  busy.value = true
  error.value = ''
  try {
    const { data } = await props.host.client.get(`${API}/documents`, { params: { view: asked, page: wanted } })
    if (asked !== view.value) return
    documents.value = wanted === 1 ? data.documents : [...documents.value, ...data.documents]
    counts.value = data.counts
    more.value = data.more
    page.value = wanted
  } catch (e) {
    error.value = readError(e).general
  } finally {
    busy.value = false
  }
}
watch(view, () => {
  documents.value = null
  more.value = false
  load(1)
}, { immediate: true })
</script>
