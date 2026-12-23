<template>
  <dialog ref="dialog" class="bpr-dialog" :aria-labelledby="titleId" @cancel.prevent="close">
    <form novalidate @submit.prevent="$emit('submit')">
      <h2 :id="titleId">{{ title }}</h2>
      <p v-if="error" class="bpr-dialog-error bpr-red" role="alert">{{ host.error(error) }}</p>
      <div class="bpr-dialog-body">
        <slot />
      </div>
      <div class="bpr-dialog-foot">
        <button type="button" class="bpr-btn" :disabled="busy" @click="close">{{ submitLabel ? host.t('cancel') : host.t('close') }}</button>
        <button v-if="submitLabel" type="submit" class="bpr-btn bpr-primary" :disabled="busy || !ready">{{ submitLabel }}</button>
      </div>
    </form>
  </dialog>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  host: { type: Object, required: true },
  title: { type: String, required: true },
  submitLabel: { type: String, default: '' },
  /** Being saved: neither closing nor sending again. */
  busy: Boolean,
  /** False until what the form needs is loaded: it can be closed, not sent. */
  ready: { type: Boolean, default: true },
  error: { type: String, default: '' },
})
const emit = defineEmits(['close', 'submit'])
const dialog = ref(null)
const titleId = `bpr-dialog-${Math.random().toString(36).slice(2)}`

function close() {
  if (!props.busy) emit('close')
}
onMounted(() => dialog.value.showModal())
onBeforeUnmount(() => dialog.value?.close())
</script>
