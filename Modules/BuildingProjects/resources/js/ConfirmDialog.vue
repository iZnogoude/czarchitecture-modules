<template>
  <FormDialog :host="host" :title="title" :submit-label="submitLabel" :busy="busy" :error="error" @close="$emit('close')" @submit="run">
    <p>{{ text }}</p>
  </FormDialog>
</template>

<script setup>
import { ref } from 'vue'
import FormDialog from './FormDialog.vue'
import { readError } from './shared.js'

const props = defineProps({
  host: { type: Object, required: true },
  title: { type: String, required: true },
  text: { type: String, required: true },
  submitLabel: { type: String, required: true },
  action: { type: Function, required: true },
})
const emit = defineEmits(['close'])
const busy = ref(false)
const error = ref('')

async function run() {
  busy.value = true
  error.value = ''
  try {
    await props.action()
    emit('close')
  } catch (e) {
    error.value = readError(e).general
  } finally {
    busy.value = false
  }
}
</script>
