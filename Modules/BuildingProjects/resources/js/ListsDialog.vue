<template>
  <FormDialog :host="host" :title="host.t('lists')" :busy="busy" :error="error" @close="$emit('close')" @submit="() => {}">
    <p class="bpr-quiet">{{ host.t('lists_hint') }}</p>
    <section v-for="list in LISTS" :key="list.kind">
      <h3>{{ host.t(list.name) }}</h3>
      <ul class="bpr-entries">
        <li v-for="o in options[list.name]" :key="o.id">
          <input :value="o.label" maxlength="80" :aria-label="host.t('rename', { label: o.label })" :disabled="busy" @change="rename(o, $event.target)" @keydown.enter.prevent="$event.target.blur()">
          <button type="button" class="bpr-link" :aria-label="host.t('delete', { label: o.label })" :disabled="busy" @click="run(() => host.client.delete(`${API}/options/${o.id}`))">{{ host.t('remove') }}</button>
        </li>
      </ul>
      <div class="bpr-add">
        <input v-model="added[list.kind]" maxlength="80" :placeholder="host.t('new_entry')" :aria-label="`${host.t(list.name)} : ${host.t('new_entry')}`" @keydown.enter.prevent="add(list.kind)">
        <button type="button" class="bpr-btn" :disabled="busy || !added[list.kind].trim()" @click="add(list.kind)">{{ host.t('add') }}</button>
      </div>
    </section>
  </FormDialog>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import FormDialog from './FormDialog.vue'
import { API, readError } from './shared.js'

const LISTS = [{ kind: 'type', name: 'types' }, { kind: 'trade', name: 'trades' }]
const props = defineProps({ host: { type: Object, required: true } })
defineEmits(['close'])

const options = ref({ types: [], trades: [] })
const added = reactive({ type: '', trade: '' })
const busy = ref(false)
const error = ref('')

/** Runs a change, then shows the lists as they are on the server. */
async function run(change) {
  busy.value = true
  error.value = ''
  let done = false
  try {
    await change?.()
    done = true
    options.value = (await props.host.client.get(`${API}/options`)).data
  } catch (e) {
    const { fields, general } = readError(e)
    error.value = fields.label ?? general
  } finally {
    busy.value = false
  }
  return done
}
async function add(kind) {
  const label = added[kind].trim()
  if (label && await run(() => props.host.client.post(`${API}/options`, { kind, label }))) added[kind] = ''
}
async function rename(option, input) {
  if (!await run(() => props.host.client.put(`${API}/options/${option.id}`, { label: input.value }))) input.value = option.label
}
onMounted(() => run())
</script>
