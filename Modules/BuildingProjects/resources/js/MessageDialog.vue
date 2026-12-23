<template>
  <FormDialog :host="host" :title="title" :submit-label="submitLabel" :busy="busy" :error="error" @close="$emit('close')" @submit="run">
    <p v-if="text">{{ text }}</p>
    <div class="bpr-fields">
      <label v-if="choice" class="bpr-check bpr-wide"><input v-model="told" type="checkbox">{{ choice }}</label>
      <TextField v-if="told" v-model="message" :host="host" type="textarea" :label="label" :hint="hint" :error="errors[field]" :required="required" wide />
    </div>
  </FormDialog>
</template>

<script setup>
import { ref } from 'vue'
import FormDialog from './FormDialog.vue'
import TextField from './TextField.vue'
import { useSubmit } from './useSubmit.js'

/** Asks for words the contractor will read. */
const props = defineProps({
  host: { type: Object, required: true },
  title: { type: String, required: true },
  text: { type: String, default: '' },
  submitLabel: { type: String, required: true },
  label: { type: String, required: true },
  hint: { type: String, default: '' },
  /** What the message starts with. */
  start: { type: String, default: '' },
  /** Name of the field in the request. */
  field: { type: String, default: 'message' },
  required: Boolean,
  /** A box to tick before writing; without it, the message is always asked for. */
  choice: { type: String, default: '' },
  action: { type: Function, required: true },
})
const emit = defineEmits(['close'])
const told = ref(!props.choice)
const message = ref(props.start)
const { busy, error, errors, submit } = useSubmit()

async function run() {
  if (await submit(() => props.action({ [props.field]: told.value ? message.value : null, ...(props.choice ? { tell: told.value } : {}) }))) emit('close')
}
</script>
