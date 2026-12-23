<template>
  <BasePage>
    <router-link class="bpr-back" :to="`${PAGES}/documents`">← {{ host.t('documents') }}</router-link>
    <BasePageHeader :title="host.t('document_types')" :help="host.t('document_types_help')">
      <template #actions><button type="button" class="bpr-btn bpr-primary" @click="ask('type', null)">{{ host.t('new_type') }}</button></template>
    </BasePageHeader>
    <div class="bpr">
      <p class="bpr-quiet">{{ host.t('document_types_help') }}</p>
      <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
      <p v-else-if="types === null" class="bpr-quiet">{{ host.t('loading') }}</p>
      <section v-for="t in types ?? []" :key="t.id" class="bpr-card">
        <div class="bpr-card-head">
          <h2>{{ t.label }}<small>{{ host.t('comes_from') }} : {{ host.t(t.from_contractor ? 'from_contractor' : 'from_office') }}</small></h2>
          <div class="bpr-tools-inline">
            <button type="button" class="bpr-link" :aria-label="`${host.t('edit')} : ${t.label}`" @click="ask('type', t)">{{ host.t('edit') }}</button>
            <button type="button" class="bpr-link" :aria-label="host.t('delete', { label: t.label })" @click="ask('delete', t)">{{ host.t('delete_short') }}</button>
            <button type="button" class="bpr-btn" @click="ask('step', t)">{{ host.t('add_step') }}</button>
          </div>
        </div>
        <p v-if="t.steps.length === 0" class="bpr-empty">{{ host.t('no_step') }}</p>
        <ol v-else class="bpr-steps">
          <li v-for="(s, i) in t.steps" :key="i">
            <span class="bpr-dot" aria-hidden="true">{{ i + 1 }}</span>
            <div><strong>{{ s.label }}</strong><small>{{ [who(s, host.t), host.t(`actions.${s.action}`), s.days && host.t('within', { days: s.days })].filter(Boolean).join(' · ') }}</small></div>
            <div class="bpr-tools-inline">
              <button v-if="i" type="button" class="bpr-link" :aria-label="`${host.t('move_up')} : ${s.label}`" :disabled="busy" @click="quick(t, moved(t.steps, i))">{{ host.t('move_up') }}</button>
              <button type="button" class="bpr-link" :aria-label="`${host.t('edit')} : ${s.label}`" @click="ask('step', t, i)">{{ host.t('edit') }}</button>
              <button type="button" class="bpr-link" :aria-label="host.t('remove_named', { name: s.label })" :disabled="busy" @click="quick(t, t.steps.filter((_, k) => k !== i))">{{ host.t('remove') }}</button>
            </div>
          </li>
        </ol>
      </section>
    </div>
    <DocumentTypeForm v-if="open === 'type'" :host="host" :type="type" :send="(fields) => save(type, fields)" @close="open = ''" />
    <StepDialog v-if="open === 'step'" :host="host" :step="type.steps[index]" :send="sendStep" @close="open = ''" />
    <ConfirmDialog v-if="open === 'delete'" :host="host" :title="host.t('delete_type')" :text="host.t('confirm_delete_type', { label: type.label })" :submit-label="host.t('delete_short')" :action="remove" @close="open = ''" />
  </BasePage>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import ConfirmDialog from './ConfirmDialog.vue'
import { who } from './documents.js'
import DocumentTypeForm from './DocumentTypeForm.vue'
import { API, PAGES, readError } from './shared.js'
import StepDialog from './StepDialog.vue'

const props = defineProps({ host: { type: Object, required: true } })
const url = `${API}/document-types`
const types = ref(null)
const error = ref('')
const busy = ref(false)
const open = ref('')
const type = ref(null)
/** Step being edited; -1 for a new one. */
const index = ref(-1)

function ask(dialog, chosen, step = -1) {
  type.value = chosen
  index.value = step
  open.value = dialog
}
/** A type is saved whole, with its steps in order. */
async function save(old, changes) {
  const body = { label: old?.label, from_contractor: old?.from_contractor, steps: old?.steps ?? [], ...changes }
  const { data } = old ? await props.host.client.put(`${url}/${old.id}`, body) : await props.host.client.post(url, body)
  types.value = old ? types.value.map((t) => (t.id === old.id ? data.type : t)) : [...types.value, data.type]
  props.host.notify('success', props.host.t('saved'))
}
function sendStep(fields) {
  const steps = [...type.value.steps]
  steps.splice(index.value < 0 ? steps.length : index.value, index.value < 0 ? 0 : 1, fields)
  return save(type.value, { steps })
}
function moved(steps, i) {
  const list = [...steps]
  list.splice(i - 1, 0, ...list.splice(i, 1))
  return list
}
async function quick(t, steps) {
  busy.value = true
  try {
    await save(t, { steps })
  } catch (e) {
    props.host.notify('error', props.host.error(readError(e).general))
  } finally {
    busy.value = false
  }
}
async function remove() {
  await props.host.client.delete(`${url}/${type.value.id}`)
  types.value = types.value.filter((t) => t.id !== type.value.id)
}
onMounted(async () => {
  try {
    types.value = (await props.host.client.get(url)).data.types
  } catch (e) {
    error.value = readError(e).general
  }
})
</script>
