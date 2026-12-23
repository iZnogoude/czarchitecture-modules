<template>
  <FormDialog :host="host" :title="host.t('new_version')" :submit-label="host.t('add_document')" :busy="busy" :error="error" @close="$emit('close')" @submit="save">
    <p v-if="note">{{ note }}</p>
    <div class="bpr-fields">
      <FileField v-model="form.file" :host="host" :label="host.t('file')" :error="errors.file" required />
      <TextField v-model="form.amount" :host="host" :label="host.t('amount')" :hint="host.t('amount_hint')" :error="errors.amount" inputmode="decimal" />
    </div>
  </FormDialog>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { parseAmount, toForm } from './documents.js'
import FileField from './FileField.vue'
import FormDialog from './FormDialog.vue'
import { API } from './shared.js'
import TextField from './TextField.vue'
import { useSubmit } from './useSubmit.js'

const props = defineProps({ host: { type: Object, required: true }, document: { type: Object, required: true } })
const emit = defineEmits(['close', 'saved'])
const last = props.document.amount
const form = reactive({ file: null, amount: last === null ? '' : (last / 100).toFixed(2).replace('.', props.host.t('decimal_mark')) })
const { busy, error, errors, submit } = useSubmit()
/** Nothing to redo when this file is what the circuit waits for, or when there is no circuit. */
const note = computed(() => {
  const waited = props.document.steps.find((s) => s.state === 'current')?.action === 'deposit'
  return props.document.state === 'running' && !waited ? props.host.t('version_resets', { version: props.document.version }) : ''
})

async function save() {
  let saved
  if (await submit(async () => {
    saved = (await props.host.client.post(`${API}/documents/${props.document.id}/versions`, toForm({ after: props.document.version, file: form.file, amount: parseAmount(form.amount) }))).data.document
  })) emit('saved', saved)
}
</script>
