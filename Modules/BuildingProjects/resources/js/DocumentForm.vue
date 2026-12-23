<template>
  <FormDialog :host="host" :title="host.t('add_document')" :submit-label="host.t('add_document')" :busy="busy" :ready="projects !== null && types !== null && !blocked" :error="error" @close="$emit('close')" @submit="save">
    <p v-if="projects?.length === 0" class="bpr-notice bpr-amber">{{ host.t('no_project') }}</p>
    <div class="bpr-fields">
      <SelectField v-model="form.project_id" :host="host" :label="host.t('project')" :options="(projects ?? []).map((p) => ({ id: p.id, label: `${p.name} (${p.customer.name})` }))" :error="errors.project_id" required />
      <SelectField v-model="form.type_id" :host="host" :label="host.t('document_type')" :options="types ?? []" :error="errors.type_id" required />
      <p v-if="blocked" class="bpr-notice bpr-amber bpr-wide">{{ host.t('no_contractor_on_project') }}</p>
      <SelectField v-else-if="type?.needs_contractor && form.project_id" v-model="form.contractor_id" :host="host" :label="host.t('contractor')" :options="contractors ?? []" :error="errors.contractor_id" required wide />
      <TextField v-model="form.name" :host="host" :label="host.t('document_name')" :hint="host.t('document_name_hint')" :error="errors.name" required wide />
      <TextField v-model="form.amount" :host="host" :label="host.t('amount')" :hint="host.t('optional')" :error="errors.amount" inputmode="decimal" />
      <FileField v-model="form.file" :host="host" :label="host.t('file')" :error="errors.file" required />
      <p v-if="type" class="bpr-quiet bpr-wide">{{ type.steps.length ? host.t('will_follow', { steps: type.steps.map((s) => s.label).join(' → ') }) : host.t('will_be_filed') }}</p>
    </div>
  </FormDialog>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { parseAmount, toForm } from './documents.js'
import FileField from './FileField.vue'
import FormDialog from './FormDialog.vue'
import SelectField from './SelectField.vue'
import { API, readError } from './shared.js'
import TextField from './TextField.vue'
import { useSubmit } from './useSubmit.js'

const props = defineProps({ host: { type: Object, required: true }, project: { type: Object, default: null } })
const emit = defineEmits(['close', 'saved'])
const form = reactive({ project_id: props.project?.id ?? null, type_id: null, contractor_id: null, name: '', amount: '', file: null })
const projects = ref(props.project ? [props.project] : null)
const types = ref(null)
const contractors = ref(null)
const { busy, error, errors, submit } = useSubmit()
const type = computed(() => types.value?.find((t) => t.id === form.type_id))
/** The type names a contractor, and the project has none yet. */
const blocked = computed(() => Boolean(type.value?.needs_contractor && contractors.value?.length === 0))

onMounted(async () => {
  try {
    const [t, p] = await Promise.all([
      props.host.client.get(`${API}/document-types`),
      props.project ? null : props.host.client.get(`${API}/projects`),
    ])
    types.value = t.data.types
    if (p) projects.value = p.data.projects
  } catch (e) {
    error.value = readError(e).general
  }
})
watch(() => form.project_id, async (id) => {
  form.contractor_id = null
  contractors.value = null
  if (!id) return
  try {
    const { lots } = (await props.host.client.get(`${API}/projects/${id}`)).data.project
    if (id !== form.project_id) return
    contractors.value = [...new Map(lots.map((l) => [l.contractor.id, { id: l.contractor.id, label: l.contractor.name }])).values()]
    if (contractors.value.length === 1) form.contractor_id = contractors.value[0].id
  } catch (e) {
    error.value = readError(e).general
  }
}, { immediate: true })

async function save() {
  let saved
  if (await submit(async () => {
    const fields = { ...form, amount: parseAmount(form.amount), contractor_id: type.value?.needs_contractor ? form.contractor_id : null }
    saved = (await props.host.client.post(`${API}/documents`, toForm(fields))).data.document
  })) {
    props.host.notify('success', props.host.t('document_added'))
    emit('saved', saved)
  }
}
</script>
