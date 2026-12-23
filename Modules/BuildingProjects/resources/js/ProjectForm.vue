<template>
  <FormDialog :host="host" :title="host.t(project ? 'edit_project' : 'new_project')" :submit-label="host.t('save')" :busy="busy" :ready="customers !== null" :error="error" @close="$emit('close')" @submit="save">
    <p v-if="customers !== null && customerOptions.length === 0" class="bpr-notice bpr-amber">{{ host.t('no_customer') }}</p>
    <div class="bpr-fields">
      <TextField v-model="form.name" :host="host" :label="host.t('project_name')" :error="errors.name" required wide />
      <SelectField v-model="form.customer_id" :host="host" :label="host.t('customer')" :options="customerOptions" :error="errors.customer_id" required />
      <SelectField v-model="form.phase" :host="host" :label="host.t('phase')" :options="phases" :error="errors.phase" required />
      <TextField v-model="form.address" :host="host" :label="host.t('site_address')" :error="errors.address" wide />
      <TextField v-model="form.starts_on" type="date" :host="host" :label="host.t('starts_on')" :error="errors.starts_on" />
    </div>
  </FormDialog>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import FormDialog from './FormDialog.vue'
import SelectField from './SelectField.vue'
import { API, PHASES, readError } from './shared.js'
import TextField from './TextField.vue'

const props = defineProps({
  host: { type: Object, required: true },
  project: { type: Object, default: null },
  customerId: { type: Number, default: null },
})
const emit = defineEmits(['close', 'saved'])

const form = reactive({
  name: props.project?.name ?? '',
  customer_id: props.project?.customer.id ?? props.customerId,
  phase: props.project?.phase ?? 'design',
  address: props.project?.address ?? '',
  starts_on: props.project?.starts_on ?? '',
})
const customers = ref(null)
const busy = ref(false)
const error = ref('')
const errors = ref({})
const phases = PHASES.map((id) => ({ id, label: props.host.t(`phases.${id}`) }))
const customerOptions = computed(() => {
  const list = (customers.value ?? []).map((c) => ({ id: c.id, label: c.name }))
  const current = props.project?.customer
  if (current && !list.some((c) => c.id === current.id)) list.unshift({ id: current.id, label: current.name })
  return list
})

onMounted(async () => {
  try {
    customers.value = (await props.host.client.get(`${API}/customers`)).data.customers
  } catch (e) {
    error.value = readError(e).general
  }
})

async function save() {
  busy.value = true
  error.value = ''
  errors.value = {}
  try {
    const { data } = props.project
      ? await props.host.client.put(`${API}/projects/${props.project.id}`, form)
      : await props.host.client.post(`${API}/projects`, form)
    props.host.notify('success', props.host.t('saved'))
    emit('saved', data.project)
  } catch (e) {
    ({ fields: errors.value, general: error.value } = readError(e))
  } finally {
    busy.value = false
  }
}
</script>
