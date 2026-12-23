<template>
  <FormDialog :host="host" :title="host.t(type ? 'edit_type' : 'new_type')" :submit-label="host.t('save')" :busy="busy" :error="error" @close="$emit('close')" @submit="save">
    <div class="bpr-fields">
      <TextField v-model="form.label" :host="host" :label="host.t('name')" :hint="host.t('type_hint')" :error="errors.label" required wide />
      <SelectField v-model="form.from" :host="host" :label="host.t('comes_from')" :options="[{ id: 'office', label: host.t('from_office') }, { id: 'contractor', label: host.t('from_contractor') }]" required wide />
    </div>
  </FormDialog>
</template>

<script setup>
import { reactive } from 'vue'
import FormDialog from './FormDialog.vue'
import SelectField from './SelectField.vue'
import TextField from './TextField.vue'
import { useSubmit } from './useSubmit.js'

const props = defineProps({ host: { type: Object, required: true }, type: { type: Object, default: null }, send: { type: Function, required: true } })
const emit = defineEmits(['close'])
const form = reactive({ label: props.type?.label ?? '', from: props.type?.from_contractor ? 'contractor' : 'office' })
const { busy, error, errors, submit } = useSubmit()

async function save() {
  if (await submit(() => props.send({ label: form.label, from_contractor: form.from === 'contractor' }))) emit('close')
}
</script>
