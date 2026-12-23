<template>
  <FormDialog :host="host" :title="host.t('add_contractor')" :submit-label="host.t('add')" :busy="busy" :ready="contractors !== null" :error="error" @close="$emit('close')" @submit="save">
    <p v-if="contractors?.length === 0" class="bpr-notice bpr-amber">{{ host.t('no_contractor') }}</p>
    <div class="bpr-fields">
      <SelectField v-model="form.contractor_id" :host="host" :label="host.t('contractor')" :options="choices" :error="errors.contractor_id" required wide />
      <TextField v-model="form.label" :host="host" :label="host.t('lot')" :hint="host.t('lot_hint')" :error="errors.label" required wide />
    </div>
  </FormDialog>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import FormDialog from './FormDialog.vue'
import SelectField from './SelectField.vue'
import { API, readError } from './shared.js'
import TextField from './TextField.vue'

const props = defineProps({ host: { type: Object, required: true }, projectId: { type: Number, required: true } })
const emit = defineEmits(['close', 'saved'])
const form = reactive({ contractor_id: null, label: '' })
const contractors = ref(null)
const busy = ref(false)
const error = ref('')
const errors = ref({})
const choices = computed(() => (contractors.value ?? []).map((c) => ({
  id: c.id, label: `${c.name} (${c.trade.label}, ${props.host.t('insurance').toLowerCase()} : ${props.host.t(`insurance_states.${c.insurance_status}`).toLowerCase()})`,
})))

onMounted(async () => {
  try {
    contractors.value = (await props.host.client.get(`${API}/contractors`)).data.contractors
  } catch (e) {
    error.value = readError(e).general
  }
})

async function save() {
  busy.value = true
  error.value = ''
  errors.value = {}
  try {
    const { data } = await props.host.client.post(`${API}/projects/${props.projectId}/lots`, form)
    props.host.notify('success', props.host.t('saved'))
    emit('saved', data.project)
  } catch (e) {
    ({ fields: errors.value, general: error.value } = readError(e))
  } finally {
    busy.value = false
  }
}
</script>
