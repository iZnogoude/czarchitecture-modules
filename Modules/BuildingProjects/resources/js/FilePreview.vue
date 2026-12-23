<template>
  <div class="bpr-preview">
    <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
    <p v-else-if="version.shown && !url" class="bpr-quiet">{{ host.t('loading') }}</p>
    <template v-else-if="version.shown">
      <iframe v-if="version.shown === 'pdf'" :src="`${url}#toolbar=0&view=FitH`" :title="version.file_name" />
      <img v-else :src="url" :alt="version.file_name">
    </template>
    <p v-else class="bpr-quiet">{{ host.t('no_preview') }}</p>
    <div class="bpr-pills">
      <a v-if="url && version.shown" class="bpr-btn" :href="url" target="_blank" rel="noopener">{{ host.t('open') }}</a>
      <button type="button" class="bpr-btn" :disabled="busy" @click="download">{{ host.t('download') }}</button>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, ref, watch } from 'vue'
import { readError } from './shared.js'

const props = defineProps({ host: { type: Object, required: true }, /** API address of the document. */ base: { type: String, required: true }, version: { type: Object, required: true } })
const url = ref('')
const error = ref('')
const busy = ref(false)

/** The API wants the session and the company: a plain link to the file could not send them. */
async function load() {
  busy.value = true
  error.value = ''
  const { number } = props.version
  try {
    const { data } = await props.host.client.get(`${props.base}/versions/${number}/file`, { responseType: 'blob' })
    if (number === props.version.number) url.value = URL.createObjectURL(data)
  } catch (e) {
    error.value = readError(e).general
  } finally {
    busy.value = false
  }
}
async function download() {
  if (!url.value) await load()
  if (url.value) Object.assign(document.createElement('a'), { href: url.value, download: props.version.file_name }).click()
}
function release() {
  if (url.value) URL.revokeObjectURL(url.value)
  url.value = ''
}
watch(() => props.version.number, () => {
  release()
  if (props.version.shown) load()
}, { immediate: true })
onBeforeUnmount(release)
</script>
