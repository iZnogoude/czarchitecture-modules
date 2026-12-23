<template>
  <FormDialog :host="host" :title="host.t(document ? 'add_new_version' : 'add_document')" :submit-label="host.t('contractors_portal.send')" :busy="busy" :error="error" @close="$emit('close', !!error)" @submit="save">
    <p v-if="document"><strong>{{ document.name }}</strong>, {{ host.t('version_number', { number: document.pending.version + 1 }).toLowerCase() }}</p>
    <div class="bpr-fields">
      <template v-if="!document">
        <SelectField v-model="form.project_id" :host="host" :label="host.t('project')" :options="projects.map((p) => ({ id: p.id, label: `${p.name}, ${p.lots.join(', ')}` }))" :error="errors.project_id" required wide />
        <SelectField v-model="form.type_id" :host="host" :label="host.t('type')" :options="types" :error="errors.type_id" required />
      </template>
      <TextField v-model="form.amount" :host="host" :label="host.t('amount')" :hint="host.t(document ? 'amount_hint' : 'optional')" :error="errors.amount" inputmode="decimal" />
      <TextField v-if="!document" v-model="form.name" :host="host" :label="host.t('document_name')" :hint="host.t('document_name_hint')" :error="errors.name" required wide />
      <FileField v-model="form.file" :host="host" :label="host.t('file')" :error="errors.file" accept=".pdf,.jpg,.jpeg,.png" :hint="host.t('contractors_portal.file_hint', { max })" required />
    </div>
    <p class="bpr-quiet">{{ host.t(busy ? 'contractors_portal.sending' : 'contractors_portal.final', { company }) }}</p>
  </FormDialog>
</template>

<script setup>
import { reactive } from 'vue'
import { parseAmount, toForm } from '../documents.js'
import FileField from '../FileField.vue'
import FormDialog from '../FormDialog.vue'
import SelectField from '../SelectField.vue'
import TextField from '../TextField.vue'
import { useSubmit } from '../useSubmit.js'

/** A new document or, given `document`, the version it waits for. */
const props = defineProps({
  host: { type: Object, required: true },
  url: { type: String, required: true },
  company: { type: String, required: true },
  max: { type: Number, required: true },
  projects: { type: Array, default: () => [] },
  types: { type: Array, default: () => [] },
  document: { type: Object, default: null },
})
const emit = defineEmits(['close', 'saved'])
const only = (list) => (list.length === 1 ? list[0].id : null)
const last = props.document?.amount ?? null
const form = reactive({
  project_id: only(props.projects), type_id: only(props.types), name: '', file: null,
  amount: last === null ? '' : (last / 100).toFixed(2).replace('.', props.host.t('decimal_mark')),
})
const { busy, error, errors, submit } = useSubmit()

async function save() {
  if (form.file && form.file.size > props.max * 1024 * 1024) {
    errors.value = { file: 'file_too_big' }
    error.value = 'fields'
    return
  }
  const { pending } = props.document ?? {}
  const fields = { file: form.file, amount: parseAmount(form.amount), ...(pending ? { step: pending.step, after: pending.version } : { project_id: form.project_id, type_id: form.type_id, name: form.name }) }
  let saved
  if (await submit(async () => { saved = (await props.host.client.post(props.url, toForm(fields))).data.document })) {
    props.host.notify('success', props.host.t('contractors_portal.sent', { company: props.company }))
    emit('saved', saved)
  }
}
</script>
