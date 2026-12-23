<template>
  <section class="bpr-card">
    <div class="bpr-card-head">
      <h2>{{ host.t('documents') }}</h2>
      <button v-if="!project.archived" type="button" class="bpr-btn" @click="creating = true">{{ host.t('add_document') }}</button>
    </div>
    <p v-if="error" class="bpr-empty" role="alert">{{ host.error(error) }}</p>
    <p v-else-if="documents === null" class="bpr-empty">{{ host.t('loading') }}</p>
    <p v-else-if="documents.length === 0" class="bpr-empty">{{ host.t('no_document.project') }}</p>
    <DocumentTable v-else :host="host" :documents="documents" />
    <DocumentForm v-if="creating" :host="host" :project="project" @close="creating = false" @saved="(d) => host.go(`documents/${d.id}`)" />
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import DocumentForm from './DocumentForm.vue'
import DocumentTable from './DocumentTable.vue'
import { API, readError } from './shared.js'

const props = defineProps({ host: { type: Object, required: true }, project: { type: Object, required: true } })
const documents = ref(null)
const error = ref('')
const creating = ref(false)

onMounted(async () => {
  try {
    documents.value = (await props.host.client.get(`${API}/documents`, { params: { project_id: props.project.id } })).data.documents
  } catch (e) {
    error.value = readError(e).general
  }
})
</script>
