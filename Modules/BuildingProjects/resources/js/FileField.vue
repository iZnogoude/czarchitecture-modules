<template>
  <Field v-slot="f" v-bind="{ host, label, error, required }" :hint="hint || host.t('file_hint')" wide>
    <input :id="f.id" type="file" :accept="accept" :required="required" :aria-describedby="f.describedby" :aria-invalid="f.invalid" @change="$emit('update:modelValue', $event.target.files[0] ?? null)">
  </Field>
</template>

<script setup>
import Field from './Field.vue'

defineProps({
  host: { type: Object, required: true },
  label: { type: String, required: true },
  modelValue: { type: Object, default: null },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
  accept: { type: String, default: '.pdf,.jpg,.jpeg,.png,.webp,.heic,.doc,.docx,.xls,.xlsx,.odt,.ods,.dwg,.dxf' },
  required: Boolean,
})
defineEmits(['update:modelValue'])
</script>
