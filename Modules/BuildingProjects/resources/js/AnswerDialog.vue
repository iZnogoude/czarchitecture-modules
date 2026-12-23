<template>
  <FormDialog :host="host" :title="title" :submit-label="host.t(refusing ? 'save_refusal' : own ? 'accept' : 'save_approval')" :busy="busy" :error="error" @close="$emit('close')" @submit="save">
    <p v-if="own && !refusing">{{ host.t('accepting', { version: document.version, name: document.name }) }}</p>
    <p v-else-if="!own">{{ host.t('answer_for_other') }}</p>
    <div class="bpr-fields">
      <SelectField v-if="!own" v-model="form.channel" :host="host" :label="host.t('received_by')" :options="CHANNELS.map((c) => ({ id: c, label: host.t(`channels.${c}`) }))" :error="errors.channel" required wide />
      <TextField v-model="form.comment" :host="host" type="textarea" :label="host.t(refusing ? 'refusal_reason' : 'comment')" :hint="refusing ? '' : host.t('optional')" :error="errors.comment" :required="refusing" wide />
      <FileField v-if="!own && !refusing" v-model="form.file" :host="host" :label="host.t('proof_optional')" :error="errors.file" />
    </div>
  </FormDialog>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { CHANNELS, toForm, who } from './documents.js'
import FileField from './FileField.vue'
import FormDialog from './FormDialog.vue'
import SelectField from './SelectField.vue'
import { API } from './shared.js'
import TextField from './TextField.vue'
import { useSubmit } from './useSubmit.js'

const props = defineProps({
  host: { type: Object, required: true },
  document: { type: Object, required: true },
  step: { type: Object, required: true },
  refusing: Boolean,
})
const emit = defineEmits(['close', 'saved'])
const own = props.step.actor === 'office'
const form = reactive({ channel: null, comment: '', file: null })
const { busy, error, errors, submit } = useSubmit()
const title = computed(() => own
  ? `${props.host.t(props.refusing ? 'refuse' : 'accept')} : ${props.step.label}`
  : props.host.t(props.refusing ? 'refusal_of' : 'approval_of', { name: who(props.step, props.host.t, props.document) }))

async function save() {
  let saved
  if (await submit(async () => {
    saved = (await props.host.client.post(`${API}/documents/${props.document.id}/steps/${props.step.id}/${props.refusing ? 'refuse' : 'accept'}`, toForm(form))).data.document
  })) emit('saved', saved)
}
</script>
