<template>
  <Field v-slot="f" v-bind="{ host, label, error, required }" :hint="host.t('file_hint')" wide>
    <input :id="f.id" type="file" :accept="ACCEPT" :required="required" :aria-describedby="f.describedby" :aria-invalid="f.invalid" @change="$emit('update:modelValue', $event.target.files[0] ?? null)">
  </Field>
</template>

<script setup>
import Field from './Field.vue'

const ACCEPT = '.pdf,.jpg,.jpeg,.png,.webp,.heic,.doc,.docx,.xls,.xlsx,.odt,.ods,.dwg,.dxf'
defineProps({
  host: { type: Object, required: true },
  label: { type: String, required: true },
  modelValue: { type: Object, default: null },
  error: { type: String, default: '' },
  required: Boolean,
})
defineEmits(['update:modelValue'])
</script>
