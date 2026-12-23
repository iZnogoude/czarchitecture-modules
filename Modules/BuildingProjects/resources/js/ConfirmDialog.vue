<template>
  <FormDialog :host="host" :title="title" :submit-label="submitLabel" :busy="busy" :error="error" @close="$emit('close')" @submit="run">
    <p>{{ text }}</p>
    <div v-if="withReason" class="bpr-fields">
      <TextField v-model="reason" :host="host" type="textarea" :label="host.t('change_reason')" :hint="host.t('change_reason_hint')" :error="errors.reason" required wide />
    </div>
  </FormDialog>
</template>

<script setup>
import { ref } from 'vue'
import FormDialog from './FormDialog.vue'
import TextField from './TextField.vue'
import { useSubmit } from './useSubmit.js'

const props = defineProps({
  host: { type: Object, required: true },
  title: { type: String, required: true },
  text: { type: String, required: true },
  submitLabel: { type: String, required: true },
  /** Asks why; the answer is given to `action`. */
  withReason: Boolean,
  action: { type: Function, required: true },
})
const emit = defineEmits(['close'])
const reason = ref('')
const { busy, error, errors, submit } = useSubmit()

async function run() {
  if (await submit(() => props.action(reason.value))) emit('close')
}
</script>
